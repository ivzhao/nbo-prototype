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
import { useEffect, useState } from "react"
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

import { Account } from "./columns"
import { DataTableToolbar } from "./data-table-toolbar"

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

// ── Data table ────────────────────────────────────────────────────────────────
type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  onStrategyChange?: (accountName: string, newStrategy: string) => void
  regeneratingAccounts?: Set<string>
  onRowClick?: (row: TData) => void
}

const DEFAULT_COLUMN_ORDER = [
  "priorityRank", "account", "readinessScore", "companySize", "opportunities", "arrRaw", "lastEvent", "strategy", "outcome",
  "industry", "location", "usersRaw",
]

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50]

export function DataTable<TData, TValue>({
  columns,
  data,
  onStrategyChange,
  regeneratingAccounts,
  onRowClick,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([{ id: "priorityRank", desc: false }])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({ location: false, stage: false, industry: false, usersRaw: false, opportunities: false })
  const [columnOrder, setColumnOrder] = useState<string[]>(DEFAULT_COLUMN_ORDER)
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 })

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setPagination((p) => ({ ...p, pageIndex: 0 }))
  }, [columnFilters, globalFilter])

  const table = useReactTable({
    data,
    columns,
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
    meta: { onStrategyChange, regeneratingAccounts },
  })

  const { pageIndex, pageSize } = table.getState().pagination
  const totalRows = table.getFilteredRowModel().rows.length
  const pageCount = table.getPageCount()
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1
  const to = Math.min((pageIndex + 1) * pageSize, totalRows)

  // Build compact page number list with ellipsis
  function getPageNumbers(): (number | "…")[] {
    if (pageCount <= 5) return Array.from({ length: pageCount }, (_, i) => i)
    if (pageIndex < 3) return [0, 1, 2, 3, "…", pageCount - 1]
    if (pageIndex > pageCount - 4) return [0, "…", pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1]
    return [0, "…", pageIndex - 1, pageIndex, pageIndex + 1, "…", pageCount - 1]
  }

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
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
                  const isAccount = header.column.id === "account"
                  return (
                    <TableHead
                      key={header.id}
                      style={{
                        position: isAccount ? "sticky" : undefined,
                        left: isAccount ? 0 : undefined,
                        zIndex: isAccount ? 1 : undefined,
                      }}
                      className="bg-muted"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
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
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => onRowClick?.(row.original)}
                  className={onRowClick ? "cursor-pointer group/row" : "group/row"}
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
                  No accounts found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination footer */}
      <div className="flex items-center justify-between px-0">

        {/* Left: count */}
        <p className="text-sm text-muted-foreground">
          {totalRows === 0
            ? "No accounts"
            : `Showing ${from}–${to} of ${totalRows} account${totalRows !== 1 ? "s" : ""}`
          }
        </p>

        {/* Right: rows per page + page nav */}
        <div className="flex items-center gap-4">

          {/* Rows per page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page</span>
            <Select
              value={String(pageSize)}
              onValueChange={(val) => {
                setPagination({ pageIndex: 0, pageSize: Number(val) })
              }}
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

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {getPageNumbers().map((p, i) =>
              p === "…" ? (
                <span key={`ellipsis-${i}`} className="px-1 text-sm text-muted-foreground">…</span>
              ) : (
                <Button
                  key={p}
                  variant={p === pageIndex ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8 text-sm"
                  onClick={() => table.setPageIndex(p)}
                >
                  {p + 1}
                </Button>
              )
            )}

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

        </div>
      </div>
    </div>
  )
}
