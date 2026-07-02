import Link from "next/link"
import { ArrowLeft, Headphones } from "lucide-react"

import { BUSINESS_PROFILE, FOLLOWED_PODCASTS, LOOKBACK_DAYS } from "@/lib/podcasts/config"
import { hasAnthropicKey } from "@/lib/podcasts/anthropic"
import { hasPodscanKey } from "@/lib/podcasts/podscan"

export const dynamic = "force-dynamic"

function StatusDot({ ok }: { ok: boolean }) {
  return (
    <span
      className={`h-2 w-2 flex-shrink-0 rounded-full ${ok ? "bg-green-500" : "bg-muted-foreground/40"}`}
    />
  )
}

export default async function PodcastSettingsPage() {
  const podscanReady = hasPodscanKey()
  const anthropicReady = hasAnthropicKey()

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

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-muted-foreground" />
            <h1 className="text-2xl font-semibold tracking-tight">Podcast settings</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            These values live in{" "}
            <code className="font-mono text-xs">src/lib/podcasts/config.ts</code>. Edit that file to
            change what you follow and how relevance is judged.
          </p>
        </div>

        {/* Connection status */}
        <section className="flex flex-col gap-3">
          <h2 className="font-semibold">Connections</h2>
          <div className="flex flex-col divide-y rounded-xl border">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <StatusDot ok={podscanReady} />
                <span className="text-sm font-medium">Podscan (transcripts)</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {podscanReady ? "Connected" : "Set PODSCAN_API_KEY"}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <StatusDot ok={anthropicReady} />
                <span className="text-sm font-medium">Claude (summaries)</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {anthropicReady ? "Connected" : "Set ANTHROPIC_API_KEY"}
              </span>
            </div>
          </div>
          {(!podscanReady || !anthropicReady) && (
            <p className="text-sm text-muted-foreground">
              Copy <code className="font-mono text-xs">.env.example</code> to{" "}
              <code className="font-mono text-xs">.env.local</code> and add your keys. Until both are
              set, the digest shows bundled sample data.
            </p>
          )}
        </section>

        {/* Followed podcasts */}
        <section className="flex flex-col gap-3">
          <h2 className="font-semibold">Following {FOLLOWED_PODCASTS.length} podcasts</h2>
          <div className="flex flex-col divide-y rounded-xl border">
            {FOLLOWED_PODCASTS.map((p) => (
              <div key={p.name} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-medium">{p.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{p.id ?? "resolve by name"}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Business profile */}
        <section className="flex flex-col gap-3">
          <h2 className="font-semibold">Business profile</h2>
          <div className="flex flex-col gap-3 rounded-xl border p-4">
            <div>
              <div className="text-xs font-medium text-muted-foreground">Name</div>
              <div className="text-sm">{BUSINESS_PROFILE.name}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-muted-foreground">Description</div>
              <div className="text-sm leading-relaxed">{BUSINESS_PROFILE.description}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-muted-foreground">Interests</div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {BUSINESS_PROFILE.interests.map((i) => (
                  <span key={i} className="rounded-full bg-accent px-2.5 py-0.5 text-xs text-foreground">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Running it */}
        <section className="flex flex-col gap-3">
          <h2 className="font-semibold">Running the daily refresh</h2>
          <p className="text-sm text-muted-foreground">
            The pipeline looks back {LOOKBACK_DAYS} day{LOOKBACK_DAYS === 1 ? "" : "s"} for new
            episodes on each run. Trigger it manually, or point a scheduler at the endpoint once a day:
          </p>
          <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 text-xs">
            <code>curl -X POST http://localhost:3000/api/podcasts/refresh</code>
          </pre>
          <p className="text-sm text-muted-foreground">
            For automatic daily runs, deploy and use a scheduler (a Vercel Cron config is included in{" "}
            <code className="font-mono text-xs">vercel.json</code>). Protect the endpoint by setting{" "}
            <code className="font-mono text-xs">CRON_SECRET</code>.
          </p>
        </section>
      </div>
    </div>
  )
}
