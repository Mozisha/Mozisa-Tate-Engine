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
  Menu,
  X,
  GitBranchPlus,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/judgment-loop", label: "Judgment Loop", icon: GitBranchPlus },
  { href: "/dashboard/rejections", label: "Rejections", icon: XCircle },
  { href: "/dashboard/library", label: "Constraint Library", icon: BookOpen },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/commons", label: "Pan-African Commons", icon: Globe },
];

const bottomItems = [{ href: "/dashboard/settings", label: "Settings", icon: Settings }];

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden fixed top-5 left-4 z-50 rounded-xl bg-card border border-border p-2.5 shadow-md cursor-pointer"
      aria-label="Open menu"
    >
      <Menu className="h-5 w-5" />
    </button>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex h-[72px] items-center justify-between px-5">
        {(!collapsed || mobileOpen) && (
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-brand)] shadow-md shadow-primary/20">
              <span className="text-sm font-bold text-white">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-card-foreground leading-tight">
                Mozisha
              </span>
              <span className="text-[11px] text-card-foreground/70 leading-tight">
                Taste Engine
              </span>
            </div>
          </Link>
        )}
        {collapsed && !mobileOpen && (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-brand)] shadow-md shadow-primary/20">
            <span className="text-sm font-bold text-white">M</span>
          </div>
        )}
        {/* Desktop collapse toggle */}
        <button
          onClick={() => (mobileOpen ? setMobileOpen(false) : setCollapsed(!collapsed))}
          className="rounded-lg p-1.5 text-card-foreground/60 hover:bg-black/5 hover:text-card-foreground transition-all cursor-pointer"
          aria-label={mobileOpen ? "Close menu" : collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : collapsed ? (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Main Navigation">
        {(!collapsed || mobileOpen) && (
          <p
            className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-card-foreground/40"
            aria-hidden="true"
          >
            Menu
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 relative",
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/25"
                      : "text-card-foreground/70 hover:bg-black/5 hover:text-card-foreground"
                  )}
                  title={collapsed && !mobileOpen ? item.label : undefined}
                  aria-label={collapsed && !mobileOpen ? item.label : undefined}
                >
                  <item.icon
                    className={cn(
                      "h-[18px] w-[18px] shrink-0",
                      isActive
                        ? "text-white"
                        : "text-card-foreground/60 group-hover:text-card-foreground"
                    )}
                    aria-hidden="true"
                  />
                  {(!collapsed || mobileOpen) && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Taste bar card */}
      {(!collapsed || mobileOpen) && (
        <div className="px-3 pb-2">
          <section
            className="rounded-xl bg-[image:var(--gradient-hero)] p-4 text-white"
            aria-labelledby="experience-compression-title"
          >
            <Sparkles className="h-5 w-5 mb-2 text-primary-light" aria-hidden="true" />
            <p id="experience-compression-title" className="text-xs font-semibold leading-tight">
              Experience Compression
            </p>
            <p className="text-[11px] text-white/70 mt-1 leading-snug">
              4.7 months compressed from 127 rejections
            </p>
            <div
              className="mt-3 h-1.5 rounded-full bg-white/20 overflow-hidden"
              role="progressbar"
              aria-valuenow={4.7}
              aria-valuemin={0}
              aria-valuemax={18}
              aria-label="Experience compression progress"
            >
              <div
                className="h-full rounded-full bg-white/80 transition-all"
                style={{ width: `${(4.7 / 18) * 100}%` }}
              />
            </div>
            <p className="text-[10px] text-white/50 mt-1">4.7 / 18 months target</p>
          </section>
        </div>
      )}

      {/* Bottom */}
      <div className="border-t border-border px-3 py-3 space-y-0.5">
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-card-foreground/70 hover:bg-black/5 hover:text-card-foreground transition-colors"
            title={collapsed && !mobileOpen ? item.label : undefined}
            aria-label={collapsed && !mobileOpen ? item.label : undefined}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            {(!collapsed || mobileOpen) && <span>{item.label}</span>}
          </Link>
        ))}
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-card-foreground/70 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
          aria-label="Log out"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          {(!collapsed || mobileOpen) && <span>Log Out</span>}
        </button>

        {/* User card */}
        {(!collapsed || mobileOpen) && user && (
          <div
            className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-xl bg-black/5"
            aria-label={`Logged in as ${user.email}`}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[image:var(--gradient-brand)] text-white text-xs font-semibold shadow-sm"
              aria-hidden="true"
            >
              {user.email?.substring(0, 2).toUpperCase() || "ME"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user.email}</p>
              <p className="text-[11px] text-card-foreground/50 capitalize truncate">{user.role}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile menu button */}
      <MobileMenuButton onClick={() => setMobileOpen(true)} />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "lg:hidden fixed left-0 top-0 z-50 flex h-screen w-[272px] flex-col border-r border-border bg-card text-card-foreground transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex fixed left-0 top-0 z-40 h-screen flex-col border-r border-border bg-card text-card-foreground transition-all duration-300",
          collapsed ? "w-[72px]" : "w-[272px]"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
