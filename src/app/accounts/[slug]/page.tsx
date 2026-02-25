"use client"

import { use, useEffect } from "react"
import Link from "next/link"
import { ChevronRight, Globe } from "lucide-react"
import { FaLinkedin, FaXTwitter } from "react-icons/fa6"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { NextMessagesSection } from "@/components/accounts/next-messages-section"
import { accounts } from "@/components/accounts/mock-data"
import { accountDetails } from "@/components/accounts/detail-data"
import { strategies } from "@/components/accounts/strategies-data"
import { NboStrategySection } from "@/components/nbo/nbo-strategy-section"
import { useRecents } from "@/components/recents-context"
import { cn, readinessBadgeClass } from "@/lib/utils"

export default function AccountDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)

  const account = accounts.find(
    (a) => a.account.toLowerCase().replace(/\s+/g, "-") === slug
  )
  const detail = accountDetails[slug]
  const { addRecent } = useRecents()

  useEffect(() => {
    if (account) {
      addRecent({ slug, name: account.account, domain: account.domain })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  if (!account) {
    return <div className="text-muted-foreground text-sm">Account not found.</div>
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">

      {/* Breadcrumb */}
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
            <BreadcrumbPage>{account.account}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="relative h-12 w-12 flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${account.domain}&size=64`}
            alt={account.account}
            className="h-12 w-12 rounded-lg object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
              if (fallback) fallback.style.display = "flex"
            }}
          />
          <div className="hidden h-12 w-12 items-center justify-center rounded-lg bg-muted text-base font-semibold text-muted-foreground">
            {account.account[0]}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{account.account}</h1>
            <Badge className={cn("text-xs font-semibold tabular-nums", readinessBadgeClass(account.readinessScore))}>
              {account.readinessScore}
            </Badge>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground" asChild>
              <a href={`https://${account.domain}`} target="_blank" rel="noopener noreferrer" title="Website">
                <Globe className="h-3.5 w-3.5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground" asChild>
              <a href="#" title="LinkedIn"><FaLinkedin className="h-3.5 w-3.5" /></a>
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground" asChild>
              <a href="#" title="X"><FaXTwitter className="h-3.5 w-3.5" /></a>
            </Button>
          </div>
        </div>
      </div>

      {/* Account summary */}
      {detail && (
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-semibold text-foreground">Account summary</p>
          <p className="text-sm leading-relaxed text-foreground">{detail.summary}</p>
        </div>
      )}

      <Separator />

      <NboStrategySection
        entityName={account.account}
        defaultStrategy={account.strategy}
        defaultOutcome={account.outcome}
        strategiesData={strategies}
      />

      <Separator />

      <NextMessagesSection messages={account.nextMessages} />


    </div>
  )
}
