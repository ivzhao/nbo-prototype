"use client"

import { columns } from "@/components/people/columns"
import { DataTable } from "@/components/people/data-table"
import { people } from "@/components/people/mock-data"

export default function PeoplePage() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex h-[48px] flex-shrink-0 items-center px-8">
        <h1 className="text-lg font-semibold tracking-tight">People</h1>
      </div>
      <div className="flex-1 overflow-y-auto px-8 pb-8 pt-4">
        <DataTable columns={columns} data={people} />
      </div>
    </div>
  )
}
