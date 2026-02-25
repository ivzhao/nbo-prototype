"use client"

import { use } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, FileText } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { accounts } from "@/components/accounts/mock-data"
import { workspaces, workspaceSlug } from "@/components/workspaces/mock-data"
import { cn, readinessBadgeClass } from "@/lib/utils"

const planVariant: Record<string, "default" | "secondary" | "outline"> = {
  Enterprise: "default",
  Business:   "secondary",
  Plus:       "outline",
  Free:       "outline",
}

function PropertyRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 py-1.5">
      <span className="w-[80px] flex-shrink-0 text-[11px] leading-relaxed text-muted-foreground/60">{label}</span>
      <div className="min-w-0 flex-1 text-xs font-medium text-foreground">{children}</div>
    </div>
  )
}

export default function WorkspaceDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string; workspaceSlug: string }>
}) {
  const { slug, workspaceSlug: wsSlug } = use(params)
  const pathname = usePathname()

  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const workspace = workspaces.find(
    (w) => w.account === slug && workspaceSlug(w.name) === wsSlug
  )

  const isOverview = pathname === `/accounts/${slug}/workspaces/${wsSlug}`

  const tabs = [
    { label: "Notes", href: `/accounts/${slug}/workspaces/${wsSlug}/notes`, icon: <FileText className="h-3.5 w-3.5" /> },
  ]

  function isActive(href: string) {
    if (href === `/accounts/${slug}/workspaces/${wsSlug}`) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <div className="flex h-full">

      {/* Content column */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Tab bar */}
        <div className="flex h-[48px] flex-shrink-0 items-center gap-1 border-b px-8">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                isActive(tab.href)
                  ? "border border-border bg-background font-medium text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {tab.icon}
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Scrollable page content */}
        <div className="flex-1 overflow-y-auto px-8 pt-6 pb-8">
          {children}
        </div>
      </div>

      {/* Right panel — only on Overview tab */}
      {isOverview && (
        <div className="flex w-[360px] flex-shrink-0 flex-col border-l bg-background">

          {/* Blank spacer — aligns with tab bar */}
          <div className="h-[48px] flex-shrink-0 border-b" />

          {/* Scrollable content — pt-6 aligns with breadcrumb */}
          {workspace ? (
            <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-6 pb-4">

              <p className="mb-2 text-sm font-semibold text-foreground">Workspace details</p>

              <div className="flex flex-col divide-y divide-border/40">
                <PropertyRow label="Account">
                  <Link href={`/accounts/${slug}`} className="underline-offset-2 hover:underline">
                    {account?.account ?? slug}
                  </Link>
                </PropertyRow>
                <PropertyRow label="Plan">
                  <Badge variant={planVariant[workspace.plan]} className="text-xs">
                    {workspace.plan}
                  </Badge>
                </PropertyRow>
                <PropertyRow label="Members">
                  {workspace.members.toLocaleString()}
                </PropertyRow>
                <PropertyRow label="Pages">
                  {workspace.pages.toLocaleString()}
                </PropertyRow>
                <PropertyRow label="Last active">
                  {workspace.lastActive}
                </PropertyRow>
                <PropertyRow label="Strategy">
                  {workspace.strategy}
                </PropertyRow>
              </div>

              <Separator className="my-3" />

              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground">Next best actions</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-foreground" />
                  <span className="text-xs font-medium text-foreground">{workspace.outcome}</span>
                </div>
                {workspace.alternativeOutcomes.map((alt) => (
                  <div key={alt} className="flex items-center gap-2">
                    <div className="h-2 w-2 flex-shrink-0 rounded-full bg-muted-foreground/25" />
                    <span className="text-xs text-muted-foreground">{alt}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-3" />

              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground">All workspaces</p>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" asChild>
                  <Link href={`/accounts/${slug}/workspaces`}>
                    See all <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-col divide-y divide-border/60">
                {workspaces
                  .filter((w) => w.account === slug)
                  .map((w) => (
                    <Link
                      key={w.name}
                      href={`/accounts/${slug}/workspaces/${workspaceSlug(w.name)}`}
                      className="flex items-center justify-between py-2 hover:opacity-80"
                    >
                      <span className={cn(
                        "truncate text-xs font-medium",
                        workspaceSlug(w.name) === wsSlug ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {w.name}
                      </span>
                      <Badge className={cn("ml-2 flex-shrink-0 px-1.5 py-0 text-[10px] font-semibold tabular-nums", readinessBadgeClass(w.readinessScore))}>
                        {w.readinessScore}
                      </Badge>
                    </Link>
                  ))}
              </div>

            </div>
          ) : (
            <div className="px-5 py-6 text-xs text-muted-foreground">Workspace not found.</div>
          )}
        </div>
      )}

    </div>
  )
}
