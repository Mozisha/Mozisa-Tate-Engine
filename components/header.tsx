"use client";

import { Bell, Search, Plus, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";
import { LogRejectionDialog } from "@/components/log-rejection-dialog";

export function Header() {
  const { user } = useAuth();
  const [showLogDialog, setShowLogDialog] = useState(false);
  const initials = user?.email ? user.email.substring(0, 2).toUpperCase() : "ME";

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[64px] lg:h-[72px] items-center justify-between border-b border-border px-4 lg:px-6 glass">
        {/* Spacer for mobile menu button */}
        <div className="w-10 lg:hidden" />

        {/* Search */}
        <div className="relative w-full max-w-md hidden sm:block">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
            aria-hidden="true"
          />
          <input
            placeholder="Search constraints, rejections, tags..."
            aria-label="Search constraints, rejections, tags"
            className="flex h-10 w-full rounded-xl border-0 bg-white/10 pl-10 pr-20 text-sm placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:bg-white focus-visible:text-card-foreground transition-all"
          />
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 text-[11px] text-muted-foreground/50"
            aria-hidden="true"
          >
            <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
              <Command className="inline h-2.5 w-2.5" />K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile search button */}
          <button
            className="sm:hidden rounded-xl p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            aria-label="Open search"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <Button
            variant="primary"
            size="md"
            onClick={() => setShowLogDialog(true)}
            className="rounded-xl shadow-md shadow-primary/20 hidden sm:inline-flex"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Log Rejection</span>
          </Button>

          {/* Mobile FAB for log rejection */}
          <Button
            variant="primary"
            size="icon"
            onClick={() => setShowLogDialog(true)}
            className="rounded-xl shadow-md shadow-primary/20 sm:hidden"
            aria-label="Log rejection"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </Button>

          <button
            className="relative rounded-xl p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
          </button>

          <div className="h-6 w-px bg-border mx-1 hidden sm:block" aria-hidden="true" />

          <button
            className="hidden sm:flex items-center gap-2.5 rounded-xl p-1.5 pr-3 hover:bg-muted transition-all cursor-pointer"
            aria-label="User account"
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-brand)] text-white text-xs font-semibold shadow-sm"
              aria-hidden="true"
            >
              {initials}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-medium leading-tight">{user?.email || "Demo User"}</p>
              <p className="text-[11px] text-muted-foreground leading-tight capitalize">
                {user?.role || "orchestrator"}
              </p>
            </div>
          </button>
        </div>
      </header>

      <LogRejectionDialog open={showLogDialog} onClose={() => setShowLogDialog(false)} />
    </>
  );
}
