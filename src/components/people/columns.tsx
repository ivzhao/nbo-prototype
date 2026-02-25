"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import Link from "next/link"
import { FaLinkedin } from "react-icons/fa6"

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
import { Person } from "./mock-data"

// ── Strategy config ────────────────────────────────────────────────────────────
const strategyOptions = ["Default", "AI Play", "Expansion Play", "Renewal Play", "Prospecting Play", "Custom"] as const

type TableMeta = {
  onStrategyChange?: (id: string, strategy: string) => void
}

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


export const columns: ColumnDef<Person>[] = [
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

  // ── Person ──────────────────────────────────────────────────────────────────
  {
    accessorKey: "name",
    enableHiding: false,
    header: ({ column }) => (
      <div className="sticky left-0 bg-muted">
        <SortHeader label="Person" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
      </div>
    ),
    cell: ({ row }) => {
      const { name, initials, title } = row.original
      return (
        <div className="sticky left-0 bg-background pr-4 transition-colors group-hover/row:bg-muted/50">
          <div className="group/cell flex items-center gap-2.5">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
              {initials}
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-foreground">{name}</span>
                <div className="flex items-center opacity-0 transition-opacity group-hover/row:opacity-100">
                  <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground hover:text-foreground" asChild>
                    <a href="#" title="LinkedIn"><FaLinkedin className="h-3.5 w-3.5" /></a>
                  </Button>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{title}</span>
            </div>
          </div>
        </div>
      )
    },
  },

  // ── Account ─────────────────────────────────────────────────────────────────
  {
    accessorKey: "account",
    header: ({ column }) => (
      <SortHeader label="Account" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const { account, accountDomain } = row.original
      const slug = account.toLowerCase().replace(/\s+/g, "-")
      return (
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${accountDomain}&size=64`}
            alt={account}
            className="h-4 w-4 flex-shrink-0 rounded object-contain"
            onError={(e) => { e.currentTarget.style.display = "none" }}
          />
          <Link
            href={`/accounts/${slug}`}
            className="text-sm text-foreground underline-offset-2 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {account}
          </Link>
        </div>
      )
    },
  },

  // ── Seniority ────────────────────────────────────────────────────────────────
  {
    accessorKey: "seniority",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Seniority" />,
    cell: ({ row }) => {
      const s = row.original.seniority
      if (!s) return <span className="text-sm text-muted-foreground/40">—</span>
      const className =
        s === "C-Suite" || s === "VP" ? "text-sm font-medium text-foreground" :
        s === "IC"                    ? "text-sm text-muted-foreground"        :
                                        "text-sm text-foreground"
      return <span className={className}>{s}</span>
    },
  },

  // ── Activity Status ───────────────────────────────────────────────────────────
  {
    accessorKey: "activityStatus",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="Activity" />,
    cell: ({ row }) => {
      const s = row.original.activityStatus
      const dot =
        s === "Active"   ? "bg-emerald-500" :
        s === "Slipping" ? "bg-amber-400"   :
                           "bg-red-400"
      return (
        <div className="flex items-center gap-1.5">
          <div className={cn("h-1.5 w-1.5 flex-shrink-0 rounded-full", dot)} />
          <span className="text-sm text-foreground">{s}</span>
        </div>
      )
    },
  },

  // ── AI Adoption ───────────────────────────────────────────────────────────────
  {
    accessorKey: "aiAdoption",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="AI Adoption" />,
    cell: ({ row }) => {
      const s = row.original.aiAdoption
      return (
        <span className={cn("text-sm", s === "Active" ? "text-foreground" : "text-muted-foreground")}>
          {s}
        </span>
      )
    },
  },

  // ── Workspaces ────────────────────────────────────────────────────────────────
  {
    accessorKey: "workspaces",
    header: ({ column }) => (
      <SortHeader label="Workspaces" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => (
      <span className="text-sm tabular-nums text-foreground">{row.original.workspaces}</span>
    ),
  },

  // ── Sophistication Score ──────────────────────────────────────────────────────
  {
    accessorKey: "sophisticationScore",
    header: ({ column }) => (
      <SortHeader label="Sophistication" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const score = row.original.sophisticationScore
      const className =
        score >= 80 ? "text-sm font-medium tabular-nums text-emerald-600 dark:text-emerald-500" :
        score >= 60 ? "text-sm tabular-nums text-amber-600 dark:text-amber-500"                 :
                      "text-sm tabular-nums text-red-500 dark:text-red-400"
      return <span className={className}>{score}</span>
    },
  },

  // ── Last interaction ─────────────────────────────────────────────────────────
  {
    accessorKey: "lastInteraction",
    header: ({ column }) => (
      <SortHeader label="Last event" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const [event, time] = row.original.lastInteraction.split(" · ")
      return (
        <div className="flex flex-col gap-0.5 py-0.5">
          <span className="text-sm text-foreground">{event}</span>
          <span className="text-xs text-muted-foreground">{time}</span>
        </div>
      )
    },
  },

  // ── NBO Strategy ─────────────────────────────────────────────────────────────
  {
    accessorKey: "strategy",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="NBO Strategy" />,
    cell: ({ row, table }) => {
      const strategy = row.original.strategy
      const meta = table.options.meta as TableMeta | undefined
      return (
        <div onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
          <Select
            value={strategy}
            onValueChange={(val) => meta?.onStrategyChange?.(row.original.id, val)}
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

  // ── Next best outcome ────────────────────────────────────────────────────────
  {
    accessorKey: "nextBestOutcome",
    header: () => <PlainHeader label="Next best actions" />,
    cell: ({ row }) => {
      const { nextBestOutcome, alternativeOutcomes, account } = row.original
      const slug = account.toLowerCase().replace(/\s+/g, "-")
      return (
        <div className="flex flex-col items-start gap-0.5 py-0.5">
          <span className="text-sm text-foreground">{nextBestOutcome}</span>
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
