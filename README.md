# NBO Prototype

A sales rep dashboard prototype for Notion's Next Best Actions engine. Helps reps prioritize accounts, view AI-recommended actions, and manage outreach strategies. All data is mocked.

## Podcast Digest

This repo also includes a **Podcast Digest** tool at `/podcasts`: it pulls transcripts from the podcasts you follow, summarizes each new episode with Claude, and surfaces the parts relevant to your business — automatically, once a day.

- Define the shows you follow and describe your business in `src/lib/podcasts/config.ts`.
- Transcripts come from [Podscan](https://podscan.fm); summaries and relevance are generated with the Anthropic API.
- Runs on a schedule via `/api/podcasts/refresh` (a daily Vercel Cron is preconfigured in `vercel.json`).

See **[docs/PODCAST_DIGEST.md](docs/PODCAST_DIGEST.md)** for setup and how it works. Without API keys the UI shows bundled sample data so you can explore it immediately.
