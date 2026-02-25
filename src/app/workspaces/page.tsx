"use client"

import { workspaceColumns } from "@/components/workspaces/columns"
import { WorkspaceDataTable } from "@/components/workspaces/data-table"
import { workspaces } from "@/components/workspaces/mock-data"

export default function WorkspacesPage() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex h-[48px] flex-shrink-0 items-center px-8">
        <h1 className="text-lg font-semibold tracking-tight">Workspaces</h1>
      </div>
      <div className="flex-1 overflow-y-auto px-8 pb-8 pt-4">
        <WorkspaceDataTable columns={workspaceColumns} data={workspaces} />
      </div>
    </div>
  )
}
