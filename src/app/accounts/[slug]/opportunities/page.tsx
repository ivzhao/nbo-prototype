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
import { accounts } from "@/components/accounts/mock-data"

export default function AccountOpportunitiesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const accountName = account?.account ?? slug

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/accounts">All Accounts</Link>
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
            <BreadcrumbPage>Opportunities</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight">Opportunities</h2>
        <p className="text-sm text-muted-foreground">Coming soon.</p>
      </div>
    </div>
  )
}
