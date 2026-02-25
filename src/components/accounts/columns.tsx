"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, Globe, Loader2 } from "lucide-react"
import Link from "next/link"
import { FaLinkedin, FaXTwitter } from "react-icons/fa6"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { workspaces } from "@/components/workspaces/mock-data"

// ── Strategy config ───────────────────────────────────────────────────────────
const strategyOptions = ["Default", "AI Play", "Expansion Play", "Renewal Play", "Prospecting Play", "Custom"] as const

// ── Sortable header ───────────────────────────────────────────────────────────
function SortHeader({ label, sorted, onSort, onClear }: { label: string; sorted: false | "asc" | "desc"; onSort: () => void; onClear: () => void }) {
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8 text-xs font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground"
      onClick={() => sorted === "desc" ? onClear() : onSort()}
    >
      {label}
      <Icon className="ml-1.5 h-3.5 w-3.5" />
    </Button>
  )
}

// ── Plain header ──────────────────────────────────────────────────────────────
function PlainHeader({ label }: { label: string }) {
  return (
    <div className="flex h-8 items-center">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

// ── Account cell ──────────────────────────────────────────────────────────────
function AccountCell({ account, domain, workspaceCount }: { account: string; domain: string; workspaceCount: number }) {
  const slug = account.toLowerCase().replace(/\s+/g, "-")
  return (
    <div className="group/cell flex items-center gap-2.5">
      <div className="relative h-5 w-5 flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=64`}
          alt={account}
          className="h-5 w-5 rounded object-contain"
          onError={(e) => {
            e.currentTarget.style.display = "none"
            const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
            if (fallback) fallback.style.display = "flex"
          }}
        />
        <div
          className="hidden h-5 w-5 items-center justify-center rounded bg-muted text-xs font-semibold text-muted-foreground"
          aria-hidden
        >
          {account[0]}
        </div>
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <Link
          href={`/accounts/${slug}`}
          className="text-sm font-medium text-foreground underline-offset-2 hover:underline"
        >
          {account}
        </Link>
          <div className="flex items-center opacity-0 transition-opacity group-hover/row:opacity-100">
            <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground hover:text-foreground" asChild>
              <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer" title="Website">
                <Globe className="h-3.5 w-3.5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground hover:text-foreground" asChild>
              <a href="#" title="LinkedIn">
                <FaLinkedin className="h-3.5 w-3.5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground hover:text-foreground" asChild>
              <a href="#" title="X / Twitter">
                <FaXTwitter className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
        <Link
          href={`/accounts/${slug}/workspaces`}
          className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {workspaceCount} workspace{workspaceCount !== 1 ? "s" : ""}
        </Link>
      </div>
    </div>
  )
}

export type Account = {
  account: string
  domain: string
  location: string
  segment: "SMB" | "Commercial" | "Mid-Market" | "Enterprise"
  priorityRank: number
  companySize: string
  opportunities: number
  industry: string
  stage: "Prospecting" | "Discovery" | "Evaluation" | "Proposal" | "Negotiation" | "Expansion" | "Renewal"
  readinessScore: number
  arr: string
  arrRaw: number
  users: string
  usersRaw: number
  lastEvent: string
  recentEvents: { event: string; time: string }[]
  strategy: string
  outcome: string
  alternativeOutcomes: string[]
  strategyOutcomes: Record<string, { outcome: string; alternativeOutcomes: string[] }>
  lastRun: string
  nextMessages: { id: string; subject: string; signal: string; body: string }[]
}


type TableMeta = {
  onStrategyChange?: (account: string, strategy: string) => void
  regeneratingAccounts?: Set<string>
}

export const columns: ColumnDef<Account>[] = [
  {
    accessorKey: "priorityRank",
    enableHiding: false,
    header: ({ column }) => (
      <SortHeader label="Priority" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => (
      <span className="text-sm font-semibold tabular-nums text-foreground">
        {row.original.priorityRank}
      </span>
    ),
  },
  {
    accessorKey: "account",
    enableHiding: false,
    header: ({ column }) => (
      <div className="sticky left-0 bg-muted">
        <SortHeader label="Account" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
      </div>
    ),
    cell: ({ row }) => {
      const slug = row.original.account.toLowerCase().replace(/\s+/g, "-")
      const count = workspaces.filter((w) => w.account === slug).length
      return (
        <div className="sticky left-0 bg-background pr-4 group-hover/row:bg-muted/50 transition-colors">
          <AccountCell account={row.original.account} domain={row.original.domain} workspaceCount={count} />
        </div>
      )
    },
  },
  {
    accessorKey: "location",
    header: ({ column }) => (
      <SortHeader label="Location" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.original.location}</span>,
  },
  {
    accessorKey: "industry",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Industry" />,
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">{row.original.industry}</span>
    ),
  },
  {
    accessorKey: "stage",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Stage" />,
    cell: ({ row }) => {
      const stage = row.original.stage
      const isLate = stage === "Expansion" || stage === "Negotiation" || stage === "Renewal"
      return (
        <span className={cn("text-sm", isLate ? "font-medium text-foreground" : "text-muted-foreground")}>
          {stage}
        </span>
      )
    },
  },
  {
    accessorKey: "usersRaw",
    header: ({ column }) => (
      <SortHeader label="Users" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => <span className="text-sm tabular-nums text-muted-foreground">{row.original.users}</span>,
  },
  {
    accessorKey: "companySize",
    header: () => <PlainHeader label="Company Size" />,
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">{row.original.companySize}</span>
    ),
  },
  {
    accessorKey: "opportunities",
    header: ({ column }) => (
      <SortHeader label="Opportunities" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const slug = row.original.account.toLowerCase().replace(/\s+/g, "-")
      const count = row.original.opportunities
      return (
        <Link
          href={`/accounts/${slug}/opportunities`}
          className="text-sm tabular-nums text-foreground underline-offset-2 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {count}
        </Link>
      )
    },
  },
  {
    accessorKey: "readinessScore",
    filterFn: "readinessRange" as never,
    header: ({ column }) => (
      <SortHeader label="Score" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const score = row.original.readinessScore
      const className =
        score >= 80 ? "text-sm font-medium tabular-nums text-emerald-600 dark:text-emerald-500" :
        score >= 60 ? "text-sm tabular-nums text-amber-600 dark:text-amber-500"                 :
                      "text-sm tabular-nums text-red-500 dark:text-red-400"
      return <span className={className}>{score}</span>
    },
  },
  {
    accessorKey: "arrRaw",
    header: ({ column }) => (
      <SortHeader label="ARR" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => <span className="text-sm tabular-nums">{row.original.arr}</span>,
  },
  {
    accessorKey: "lastEvent",
    header: ({ column }) => (
      <SortHeader label="Last Event" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const slug = row.original.account.toLowerCase().replace(/\s+/g, "-")
      const [event, time] = row.original.lastEvent.split(" · ")
      return (
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex flex-col gap-0.5 py-0.5 text-left hover:opacity-80 transition-opacity">
              <span className="text-sm text-foreground">{event}</span>
              <span className="text-xs text-muted-foreground">{time}</span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" align="start">
            <div className="flex items-center gap-2 px-3 py-2.5 border-b">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <p className="text-xs font-semibold text-foreground">Recent Events</p>
            </div>
            <div className="flex flex-col py-1">
              {row.original.recentEvents.map((e, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm text-foreground">{e.event}</span>
                  <span className="text-xs text-muted-foreground">{e.time}</span>
                </div>
              ))}
            </div>
            <div className="border-t px-3 py-2">
              <Link
                href={`/accounts/${slug}`}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                View all events →
              </Link>
            </div>
          </PopoverContent>
        </Popover>
      )
    },
  },
  {
    accessorKey: "strategy",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Strategy" />,
    cell: ({ row, table }) => {
      const strategy = row.original.strategy
      const meta = table.options.meta as TableMeta | undefined
      return (
        <Select
          value={strategy}
          onValueChange={(val) => meta?.onStrategyChange?.(row.original.account, val)}
        >
          <SelectTrigger className="h-7 w-auto gap-1.5 border-0 bg-transparent pl-0 pr-2 text-sm text-foreground shadow-none hover:bg-muted focus:ring-0 [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:opacity-25 [&>svg]:transition-opacity hover:[&>svg]:opacity-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {strategyOptions.map((s) => (
              <SelectItem key={s} value={s} className="text-sm font-medium text-foreground">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    },
  },
  {
    accessorKey: "outcome",
    header: () => <PlainHeader label="Next Best Actions" />,
    cell: ({ row, table }) => {
      const { outcome, alternativeOutcomes, account } = row.original
      const meta = table.options.meta as TableMeta | undefined
      const isRegenerating = meta?.regeneratingAccounts?.has(account) ?? false
      const slug = account.toLowerCase().replace(/\s+/g, "-")

      if (isRegenerating) {
        return (
          <div className="flex items-center gap-1.5 py-0.5 text-sm text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Regenerating…
          </div>
        )
      }

      return (
        <div className="flex flex-col items-start gap-0.5 py-0.5">
          <span className="text-sm text-foreground">{outcome}</span>
          {alternativeOutcomes.length > 0 && (
            <Popover>
              <PopoverTrigger asChild>
                <button
                  className="text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  View more
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-44 p-1.5" align="start">
                <div className="flex flex-col gap-0.5">
                  {alternativeOutcomes.map((outcome) => (
                    <div key={outcome} className="rounded-sm px-2 py-1.5 text-sm text-foreground">
                      {outcome}
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      )
    },
  },
]
