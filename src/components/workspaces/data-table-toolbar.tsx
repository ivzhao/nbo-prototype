"use client"

import { useReactTable } from "@tanstack/react-table"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Workspace } from "./mock-data"
import { WorkspaceColumnsPanel } from "./columns-panel"

const planOptions = ["Enterprise", "Business", "Plus", "Free"]

const readinessOptions = [
  { label: "High (80+)",     value: "high" },
  { label: "Medium (60–79)", value: "mid"  },
  { label: "Low (<60)",      value: "low"  },
]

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

type DataTableToolbarProps = {
  table: ReturnType<typeof useReactTable<Workspace>>
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  columnOrder: string[]
  onReorder: (order: string[]) => void
}

export function WorkspaceDataTableToolbar({ table, globalFilter, onGlobalFilterChange, columnOrder, onReorder }: DataTableToolbarProps) {
  const [selectedPlans, setSelectedPlans] = useState<string[]>([])
  const [selectedReadiness, setSelectedReadiness] = useState<string[]>([])

  function applyPlanFilter(plans: string[]) {
    setSelectedPlans(plans)
    table.getColumn("plan")?.setFilterValue(plans.length ? plans : undefined)
  }

  function applyReadinessFilter(readiness: string[]) {
    setSelectedReadiness(readiness)
    table.getColumn("readinessScore")?.setFilterValue(readiness.length ? readiness : undefined)
  }

  const hasActiveFilters = selectedPlans.length > 0 || selectedReadiness.length > 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search workspaces…"
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
            className="pl-8"
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filter
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {selectedPlans.length + selectedReadiness.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72 p-0" align="start">
            <div className="p-3 pb-2">
              <p className="text-sm font-medium">Filter workspaces</p>
            </div>
            <Separator />

            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Plan</p>
              <div className="flex flex-col gap-1.5">
                {planOptions.map((p) => (
                  <label key={p} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedPlans.includes(p)}
                      onCheckedChange={(checked) => {
                        const next = checked ? [...selectedPlans, p] : selectedPlans.filter((x) => x !== p)
                        applyPlanFilter(next)
                      }}
                    />
                    <span className="text-sm">{p}</span>
                  </label>
                ))}
              </div>
            </div>
            <Separator />

            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Readiness</p>
              <div className="flex flex-col gap-1.5">
                {readinessOptions.map((opt) => (
                  <label key={opt.value} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedReadiness.includes(opt.value)}
                      onCheckedChange={(checked) => {
                        const next = checked ? [...selectedReadiness, opt.value] : selectedReadiness.filter((x) => x !== opt.value)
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
                    onClick={() => { applyPlanFilter([]); applyReadinessFilter([]) }}
                  >
                    Clear all filters
                  </Button>
                </div>
              </>
            )}
          </PopoverContent>
        </Popover>

        <WorkspaceColumnsPanel table={table} columnOrder={columnOrder} onReorder={onReorder} />
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-1.5">
          {selectedPlans.map((p) => (
            <FilterBadge key={p} label={`Plan: ${p}`} onRemove={() => applyPlanFilter(selectedPlans.filter((x) => x !== p))} />
          ))}
          {selectedReadiness.map((r) => (
            <FilterBadge
              key={r}
              label={`Readiness: ${readinessOptions.find((o) => o.value === r)?.label ?? r}`}
              onRemove={() => applyReadinessFilter(selectedReadiness.filter((x) => x !== r))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
