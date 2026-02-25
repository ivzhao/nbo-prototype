"use client"

import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Column, useReactTable } from "@tanstack/react-table"
import { Eye, EyeOff, GripVertical } from "lucide-react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Workspace } from "./mock-data"

const columnLabels: Record<string, string> = {
  name:                "Workspace",
  account:             "Account",
  plan:                "Plan",
  ubp:                 "UBP",
  members:             "MAU",
  aiActionsL28:        "AI actions (L28)",
  numAgents:           "Agents",
  lastEvent:           "Last event",
  readinessScore:      "Readiness",
  strategy:            "NBO Strategy",
  outcome:             "Next best actions",
}

function SortableColumnRow({ column }: { column: Column<Workspace, unknown> }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: column.id })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}
      className="flex items-center gap-2 rounded-md px-1 py-1.5 hover:bg-muted/60"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab text-muted-foreground/40 transition-colors hover:text-muted-foreground active:cursor-grabbing"
        tabIndex={-1}
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <span className="flex-1 text-sm">{columnLabels[column.id] ?? column.id}</span>
      <button
        onClick={() => column.toggleVisibility()}
        className="text-foreground/70 transition-colors hover:text-foreground"
        title="Hide column"
      >
        <Eye className="h-4 w-4" />
      </button>
    </div>
  )
}

type WorkspaceColumnsPanelProps = {
  table: ReturnType<typeof useReactTable<Workspace>>
  columnOrder: string[]
  onReorder: (order: string[]) => void
}

export function WorkspaceColumnsPanel({ table, columnOrder, onReorder }: WorkspaceColumnsPanelProps) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  const hideableColumns = columnOrder
    .map((id) => table.getColumn(id))
    .filter((col): col is Column<Workspace, unknown> => !!col && col.getCanHide())

  const visibleColumns = hideableColumns.filter((c) => c.getIsVisible())
  const hiddenColumns  = hideableColumns.filter((c) => !c.getIsVisible())

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (active && over && active.id !== over.id) {
      onReorder(arrayMove(columnOrder, columnOrder.indexOf(active.id as string), columnOrder.indexOf(over.id as string)))
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" title="Manage columns">
          <Eye className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-2" align="end">
        <div className="flex items-center justify-between px-1 pb-1.5">
          <span className="text-xs font-medium text-muted-foreground">Shown in table</span>
          {visibleColumns.length > 0 && (
            <button
              onClick={() => visibleColumns.forEach((c) => c.toggleVisibility(false))}
              className="text-xs text-blue-500 hover:text-blue-600"
            >
              Hide all
            </button>
          )}
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={visibleColumns.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            {visibleColumns.map((col) => (
              <SortableColumnRow key={col.id} column={col} />
            ))}
          </SortableContext>
        </DndContext>

        {hiddenColumns.map((col) => (
          <div key={col.id} className="flex items-center gap-2 rounded-md px-1 py-1.5 hover:bg-muted/60">
            <GripVertical className="h-4 w-4 text-muted-foreground/20" />
            <span className="flex-1 text-sm text-muted-foreground/50">{columnLabels[col.id] ?? col.id}</span>
            <button
              onClick={() => col.toggleVisibility(true)}
              className="text-muted-foreground/30 transition-colors hover:text-foreground"
              title="Show column"
            >
              <EyeOff className="h-4 w-4" />
            </button>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  )
}
