"use client";

import { Bell, Search, Plus, Command, LogOut, User, Settings as SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useState, useRef, useEffect } from "react";
import { LogRejectionDialog } from "@/components/log-rejection-dialog";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export function Header() {
  const { user, logout } = useAuth();
  const [showLogDialog, setShowLogDialog] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const initials = user?.email ? user.email.substring(0, 2).toUpperCase() : "ME";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[64px] lg:h-[72px] items-center justify-between border-b border-blue-200 px-4 lg:px-6 bg-[#D8EAFE] text-slate-900 shadow-sm">
        {/* Spacer for mobile menu button */}
        <div className="w-10 lg:hidden" />

        {/* Search */}
        <div className="relative w-full max-w-md hidden sm:block">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            placeholder="Search constraints, rejections, tags..."
            aria-label="Search constraints, rejections, tags"
            className="flex h-10 w-full rounded-xl border border-blue-200/50 bg-white/60 pl-10 pr-20 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white transition-all"
          />
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 text-[11px] text-slate-400"
            aria-hidden="true"
          >
            <kbd className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px]">
              <Command className="inline h-2.5 w-2.5" />K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile search button */}
          <button
            className="sm:hidden rounded-xl p-2.5 text-slate-600 hover:bg-white/40 hover:text-slate-900 transition-all cursor-pointer"
            aria-label="Open search"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowLogDialog(true)}
            className="rounded-xl shadow-md shadow-secondary/20 hidden sm:inline-flex"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Log Rejection</span>
          </Button>

          {/* Mobile FAB for log rejection */}
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setShowLogDialog(true)}
            className="rounded-xl shadow-md shadow-secondary/20 sm:hidden"
            aria-label="Log rejection"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </Button>

          <button
            className="relative rounded-xl p-2.5 text-slate-600 hover:bg-white/40 hover:text-slate-900 transition-all cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-[#D8EAFE]" />
          </button>

          <div className="h-6 w-px bg-slate-300 mx-1 hidden sm:block" aria-hidden="true" />

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="hidden sm:flex items-center gap-2.5 rounded-xl p-1.5 pr-3 hover:bg-white/40 transition-all cursor-pointer text-slate-900"
              aria-label="User account"
              aria-haspopup="true"
              aria-expanded={showProfileDropdown}
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-brand)] text-white text-xs font-semibold shadow-sm"
                aria-hidden="true"
              >
                {initials}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-xs font-semibold leading-tight">{user?.email || "Demo User"}</p>
                <p className="text-[11px] text-slate-500 leading-tight capitalize">
                  {user?.role || "orchestrator"}
                </p>
              </div>
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50"
                >
                  <div className="px-3 py-2 mb-2 border-b border-slate-50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Account
                    </p>
                    <p className="text-xs font-bold text-slate-900 truncate mt-1">{user?.email}</p>
                  </div>

                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    Profile Settings
                  </Link>

                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      logout();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <LogRejectionDialog open={showLogDialog} onClose={() => setShowLogDialog(false)} />
    </>
  );
}
