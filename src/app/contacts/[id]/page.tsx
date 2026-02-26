"use client"

import { use } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { FaLinkedin } from "react-icons/fa6"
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
import { people } from "@/components/people/mock-data"
import { personDetails } from "@/components/people/detail-data"
import { strategies } from "@/components/accounts/strategies-data"
import { NboStrategySection } from "@/components/nbo/nbo-strategy-section"
import { cn } from "@/lib/utils"

function sophisticationBadgeClass(score: number) {
  if (score >= 80) return "bg-emerald-100 text-emerald-700"
  if (score >= 60) return "bg-amber-100 text-amber-700"
  return "bg-red-100 text-red-700"
}

export default function PersonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const person = people.find((p) => p.id === id)
  const detail = personDetails[id]

  if (!person) {
    return <div className="text-muted-foreground text-sm">Person not found.</div>
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/contacts">All Contacts</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{person.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-muted text-lg font-semibold text-muted-foreground">
          {person.initials}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{person.name}</h1>
            <Badge className={cn("text-xs font-semibold tabular-nums", sophisticationBadgeClass(person.sophisticationScore))}>
              {person.sophisticationScore}
            </Badge>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-medium",
                person.activityStatus === "Active" && "text-emerald-600",
                person.activityStatus === "Slipping" && "text-amber-600",
                person.activityStatus === "Churned" && "text-red-600"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  person.activityStatus === "Active" && "bg-emerald-500",
                  person.activityStatus === "Slipping" && "bg-amber-500",
                  person.activityStatus === "Churned" && "bg-red-500"
                )}
              />
              {person.activityStatus}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{person.title}</span>
            <span className="text-muted-foreground/40">·</span>
            <Link
              href={`/accounts/${person.account.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground hover:underline"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${person.accountDomain}&size=32`}
                alt=""
                className="h-3.5 w-3.5 rounded"
              />
              {person.account}
            </Link>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            {detail?.linkedIn && (
              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground" asChild>
                <a href={`https://linkedin.com/in/${detail.linkedIn}`} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <FaLinkedin className="h-3.5 w-3.5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Person summary */}
      {detail && (
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-semibold text-foreground">Person summary</p>
          <p className="text-sm leading-relaxed text-foreground">{detail.summary}</p>
        </div>
      )}

      <Separator />

      <NboStrategySection
        entityName={person.name}
        defaultStrategy={person.strategy}
        defaultOutcome={person.nextBestOutcome}
        strategiesData={strategies}
      />

      <Separator />

      {detail?.nextMessages && detail.nextMessages.length > 0 && (
        <NextMessagesSection messages={detail.nextMessages} />
      )}
    </div>
  )
}
