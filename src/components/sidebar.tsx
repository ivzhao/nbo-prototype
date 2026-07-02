"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Briefcase,
  Building2,
  CalendarDays,
  ChevronsLeft,
  ChevronsRight,
  Headphones,
  LayoutGrid,
  House,
  Inbox,
  MessageCircle,
  Search,
  Sparkles,
  SquareCheckBig,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useRecents } from "@/components/recents-context"

// ── Mock user ─────────────────────────────────────────────────────────────────
const user = { name: "Henry Mckenna", role: "Account Executive", avatar: "/henry.webp" }

// ── Nav item ──────────────────────────────────────────────────────────────────
function NavItem({
  href,
  icon,
  label,
  active,
}: {
  href: string
  icon: React.ReactNode
  label: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
        active
          ? "bg-accent font-medium text-accent-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <span className="flex-shrink-0">{icon}</span>
      {label}
    </Link>
  )
}

// ── Section label ─────────────────────────────────────────────────────────────
function SectionLabel({ label }: { label: string }) {
  return (
    <p className="pb-1 pl-2 pt-3 text-xs text-muted-foreground">
      {label}
    </p>
  )
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const { recents } = useRecents()

  const is = (prefix: string) => pathname === prefix || (prefix !== "/" && pathname.startsWith(prefix))

  return (
    <aside className={cn(
      "flex flex-shrink-0 flex-col border-r px-2 transition-all duration-200",
      collapsed ? "w-14 items-center" : "w-64"
    )} style={{ backgroundColor: "#f9f8f7" }}>

      {/* Header with logo and tabs */}
      {!collapsed ? (
        <div className="flex flex-col">
          {/* Logo row */}
          <div className="flex h-[48px] items-center justify-between">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
                alt="Notion"
                className="h-7 w-7 rounded"
                style={{ width: "20px", height: "20px", marginLeft: "6px" }}
              />
              <span className="text-base font-semibold text-foreground" style={{ fontSize: "14px" }}>Notion</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-foreground"
              onClick={() => setCollapsed(true)}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
          </div>

          {/* Tab row */}
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-1">
              <Link
                href="/"
                className={cn(
                  "flex items-center justify-center rounded-full transition-colors",
                  is("/")
                    ? "bg-black/5 px-3 py-1.5 text-sm font-medium text-foreground gap-1.5"
                    : "h-8 w-8 text-muted-foreground hover:text-foreground"
                )}
              >
                <House className="h-4 w-4" />
                {is("/") && "Home"}
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
              >
                <Inbox className="h-4 w-4" />
              </Button>
              <Link
                href="/accounts"
                className={cn(
                  "flex items-center justify-center rounded-full transition-colors",
                  is("/accounts") || is("/contacts") || is("/workspaces") || is("/opportunities")
                    ? "bg-black/5 px-3 py-1.5 text-sm font-medium text-foreground gap-1.5"
                    : "h-8 w-8 text-muted-foreground hover:text-foreground"
                )}
              >
                <Briefcase className="h-4 w-4" />
                {(is("/accounts") || is("/contacts") || is("/workspaces") || is("/opportunities")) && "CRM"}
              </Link>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex h-[48px] w-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
            alt="Notion"
            className="rounded"
            style={{ width: "20px", height: "20px" }}
          />
        </div>
      )}

      {!collapsed ? (
        <div className="flex flex-col pt-3">
          {/* Recents */}
          {recents.length > 0 && (
            <>
              <SectionLabel label="Recents" />
              <div className="flex flex-col">
                {recents.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/accounts/${r.slug}`}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                      pathname === `/accounts/${r.slug}`
                        ? "bg-accent font-medium text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${r.domain}&size=64`}
                      alt={r.name}
                      className="h-5 w-5 flex-shrink-0 rounded object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none"
                      }}
                    />
                    <span className="truncate">{r.name}</span>
                  </Link>
                ))}
              </div>
            </>
          )}

          {/* Records */}
          <SectionLabel label="Records" />
          <div className="flex flex-col">
            <NavItem href="/accounts"      icon={<Building2 className="h-4 w-4" />}  label="Accounts"      active={is("/accounts")} />
            <NavItem href="/opportunities" icon={<Briefcase className="h-4 w-4" />}  label="Opportunities" active={is("/opportunities")} />
            <NavItem href="/workspaces"    icon={<LayoutGrid className="h-4 w-4" />} label="Workspaces"    active={is("/workspaces")} />
            <NavItem href="/contacts"      icon={<UserRound className="h-4 w-4" />}  label="People"        active={is("/contacts")} />
          </div>

          {/* Resources */}
          <SectionLabel label="Resources" />
          <div className="flex flex-col">
            <NavItem href="/podcasts" icon={<Headphones className="h-4 w-4" />} label="Podcast Digest" active={is("/podcasts")} />
            <NavItem href="/tasks" icon={<SquareCheckBig className="h-4 w-4" />} label="Tasks" active={is("/tasks")} />
            <NavItem href="/meetings" icon={<CalendarDays className="h-4 w-4" />} label="Meetings" active={is("/meetings")} />
          </div>

        </div>
      ) : (
        /* Collapsed — expand button + icons */
        <div className="mt-2 flex flex-col items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => setCollapsed(false)}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
          <Link
            href="/"
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              is("/")
                ? "bg-black/5 text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <House className="h-4 w-4" />
          </Link>
          {[
            { href: "/accounts",      icon: <Building2 className="h-4 w-4" />,  active: is("/accounts") },
            { href: "/opportunities", icon: <Briefcase className="h-4 w-4" />,  active: is("/opportunities") },
            { href: "/workspaces",    icon: <LayoutGrid className="h-4 w-4" />, active: is("/workspaces") },
            { href: "/contacts",      icon: <UserRound className="h-4 w-4" />,  active: is("/contacts") },
            { href: "/podcasts", icon: <Headphones className="h-4 w-4" />, active: is("/podcasts") },
            { href: "/tasks", icon: <SquareCheckBig className="h-4 w-4" />, active: is("/tasks") },
            { href: "/meetings", icon: <CalendarDays className="h-4 w-4" />, active: is("/meetings") },
          ].map(({ href, icon, active }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {icon}
            </Link>
          ))}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom new chat button */}
      {!collapsed ? (
        <div className="flex items-center gap-2 px-1 pb-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:bg-gray-50 hover:text-foreground">
            <Sparkles className="h-4 w-4" />
            New chat
          </button>
        </div>
      ) : (
        <div className="pb-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full text-muted-foreground hover:bg-white hover:text-foreground"
          >
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>
      )}

    </aside>
  )
}
