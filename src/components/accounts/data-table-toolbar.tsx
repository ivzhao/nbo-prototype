"use client"

import { Table, useReactTable } from "@tanstack/react-table"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

import { Account } from "./columns"
import { ColumnsPanel } from "./columns-panel"

// ── Filter options ────────────────────────────────────────────────────────────
const strategyOptions = ["AI play", "Custom play"]

const readinessOptions = [
  { label: "High (80+)",     value: "high" },
  { label: "Medium (60–79)", value: "mid"  },
  { label: "Low (<60)",      value: "low"  },
]

// ── Filter badge ──────────────────────────────────────────────────────────────
function FilterBadge({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <Badge variant="secondary" className="gap-1 pr-1 font-normal">
      {label}
      <button onClick={onRemove} className="ml-0.5 rounded-full hover:bg-muted">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  )
}

// ── Main toolbar ──────────────────────────────────────────────────────────────
type DataTableToolbarProps = {
  table: ReturnType<typeof useReactTable<Account>>
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  columnOrder: string[]
  onReorder: (order: string[]) => void
}

export function DataTableToolbar({ table, globalFilter, onGlobalFilterChange, columnOrder, onReorder }: DataTableToolbarProps) {
  const [selectedStrategies, setSelectedStrategies] = useState<string[]>([])
  const [selectedReadiness, setSelectedReadiness] = useState<string[]>([])

  function applyStrategyFilter(strategies: string[]) {
    setSelectedStrategies(strategies)
    table.getColumn("strategy")?.setFilterValue(strategies.length ? strategies : undefined)
  }

  function applyReadinessFilter(signals: string[]) {
    setSelectedReadiness(signals)
    table.getColumn("readinessScore")?.setFilterValue(signals.length ? signals : undefined)
  }

  const hasActiveFilters = selectedStrategies.length > 0 || selectedReadiness.length > 0

  return (
    <div className="flex flex-col gap-3">
      {/* Row 1: search + filter */}
      <div className="flex items-center gap-2">

        {/* Search */}
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search accounts…"
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
            className="pl-8"
          />
        </div>

        {/* Filter popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filter
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {selectedStrategies.length + selectedReadiness.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72 p-0" align="start">
            <div className="p-3 pb-2">
              <p className="text-sm font-medium">Filter accounts</p>
            </div>
            <Separator />

            {/* Strategy filter */}
            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">NBO Strategy</p>
              <div className="flex flex-col gap-1.5">
                {strategyOptions.map((s) => (
                  <label key={s} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedStrategies.includes(s)}
                      onCheckedChange={(checked) => {
                        const next = checked
                          ? [...selectedStrategies, s]
                          : selectedStrategies.filter((x) => x !== s)
                        applyStrategyFilter(next)
                      }}
                    />
                    <span className="text-sm">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <Separator />

            {/* Readiness filter */}
            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Readiness</p>
              <div className="flex flex-col gap-1.5">
                {readinessOptions.map((opt) => (
                  <label key={opt.value} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedReadiness.includes(opt.value)}
                      onCheckedChange={(checked) => {
                        const next = checked
                          ? [...selectedReadiness, opt.value]
                          : selectedReadiness.filter((x) => x !== opt.value)
                        applyReadinessFilter(next)
                      }}
                    />
                    <span className="text-sm">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <>
                <Separator />
                <div className="p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-muted-foreground"
                    onClick={() => { applyStrategyFilter([]); applyReadinessFilter([]) }}
                  >
                    Clear all filters
                  </Button>
                </div>
              </>
            )}
          </PopoverContent>
        </Popover>

        {/* Columns panel */}
        <ColumnsPanel table={table} columnOrder={columnOrder} onReorder={onReorder} />

      </div>

      {/* Row 2: active filter badges */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-1.5">
          {selectedStrategies.map((s) => (
            <FilterBadge
              key={s}
              label={`Strategy: ${s}`}
              onRemove={() => applyStrategyFilter(selectedStrategies.filter((x) => x !== s))}
            />
          ))}
          {selectedReadiness.map((s) => (
            <FilterBadge
              key={s}
              label={`Readiness: ${readinessOptions.find((o) => o.value === s)?.label ?? s}`}
              onRemove={() => applyReadinessFilter(selectedReadiness.filter((x) => x !== s))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
