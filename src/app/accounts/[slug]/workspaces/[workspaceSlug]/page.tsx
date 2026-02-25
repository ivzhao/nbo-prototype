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
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { accounts } from "@/components/accounts/mock-data"
import { accountDetails } from "@/components/accounts/detail-data"
import { workspaces, workspaceSlug } from "@/components/workspaces/mock-data"
import { workspaceStrategies } from "@/components/workspaces/strategies-data"
import { NboStrategySection } from "@/components/nbo/nbo-strategy-section"
import { cn, readinessBadgeClass } from "@/lib/utils"

const planVariant: Record<string, "default" | "secondary" | "outline"> = {
  Enterprise: "default",
  Business:   "secondary",
  Plus:       "outline",
  Free:       "outline",
}

export default function WorkspaceOverviewPage({
  params,
}: {
  params: Promise<{ slug: string; workspaceSlug: string }>
}) {
  const { slug, workspaceSlug: wsSlug } = use(params)

  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const workspace = workspaces.find(
    (w) => w.account === slug && workspaceSlug(w.name) === wsSlug
  )
  const detail = accountDetails[slug]
  const workspaceEvents = detail?.events.filter((e) =>
    e.workspace.toLowerCase().replace(/[^a-z0-9]+/g, "-").includes(wsSlug.split("-").slice(1).join("-"))
  ) ?? []

  if (!workspace) {
    return <div className="text-sm text-muted-foreground">Workspace not found.</div>
  }

  return (
    <div className="flex max-w-2xl flex-col gap-6">

      {/* Breadcrumb */}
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
              <Link href={`/accounts/${slug}`}>{account?.account ?? slug}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/accounts/${slug}/workspaces`}>Workspaces</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{workspace.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{workspace.name}</h1>
        <Badge className={cn("text-xs font-semibold tabular-nums", readinessBadgeClass(workspace.readinessScore))}>
          {workspace.readinessScore}
        </Badge>
        <Badge variant={planVariant[workspace.plan]} className="text-xs">
          {workspace.plan}
        </Badge>
      </div>

      <Separator />

      <NboStrategySection
        entityName={workspace.name}
        defaultStrategy={workspace.strategy}
        defaultOutcome={workspace.outcome}
        strategiesData={workspaceStrategies}
      />

      {workspaceEvents.length > 0 && (
        <>
          <Separator />
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Recent events</p>
            <div className="flex flex-col">
              {workspaceEvents.map((event, i) => (
                <div key={i} className="flex items-start gap-3 py-2">
                  <div className="mt-1.5 flex flex-col items-center gap-1">
                    <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/50" />
                    {i < workspaceEvents.length - 1 && <div className="w-px flex-1 bg-border" style={{ height: "24px" }} />}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm">{event.label}</span>
                    <span className="text-xs text-muted-foreground">{event.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

    </div>
  )
}
