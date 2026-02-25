// Paste this entire file into Figma Make.
// Dependencies used: @tanstack/react-table, lucide-react, react-icons
// All Next.js-specific APIs replaced with plain React equivalents.

import {
  ColumnDef, ColumnFiltersState, FilterFn, PaginationState,
  SortingState, VisibilityState, flexRender,
  getCoreRowModel, getFilteredRowModel, getPaginationRowModel,
  getSortedRowModel, useReactTable,
} from "@tanstack/react-table"
import { useEffect, useState } from "react"
import {
  ArrowDown, ArrowUp, ArrowUpDown,
  Building2, CalendarDays, ChevronsLeft,
  ChevronLeft, ChevronRight, Eye, Globe, House,
  LayoutGrid, Loader2, Plus, Search,
  SlidersHorizontal, SquareCheckBig, UserRound,
} from "lucide-react"
import { FaLinkedin, FaXTwitter } from "react-icons/fa6"

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────
type Account = {
  account: string; domain: string; location: string
  segment: "SMB" | "Commercial" | "Mid-Market" | "Enterprise"
  tier: "1" | "2" | "3"; industry: string
  stage: "Prospecting" | "Discovery" | "Evaluation" | "Proposal" | "Negotiation" | "Expansion" | "Renewal"
  readinessScore: number; arr: string; arrRaw: number
  users: string; usersRaw: number
  lastEvent: string; recentEvents: { event: string; time: string }[]
  strategy: string; outcome: string; alternativeOutcomes: string[]
  strategyOutcomes: Record<string, { outcome: string; alternativeOutcomes: string[] }>
  lastRun: string
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
const accounts: Account[] = [
  {
    account: "Linear", domain: "linear.app", location: "San Francisco, CA",
    segment: "Commercial", tier: "2", industry: "Developer Tools", stage: "Expansion", readinessScore: 92,
    arr: "$12M", arrRaw: 12, users: "165", usersRaw: 165,
    lastEvent: "Feature request · 2d ago",
    recentEvents: [{ event: "Feature request", time: "2d ago" }, { event: "New team joined", time: "4d ago" }, { event: "Plan upgrade viewed", time: "1w ago" }],
    strategy: "AI play", outcome: "Be AI-powered", alternativeOutcomes: ["Adopt databases", "Collaborate with your team"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Adopt databases", "Collaborate with your team"] }, "Custom play": { outcome: "Drive team expansion", alternativeOutcomes: ["Monetize", "Be AI-powered"] } },
    lastRun: "2h ago",
  },
  {
    account: "Vercel", domain: "vercel.com", location: "San Francisco, CA",
    segment: "Mid-Market", tier: "1", industry: "Cloud Infrastructure", stage: "Expansion", readinessScore: 88,
    arr: "$100M", arrRaw: 100, users: "480", usersRaw: 480,
    lastEvent: "New deployment · 1d ago",
    recentEvents: [{ event: "New deployment", time: "1d ago" }, { event: "3 new engineers joined", time: "3d ago" }, { event: "Usage spike detected", time: "5d ago" }],
    strategy: "AI play", outcome: "Collaborate with your team", alternativeOutcomes: ["Be AI-powered"],
    strategyOutcomes: { "AI play": { outcome: "Collaborate with your team", alternativeOutcomes: ["Be AI-powered"] }, "Custom play": { outcome: "Expand to all teams", alternativeOutcomes: ["Adopt databases", "Monetize"] } },
    lastRun: "5h ago",
  },
  {
    account: "Anthropic", domain: "anthropic.com", location: "San Francisco, CA",
    segment: "Enterprise", tier: "1", industry: "Artificial Intelligence", stage: "Negotiation", readinessScore: 95,
    arr: "$500M", arrRaw: 500, users: "2,400", usersRaw: 2400,
    lastEvent: "API usage spike · 6h ago",
    recentEvents: [{ event: "API usage spike", time: "6h ago" }, { event: "New workspace created", time: "2d ago" }, { event: "Security review request", time: "4d ago" }],
    strategy: "Custom play", outcome: "Monetize", alternativeOutcomes: ["Be AI-powered", "Adopt databases"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Adopt databases", "Monetize"] }, "Custom play": { outcome: "Monetize", alternativeOutcomes: ["Be AI-powered", "Adopt databases"] } },
    lastRun: "1h ago",
  },
  {
    account: "Cursor", domain: "cursor.sh", location: "San Francisco, CA",
    segment: "SMB", tier: "2", industry: "Developer Tools", stage: "Evaluation", readinessScore: 90,
    arr: "$20M", arrRaw: 20, users: "38", usersRaw: 38,
    lastEvent: "New signups · 1d ago",
    recentEvents: [{ event: "New signups", time: "1d ago" }, { event: "Feature request", time: "3d ago" }, { event: "API spike", time: "5d ago" }],
    strategy: "AI play", outcome: "Adopt databases", alternativeOutcomes: ["Collaborate with your team"],
    strategyOutcomes: { "AI play": { outcome: "Adopt databases", alternativeOutcomes: ["Collaborate with your team"] }, "Custom play": { outcome: "Upsell to Business", alternativeOutcomes: ["Adopt databases", "Monetize"] } },
    lastRun: "3h ago",
  },
  {
    account: "Perplexity", domain: "perplexity.ai", location: "San Francisco, CA",
    segment: "Commercial", tier: "2", industry: "Artificial Intelligence", stage: "Proposal", readinessScore: 87,
    arr: "$35M", arrRaw: 35, users: "210", usersRaw: 210,
    lastEvent: "Search spike · 3d ago",
    recentEvents: [{ event: "Search spike", time: "3d ago" }, { event: "New user cohort", time: "5d ago" }, { event: "Support ticket", time: "1w ago" }],
    strategy: "AI play", outcome: "Be AI-powered", alternativeOutcomes: ["Monetize"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Monetize"] }, "Custom play": { outcome: "Monetize API usage", alternativeOutcomes: ["Be AI-powered", "Collaborate with your team"] } },
    lastRun: "6h ago",
  },
  {
    account: "Replit", domain: "replit.com", location: "San Francisco, CA",
    segment: "Mid-Market", tier: "1", industry: "Developer Tools", stage: "Renewal", readinessScore: 74,
    arr: "$45M", arrRaw: 45, users: "620", usersRaw: 620,
    lastEvent: "New teams · 5d ago",
    recentEvents: [{ event: "New teams created", time: "5d ago" }, { event: "Feature request", time: "1w ago" }, { event: "Usage drop", time: "2w ago" }],
    strategy: "Custom play", outcome: "Collaborate with your team", alternativeOutcomes: ["Adopt databases", "Monetize"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Adopt databases"] }, "Custom play": { outcome: "Collaborate with your team", alternativeOutcomes: ["Adopt databases", "Monetize"] } },
    lastRun: "1d ago",
  },
  {
    account: "Mistral", domain: "mistral.ai", location: "Paris, France",
    segment: "Commercial", tier: "2", industry: "Artificial Intelligence", stage: "Expansion", readinessScore: 82,
    arr: "$30M", arrRaw: 30, users: "190", usersRaw: 190,
    lastEvent: "Model eval · 2d ago",
    recentEvents: [{ event: "Model eval", time: "2d ago" }, { event: "API integration", time: "4d ago" }, { event: "New workspace created", time: "1w ago" }],
    strategy: "AI play", outcome: "Be AI-powered", alternativeOutcomes: ["Monetize"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Monetize"] }, "Custom play": { outcome: "Enterprise expansion", alternativeOutcomes: ["Be AI-powered", "Adopt databases"] } },
    lastRun: "4h ago",
  },
  {
    account: "Lovable", domain: "lovable.dev", location: "Stockholm, Sweden",
    segment: "SMB", tier: "3", industry: "Developer Tools", stage: "Discovery", readinessScore: 85,
    arr: "$5M", arrRaw: 5, users: "52", usersRaw: 52,
    lastEvent: "New signup · 12h ago",
    recentEvents: [{ event: "New signup", time: "12h ago" }, { event: "App deployed", time: "2d ago" }, { event: "Feature request", time: "5d ago" }],
    strategy: "AI play", outcome: "Monetize", alternativeOutcomes: ["Collaborate with your team", "Be AI-powered"],
    strategyOutcomes: { "AI play": { outcome: "Monetize", alternativeOutcomes: ["Collaborate with your team", "Be AI-powered"] }, "Custom play": { outcome: "Expand to agencies", alternativeOutcomes: ["Monetize", "Be AI-powered"] } },
    lastRun: "12h ago",
  },
  {
    account: "Supabase", domain: "supabase.com", location: "San Francisco, CA",
    segment: "Commercial", tier: "2", industry: "Cloud Infrastructure", stage: "Evaluation", readinessScore: 89,
    arr: "$25M", arrRaw: 25, users: "240", usersRaw: 240,
    lastEvent: "DB spike · 4h ago",
    recentEvents: [{ event: "DB spike", time: "4h ago" }, { event: "New integration added", time: "2d ago" }, { event: "Plan upgrade viewed", time: "5d ago" }],
    strategy: "Custom play", outcome: "Adopt databases", alternativeOutcomes: ["Be AI-powered"],
    strategyOutcomes: { "AI play": { outcome: "Be AI-powered", alternativeOutcomes: ["Adopt databases"] }, "Custom play": { outcome: "Adopt databases", alternativeOutcomes: ["Be AI-powered"] } },
    lastRun: "2h ago",
  },
  {
    account: "Loom", domain: "loom.com", location: "San Francisco, CA",
    segment: "Mid-Market", tier: "1", industry: "Video Communication", stage: "Renewal", readinessScore: 71,
    arr: "$80M", arrRaw: 80, users: "1,100", usersRaw: 1100,
    lastEvent: "Video shared · 1d ago",
    recentEvents: [{ event: "Video shared", time: "1d ago" }, { event: "New workspace member", time: "3d ago" }, { event: "Feature request", time: "5d ago" }],
    strategy: "AI play", outcome: "Collaborate with your team", alternativeOutcomes: ["Monetize", "Adopt databases"],
    strategyOutcomes: { "AI play": { outcome: "Collaborate with your team", alternativeOutcomes: ["Monetize", "Adopt databases"] }, "Custom play": { outcome: "Drive video-first workflows", alternativeOutcomes: ["Monetize"] } },
    lastRun: "8h ago",
  },
]

const workspaceCounts: Record<string, number> = {
  Linear: 3, Vercel: 3, Anthropic: 2, Cursor: 2, Perplexity: 2,
  Replit: 2, Mistral: 2, Lovable: 1, Supabase: 2, Loom: 3,
}

// ─────────────────────────────────────────────────────────────────────────────
// INLINE UI PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
function Button({ children, variant = "default", size = "default", className = "", onClick, disabled = false, asChild = false, title }: any) {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none gap-1.5"
  const v: any = {
    default:   "bg-gray-900 text-white hover:bg-gray-800",
    outline:   "border border-gray-200 bg-white hover:bg-gray-50 text-gray-600",
    ghost:     "hover:bg-gray-100 text-gray-600",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
  }
  const s: any = {
    default: "h-9 px-4",
    sm:      "h-8 px-3 text-xs",
    icon:    "h-8 w-8",
  }
  if (asChild && children) {
    const child = children as any
    return <child.type {...child.props} className={`${base} ${v[variant] ?? ""} ${s[size] ?? ""} ${className}`} title={title} />
  }
  return (
    <button className={`${base} ${v[variant] ?? ""} ${s[size] ?? ""} ${className}`} onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  )
}

function Input({ placeholder, value, onChange, className = "" }: any) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`flex h-9 w-full rounded-md border border-gray-200 bg-white px-3 py-1 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 ${className}`}
    />
  )
}

function Badge({ children, variant = "default", className = "" }: any) {
  const v: any = { default: "bg-gray-900 text-white", secondary: "bg-gray-100 text-gray-700", outline: "border border-gray-200 text-gray-600" }
  return <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${v[variant] ?? ""} ${className}`}>{children}</span>
}

function Separator() {
  return <div className="h-px bg-gray-100 my-0" />
}

// Simple popover using hover/focus state simulation with useState
function Popover({ children }: any) {
  const [open, setOpen] = useState(false)
  return <div className="relative inline-block" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>{typeof children === "function" ? children({ open, setOpen }) : children}</div>
}
function PopoverTrigger({ children, open, setOpen }: any) {
  return <div onClick={() => setOpen?.(!open)}>{children}</div>
}
function PopoverContent({ children, className = "", align = "start" }: any) {
  return (
    <div className={`absolute top-full z-50 mt-1 rounded-md border border-gray-200 bg-white shadow-lg ${align === "end" ? "right-0" : "left-0"} ${className}`}>
      {children}
    </div>
  )
}

function Checkbox({ checked, onCheckedChange }: any) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange(e.target.checked)}
      className="h-4 w-4 rounded border-gray-300 accent-gray-900"
    />
  )
}

// Simple select
function Select({ value, onValueChange, children }: any) {
  const [open, setOpen] = useState(false)
  return <div className="relative" data-value={value} data-open={open} onClick={() => setOpen(!open)}>{children}</div>
}
function SelectTrigger({ children, className = "" }: any) {
  return <div className={`flex cursor-pointer items-center ${className}`}>{children}</div>
}
function SelectValue({ placeholder }: any) {
  return <span />
}
function SelectContent({ children }: any) {
  return <div className="absolute left-0 top-full z-50 mt-1 min-w-[8rem] rounded-md border border-gray-200 bg-white shadow-md">{children}</div>
}
function SelectItem({ children, value, className = "" }: any) {
  return <div className={`cursor-pointer px-2 py-1.5 text-sm hover:bg-gray-50 ${className}`}>{children}</div>
}

// ─────────────────────────────────────────────────────────────────────────────
// COLUMN DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────
const strategyOptions = ["AI play", "Custom play"]

const multiSelectFilter: FilterFn<Account> = (row, columnId, filterValue: string[]) => {
  if (!filterValue?.length) return true
  return filterValue.includes(row.getValue(columnId))
}

const readinessRangeFilter: FilterFn<Account> = (row, columnId, filterValue: string[]) => {
  if (!filterValue?.length) return true
  const score = row.getValue<number>(columnId)
  return filterValue.some((v) => {
    if (v === "high") return score >= 80
    if (v === "mid")  return score >= 60 && score < 80
    if (v === "low")  return score < 60
    return false
  })
}

function SortHeader({ label, sorted, onSort, onClear }: { label: string; sorted: false | "asc" | "desc"; onSort: () => void; onClear: () => void }) {
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <button
      className="flex h-8 items-center gap-1.5 rounded text-xs font-medium uppercase tracking-wider text-gray-400 hover:text-gray-600"
      onClick={() => sorted === "desc" ? onClear() : onSort()}
    >
      {label}
      <Icon className="h-3.5 w-3.5" />
    </button>
  )
}

function PlainHeader({ label }: { label: string }) {
  return (
    <div className="flex h-8 items-center">
      <span className="text-xs font-medium uppercase tracking-wider text-gray-400">{label}</span>
    </div>
  )
}

function AccountCell({ account, domain, workspaceCount }: { account: string; domain: string; workspaceCount: number }) {
  return (
    <div className="group/cell flex items-center gap-2.5">
      <div className="relative h-5 w-5 flex-shrink-0">
        <img
          src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=64`}
          alt={account}
          className="h-5 w-5 rounded object-contain"
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-gray-900">{account}</span>
          <div className="flex items-center opacity-0 transition-opacity group-hover/cell:opacity-100">
            <button className="flex h-5 w-5 items-center justify-center rounded text-gray-400 hover:text-gray-600">
              <Globe className="h-3.5 w-3.5" />
            </button>
            <button className="flex h-5 w-5 items-center justify-center rounded text-gray-400 hover:text-gray-600">
              <FaLinkedin className="h-3.5 w-3.5" />
            </button>
            <button className="flex h-5 w-5 items-center justify-center rounded text-gray-400 hover:text-gray-600">
              <FaXTwitter className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <span className="text-xs text-gray-400">{workspaceCount} workspace{workspaceCount !== 1 ? "s" : ""}</span>
      </div>
    </div>
  )
}

type TableMeta = {
  onStrategyChange?: (account: string, strategy: string) => void
  regeneratingAccounts?: Set<string>
}

const columns: ColumnDef<Account>[] = [
  {
    accessorKey: "account",
    enableHiding: false,
    header: ({ column }) => (
      <div className="sticky left-0 bg-gray-50">
        <SortHeader label="Account" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
      </div>
    ),
    cell: ({ row }) => {
      const count = workspaceCounts[row.original.account] ?? 2
      return (
        <div className="sticky left-0 bg-white pr-4 transition-colors group-hover/row:bg-gray-50">
          <AccountCell account={row.original.account} domain={row.original.domain} workspaceCount={count} />
        </div>
      )
    },
  },
  {
    accessorKey: "tier",
    filterFn: "multiSelect" as never,
    header: ({ column }) => (
      <SortHeader label="Tier" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const tier = row.original.tier
      const className = tier === "1" ? "text-sm font-medium text-gray-900" : tier === "3" ? "text-sm text-gray-400" : "text-sm text-gray-700"
      return <span className={className}>{tier}</span>
    },
  },
  {
    accessorKey: "segment",
    header: ({ column }) => (
      <SortHeader label="Segment" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const seg = row.original.segment
      const nameClass = seg === "Enterprise" ? "text-sm font-medium text-gray-900" : seg === "SMB" ? "text-sm text-gray-400" : "text-sm text-gray-700"
      return (
        <div className="flex flex-col gap-0.5 py-0.5">
          <span className={nameClass}>{seg}</span>
          <span className="text-xs text-gray-400">{row.original.users} users</span>
        </div>
      )
    },
  },
  {
    accessorKey: "readinessScore",
    filterFn: "readinessRange" as never,
    header: ({ column }) => (
      <SortHeader label="Readiness" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const score = row.original.readinessScore
      const className = score >= 80 ? "text-sm font-medium tabular-nums text-emerald-600" : score >= 60 ? "text-sm tabular-nums text-amber-600" : "text-sm tabular-nums text-red-500"
      return <span className={className}>{score}</span>
    },
  },
  {
    accessorKey: "arrRaw",
    header: ({ column }) => (
      <SortHeader label="ARR" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => <span className="text-sm tabular-nums text-gray-700">{row.original.arr}</span>,
  },
  {
    accessorKey: "lastEvent",
    header: ({ column }) => (
      <SortHeader label="Last Event" sorted={column.getIsSorted()} onSort={() => column.toggleSorting(column.getIsSorted() === "asc")} onClear={() => column.clearSorting()} />
    ),
    cell: ({ row }) => {
      const [event, time] = row.original.lastEvent.split(" · ")
      return (
        <div className="flex flex-col gap-0.5 py-0.5">
          <span className="text-sm text-gray-900">{event}</span>
          <span className="text-xs text-gray-400">{time}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "strategy",
    filterFn: "multiSelect" as never,
    header: () => <PlainHeader label="NBO Strategy" />,
    cell: ({ row, table }) => {
      const strategy = row.original.strategy
      const meta = table.options.meta as TableMeta | undefined
      return (
        <div className="flex items-center gap-1">
          <select
            value={strategy}
            onChange={(e) => meta?.onStrategyChange?.(row.original.account, e.target.value)}
            className="cursor-pointer border-0 bg-transparent text-sm text-gray-700 focus:outline-none"
          >
            {strategyOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      )
    },
  },
  {
    accessorKey: "outcome",
    header: () => <PlainHeader label="Next Best Outcome" />,
    cell: ({ row, table }) => {
      const { outcome, alternativeOutcomes, account } = row.original
      const meta = table.options.meta as TableMeta | undefined
      const isRegenerating = meta?.regeneratingAccounts?.has(account) ?? false

      if (isRegenerating) {
        return (
          <div className="flex items-center gap-1.5 py-0.5 text-sm text-gray-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Regenerating…
          </div>
        )
      }

      return (
        <div className="flex flex-col items-start gap-0.5 py-0.5">
          <span className="text-sm text-gray-900">{outcome}</span>
          {alternativeOutcomes.length > 0 && (
            <button className="text-xs font-medium text-gray-400 underline-offset-2 hover:text-gray-700 hover:underline">
              +{alternativeOutcomes.length} alternatives
            </button>
          )}
        </div>
      )
    },
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// TOOLBAR
// ─────────────────────────────────────────────────────────────────────────────
function Toolbar({ globalFilter, onGlobalFilterChange }: { globalFilter: string; onGlobalFilterChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative max-w-sm flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search accounts…"
          value={globalFilter}
          onChange={(e: any) => onGlobalFilterChange(e.target.value)}
          className="pl-8"
        />
      </div>
      <button className="flex h-8 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-600 hover:bg-gray-50">
        <SlidersHorizontal className="h-4 w-4" />
        Filter
      </button>
      <button className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-500 hover:bg-gray-50">
        <Eye className="h-4 w-4" />
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DATA TABLE
// ─────────────────────────────────────────────────────────────────────────────
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50]

function DataTable({ data, onStrategyChange, regeneratingAccounts, onRowClick }: {
  data: Account[]
  onStrategyChange: (name: string, strategy: string) => void
  regeneratingAccounts: Set<string>
  onRowClick: (a: Account) => void
}) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [columnVisibility] = useState<VisibilityState>({ location: false, stage: false, industry: false })
  const [columnOrder] = useState<string[]>(["account", "tier", "segment", "readinessScore", "arrRaw", "lastEvent", "strategy", "outcome"])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 })

  useEffect(() => { setPagination((p) => ({ ...p, pageIndex: 0 })) }, [columnFilters, globalFilter])

  const table = useReactTable({
    data,
    columns,
    meta: { onStrategyChange, regeneratingAccounts },
    state: { sorting, columnFilters, globalFilter, columnVisibility, columnOrder, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    filterFns: { multiSelect: multiSelectFilter, readinessRange: readinessRangeFilter },
    enableMultiSort: false,
    isMultiSortEvent: () => false,
  })

  const { pageIndex, pageSize } = table.getState().pagination
  const totalRows = table.getFilteredRowModel().rows.length
  const pageCount = table.getPageCount()
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1
  const to = Math.min((pageIndex + 1) * pageSize, totalRows)

  function getPageNumbers(): (number | "…")[] {
    if (pageCount <= 5) return Array.from({ length: pageCount }, (_, i) => i)
    if (pageIndex < 3) return [0, 1, 2, 3, "…", pageCount - 1]
    if (pageIndex > pageCount - 4) return [0, "…", pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1]
    return [0, "…", pageIndex - 1, pageIndex, pageIndex + 1, "…", pageCount - 1]
  }

  return (
    <div className="flex flex-col gap-4">
      <Toolbar globalFilter={globalFilter} onGlobalFilterChange={setGlobalFilter} />

      <div className="rounded-md border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-gray-200">
                {headerGroup.headers.map((header) => {
                  const isAccount = header.column.id === "account"
                  return (
                    <th
                      key={header.id}
                      className="bg-gray-50 px-3 py-0 text-left align-middle"
                      style={{ position: isAccount ? "sticky" : undefined, left: isAccount ? 0 : undefined, zIndex: isAccount ? 1 : undefined }}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="group/row cursor-pointer border-b border-gray-100 last:border-b-0 hover:bg-gray-50" onClick={() => onRowClick(row.original)}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2.5 align-middle">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="h-24 text-center text-sm text-gray-400">
                  No accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-0">
        <p className="text-sm text-gray-400">
          {totalRows === 0 ? "No accounts" : `Showing ${from}–${to} of ${totalRows} account${totalRows !== 1 ? "s" : ""}`}
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Rows per page</span>
            <select
              value={pageSize}
              onChange={(e) => setPagination({ pageIndex: 0, pageSize: Number(e.target.value) })}
              className="h-8 w-16 rounded-md border border-gray-200 bg-white px-2 text-sm text-gray-700 focus:outline-none"
            >
              {PAGE_SIZE_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-40" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            {getPageNumbers().map((p, i) =>
              p === "…" ? (
                <span key={`e${i}`} className="px-1 text-sm text-gray-400">…</span>
              ) : (
                <button key={p} onClick={() => table.setPageIndex(p as number)}
                  className={`flex h-8 w-8 items-center justify-center rounded-md text-sm ${p === pageIndex ? "bg-gray-900 text-white" : "border border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
                  {(p as number) + 1}
                </button>
              )
            )}
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-40" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
const recents = [
  { name: "Linear",    domain: "linear.app" },
  { name: "Anthropic", domain: "anthropic.com" },
  { name: "Cursor",    domain: "cursor.sh" },
]

function NavItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${active ? "bg-gray-100 font-medium text-gray-900" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
      <span className="flex-shrink-0">{icon}</span>
      {label}
    </div>
  )
}

function SectionLabel({ label }: { label: string }) {
  return <p className="pb-1 pl-2 pt-3 text-xs text-gray-400">{label}</p>
}

function Sidebar() {
  return (
    <aside className="flex w-64 flex-shrink-0 flex-col border-r border-gray-200 bg-white px-2">
      {/* User header */}
      <div className="flex h-12 flex-shrink-0 items-center justify-between">
        <img src="https://i.pravatar.cc/64?u=henry-mckenna" alt="Henry Mckenna" className="h-8 w-8 flex-shrink-0 rounded-full object-cover ring-2 ring-gray-200" />
        <div className="ml-2 flex flex-1 flex-col gap-0.5">
          <span className="text-sm font-medium leading-tight text-gray-900">Henry Mckenna</span>
          <span className="text-xs leading-tight text-gray-400">Account Executive</span>
        </div>
        <button className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md text-gray-400 hover:text-gray-600">
          <ChevronsLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col pt-5">
        <NavItem icon={<House className="h-4 w-4" />} label="Home" />

        <SectionLabel label="Recents" />
        <div className="flex flex-col">
          {recents.map((r) => (
            <div key={r.name} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900">
              <img src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${r.domain}&size=64`} alt={r.name} className="h-5 w-5 flex-shrink-0 rounded object-contain" />
              <span className="truncate">{r.name}</span>
            </div>
          ))}
        </div>

        <SectionLabel label="Records" />
        <div className="flex flex-col">
          <NavItem icon={<Building2 className="h-4 w-4" />} label="Accounts" active />
          <NavItem icon={<LayoutGrid className="h-4 w-4" />} label="Workspaces" />
          <NavItem icon={<UserRound className="h-4 w-4" />} label="People" />
        </div>

        <SectionLabel label="Resources" />
        <div className="flex flex-col">
          <NavItem icon={<SquareCheckBig className="h-4 w-4" />} label="Tasks" />
          <NavItem icon={<CalendarDays className="h-4 w-4" />} label="Meetings" />
        </div>

        <SectionLabel label="Chats" />
        <button className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-500 hover:bg-gray-50">
          <Plus className="h-4 w-4 flex-shrink-0" />
          New chat
        </button>
      </div>
    </aside>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState<Account[]>(accounts)
  const [regenerating, setRegenerating] = useState<Set<string>>(new Set())

  function handleStrategyChange(accountName: string, newStrategy: string) {
    setData((prev) => prev.map((a) => a.account === accountName ? { ...a, strategy: newStrategy } : a))
    setRegenerating((prev) => new Set(prev).add(accountName))
    setTimeout(() => {
      setData((prev) => prev.map((a) => {
        if (a.account !== accountName) return a
        const newOutcomes = a.strategyOutcomes[newStrategy]
        return newOutcomes ? { ...a, outcome: newOutcomes.outcome, alternativeOutcomes: newOutcomes.alternativeOutcomes } : a
      }))
      setRegenerating((prev) => { const n = new Set(prev); n.delete(accountName); return n })
    }, 1500)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white font-sans text-gray-900 antialiased">
      <Sidebar />
      <main className="flex flex-1 flex-col overflow-hidden">
        <div className="flex h-12 flex-shrink-0 items-center px-8">
          <h1 className="text-lg font-semibold tracking-tight">Accounts</h1>
        </div>
        <div className="flex-1 overflow-y-auto px-8 pb-8 pt-4">
          <DataTable
            data={data}
            onStrategyChange={handleStrategyChange}
            regeneratingAccounts={regenerating}
            onRowClick={(a) => console.log("navigate to", a.account)}
          />
        </div>
      </main>
    </div>
  )
}
