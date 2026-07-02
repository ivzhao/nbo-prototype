import type { DailyDigest } from "./types"

// ── Bundled sample data ─────────────────────────────────────────────────────
// Shown when no real digests have been generated yet (e.g. before API keys are
// configured), so the UI is never empty. Real runs write to data/podcast-digests/
// and take precedence over this.

export const SAMPLE_DIGESTS: DailyDigest[] = [
  {
    date: "2026-07-01",
    generatedAt: "2026-07-01T11:00:00.000Z",
    businessName: "Your Business",
    episodeCount: 3,
    isSample: true,
    topTakeaways: [
      "Usage-based pricing is becoming table stakes for AI products — two of today's guests said flat per-seat pricing is now a competitive liability when usage varies 10x across accounts.",
      "The moat conversation has shifted from models to distribution and proprietary workflow data; assume your model layer is commoditized within 12 months.",
      "Developer adoption still starts bottom-up, but budget increasingly sits with a central 'AI platform' team — worth mapping that buyer explicitly in GTM.",
    ],
    episodes: [
      {
        episodeId: "sample-lennys-001",
        podcastId: "sample-lennys",
        podcastName: "Lenny's Podcast",
        title: "Pricing AI products: what's actually working in 2026",
        postedAt: "2026-07-01T06:00:00.000Z",
        episodeUrl: "https://www.lennyspodcast.com/",
        summary:
          "A pricing operator walks through how AI-native companies are moving from per-seat to hybrid usage-based models, why margins force the change, and how to communicate it without spooking buyers.",
        keyPoints: [
          "Per-seat pricing breaks down when a single power user drives most of the cost.",
          "Hybrid models (a platform fee plus metered usage) reduce churn vs. pure usage.",
          "Publishing a transparent usage calculator increased close rates in their data.",
        ],
        businessRelevance: {
          relevant: true,
          score: 88,
          reasons: [
            "Directly relevant to SaaS pricing and packaging, a stated interest.",
            "Gives a concrete migration path from per-seat to hybrid pricing.",
          ],
          highlights: [
            {
              quote:
                "The moment your heaviest account costs you more than they pay, per-seat is a bug, not a plan.",
              whyItMatters:
                "If your AI features have variable inference cost, per-seat pricing can quietly turn your best customers into your least profitable ones.",
            },
            {
              quote:
                "We shipped a usage calculator before we shipped the new pricing page, and it did more for trust than any sales call.",
              whyItMatters:
                "A self-serve calculator is a low-cost way to de-risk a pricing change for technical buyers — cheap to build, high leverage.",
            },
          ],
        },
      },
      {
        episodeId: "sample-acquired-001",
        podcastId: "sample-acquired",
        podcastName: "Acquired",
        title: "The commoditization of foundation models",
        postedAt: "2026-07-01T05:00:00.000Z",
        episodeUrl: "https://www.acquired.fm/",
        summary:
          "A deep dive on how quickly frontier model capability is diffusing across providers, and why durable advantage is migrating to distribution, data, and workflow lock-in.",
        keyPoints: [
          "Capability gaps between top labs are narrowing on most everyday tasks.",
          "Switching costs now come from workflow integration, not raw model quality.",
          "Proprietary data pipelines are the most defensible asset most startups have.",
        ],
        businessRelevance: {
          relevant: true,
          score: 79,
          reasons: [
            "Speaks directly to competitive moves by major AI labs and where moats live.",
            "Reinforces investing in workflow depth over model differentiation.",
          ],
          highlights: [
            {
              quote:
                "Nobody switches away from a tool their whole team already lives in, even if a smarter model launches next week.",
              whyItMatters:
                "Argues for prioritizing workflow depth and stickiness over chasing the latest model — a strategic bet you can act on this quarter.",
            },
          ],
        },
      },
      {
        episodeId: "sample-20vc-001",
        podcastId: "sample-20vc",
        podcastName: "The Twenty Minute VC (20VC)",
        title: "Selling to the new central AI platform buyer",
        postedAt: "2026-07-01T04:00:00.000Z",
        episodeUrl: "https://www.thetwentyminutevc.com/",
        summary:
          "An enterprise sales leader explains how AI budget is consolidating under a central platform team, and how bottom-up tools now need a top-down motion to expand.",
        keyPoints: [
          "Bottom-up adoption still wins the first foothold inside an account.",
          "Expansion now requires selling to a central AI/platform function.",
          "Security and governance reviews are the most common expansion blocker.",
        ],
        businessRelevance: {
          relevant: true,
          score: 72,
          reasons: [
            "Maps directly to go-to-market for technical products, a stated interest.",
            "Names the specific buyer to add to your GTM motion.",
          ],
          highlights: [
            {
              quote:
                "The developer brings you in. The platform team decides whether you get to stay.",
              whyItMatters:
                "A reminder to build a top-down expansion motion and governance story alongside your bottom-up developer adoption.",
            },
          ],
        },
      },
    ],
  },
]
