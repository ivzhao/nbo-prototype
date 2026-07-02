import { promises as fs } from "fs"
import path from "path"

import type { DailyDigest } from "./types"
import { SAMPLE_DIGESTS } from "./sample"

// ── Digest store ────────────────────────────────────────────────────────────
// Digests are persisted as one JSON file per day under data/podcast-digests/.
// This is intentionally simple for a prototype. Note: serverless hosts (e.g.
// Vercel) have a read-only filesystem outside /tmp, so on those platforms the
// pipeline's writes won't persist between invocations — swap this module for a
// database or object store (S3, KV) when you deploy. Reads fall back to bundled
// sample data so the UI always has something to show.

// Override with PODCAST_DATA_DIR (used by tests to stay hermetic).
function dataDir(): string {
  return process.env.PODCAST_DATA_DIR ?? path.join(process.cwd(), "data", "podcast-digests")
}

async function ensureDir(): Promise<void> {
  await fs.mkdir(dataDir(), { recursive: true })
}

export async function saveDigest(digest: DailyDigest): Promise<void> {
  await ensureDir()
  const file = path.join(dataDir(), `${digest.date}.json`)
  await fs.writeFile(file, JSON.stringify(digest, null, 2), "utf8")
}

async function readStoredDigests(): Promise<DailyDigest[]> {
  let files: string[]
  try {
    files = await fs.readdir(dataDir())
  } catch {
    return []
  }
  const digests: DailyDigest[] = []
  for (const name of files) {
    if (!name.endsWith(".json")) continue
    try {
      const raw = await fs.readFile(path.join(dataDir(), name), "utf8")
      digests.push(JSON.parse(raw) as DailyDigest)
    } catch {
      // skip unreadable/corrupt files
    }
  }
  return digests
}

/** All digests, newest day first. Falls back to sample data when none exist. */
export async function listDigests(): Promise<DailyDigest[]> {
  const stored = await readStoredDigests()
  const digests = stored.length > 0 ? stored : SAMPLE_DIGESTS
  return [...digests].sort((a, b) => b.date.localeCompare(a.date))
}

export async function getDigest(date: string): Promise<DailyDigest | undefined> {
  const all = await listDigests()
  return all.find((d) => d.date === date)
}

export async function getEpisode(episodeId: string) {
  const all = await listDigests()
  for (const digest of all) {
    const episode = digest.episodes.find((e) => e.episodeId === episodeId)
    if (episode) return { episode, digest }
  }
  return undefined
}
