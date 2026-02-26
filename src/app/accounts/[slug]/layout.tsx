"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRight,
  Briefcase,
  LayoutGrid,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { accounts } from "@/components/accounts/mock-data"
import { workspaces } from "@/components/workspaces/mock-data"
import { accountDetails } from "@/components/accounts/detail-data"
import { cn, readinessBadgeClass } from "@/lib/utils"

const segmentColor: Record<string, string> = {
  Enterprise:   "text-violet-600",
  "Mid-Market": "text-blue-600",
  Commercial:   "text-emerald-600",
  SMB:          "text-orange-500",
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

export default function AccountDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const pathname = usePathname()

  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const detail = accountDetails[slug]
  const accountWorkspaces = workspaces.filter((w) => w.account === slug)
  const topWorkspaces = accountWorkspaces.slice(0, 3)

  const [owner, setOwner] = useState(detail?.owner ?? "")
  const [industry, setIndustry] = useState(detail?.industry ?? "")
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    setOwner(detail?.owner ?? "")
    setIndustry(detail?.industry ?? "")
    setHasChanges(false)
    setLastSaved(null)
  }, [slug])

  function handleSave() {
    setHasChanges(false)
    setLastSaved(new Date())
  }

  function handleChange(setter: (v: string) => void, value: string) {
    setter(value)
    setHasChanges(true)
  }

  const tabs = [
    { label: "Workspaces",    href: `/accounts/${slug}/workspaces`,   icon: <LayoutGrid className="h-3.5 w-3.5" /> },
    { label: "People",        href: `/accounts/${slug}/people`,        icon: <Users className="h-3.5 w-3.5" /> },
    { label: "Opportunities", href: `/accounts/${slug}/opportunities`, icon: <Briefcase className="h-3.5 w-3.5" /> },
  ]

  const isOverview = pathname === `/accounts/${slug}`

  function isActive(href: string) {
    if (href === `/accounts/${slug}`) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <div className="flex h-full">

      {/* Content column */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Tab bar */}
        <div className="flex h-[48px] flex-shrink-0 items-center gap-1 border-b px-8">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                isActive(tab.href)
                  ? "border border-border bg-background font-medium text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {tab.icon}
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Scrollable page content */}
        <div className="flex-1 overflow-y-auto px-8 pt-6 pb-8">
          {children}
        </div>
      </div>

      {/* Right panel — only on Overview tab */}
      {isOverview && <div className="flex w-[360px] flex-shrink-0 flex-col border-l" style={{ backgroundColor: "#f9f8f7" }}>

        {/* Blank spacer — aligns with tab bar */}
        <div className="h-[48px] flex-shrink-0 border-b" style={{ backgroundColor: "#f9f8f7" }} />

        {/* Scrollable content — pt-6 aligns "Account Details" with breadcrumb */}
        {account ? (
          <>
          <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-6 pb-4">

            <p className="text-sm font-semibold text-foreground">Account details</p>
            <Separator className="mt-2 mb-0" />

            <div className="flex flex-col divide-y divide-border/40">
              <PropertyRow label="Owner">
                <input
                  value={owner}
                  onChange={(e) => handleChange(setOwner, e.target.value)}
                  className="-mx-1 w-full rounded bg-transparent px-1 text-xs font-medium text-foreground focus:bg-accent focus:outline-none hover:bg-accent/50"
                />
              </PropertyRow>
              <PropertyRow label="Industry">
                <input
                  value={industry}
                  onChange={(e) => handleChange(setIndustry, e.target.value)}
                  className="-mx-1 w-full rounded bg-transparent px-1 text-xs font-medium text-foreground focus:bg-accent focus:outline-none hover:bg-accent/50"
                />
              </PropertyRow>
              <PropertyRow label="Segment">
                <span className={`font-medium ${segmentColor[account.segment]}`}>{account.segment}</span>
                <span className="ml-1.5 text-muted-foreground">· {account.users} users</span>
              </PropertyRow>
              <PropertyRow label="ARR">
                {account.arr}
              </PropertyRow>
              <PropertyRow label="Location">
                {account.location}
              </PropertyRow>
              <PropertyRow label="Last Event">
                {account.lastEvent.split(" · ")[0]}
                <span className="ml-1 font-normal text-muted-foreground/70">· {account.lastEvent.split(" · ")[1]}</span>
              </PropertyRow>
            </div>

            {detail?.events && detail.events.length > 0 && (
              <>
                <div className="mt-4 mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground">Recent events</p>
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" asChild>
                    <Link href={`/accounts/${slug}`}>
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
                <Separator className="mb-0" />
                <div className="flex flex-col divide-y divide-border/60">
                  {detail.events.slice(0, 3).map((event, i) => (
                    <div key={i} className="flex flex-col gap-0.5 py-2">
                      <span className="text-xs font-medium text-foreground">{event.label}</span>
                      <span className="text-xs text-muted-foreground">{event.workspace} · {event.time}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="mt-4 mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground">Workspaces</p>
              <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" asChild>
                <Link href={`/accounts/${slug}/workspaces`}>
                  See all <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
            <Separator className="mb-0" />
            <div className="flex flex-col divide-y divide-border/60">
              {topWorkspaces.map((ws) => (
                <div key={ws.name} className="flex items-center justify-between py-2">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-xs font-medium text-foreground">{ws.name}</span>
                    <span className="text-xs text-muted-foreground">{ws.members} members</span>
                  </div>
                  <Badge className={cn("ml-2 flex-shrink-0 px-1.5 py-0 text-[10px] font-semibold tabular-nums", readinessBadgeClass(ws.readinessScore))}>
                    {ws.readinessScore}
                  </Badge>
                </div>
              ))}
            </div>

            {detail?.meetings && detail.meetings.length > 0 && (
              <>
                <div className="mt-4 mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground">Meetings</p>
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" asChild>
                    <Link href={`/accounts/${slug}/meetings`}>
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
                <Separator className="mb-0" />
                <div className="flex flex-col divide-y divide-border/60">
                  {detail.meetings.map((meeting, i) => (
                    <div key={i} className="flex items-start gap-2 py-2">
                      <div className={cn(
                        "mt-1 h-2 w-2 flex-shrink-0 rounded-full",
                        meeting.upcoming ? "bg-emerald-500" : "bg-border"
                      )} />
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <span className="truncate text-xs font-medium text-foreground">{meeting.title}</span>
                        <span className="text-xs text-muted-foreground">{meeting.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail?.people && detail.people.length > 0 && (
              <>
                <div className="mt-4 mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground">People</p>
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" asChild>
                    <Link href={`/accounts/${slug}/people`}>
                      See all <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
                <Separator className="mb-0" />
                <div className="flex flex-col divide-y divide-border/60">
                  {detail.people.map((person) => (
                    <div key={person.name} className="flex items-center gap-2.5 py-2">
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                        {person.initials}
                      </div>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <span className="truncate text-xs font-medium text-foreground">{person.name}</span>
                        <span className="truncate text-xs text-muted-foreground">{person.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>

          {/* Sticky footer — always visible */}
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
          <div className="px-5 py-6 text-xs text-muted-foreground">No account data.</div>
        )}
      </div>}

    </div>
  )
}
