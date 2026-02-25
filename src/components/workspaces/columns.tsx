"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { Workspace, workspaceSlug } from "./mock-data"
import { accounts } from "@/components/accounts/mock-data"

const strategyOptions = ["Default", "AI Play", "Expansion Play", "Renewal Play", "Prospecting Play", "Custom"] as const

type TableMeta = {
  onStrategyChange?: (name: string, strategy: string) => void
}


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

function PlainHeader({ label }: { label: string }) {
  return (
    <div className="flex h-8 items-center">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

export const workspaceColumns: ColumnDef<Workspace>[] = [
  // ── Priority rank ─────────────────────────────────────────────────────────────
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

  // ── Workspace name (sticky) ──────────────────────────────────────────────────
  {
    accessorKey: "name",
    enableHiding: false,
    header: ({ column }) => (
      <div className="sticky left-0 bg-muted">
        <SortHeader label="Workspace" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
      </div>
    ),
    cell: ({ row }) => (
      <div className="sticky left-0 bg-background pr-4 transition-colors group-hover/row:bg-muted/50">
        <Link
          href={`/accounts/${row.original.account}/workspaces/${workspaceSlug(row.original.name)}`}
          className="text-sm font-medium text-foreground underline-offset-2 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {row.original.name}
        </Link>
      </div>
    ),
  },

  // ── Account ──────────────────────────────────────────────────────────────────
  {
    accessorKey: "account",
    header: () => <PlainHeader label="Account" />,
    cell: ({ row }) => {
      const slug = row.original.account
      const account = accounts.find((a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug)
      const displayName = account?.account ?? slug
      const domain = account?.domain ?? `${slug}.com`
      return (
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=64`}
            alt={displayName}
            className="h-4 w-4 flex-shrink-0 rounded object-contain"
            onError={(e) => { e.currentTarget.style.display = "none" }}
          />
          <Link
            href={`/accounts/${slug}`}
            className="text-sm text-foreground underline-offset-2 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {displayName}
          </Link>
        </div>
      )
    },
  },

  // ── Plan ─────────────────────────────────────────────────────────────────────
  {
    accessorKey: "plan",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Plan" />,
    cell: ({ row }) => {
      const plan = row.original.plan
      const { hasAiAddOn, aiEnabled } = row.original
      const planClassName =
        plan === "Enterprise" ? "text-sm font-medium text-foreground" :
        plan === "Business"   ? "text-sm text-foreground"             :
                                "text-sm text-muted-foreground"
      return (
        <div className="flex flex-col gap-0.5 py-0.5">
          <span className={planClassName}>{plan}</span>
          <span className="text-xs tabular-nums text-muted-foreground">{row.original.members.toLocaleString()} members</span>
        </div>
      )
    },
  },

  // ── UBP ──────────────────────────────────────────────────────────────────────
  {
    accessorKey: "hasAiAddOn",
    id: "ubp",
    header: () => <PlainHeader label="UBP" />,
    cell: ({ row }) => {
      const { plan, hasAiAddOn, aiEnabled } = row.original
      if (plan !== "Business" && plan !== "Enterprise") return null
      if (hasAiAddOn) return (
        <span className="inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
          On-Demand
        </span>
      )
      if (aiEnabled) return (
        <span className="inline-flex items-center rounded-md bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20">
          Capped
        </span>
      )
      return <span className="text-sm text-muted-foreground/40">—</span>
    },
  },

  // ── Members ──────────────────────────────────────────────────────────────────
  {
    accessorKey: "members",
    header: ({ column }) => (
      <SortHeader label="MAU" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => (
      <span className="text-sm tabular-nums text-foreground">{row.original.activeMembers.toLocaleString()}</span>
    ),
  },

  // ── AI actions (L28) ──────────────────────────────────────────────────────────
  {
    accessorKey: "aiActionsL28",
    header: ({ column }) => (
      <SortHeader label="AI actions (L28)" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const n = row.original.aiActionsL28
      const className =
        n >= 1000 ? "text-sm font-medium tabular-nums text-foreground" :
        n >= 100  ? "text-sm tabular-nums text-foreground"             :
                    "text-sm tabular-nums text-muted-foreground"
      return <span className={className}>{n.toLocaleString()}</span>
    },
  },

  // ── Agents ───────────────────────────────────────────────────────────────────
  {
    accessorKey: "numAgents",
    header: ({ column }) => (
      <SortHeader label="Agents" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const n = row.original.numAgents
      if (n === 0) return <span className="text-sm text-muted-foreground/40">—</span>
      const className = n >= 3 ? "text-sm font-medium tabular-nums text-foreground" : "text-sm tabular-nums text-foreground"
      return <span className={className}>{n}</span>
    },
  },

  // ── Last event ────────────────────────────────────────────────────────────────
  {
    accessorKey: "lastEvent",
    header: () => <PlainHeader label="Last event" />,
    cell: ({ row }) => {
      const [event, time] = row.original.lastEvent.split(" · ")
      return (
        <Popover>
          <PopoverTrigger asChild>
            <button
              className="flex flex-col gap-0.5 py-0.5 text-left transition-opacity hover:opacity-80"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm text-foreground">{event}</span>
              <span className="text-xs text-muted-foreground">{time}</span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" align="start">
            <div className="flex items-center gap-2 border-b px-3 py-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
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
                href={`/accounts/${row.original.account}/workspaces/${workspaceSlug(row.original.name)}`}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                onClick={(e) => e.stopPropagation()}
              >
                View workspace →
              </Link>
            </div>
          </PopoverContent>
        </Popover>
      )
    },
  },

  // ── Readiness ─────────────────────────────────────────────────────────────────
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

  // ── NBO Strategy ─────────────────────────────────────────────────────────────
  {
    accessorKey: "strategy",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="NBO Strategy" />,
    cell: ({ row, table }) => {
      const meta = table.options.meta as TableMeta | undefined
      return (
        <div onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
          <Select
            value={row.original.strategy}
            onValueChange={(val) => meta?.onStrategyChange?.(row.original.name, val)}
          >
            <SelectTrigger className="h-7 w-auto gap-1.5 border-0 bg-transparent pl-0 pr-2 text-sm shadow-none hover:bg-muted focus:ring-0 [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:opacity-25 [&>svg]:transition-opacity hover:[&>svg]:opacity-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {strategyOptions.map((s) => (
                <SelectItem key={s} value={s} className="text-sm font-medium">
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )
    },
  },

  // ── Next best outcome ─────────────────────────────────────────────────────────
  {
    accessorKey: "outcome",
    header: () => <PlainHeader label="Next best actions" />,
    cell: ({ row }) => {
      const { outcome, alternativeOutcomes, account, name } = row.original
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
                  +{alternativeOutcomes.length} alternatives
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
