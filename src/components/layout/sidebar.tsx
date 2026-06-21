"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  PenSquare,
  Wrench,
  Package,
  Database,
  FileText,
  BarChart3,
  HelpCircle,
  Settings,
  Truck,
} from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { href: "/daily-entry", label: "Daily Entry", icon: PenSquare },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workshop", label: "Workshop", icon: Wrench },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/master-data", label: "Master Data", icon: Database },
  { href: "/logs", label: "Logs", icon: FileText },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
]

const bottomNavItems = [
  { href: "/support", label: "Support", icon: HelpCircle },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/" || pathname === "/dashboard"
    }
    return pathname.startsWith(href)
  }

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background">
      {/* Logo Section */}
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Truck className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Alexandria</span>
          <span className="text-xs text-muted-foreground">Industrial Operations</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 border-t p-4">
        <div className="flex flex-col gap-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
