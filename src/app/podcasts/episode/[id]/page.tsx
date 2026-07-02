import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react"

import { getEpisode } from "@/lib/podcasts/store"

export const dynamic = "force-dynamic"

function formatDateTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

export default async function EpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const found = await getEpisode(id)
  if (!found) notFound()

  const { episode } = found
  const rel = episode.businessRelevance

  return (
    <div className="h-full overflow-y-auto px-8 pt-16 pb-16">
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <Link
          href="/podcasts"
          className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to digest
        </Link>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-muted-foreground">{episode.podcastName}</span>
          <h1 className="text-2xl font-semibold leading-tight tracking-tight">{episode.title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>{formatDateTime(episode.postedAt)}</span>
            {episode.episodeUrl && (
              <a
                href={episode.episodeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-blue-600 hover:underline"
              >
                Open episode <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Business relevance */}
        <section
          className={
            rel.relevant
              ? "flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-5"
              : "flex flex-col gap-3 rounded-xl border bg-muted/40 p-5"
          }
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-medium text-foreground">
              <Sparkles className="h-4 w-4 text-blue-600" />
              Relevance to your business
            </div>
            <span className="text-sm font-medium tabular-nums text-muted-foreground">
              {rel.relevant ? `${rel.score}%` : "Not relevant"}
            </span>
          </div>

          {rel.reasons.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {rel.reasons.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          )}

          {rel.highlights.length > 0 && (
            <div className="flex flex-col gap-3 pt-1">
              {rel.highlights.map((h, i) => (
                <div key={i} className="flex flex-col gap-1.5 border-l-2 border-blue-300 pl-3">
                  <p className="text-sm italic text-foreground">&ldquo;{h.quote}&rdquo;</p>
                  <p className="text-sm text-muted-foreground">{h.whyItMatters}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Summary */}
        <section className="flex flex-col gap-2">
          <h2 className="font-semibold">Summary</h2>
          <p className="text-sm leading-relaxed text-foreground">{episode.summary}</p>
        </section>

        {/* Key points */}
        {episode.keyPoints.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="font-semibold">Key points</h2>
            <ul className="flex flex-col gap-2">
              {episode.keyPoints.map((k, i) => (
                <li key={i} className="flex gap-2 text-sm text-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/40" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
