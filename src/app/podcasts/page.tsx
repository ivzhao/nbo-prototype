import Link from "next/link"
import { ArrowUpRight, Headphones, Settings2, Sparkles } from "lucide-react"

import { listDigests } from "@/lib/podcasts/store"
import type { EpisodeSummary } from "@/lib/podcasts/types"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

function formatDay(date: string): string {
  // date is YYYY-MM-DD; render in a stable, locale-independent way.
  const d = new Date(`${date}T12:00:00Z`)
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

function RelevanceBadge({ score, relevant }: { score: number; relevant: boolean }) {
  const tone = !relevant
    ? "bg-muted text-muted-foreground"
    : score >= 80
      ? "bg-green-100 text-green-700"
      : score >= 60
        ? "bg-blue-100 text-blue-700"
        : "bg-amber-100 text-amber-700"
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium tabular-nums", tone)}>
      {relevant ? `${score}% relevant` : "Not relevant"}
    </span>
  )
}

function EpisodeCard({ episode }: { episode: EpisodeSummary }) {
  const { businessRelevance: rel } = episode
  return (
    <Link
      href={`/podcasts/episode/${episode.episodeId}`}
      className="group flex flex-col gap-2 rounded-xl border bg-background p-4 transition-colors hover:border-blue-200 hover:bg-accent/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-medium text-muted-foreground">{episode.podcastName}</span>
          <span className="font-medium leading-snug text-foreground">{episode.title}</span>
        </div>
        <RelevanceBadge score={rel.score} relevant={rel.relevant} />
      </div>
      <p className="text-sm text-muted-foreground">{episode.summary}</p>
      {rel.relevant && rel.highlights.length > 0 && (
        <div className="mt-1 flex items-center gap-1.5 text-xs text-blue-600">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {rel.highlights.length} relevant moment{rel.highlights.length > 1 ? "s" : ""} for your business
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      )}
    </Link>
  )
}

export default async function PodcastsPage() {
  const digests = await listDigests()
  const showingSample = digests.length > 0 && digests.every((d) => d.isSample)

  return (
    <div className="h-full overflow-y-auto px-8 pt-16 pb-8">
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Headphones className="h-5 w-5 text-muted-foreground" />
              <h1 className="text-2xl font-semibold tracking-tight">Podcast Digest</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Daily summaries from the shows you follow, with the parts relevant to your business surfaced.
            </p>
          </div>
          <Link
            href="/podcasts/settings"
            className="flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Settings2 className="h-4 w-4" />
            Configure
          </Link>
        </div>

        {showingSample && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Showing sample data. Add <code className="font-mono text-xs">PODSCAN_API_KEY</code> and{" "}
            <code className="font-mono text-xs">ANTHROPIC_API_KEY</code>, then trigger a refresh, to see
            real episodes. See{" "}
            <Link href="/podcasts/settings" className="font-medium underline">
              Configure
            </Link>
            .
          </div>
        )}

        {digests.length === 0 ? (
          <div className="rounded-xl border border-dashed py-16 text-center text-sm text-muted-foreground">
            No digests yet. Configure your podcasts and run a refresh to get started.
          </div>
        ) : (
          digests.map((digest) => (
            <section key={digest.date} className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between border-b pb-2">
                <h2 className="text-lg font-semibold">{formatDay(digest.date)}</h2>
                <span className="text-sm text-muted-foreground">
                  {digest.episodeCount} episode{digest.episodeCount === 1 ? "" : "s"}
                </span>
              </div>

              {digest.topTakeaways.length > 0 && (
                <div className="flex flex-col gap-2 rounded-xl border bg-blue-50/50 p-4">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-blue-700">
                    <Sparkles className="h-4 w-4" />
                    Today&apos;s takeaways
                  </div>
                  <ul className="flex flex-col gap-2">
                    {digest.topTakeaways.map((t, i) => (
                      <li key={i} className="flex gap-2 text-sm text-foreground">
                        <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-3">
                {digest.episodes.map((ep) => (
                  <EpisodeCard key={ep.episodeId} episode={ep} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
