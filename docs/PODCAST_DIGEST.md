# Podcast Digest

A daily briefing from the podcasts you follow. Every day it fetches new episodes,
summarizes each one with Claude, and highlights the parts relevant to your
business — so you get the signal without listening to hours of audio.

## How it works

```
Podscan API ──▶ transcripts ──▶ Claude (summarize + judge relevance) ──▶ daily digest ──▶ /podcasts
     ▲                                                                          ▲
 podcasts you follow                                                     stored per day as JSON
```

1. **Fetch** — for each followed podcast, pull episodes published in the lookback
   window (default: the last day) along with their transcripts, from Podscan.
2. **Summarize** — Claude writes a short summary and key points for each episode.
3. **Judge relevance** — Claude scores how relevant the episode is to your
   business and pulls out the specific moments (quotes) worth your attention.
4. **Synthesize** — Claude produces a few cross-cutting takeaways for the day.
5. **Store & show** — the day's digest is saved and rendered at `/podcasts`.

## Setup

1. **Add your keys.** Copy `.env.example` to `.env.local` and fill in:
   - `PODSCAN_API_KEY` — from https://podscan.fm
   - `ANTHROPIC_API_KEY` — from https://console.anthropic.com

   Until both are set, the app shows bundled **sample data** so you can see the UI.

2. **Configure what you follow.** Edit `src/lib/podcasts/config.ts`:
   - `FOLLOWED_PODCASTS` — the shows you want summarized. Give a `name` (looked up
     on Podscan) or a specific Podscan `id`.
   - `BUSINESS_PROFILE` — your business name, what it does, and the topics you
     care about. This is what relevance is judged against.
   - `LOOKBACK_DAYS` — how far back each run looks (1 for a daily cron).

3. **Pick a model (optional).** Defaults to `claude-opus-4-8` (most capable). For
   a cheaper daily run over many long transcripts, set
   `ANTHROPIC_MODEL=claude-sonnet-5`.

## Running the daily refresh

The pipeline is exposed as an endpoint. Trigger it manually:

```bash
curl -X POST http://localhost:3000/api/podcasts/refresh
```

**Automatic daily runs.** `vercel.json` includes a Vercel Cron entry that calls
`/api/podcasts/refresh` once a day. On any other host, point an external
scheduler (cron, GitHub Actions, etc.) at the same URL. Protect the endpoint by
setting `CRON_SECRET` — callers must then send `Authorization: Bearer <secret>`
(Vercel Cron sends this automatically).

## Storage note

Digests are written as one JSON file per day under `data/podcast-digests/`. This
is fine for local development and self-hosted deployments. **Serverless hosts
(e.g. Vercel) have a read-only filesystem**, so writes there won't persist
between invocations — swap `src/lib/podcasts/store.ts` for a database or object
store (S3, a KV store, etc.) before relying on it in production.

## Files

| File | Purpose |
| --- | --- |
| `src/lib/podcasts/config.ts` | The podcasts you follow + your business profile |
| `src/lib/podcasts/podscan.ts` | Podscan API client (fetch episodes + transcripts) |
| `src/lib/podcasts/anthropic.ts` | Claude summarization + relevance (structured outputs) |
| `src/lib/podcasts/pipeline.ts` | Orchestrates fetch → summarize → store |
| `src/lib/podcasts/store.ts` | Reads/writes daily digests (with sample fallback) |
| `src/app/api/podcasts/refresh/route.ts` | The endpoint a scheduler calls daily |
| `src/app/podcasts/*` | The digest, episode detail, and settings pages |
