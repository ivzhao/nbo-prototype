"use client"

import { use } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { WorkspaceDataTable } from "@/components/workspaces/data-table"
import { workspaceColumns } from "@/components/workspaces/columns"
import { workspaces } from "@/components/workspaces/mock-data"
import { accounts } from "@/components/accounts/mock-data"

export default function AccountWorkspacesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)

  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const accountName = account?.account ?? slug
  const filtered = workspaces.filter((w) => w.account === slug)

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/accounts">All accounts</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/accounts/${slug}`}>{accountName}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Workspaces</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-2xl font-semibold tracking-tight">Workspaces</h1>

      <WorkspaceDataTable
        columns={workspaceColumns}
        data={filtered}
        hideAccountColumn
      />
    </div>
  )
}
