"use client";

import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  XCircle,
  BookOpen,
  Briefcase,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Globe,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/rejections", label: "Rejections", icon: XCircle },
  { href: "/dashboard/library", label: "Constraint Library", icon: BookOpen },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/commons", label: "Pan-African Commons", icon: Globe },
];

const bottomItems = [
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[272px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-[72px] items-center justify-between px-5">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-brand)] shadow-md shadow-primary/20">
              <span className="text-sm font-bold text-white">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground leading-tight">Mozisha</span>
              <span className="text-[11px] text-muted-foreground leading-tight">Taste Engine</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-brand)] shadow-md shadow-primary/20">
            <span className="text-sm font-bold text-white">M</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {!collapsed && (
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Menu
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 relative",
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/25"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className={cn("h-[18px] w-[18px] shrink-0", isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Upgrade / CTA card */}
      {!collapsed && (
        <div className="px-3 pb-2">
          <div className="rounded-xl bg-[image:var(--gradient-hero)] p-4 text-white">
            <Sparkles className="h-5 w-5 mb-2 text-primary-light" />
            <p className="text-xs font-semibold leading-tight">Taste Bar Growing</p>
            <p className="text-[11px] text-white/70 mt-1 leading-snug">
              127 rejections encoded. Keep building your judgment portfolio.
            </p>
            <div className="mt-3 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-[65%] rounded-full bg-white/80 transition-all" />
            </div>
          </div>
        </div>
      )}

      {/* Bottom */}
      <div className="border-t border-border px-3 py-3 space-y-0.5">
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>

        {/* User card */}
        {!collapsed && user && (
          <div className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-xl bg-muted/60">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[image:var(--gradient-brand)] text-white text-xs font-semibold shadow-sm">
              {user.email?.substring(0, 2).toUpperCase() || "ME"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user.email}</p>
              <p className="text-[11px] text-muted-foreground capitalize truncate">{user.role}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
