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
import Image from "next/image";
import { api } from "@/lib/api";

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
      className="lg:hidden fixed top-5 left-4 z-50 rounded-xl bg-white border border-slate-200 p-2.5 shadow-sm hover:bg-slate-50 transition-colors cursor-pointer"
      aria-label="Open menu"
    >
      <Menu className="h-5 w-5 text-slate-600" />
    </button>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [monthsCompressed, setMonthsCompressed] = useState(0);
  const [totalRejections, setTotalRejections] = useState(0);

  useEffect(() => {
    api
      .get<{
        totalRejections: number;
        totalMonthsCompressed: number;
      }>("/dashboard/stats")
      .then((data) => {
        setMonthsCompressed(data.totalMonthsCompressed ?? 0);
        setTotalRejections(data.totalRejections ?? 0);
      })
      .catch(() => {});
  }, []);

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
      {/* Logo Section */}
      <div
        className={cn(
          "flex flex-col px-5 pt-6 pb-4",
          collapsed && !mobileOpen ? "h-[88px] items-center justify-center" : "items-center"
        )}
      >
        <div className="flex w-full items-center justify-between mb-4">
          {(!collapsed || mobileOpen) && <div className="w-8" /> /* Spacer to help center logo */}
          <Link href="/dashboard" className="flex items-center justify-center">
            <div className="flex items-center justify-center">
              <Image
                src="/mozishaweb.svg"
                alt="Mozisha Logo"
                width={collapsed && !mobileOpen ? 40 : 150}
                height={collapsed && !mobileOpen ? 40 : 150}
              />
            </div>
          </Link>

          {/* Desktop collapse toggle */}
          <button
            onClick={() => (mobileOpen ? setMobileOpen(false) : setCollapsed(!collapsed))}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all cursor-pointer"
            aria-label={
              mobileOpen ? "Close menu" : collapsed ? "Expand sidebar" : "Collapse sidebar"
            }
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
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Main Navigation">
        {(!collapsed || mobileOpen) && (
          <p
            className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400"
            aria-hidden="true"
          ></p>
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
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 relative",
                    isActive
                      ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                  title={collapsed && !mobileOpen ? item.label : undefined}
                  aria-label={collapsed && !mobileOpen ? item.label : undefined}
                >
                  <item.icon
                    className={cn(
                      "h-[18px] w-[18px] shrink-0",
                      isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900"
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
            className="rounded-xl bg-slate-900 p-4 text-white relative overflow-hidden group shadow-md"
            aria-labelledby="experience-compression-title"
          >
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
              <Sparkles className="h-8 w-8" />
            </div>
            <p
              id="experience-compression-title"
              className="text-xs font-bold leading-tight relative z-10"
            >
              Experience Compression
            </p>
            <p className="text-[11px] text-slate-300 mt-1 leading-snug relative z-10">
              {monthsCompressed} months compressed from {totalRejections} rejections
            </p>
            <div
              className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden relative z-10"
              role="progressbar"
              aria-valuenow={monthsCompressed}
              aria-valuemin={0}
              aria-valuemax={18}
              aria-label="Experience compression progress"
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${(monthsCompressed / 18) * 100}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1 relative z-10 font-medium">
              {monthsCompressed} / 18 months target
            </p>
          </section>
        </div>
      )}

      {/* Bottom */}
      <div className="border-t border-slate-100 px-3 py-3 space-y-0.5">
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title={collapsed && !mobileOpen ? item.label : undefined}
            aria-label={collapsed && !mobileOpen ? item.label : undefined}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0 text-slate-400" aria-hidden="true" />
            {(!collapsed || mobileOpen) && <span>{item.label}</span>}
          </Link>
        ))}
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
          aria-label="Log out"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0 text-slate-400" aria-hidden="true" />
          {(!collapsed || mobileOpen) && <span>Log Out</span>}
        </button>

        {/* User card */}
        {(!collapsed || mobileOpen) && user && (
          <div
            className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-100"
            aria-label={`Logged in as ${user.email}`}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white text-xs font-bold shadow-sm"
              aria-hidden="true"
            >
              {(user.firstName?.[0] ?? "").toUpperCase() +
                (user.lastName?.[0] ?? "").toUpperCase() || "ME"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold truncate text-slate-900">{user.email}</p>
              <p className="text-[10px] text-slate-500 font-medium capitalize truncate">
                {user.role}
              </p>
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
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "lg:hidden fixed left-0 top-0 z-50 flex h-screen w-[272px] flex-col border-r border-slate-200 bg-white text-slate-900 transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex fixed left-0 top-0 z-40 h-screen flex-col border-r border-slate-200 bg-white text-slate-900 transition-all duration-300",
          collapsed ? "w-[72px]" : "w-[272px]"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
