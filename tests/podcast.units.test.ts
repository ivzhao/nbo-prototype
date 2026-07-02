import assert from "node:assert/strict"
import { promises as fs } from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"

import { installFetchMock } from "./support"
import { fetchRecentEpisodes, hasPodscanKey } from "../src/lib/podcasts/podscan"
import * as store from "../src/lib/podcasts/store"

// Set a dummy key so the Podscan client is "enabled" for these tests. The
// Podscan/store modules read env lazily, so import order doesn't matter.
process.env.PODSCAN_API_KEY = "test-podscan-key"

test("hasPodscanKey reflects the env var", () => {
  assert.equal(hasPodscanKey(), true)
})

test("fetchRecentEpisodes keeps only recent episodes that have a transcript", async () => {
  const now = new Date()
  const old = new Date(now.getTime() - 10 * 24 * 3600 * 1000)

  const { restore, calls } = installFetchMock((call) => {
    if (call.url.includes("/podcasts/search")) {
      return { podcasts: [{ podcast_id: "pod_1", podcast_name: "Test Show" }] }
    }
    if (call.url.includes("/episodes")) {
      return {
        episodes: [
          {
            episode_id: "ep_recent",
            episode_title: "Recent with transcript",
            posted_at: now.toISOString(),
            episode_transcript: "hello world transcript",
            podcast: { podcast_id: "pod_1", podcast_name: "Test Show" },
          },
          {
            episode_id: "ep_old",
            episode_title: "Too old",
            posted_at: old.toISOString(),
            episode_transcript: "old transcript",
            podcast: { podcast_id: "pod_1", podcast_name: "Test Show" },
          },
          {
            episode_id: "ep_no_transcript",
            episode_title: "Recent but no transcript yet",
            posted_at: now.toISOString(),
            podcast: { podcast_id: "pod_1", podcast_name: "Test Show" },
          },
        ],
      }
    }
    throw new Error(`unexpected url ${call.url}`)
  })

  try {
    const since = new Date(now.getTime() - 2 * 24 * 3600 * 1000)
    const episodes = await fetchRecentEpisodes({ name: "Test Show" }, since)

    assert.equal(episodes.length, 1, "only the recent-with-transcript episode survives")
    assert.equal(episodes[0].episodeId, "ep_recent")
    assert.equal(episodes[0].transcript, "hello world transcript")
    // Search + episodes = two requests, both Bearer-authenticated.
    assert.ok(calls.length >= 2)
    assert.match(calls[0].url, /\/podcasts\/search/)
  } finally {
    restore()
  }
})

test("fetchRecentEpisodes returns [] when the podcast can't be resolved", async () => {
  const { restore } = installFetchMock((call) => {
    if (call.url.includes("/podcasts/search")) return { podcasts: [] }
    return { episodes: [] }
  })
  try {
    const episodes = await fetchRecentEpisodes({ name: "Nonexistent" }, new Date(0))
    assert.deepEqual(episodes, [])
  } finally {
    restore()
  }
})

// ── Store ─────────────────────────────────────────────────────────────────
test("listDigests falls back to sample data when no digests exist", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "podcast-empty-"))
  const prev = process.env.PODCAST_DATA_DIR
  process.env.PODCAST_DATA_DIR = dir
  try {
    const digests = await store.listDigests()
    assert.ok(digests.length > 0, "sample data is shown")
    assert.ok(digests.every((d) => d.isSample), "everything is flagged as sample")

    const found = await store.getEpisode("sample-lennys-001")
    assert.ok(found, "a known sample episode is retrievable")
    assert.equal(found!.episode.podcastName, "Lenny's Podcast")
  } finally {
    process.env.PODCAST_DATA_DIR = prev
    await fs.rm(dir, { recursive: true, force: true })
  }
})

test("saveDigest then getDigest round-trips real data (and hides the sample)", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "podcast-store-"))
  const prev = process.env.PODCAST_DATA_DIR
  process.env.PODCAST_DATA_DIR = dir
  try {
    await store.saveDigest({
      date: "2026-06-30",
      generatedAt: new Date().toISOString(),
      businessName: "Test Co",
      episodeCount: 1,
      topTakeaways: ["takeaway one"],
      episodes: [
        {
          episodeId: "real-1",
          podcastId: "p1",
          podcastName: "Show",
          title: "An episode",
          postedAt: "2026-06-30T06:00:00.000Z",
          summary: "a summary",
          keyPoints: ["kp"],
          businessRelevance: { relevant: true, score: 90, reasons: ["r"], highlights: [] },
        },
      ],
    })

    const digest = await store.getDigest("2026-06-30")
    assert.ok(digest, "the saved digest is readable")
    assert.equal(digest!.businessName, "Test Co")
    assert.equal(digest!.isSample, undefined, "real data is not flagged as sample")

    const all = await store.listDigests()
    assert.ok(!all.some((d) => d.isSample), "sample fallback is not used once real data exists")
  } finally {
    process.env.PODCAST_DATA_DIR = prev
    await fs.rm(dir, { recursive: true, force: true })
  }
})
