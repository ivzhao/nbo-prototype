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
import { Person } from "./mock-data"
import { ColumnsPanel } from "./columns-panel"

const seniorityOptions: NonNullable<Person["seniority"]>[] = ["C-Suite", "VP", "Director", "Manager", "IC"]
const activityOptions: Person["activityStatus"][] = ["Active", "Slipping", "Churned"]
const aiAdoptionOptions: Person["aiAdoption"][] = ["Active", "Tried", "None"]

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
  table: ReturnType<typeof useReactTable<Person>>
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  columnOrder: string[]
  onReorder: (order: string[]) => void
}

export function DataTableToolbar({ table, globalFilter, onGlobalFilterChange, columnOrder, onReorder }: DataTableToolbarProps) {
  const [selectedSeniorities, setSelectedSeniorities] = useState<string[]>([])
  const [selectedActivities, setSelectedActivities] = useState<string[]>([])
  const [selectedAiAdoptions, setSelectedAiAdoptions] = useState<string[]>([])

  function applySeniorityFilter(values: string[]) {
    setSelectedSeniorities(values)
    table.getColumn("seniority")?.setFilterValue(values.length ? values : undefined)
  }

  function applyActivityFilter(values: string[]) {
    setSelectedActivities(values)
    table.getColumn("activityStatus")?.setFilterValue(values.length ? values : undefined)
  }

  function applyAiAdoptionFilter(values: string[]) {
    setSelectedAiAdoptions(values)
    table.getColumn("aiAdoption")?.setFilterValue(values.length ? values : undefined)
  }

  const totalActive = selectedSeniorities.length + selectedActivities.length + selectedAiAdoptions.length
  const hasActiveFilters = totalActive > 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">

        {/* Search */}
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search people…"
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
                  {totalActive}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72 p-0" align="start">
            <div className="p-3 pb-2">
              <p className="text-sm font-medium">Filter people</p>
            </div>
            <Separator />

            {/* Seniority filter */}
            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Seniority</p>
              <div className="flex flex-col gap-1.5">
                {seniorityOptions.map((s) => (
                  <label key={s} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedSeniorities.includes(s)}
                      onCheckedChange={(checked) => {
                        const next = checked ? [...selectedSeniorities, s] : selectedSeniorities.filter((x) => x !== s)
                        applySeniorityFilter(next)
                      }}
                    />
                    <span className="text-sm">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <Separator />

            {/* Activity filter */}
            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Activity</p>
              <div className="flex flex-col gap-1.5">
                {activityOptions.map((s) => (
                  <label key={s} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedActivities.includes(s)}
                      onCheckedChange={(checked) => {
                        const next = checked ? [...selectedActivities, s] : selectedActivities.filter((x) => x !== s)
                        applyActivityFilter(next)
                      }}
                    />
                    <span className="text-sm">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <Separator />

            {/* AI Adoption filter */}
            <div className="p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Adoption</p>
              <div className="flex flex-col gap-1.5">
                {aiAdoptionOptions.map((s) => (
                  <label key={s} className="flex cursor-pointer items-center gap-2">
                    <Checkbox
                      checked={selectedAiAdoptions.includes(s)}
                      onCheckedChange={(checked) => {
                        const next = checked ? [...selectedAiAdoptions, s] : selectedAiAdoptions.filter((x) => x !== s)
                        applyAiAdoptionFilter(next)
                      }}
                    />
                    <span className="text-sm">{s}</span>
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
                    onClick={() => { applySeniorityFilter([]); applyActivityFilter([]); applyAiAdoptionFilter([]) }}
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

      {/* Active filter badges */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-1.5">
          {selectedSeniorities.map((s) => (
            <FilterBadge key={s} label={`Seniority: ${s}`} onRemove={() => applySeniorityFilter(selectedSeniorities.filter((x) => x !== s))} />
          ))}
          {selectedActivities.map((s) => (
            <FilterBadge key={s} label={`Activity: ${s}`} onRemove={() => applyActivityFilter(selectedActivities.filter((x) => x !== s))} />
          ))}
          {selectedAiAdoptions.map((s) => (
            <FilterBadge key={s} label={`AI Adoption: ${s}`} onRemove={() => applyAiAdoptionFilter(selectedAiAdoptions.filter((x) => x !== s))} />
          ))}
        </div>
      )}
    </div>
  )
}
