import assert from "node:assert/strict"
import { promises as fs } from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"

import { anthropicMessage, installFetchMock, type MockCall } from "./support"
import { FOLLOWED_PODCASTS } from "../src/lib/podcasts/config"

// Enable both integrations with dummy keys and isolate storage to a temp dir.
process.env.PODSCAN_API_KEY = "test-podscan-key"
process.env.ANTHROPIC_API_KEY = "sk-ant-test-key"

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

// Route Podscan + Anthropic traffic to canned responses.
function respond(call: MockCall): unknown {
  // ── Podscan: resolve a podcast id from the search query ──
  if (call.url.includes("/podcasts/search")) {
    const query = decodeURIComponent(new URL(call.url).searchParams.get("query") ?? "show")
    return { podcasts: [{ podcast_id: `pod_${slug(query)}`, podcast_name: query }] }
  }

  // ── Podscan: one recent episode (with transcript) per podcast ──
  const epMatch = call.url.match(/\/podcasts\/([^/?]+)\/episodes/)
  if (epMatch) {
    const podcastId = epMatch[1]
    return {
      episodes: [
        {
          episode_id: `ep_${podcastId}`,
          episode_title: `Latest from ${podcastId}`,
          posted_at: new Date().toISOString(),
          episode_url: `https://example.com/${podcastId}`,
          episode_transcript: `This is the transcript for ${podcastId}. It discusses AI pricing and go-to-market.`,
          podcast: { podcast_id: podcastId, podcast_name: podcastId },
        },
      ],
    }
  }

  // ── Anthropic: episode analysis vs. day synthesis ──
  if (call.url.includes("api.anthropic.com")) {
    if (call.body.includes("cross-cutting takeaways")) {
      return anthropicMessage({ topTakeaways: ["Usage-based pricing is rising", "Moats are shifting to distribution"] })
    }
    // Vary the score deterministically so we can assert sorting.
    const podcastLine = call.body.match(/Podcast: (pod_[a-z0-9-]+)/)
    const id = podcastLine?.[1] ?? "pod_x"
    const score = 50 + (id.length % 40)
    return anthropicMessage({
      summary: `A summary for ${id}.`,
      keyPoints: ["point one", "point two"],
      businessRelevance: {
        relevant: true,
        score,
        reasons: ["relevant to pricing"],
        highlights: [{ quote: "per-seat is a bug", whyItMatters: "affects your margins" }],
      },
    })
  }

  throw new Error(`unexpected url ${call.url}`)
}

test("runDailyRefresh fetches, summarizes, and stores a digest end-to-end", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "podcast-pipeline-"))
  process.env.PODCAST_DATA_DIR = dir
  const { restore, calls } = installFetchMock(respond)

  try {
    const { runDailyRefresh } = await import("../src/lib/podcasts/pipeline")
    const store = await import("../src/lib/podcasts/store")

    const result = await runDailyRefresh()

    // One episode per followed podcast was processed.
    assert.equal(result.ok, true, result.reason)
    assert.equal(result.episodesProcessed, FOLLOWED_PODCASTS.length)
    assert.equal(result.daysWritten.length, 1, "all episodes land on today's digest")

    const date = result.daysWritten[0]
    const digest = await store.getDigest(date)
    assert.ok(digest, "a digest was written and is readable")
    assert.equal(digest!.episodeCount, FOLLOWED_PODCASTS.length)
    assert.ok(digest!.topTakeaways.length > 0, "day-level takeaways were synthesized")

    // Episodes are sorted most-relevant-first.
    const scores = digest!.episodes.map((e) => e.businessRelevance.score)
    const sorted = [...scores].sort((a, b) => b - a)
    assert.deepEqual(scores, sorted, "episodes are ordered by descending relevance score")

    // The structured output actually populated real fields.
    const first = digest!.episodes[0]
    assert.ok(first.summary.length > 0)
    assert.ok(first.keyPoints.length > 0)
    assert.equal(first.businessRelevance.highlights[0].quote, "per-seat is a bug")

    // The Anthropic request really used structured outputs + the transcript.
    const anthropicCalls = calls.filter((c) => c.url.includes("api.anthropic.com"))
    assert.ok(anthropicCalls.length >= FOLLOWED_PODCASTS.length + 1, "one call per episode plus a synthesis call")
    const analysisCall = anthropicCalls.find((c) => !c.body.includes("cross-cutting takeaways"))!
    assert.match(analysisCall.body, /json_schema/, "structured outputs were requested")
    assert.match(analysisCall.body, /transcript for pod_/, "the transcript was sent to the model")
  } finally {
    restore()
    await fs.rm(dir, { recursive: true, force: true })
    delete process.env.PODCAST_DATA_DIR
  }
})

test("runDailyRefresh reports missing keys instead of throwing", async () => {
  const savedPod = process.env.PODSCAN_API_KEY
  const savedAnthropic = process.env.ANTHROPIC_API_KEY
  delete process.env.PODSCAN_API_KEY
  delete process.env.ANTHROPIC_API_KEY
  try {
    const { runDailyRefresh } = await import("../src/lib/podcasts/pipeline")
    const result = await runDailyRefresh()
    assert.equal(result.ok, false)
    assert.match(result.reason ?? "", /Missing API keys/)
    assert.equal(result.episodesProcessed, 0)
  } finally {
    process.env.PODSCAN_API_KEY = savedPod
    process.env.ANTHROPIC_API_KEY = savedAnthropic
  }
})
