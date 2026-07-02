// ── Podcast summary tool — shared types ─────────────────────────────────────

/** A podcast the user follows. Resolved to a Podscan podcast id at fetch time. */
export interface FollowedPodcast {
  /** Podscan podcast_id, if known. When omitted, resolved by searching `name`. */
  id?: string
  /** Display name, also used to look up the podcast on Podscan when `id` is absent. */
  name: string
}

/** Describes the user's business so the model can flag relevant material. */
export interface BusinessProfile {
  /** Short label, e.g. "Acme Analytics". */
  name: string
  /** A few sentences on what the business does and who it serves. */
  description: string
  /** Topics, competitors, or trends worth surfacing. */
  interests: string[]
}

/** One specific, quotable moment tied to the business. */
export interface BusinessHighlight {
  /** A short quote or close paraphrase from the transcript. */
  quote: string
  /** Why this matters for the user's business, in one or two sentences. */
  whyItMatters: string
}

export interface BusinessRelevance {
  /** Whether any part of the episode is relevant to the business. */
  relevant: boolean
  /** 0–100 confidence that this episode is worth the user's time. */
  score: number
  /** Bullet reasons the episode is (or is not) relevant. */
  reasons: string[]
  /** Specific moments to pay attention to. */
  highlights: BusinessHighlight[]
}

/** The model's read on a single episode. */
export interface EpisodeSummary {
  episodeId: string
  podcastId: string
  podcastName: string
  title: string
  /** ISO 8601 publish timestamp. */
  postedAt: string
  /** Link back to the episode on the web, when available. */
  episodeUrl?: string
  audioUrl?: string
  /** 2–3 sentence overview of the whole episode. */
  summary: string
  /** The headline takeaways, regardless of business fit. */
  keyPoints: string[]
  businessRelevance: BusinessRelevance
}

/** Everything generated for one calendar day. */
export interface DailyDigest {
  /** YYYY-MM-DD (the day the episodes were published). */
  date: string
  /** ISO 8601 timestamp of when this digest was generated. */
  generatedAt: string
  businessName: string
  episodeCount: number
  /** Cross-episode synthesis: the few things worth knowing from the whole day. */
  topTakeaways: string[]
  episodes: EpisodeSummary[]
  /** True when produced from bundled sample data rather than live APIs. */
  isSample?: boolean
}
