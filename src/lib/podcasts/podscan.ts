import type { FollowedPodcast } from "./types"

// ── Podscan API client ──────────────────────────────────────────────────────
// Docs: https://podscan.fm/docs/api  (REST, Bearer auth)
//
// The endpoints/field names below match Podscan's public REST API as of this
// writing. If Podscan changes a path or field, adjust it here — this is the one
// place the app talks to Podscan. Set PODSCAN_API_KEY to enable live fetching;
// without it the pipeline falls back to bundled sample data.

const BASE_URL = process.env.PODSCAN_BASE_URL ?? "https://podscan.fm/api/v1"

export interface PodscanEpisode {
  episodeId: string
  podcastId: string
  podcastName: string
  title: string
  postedAt: string
  episodeUrl?: string
  audioUrl?: string
  transcript: string
}

export function hasPodscanKey(): boolean {
  return Boolean(process.env.PODSCAN_API_KEY)
}

function authHeaders(): HeadersInit {
  const key = process.env.PODSCAN_API_KEY
  if (!key) throw new Error("PODSCAN_API_KEY is not set")
  return {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  }
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { headers: authHeaders() })
  if (!res.ok) {
    const body = await res.text().catch(() => "")
    throw new Error(`Podscan ${path} → ${res.status} ${res.statusText} ${body}`.trim())
  }
  return res.json() as Promise<T>
}

/** Resolve a podcast to its Podscan id, searching by name when needed. */
async function resolvePodcastId(podcast: FollowedPodcast): Promise<string | null> {
  if (podcast.id) return podcast.id
  type SearchResponse = { podcasts?: Array<{ podcast_id: string; podcast_name: string }> }
  const query = encodeURIComponent(podcast.name)
  const data = await getJson<SearchResponse>(`/podcasts/search?query=${query}&per_page=1`)
  return data.podcasts?.[0]?.podcast_id ?? null
}

/**
 * Fetch episodes published on/after `since` for one followed podcast, with
 * transcripts. Returns [] if the podcast can't be resolved.
 */
export async function fetchRecentEpisodes(
  podcast: FollowedPodcast,
  since: Date,
): Promise<PodscanEpisode[]> {
  const podcastId = await resolvePodcastId(podcast)
  if (!podcastId) return []

  type EpisodesResponse = {
    episodes?: Array<{
      episode_id: string
      episode_title: string
      episode_url?: string
      episode_audio_url?: string
      episode_transcript?: string
      posted_at: string
      podcast?: { podcast_id: string; podcast_name: string }
    }>
  }

  // `show_full_podcast=false` keeps the payload light; the transcript is
  // requested explicitly so we get the text, not just metadata.
  const data = await getJson<EpisodesResponse>(
    `/podcasts/${podcastId}/episodes?per_page=20&order_by=posted_at&order=desc&show_transcript=true`,
  )

  const results: PodscanEpisode[] = []
  for (const ep of data.episodes ?? []) {
    const postedAt = new Date(ep.posted_at)
    if (Number.isNaN(postedAt.getTime()) || postedAt < since) continue
    if (!ep.episode_transcript) continue // no transcript yet — skip for now
    results.push({
      episodeId: ep.episode_id,
      podcastId: ep.podcast?.podcast_id ?? podcastId,
      podcastName: ep.podcast?.podcast_name ?? podcast.name,
      title: ep.episode_title,
      postedAt: postedAt.toISOString(),
      episodeUrl: ep.episode_url,
      audioUrl: ep.episode_audio_url,
      transcript: ep.episode_transcript,
    })
  }
  return results
}
