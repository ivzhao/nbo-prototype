"use client"

import { useState } from "react"
import { ArrowUp, CalendarDays, ChevronLeft, ChevronRight, Clock, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// ── Helpers ───────────────────────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  return "Good evening"
}

// ── Mock data ─────────────────────────────────────────────────────────────────
const meetings = [
  { title: "Anthropic — QBR Prep",            time: "9:00 – 9:30 AM",   past: true,  active: false },
  { title: "Vercel — Expansion Discovery",     time: "10:30 – 11:00 AM", past: true,  active: false },
  { title: "Linear — Champion Sync",           time: "1:00 – 1:30 PM",   past: false, active: true  },
  { title: "Cursor — New Business Demo",       time: "3:00 – 4:00 PM",   past: false, active: false },
  { title: "NBO Strategy Sync (2x/week)",      time: "4:30 – 5:00 PM",   past: false, active: false },
]

const suggestedPrompts = [
  { label: "Prep for next meeting", icon: <CalendarDays className="h-3.5 w-3.5" /> },
  { label: "Top accounts today",    icon: <Clock className="h-3.5 w-3.5" /> },
  { label: "Draft outreach for Anthropic", icon: null },
]

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [message, setMessage] = useState("")

  const today = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })

  return (
    <div className="h-full overflow-y-auto px-8 pt-16 pb-8"><div className="mx-auto flex max-w-2xl flex-col gap-10">

      {/* Chat input */}
      <div className="flex flex-col gap-3">
        {/* Greeting */}
        <h1 className="text-3xl font-semibold tracking-tight">
          {getGreeting()}, Henry.
        </h1>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Recent chat · Vercel expansion strategy</span>
        </div>
        <div className="rounded-xl border bg-background shadow-sm focus-within:ring-2 focus-within:ring-blue-200 transition-shadow">
          <Textarea
            placeholder="Ask anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-[100px] resize-none border-0 bg-transparent text-sm shadow-none focus-visible:ring-0"
          />
          <div className="flex items-center justify-end gap-2 px-3 pb-3">
            <span className="text-xs text-muted-foreground">Auto</span>
            <Button
              size="icon"
              className="h-7 w-7 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Suggested prompts */}
        <div className="flex flex-wrap justify-center gap-2">
          {suggestedPrompts.map((p) => (
            <button
              key={p.label}
              className="flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {p.icon}
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Meetings */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Meetings</span>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">{today}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex flex-col divide-y">
          {meetings.map((m, i) => (
            <div key={i} className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "h-2 w-2 flex-shrink-0 rounded-full",
                  m.past   ? "bg-muted-foreground/25" :
                  m.active ? "bg-green-400" :
                             "bg-blue-300"
                )} />
                <span className={cn(
                  "text-sm",
                  m.past && "text-muted-foreground/50 line-through"
                )}>
                  {m.title}
                </span>
              </div>
              <span className={cn(
                "text-sm tabular-nums",
                m.past ? "text-muted-foreground/40" : "text-muted-foreground"
              )}>
                {m.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tasks */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold">Tasks</span>
            <span className="text-sm text-muted-foreground">0</span>
          </div>
          <Button variant="ghost" size="sm" className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground">
            View all
          </Button>
        </div>
        <div className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="text-sm font-medium text-foreground">Stay on top of your accounts</p>
          <p className="text-sm text-muted-foreground">Create tasks to track next steps for your deals</p>
          <Button variant="outline" size="sm" className="mt-2 gap-1.5">
            <Plus className="h-4 w-4" />
            New task
          </Button>
        </div>
      </div>

    </div></div>
  )
}
