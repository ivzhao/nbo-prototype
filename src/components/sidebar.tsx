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
  LayoutGrid,
  House,
  Plus,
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
      "flex flex-shrink-0 flex-col border-r bg-background px-2 transition-all duration-200",
      collapsed ? "w-14 items-center" : "w-64"
    )}>

      {/* User header — 48px tall with border-b, matches tab bar and right panel header */}
      {!collapsed ? (
        <div className="flex h-[48px] items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatar}
            alt={user.name}
            className="h-8 w-8 flex-shrink-0 rounded-full object-cover ring-2 ring-border"
          />
          <div className="ml-2 flex flex-1 flex-col gap-0.5">
            <span className="text-sm font-medium leading-tight text-foreground">{user.name}</span>
            <span className="text-xs leading-tight text-muted-foreground">{user.role}</span>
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
      ) : (
        <div className="flex h-[48px] w-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatar}
            alt={user.name}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-border"
          />
        </div>
      )}

      {!collapsed ? (
        <div className="flex flex-col pt-5">
          {/* Home */}
          <NavItem href="/" icon={<House className="h-4 w-4" />} label="Home" active={is("/")} />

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
            <NavItem href="/tasks" icon={<SquareCheckBig className="h-4 w-4" />} label="Tasks" active={is("/tasks")} />
            <NavItem href="/meetings" icon={<CalendarDays className="h-4 w-4" />} label="Meetings" active={is("/meetings")} />
          </div>

          {/* Chats */}
          <SectionLabel label="Chats" />
          <button className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
            <Plus className="h-4 w-4 flex-shrink-0" />
            New chat
          </button>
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
          {[
            { href: "/", icon: <House className="h-4 w-4" />, active: is("/") },
            { href: "/accounts",      icon: <Building2 className="h-4 w-4" />,  active: is("/accounts") },
            { href: "/opportunities", icon: <Briefcase className="h-4 w-4" />,  active: is("/opportunities") },
            { href: "/workspaces",    icon: <LayoutGrid className="h-4 w-4" />, active: is("/workspaces") },
            { href: "/contacts",      icon: <UserRound className="h-4 w-4" />,  active: is("/contacts") },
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

    </aside>
  )
}
