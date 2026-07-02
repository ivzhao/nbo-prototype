import { BUSINESS_PROFILE, FOLLOWED_PODCASTS, LOOKBACK_DAYS } from "./config"
import { analyzeEpisode, hasAnthropicKey, synthesizeDay } from "./anthropic"
import { fetchRecentEpisodes, hasPodscanKey, type PodscanEpisode } from "./podscan"
import { saveDigest } from "./store"
import type { DailyDigest, EpisodeSummary } from "./types"

// ── Daily pipeline ──────────────────────────────────────────────────────────
// Fetch new episodes from every followed podcast, summarize each with Claude,
// judge business relevance, synthesize the day, and persist a digest per day.

export interface RefreshResult {
  ok: boolean
  reason?: string
  daysWritten: string[]
  episodesProcessed: number
}

function dayKey(iso: string): string {
  return iso.slice(0, 10) // YYYY-MM-DD
}

/** Run the full fetch → summarize → store pipeline. */
export async function runDailyRefresh(): Promise<RefreshResult> {
  if (!hasPodscanKey() || !hasAnthropicKey()) {
    return {
      ok: false,
      reason:
        "Missing API keys. Set PODSCAN_API_KEY and ANTHROPIC_API_KEY to fetch " +
        "and summarize real episodes. The UI is showing bundled sample data.",
      daysWritten: [],
      episodesProcessed: 0,
    }
  }

  const since = new Date()
  since.setDate(since.getDate() - LOOKBACK_DAYS)

  // 1. Fetch new episodes across all followed podcasts.
  const fetched = await Promise.all(
    FOLLOWED_PODCASTS.map((p) =>
      fetchRecentEpisodes(p, since).catch((err) => {
        console.error(`Failed to fetch ${p.name}:`, err)
        return [] as PodscanEpisode[]
      }),
    ),
  )
  const episodes = fetched.flat()

  if (episodes.length === 0) {
    return { ok: true, reason: "No new episodes with transcripts.", daysWritten: [], episodesProcessed: 0 }
  }

  // 2. Summarize + judge relevance for each episode.
  const summaries: EpisodeSummary[] = []
  for (const ep of episodes) {
    try {
      const analysis = await analyzeEpisode(ep, BUSINESS_PROFILE)
      summaries.push({
        episodeId: ep.episodeId,
        podcastId: ep.podcastId,
        podcastName: ep.podcastName,
        title: ep.title,
        postedAt: ep.postedAt,
        episodeUrl: ep.episodeUrl,
        audioUrl: ep.audioUrl,
        summary: analysis.summary,
        keyPoints: analysis.keyPoints,
        businessRelevance: analysis.businessRelevance,
      })
    } catch (err) {
      console.error(`Failed to analyze "${ep.title}":`, err)
    }
  }

  // 3. Group by publish day and synthesize each day's cross-cutting takeaways.
  const byDay = new Map<string, EpisodeSummary[]>()
  for (const s of summaries) {
    const key = dayKey(s.postedAt)
    const list = byDay.get(key) ?? []
    list.push(s)
    byDay.set(key, list)
  }

  const daysWritten: string[] = []
  for (const [date, dayEpisodes] of byDay) {
    // Most relevant episodes first.
    dayEpisodes.sort((a, b) => b.businessRelevance.score - a.businessRelevance.score)

    const topTakeaways = await synthesizeDay(
      dayEpisodes.map((e) => ({
        podcastName: e.podcastName,
        title: e.title,
        summary: e.summary,
      })),
      BUSINESS_PROFILE,
    )

    const digest: DailyDigest = {
      date,
      generatedAt: new Date().toISOString(),
      businessName: BUSINESS_PROFILE.name,
      episodeCount: dayEpisodes.length,
      topTakeaways,
      episodes: dayEpisodes,
    }
    await saveDigest(digest)
    daysWritten.push(date)
  }

  return { ok: true, daysWritten, episodesProcessed: summaries.length }
}
