"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { people } from "@/components/people/mock-data"
import { personDetails } from "@/components/people/detail-data"
import { cn } from "@/lib/utils"

const seniorityColor: Record<string, string> = {
  "C-Suite": "text-violet-600",
  "VP": "text-blue-600",
  "Director": "text-emerald-600",
  "Manager": "text-orange-500",
  "IC": "text-gray-500",
}

const roleColor: Record<string, string> = {
  Admin: "bg-violet-100 text-violet-700",
  Member: "bg-blue-100 text-blue-700",
  Guest: "bg-gray-100 text-gray-600",
}

function PropertyRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 py-1.5">
      <span className="w-[80px] flex-shrink-0 text-[11px] leading-relaxed text-muted-foreground/60">{label}</span>
      <div className="min-w-0 flex-1 text-xs font-medium text-foreground">{children}</div>
    </div>
  )
}

function formatSavedTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

export default function PersonDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  const person = people.find((p) => p.id === id)
  const detail = personDetails[id]

  const [email, setEmail] = useState(detail?.email ?? "")
  const [phone, setPhone] = useState(detail?.phone ?? "")
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    setEmail(detail?.email ?? "")
    setPhone(detail?.phone ?? "")
    setHasChanges(false)
    setLastSaved(null)
  }, [id, detail?.email, detail?.phone])

  function handleSave() {
    setHasChanges(false)
    setLastSaved(new Date())
  }

  function handleChange(setter: (v: string) => void, value: string) {
    setter(value)
    setHasChanges(true)
  }

  const accountSlug = person?.account.toLowerCase().replace(/\s+/g, "-")

  return (
    <div className="flex h-full">
      {/* Content column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Spacer to match account layout tab bar height */}
        <div className="h-[48px] flex-shrink-0 border-b" />

        {/* Scrollable page content */}
        <div className="flex-1 overflow-y-auto px-8 pt-6 pb-8">
          {children}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex w-[360px] flex-shrink-0 flex-col border-l" style={{ backgroundColor: "#f9f8f7" }}>
        {/* Blank spacer */}
        <div className="h-[48px] flex-shrink-0 border-b" style={{ backgroundColor: "#f9f8f7" }} />

        {/* Scrollable content */}
        {person ? (
          <>
            <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-6 pb-4">
              <p className="text-sm font-semibold text-foreground">Contact details</p>
              <Separator className="mt-2 mb-0" />

              <div className="flex flex-col divide-y divide-border/40">
                <PropertyRow label="Email">
                  <input
                    value={email}
                    onChange={(e) => handleChange(setEmail, e.target.value)}
                    className="-mx-1 w-full rounded bg-transparent px-1 text-xs font-medium text-foreground focus:bg-accent focus:outline-none hover:bg-accent/50"
                  />
                </PropertyRow>
                <PropertyRow label="Phone">
                  <input
                    value={phone}
                    onChange={(e) => handleChange(setPhone, e.target.value)}
                    placeholder="Add phone..."
                    className="-mx-1 w-full rounded bg-transparent px-1 text-xs font-medium text-foreground placeholder:text-muted-foreground/50 focus:bg-accent focus:outline-none hover:bg-accent/50"
                  />
                </PropertyRow>
                <PropertyRow label="Account">
                  <Link
                    href={`/accounts/${accountSlug}`}
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${person.accountDomain}&size=32`}
                      alt=""
                      className="h-3.5 w-3.5 rounded"
                    />
                    {person.account}
                  </Link>
                </PropertyRow>
                <PropertyRow label="Seniority">
                  <span className={cn("font-medium", seniorityColor[person.seniority ?? ""] ?? "text-muted-foreground")}>
                    {person.seniority ?? "—"}
                  </span>
                </PropertyRow>
                <PropertyRow label="Department">
                  {detail?.department ?? "—"}
                </PropertyRow>
                <PropertyRow label="Manager">
                  {detail?.manager ?? "—"}
                </PropertyRow>
                <PropertyRow label="Activity">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        person.activityStatus === "Active" && "bg-emerald-500",
                        person.activityStatus === "Slipping" && "bg-amber-500",
                        person.activityStatus === "Churned" && "bg-red-500"
                      )}
                    />
                    {person.activityStatus}
                  </span>
                </PropertyRow>
              </div>

              {detail?.events && detail.events.length > 0 && (
                <>
                  <div className="mt-4 mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold text-foreground">Recent activity</p>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground">
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                  <Separator className="mb-0" />
                  <div className="flex flex-col divide-y divide-border/60">
                    {detail.events.slice(0, 4).map((event, i) => (
                      <div key={i} className="flex flex-col gap-0.5 py-2">
                        <span className="text-xs font-medium text-foreground">{event.label}</span>
                        <span className="text-xs text-muted-foreground">{event.workspace} · {event.time}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {detail?.workspaces && detail.workspaces.length > 0 && (
                <>
                  <div className="mt-4 mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold text-foreground">Workspaces</p>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground">
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                  <Separator className="mb-0" />
                  <div className="flex flex-col divide-y divide-border/60">
                    {detail.workspaces.slice(0, 4).map((ws) => (
                      <div key={ws.name} className="flex items-center justify-between py-2">
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate text-xs font-medium text-foreground">{ws.name}</span>
                          <span className="text-xs text-muted-foreground">Last active {ws.lastActive}</span>
                        </div>
                        <Badge className={cn("ml-2 flex-shrink-0 px-1.5 py-0 text-[10px] font-semibold", roleColor[ws.role])}>
                          {ws.role}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {detail?.meetings && detail.meetings.length > 0 && (
                <>
                  <div className="mt-4 mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold text-foreground">Meetings</p>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground">
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                  <Separator className="mb-0" />
                  <div className="flex flex-col divide-y divide-border/60">
                    {detail.meetings.map((meeting, i) => (
                      <div key={i} className="flex items-start gap-2 py-2">
                        <div
                          className={cn(
                            "mt-1 h-2 w-2 flex-shrink-0 rounded-full",
                            meeting.upcoming ? "bg-emerald-500" : "bg-border"
                          )}
                        />
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate text-xs font-medium text-foreground">{meeting.title}</span>
                          <span className="text-xs text-muted-foreground">{meeting.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Sticky footer */}
            <div className="flex flex-shrink-0 items-center justify-end border-t px-5 py-3">
              {lastSaved && (
                <span className="text-xs text-muted-foreground">
                  Saved at {formatSavedTime(lastSaved)}
                </span>
              )}
              {hasChanges && (
                <Button size="sm" className="h-7 px-3 text-xs" onClick={handleSave}>
                  Save changes
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="px-5 py-6 text-xs text-muted-foreground">No contact data.</div>
        )}
      </div>
    </div>
  )
}
