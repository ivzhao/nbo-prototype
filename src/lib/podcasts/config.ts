import type { BusinessProfile, FollowedPodcast } from "./types"

// ── User configuration ──────────────────────────────────────────────────────
// Edit this file to control which podcasts are followed and to describe your
// business. The daily pipeline reads these values on every run.
//
// You can find a podcast's `id` by searching Podscan, or leave it out and the
// pipeline will resolve it from `name`. Providing the id is faster and avoids
// ambiguity when several shows share a name.

export const FOLLOWED_PODCASTS: FollowedPodcast[] = [
  { name: "Lenny's Podcast" },
  { name: "Acquired" },
  { name: "The Twenty Minute VC (20VC)" },
  { name: "a16z Podcast" },
]

export const BUSINESS_PROFILE: BusinessProfile = {
  name: "Your Business",
  description:
    "A B2B SaaS company building AI-powered productivity tools for product and " +
    "engineering teams. We care about go-to-market strategy, pricing, developer " +
    "adoption, and how AI is reshaping software workflows.",
  interests: [
    "AI product strategy",
    "developer tools and adoption",
    "SaaS pricing and packaging",
    "go-to-market for technical products",
    "competitive moves by major AI labs",
  ],
}

// How many days back to look for new episodes on each run. A daily cron uses 1.
export const LOOKBACK_DAYS = 1
