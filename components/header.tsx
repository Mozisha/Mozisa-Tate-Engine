"use client";

import { Bell, Search, Plus, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";
import { LogRejectionDialog } from "@/components/log-rejection-dialog";

export function Header() {
  const { user } = useAuth();
  const [showLogDialog, setShowLogDialog] = useState(false);
  const initials = user?.email
    ? user.email.substring(0, 2).toUpperCase()
    : "ME";

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border px-6 glass">
        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search constraints, rejections, tags..."
            className="flex h-10 w-full rounded-xl border-0 bg-muted/60 pl-10 pr-20 text-sm placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:bg-muted transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[11px] text-muted-foreground/50">
            <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
              <Command className="inline h-2.5 w-2.5" />K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setShowLogDialog(true)}
            className="rounded-xl shadow-md shadow-primary/20"
          >
            <Plus className="h-4 w-4" />
            Log Rejection
          </Button>

          <button className="relative rounded-xl p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
          </button>

          <div className="h-6 w-px bg-border mx-1" />

          <button className="flex items-center gap-2.5 rounded-xl p-1.5 pr-3 hover:bg-muted transition-all cursor-pointer">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-brand)] text-white text-xs font-semibold shadow-sm">
              {initials}
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-medium leading-tight">{user?.email || "Demo User"}</p>
              <p className="text-[11px] text-muted-foreground leading-tight capitalize">{user?.role || "orchestrator"}</p>
            </div>
          </button>
        </div>
      </header>

      <LogRejectionDialog open={showLogDialog} onClose={() => setShowLogDialog(false)} />
    </>
  );
}
