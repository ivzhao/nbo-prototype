import { NextResponse } from "next/server"

import { runDailyRefresh } from "@/lib/podcasts/pipeline"

// ── Daily refresh endpoint ──────────────────────────────────────────────────
// Trigger the fetch → summarize → store pipeline. Point a scheduler at this
// once a day (see vercel.json for a Vercel Cron example, or curl it from any
// external cron).
//
// Protect it with CRON_SECRET: when set, callers must send
//   Authorization: Bearer <CRON_SECRET>
// Vercel Cron sends this header automatically. When CRON_SECRET is unset the
// endpoint is open — fine for local dev, not for a public deployment.

export const dynamic = "force-dynamic"
export const maxDuration = 300 // allow long summarization runs (seconds)

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return true
  return request.headers.get("authorization") === `Bearer ${secret}`
}

async function handle(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    const result = await runDailyRefresh()
    return NextResponse.json(result, { status: result.ok ? 200 : 400 })
  } catch (err) {
    console.error("Refresh failed:", err)
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 },
    )
  }
}

export const GET = handle
export const POST = handle
