import Anthropic from "@anthropic-ai/sdk"

import type { BusinessProfile, BusinessRelevance } from "./types"
import type { PodscanEpisode } from "./podscan"

// ── Claude-powered analysis ─────────────────────────────────────────────────
// Uses the Anthropic Messages API with structured outputs so every response is
// valid JSON we can store directly. Set ANTHROPIC_API_KEY to enable; without it
// the pipeline falls back to bundled sample data.
//
// Defaults to Claude Opus 4.8 (most capable). For a cheaper daily run over many
// long transcripts, set ANTHROPIC_MODEL=claude-sonnet-5.

const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-opus-4-8"

export function hasAnthropicKey(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY)
}

let client: Anthropic | null = null
function getClient(): Anthropic {
  if (!client) client = new Anthropic()
  return client
}

/** Pull the first text block out of a Messages response (skips thinking blocks). */
function textOf(message: Anthropic.Message): string {
  for (const block of message.content) {
    if (block.type === "text") return block.text
  }
  return ""
}

export interface EpisodeAnalysis {
  summary: string
  keyPoints: string[]
  businessRelevance: BusinessRelevance
}

const EPISODE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    summary: {
      type: "string",
      description: "2–3 sentence overview of the whole episode.",
    },
    keyPoints: {
      type: "array",
      description: "The headline takeaways, regardless of business fit.",
      items: { type: "string" },
    },
    businessRelevance: {
      type: "object",
      additionalProperties: false,
      properties: {
        relevant: { type: "boolean" },
        score: {
          type: "integer",
          description: "0–100 confidence this episode is worth the user's time.",
        },
        reasons: { type: "array", items: { type: "string" } },
        highlights: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              quote: {
                type: "string",
                description: "A short quote or close paraphrase from the transcript.",
              },
              whyItMatters: {
                type: "string",
                description: "Why this matters for the business, in 1–2 sentences.",
              },
            },
            required: ["quote", "whyItMatters"],
          },
        },
      },
      required: ["relevant", "score", "reasons", "highlights"],
    },
  },
  required: ["summary", "keyPoints", "businessRelevance"],
} as const

function businessContext(profile: BusinessProfile): string {
  return [
    `Business: ${profile.name}`,
    `What they do: ${profile.description}`,
    `Interests: ${profile.interests.join("; ")}`,
  ].join("\n")
}

/** Summarize a single episode and judge its relevance to the business. */
export async function analyzeEpisode(
  episode: PodscanEpisode,
  profile: BusinessProfile,
): Promise<EpisodeAnalysis> {
  const system =
    "You are a research analyst who listens to business and tech podcasts on " +
    "behalf of a busy operator. Summarize faithfully and be honest about " +
    "relevance — if an episode has nothing useful for the business, say so and " +
    "give it a low score rather than inventing connections."

  const prompt = [
    "Analyze this podcast episode.",
    "",
    "== The reader's business ==",
    businessContext(profile),
    "",
    "== Episode ==",
    `Podcast: ${episode.podcastName}`,
    `Title: ${episode.title}`,
    "",
    "== Transcript ==",
    episode.transcript,
    "",
    "Produce: a short overall summary, the key points anyone would take away, " +
      "and a business-relevance read. For highlights, quote the specific moments " +
      "that matter to THIS business and explain why each one matters.",
  ].join("\n")

  const message = await getClient().messages.create({
    model: MODEL,
    max_tokens: 4096,
    thinking: { type: "adaptive" },
    output_config: { format: { type: "json_schema", schema: EPISODE_SCHEMA } },
    system,
    messages: [{ role: "user", content: prompt }],
  })

  return JSON.parse(textOf(message)) as EpisodeAnalysis
}

const TAKEAWAYS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    topTakeaways: {
      type: "array",
      description: "The few things worth knowing from the whole day's episodes.",
      items: { type: "string" },
    },
  },
  required: ["topTakeaways"],
} as const

/** Synthesize the day's episodes into a short list of cross-cutting takeaways. */
export async function synthesizeDay(
  episodes: Array<{ podcastName: string; title: string; summary: string }>,
  profile: BusinessProfile,
): Promise<string[]> {
  if (episodes.length === 0) return []

  const digest = episodes
    .map((e, i) => `${i + 1}. [${e.podcastName}] ${e.title}\n   ${e.summary}`)
    .join("\n")

  const prompt = [
    "Here are today's podcast episode summaries.",
    "",
    "== The reader's business ==",
    businessContext(profile),
    "",
    "== Today's episodes ==",
    digest,
    "",
    "Give 3–5 cross-cutting takeaways for the day, prioritizing what's most " +
      "relevant to the business. Each takeaway should stand on its own.",
  ].join("\n")

  const message = await getClient().messages.create({
    model: MODEL,
    max_tokens: 2048,
    thinking: { type: "adaptive" },
    output_config: { format: { type: "json_schema", schema: TAKEAWAYS_SCHEMA } },
    messages: [{ role: "user", content: prompt }],
  })

  const parsed = JSON.parse(textOf(message)) as { topTakeaways: string[] }
  return parsed.topTakeaways
}
