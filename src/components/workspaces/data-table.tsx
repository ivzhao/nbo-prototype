"use client"

import {
  ColumnDef,
  ColumnFiltersState,
  FilterFn,
  PaginationState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Workspace, workspaceSlug } from "./mock-data"
import { WorkspaceDataTableToolbar } from "./data-table-toolbar"

const multiSelectFilter: FilterFn<Workspace> = (row, columnId, filterValue: string[]) => {
  if (!filterValue?.length) return true
  return filterValue.includes(row.getValue(columnId))
}

const readinessRangeFilter: FilterFn<Workspace> = (row, columnId, filterValue: string[]) => {
  if (!filterValue?.length) return true
  const score = row.getValue<number>(columnId)
  return filterValue.some((v) => {
    if (v === "high") return score >= 80
    if (v === "mid")  return score >= 60 && score < 80
    if (v === "low")  return score < 60
    return false
  })
}

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50]

type WorkspaceDataTableProps = {
  columns: ColumnDef<Workspace, unknown>[]
  data: Workspace[]
  /** Hide the Account column when viewing workspaces scoped to one account */
  hideAccountColumn?: boolean
}

export function WorkspaceDataTable({ columns, data, hideAccountColumn = false }: WorkspaceDataTableProps) {
  const router = useRouter()

  const DEFAULT_COLUMN_ORDER = ["priorityRank", "name", "account", "readinessScore", "plan", "lastEvent", "strategy", "outcome", "ubp", "members", "aiActionsL28", "numAgents"]

  const hiddenByDefault: VisibilityState = { ubp: false, members: false, aiActionsL28: false, numAgents: false }

  const [sorting, setSorting] = useState<SortingState>([{ id: "priorityRank", desc: false }])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    hideAccountColumn ? { ...hiddenByDefault, account: false } : hiddenByDefault
  )
  const [strategyOverrides, setStrategyOverrides] = useState<Record<string, string>>({})

  const tableData = useMemo(
    () => data.map((w) => strategyOverrides[w.name] ? { ...w, strategy: strategyOverrides[w.name] } : w),
    [data, strategyOverrides]
  )

  function handleStrategyChange(name: string, strategy: string) {
    setStrategyOverrides((prev) => ({ ...prev, [name]: strategy }))
  }
  const [columnOrder, setColumnOrder] = useState<string[]>(DEFAULT_COLUMN_ORDER)
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 })

  useEffect(() => {
    setPagination((p) => ({ ...p, pageIndex: 0 }))
  }, [columnFilters, globalFilter])

  const table = useReactTable({
    data: tableData,
    columns,
    meta: { onStrategyChange: handleStrategyChange },
    state: { sorting, columnFilters, globalFilter, columnVisibility, columnOrder, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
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
      <WorkspaceDataTableToolbar
        table={table}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
        columnOrder={columnOrder}
        onReorder={setColumnOrder}
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isName = header.column.id === "name"
                  return (
                    <TableHead
                      key={header.id}
                      style={{
                        position: isName ? "sticky" : undefined,
                        left: isName ? 0 : undefined,
                        zIndex: isName ? 1 : undefined,
                      }}
                      className="bg-muted"
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="cursor-pointer group/row"
                  onClick={() => router.push(`/accounts/${row.original.account}/workspaces/${workspaceSlug(row.original.name)}`)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-sm text-muted-foreground">
                  No workspaces found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination footer */}
      <div className="flex items-center justify-between px-0">
        <p className="text-sm text-muted-foreground">
          {totalRows === 0
            ? "No workspaces"
            : `Showing ${from}–${to} of ${totalRows} workspace${totalRows !== 1 ? "s" : ""}`
          }
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page</span>
            <Select
              value={String(pageSize)}
              onValueChange={(val) => setPagination({ pageIndex: 0, pageSize: Number(val) })}
            >
              <SelectTrigger className="h-8 w-16 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <SelectItem key={n} value={String(n)} className="text-sm">{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {getPageNumbers().map((p, i) =>
              p === "…" ? (
                <span key={`ellipsis-${i}`} className="px-1 text-sm text-muted-foreground">…</span>
              ) : (
                <Button key={p} variant={p === pageIndex ? "default" : "outline"} size="icon" className="h-8 w-8 text-sm" onClick={() => table.setPageIndex(p)}>
                  {p + 1}
                </Button>
              )
            )}
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
