"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Users, Building2, Globe, Lock, Copy, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import {
  PageTransition,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from "@/components/motion";
import { api } from "@/lib/api";
import { LibrarySkeleton } from "@/components/skeletons";
import type { Library, Constraint, PaginatedResponse } from "@/types";

const iconGradients: Record<string, string> = {
  private: "bg-purple-50 text-purple-600 border-purple-100",
  cohort: "bg-blue-50 text-blue-600 border-blue-100",
  enterprise: "bg-emerald-50 text-emerald-600 border-emerald-100",
  commons: "bg-amber-50 text-amber-600 border-amber-100",
};

const visibilityIcons: Record<string, typeof Lock> = {
  private: Lock,
  cohort: Users,
  enterprise: Building2,
  commons: Globe,
};

const visibilityColors: Record<string, "default" | "primary" | "secondary" | "success"> = {
  private: "default",
  cohort: "secondary",
  enterprise: "primary",
  commons: "success",
};

const MAX_USES = 12;

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [activeLibrary, setActiveLibrary] = useState("all");
  const [libraries, setLibraries] = useState<Library[]>([]);
  const [constraints, setConstraints] = useState<Constraint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [libs, cons] = await Promise.all([
          api.get<Library[]>("/libraries"),
          api.get<PaginatedResponse<Constraint>>("/constraints?page=1&limit=20"),
        ]);
        setLibraries(Array.isArray(libs) ? libs : []);
        setConstraints(cons.data ?? []);
      } catch (err) {
        console.error("Failed to fetch library data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filtered = constraints.filter((c) => {
    const matchesSearch =
      !search ||
      c.rule.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.includes(search.toLowerCase()));

    const matchesLibrary = activeLibrary === "all" || c.source === activeLibrary;

    return matchesSearch && matchesLibrary;
  });

  if (loading) {
    return (
      <PageTransition>
        <LibrarySkeleton />
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-8">
        <FadeIn>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Constraint Library</h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              Browse and search your encoded constraints across all libraries
            </p>
          </div>
        </FadeIn>

        {/* Library Cards */}
        {libraries.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {libraries.map((lib) => {
              const IconComponent = visibilityIcons[lib.visibility] || BookOpen;
              return (
                <StaggerItem key={lib.id}>
                  <HoverCard>
                    <Card
                      className={`cursor-pointer rounded-2xl border-slate-200/60 shadow-sm transition-all hover:shadow-md bg-white ${activeLibrary === lib.visibility ? "ring-2 ring-primary/40 border-primary/20" : ""}`}
                      onClick={() =>
                        setActiveLibrary(activeLibrary === lib.visibility ? "all" : lib.visibility)
                      }
                      role="button"
                      tabIndex={0}
                      aria-pressed={activeLibrary === lib.visibility}
                      aria-label={`Filter by ${lib.name}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveLibrary(
                            activeLibrary === lib.visibility ? "all" : lib.visibility
                          );
                        }
                      }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div
                            className={`rounded-xl ${iconGradients[lib.visibility] || ""} p-2.5 shadow-sm border`}
                            aria-hidden="true"
                          >
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <Badge
                            variant={visibilityColors[lib.visibility]}
                            className="font-bold text-[10px] uppercase tracking-wider"
                          >
                            {lib.visibility}
                          </Badge>
                        </div>
                        <h3 className="font-bold mt-4 text-sm text-slate-900">{lib.name}</h3>
                        <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                          {lib.description}
                        </p>
                        <div className="mt-4 flex items-end justify-between">
                          <p className="text-3xl font-black tracking-tight text-primary">
                            {lib.constraintCount ?? 0}
                          </p>
                          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-tighter mb-1.5">
                            Rules
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        ) : (
          <FadeIn>
            <Card className="rounded-2xl border-slate-200 shadow-sm bg-white p-12 text-center">
              <BookOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-500">No libraries found</p>
            </Card>
          </FadeIn>
        )}

        {/* Search */}
        <FadeIn delay={0.2}>
          <div className="relative max-w-lg">
            <Search
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              placeholder="Search constraints by rule or tag..."
              aria-label="Search constraints"
              className="pl-11 h-12 rounded-xl bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-sm font-medium focus-visible:ring-primary/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </FadeIn>

        {/* Constraint List */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl border-slate-200 shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b border-slate-50 pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <CardTitle className="text-slate-900 font-bold">Constraints</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">
                      Reusable rules encoded from AI output rejections
                    </CardDescription>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-slate-100 text-slate-600 font-bold px-3 py-1 rounded-full border border-slate-200"
                >
                  {filtered.length} total
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {filtered.length > 0 ? (
                <StaggerContainer className="divide-y divide-slate-50">
                  {filtered.map((constraint) => (
                    <StaggerItem key={constraint.id}>
                      <div className="flex items-start justify-between gap-6 p-6 hover:bg-slate-50 transition-all duration-300 group">
                        <div className="flex-1 min-w-0">
                          <p className="text-[15px] font-bold text-slate-900 leading-relaxed group-hover:text-primary transition-colors cursor-pointer">
                            {constraint.rule}
                          </p>
                          <div className="flex items-center gap-2 mt-4 flex-wrap">
                            {constraint.tags.map((tag) => (
                              <Badge
                                key={tag}
                                className="text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 transition-colors"
                              >
                                {tag}
                              </Badge>
                            ))}
                            <Badge
                              variant="outline"
                              className="text-[10px] font-bold border-slate-200 text-slate-400 bg-white"
                            >
                              {constraint.source}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right shrink-0 space-y-3">
                          <div className="flex items-center gap-3 justify-end">
                            <p className="text-sm font-extrabold text-slate-900">
                              {constraint.uses} uses
                            </p>
                            <div
                              className="w-20 h-2 rounded-full bg-slate-100 overflow-hidden shadow-inner"
                              role="progressbar"
                              aria-valuenow={constraint.uses}
                              aria-valuemin={0}
                              aria-valuemax={MAX_USES}
                              aria-label={`Constraint use frequency: ${constraint.uses} out of ${MAX_USES}`}
                            >
                              <div
                                className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
                                style={{
                                  width: `${Math.min((constraint.uses / MAX_USES) * 100, 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                          <div className="flex items-center justify-end gap-1.5 text-[11px] text-slate-400 font-bold uppercase tracking-tighter">
                            Avg Score:{" "}
                            <span className="text-slate-900">{constraint.qualityAvg}/10</span>
                          </div>
                          <div className="flex gap-2 justify-end pt-2">
                            <button
                              className="h-9 w-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-slate-900 hover:bg-white hover:border-slate-300 transition-all shadow-sm cursor-pointer"
                              aria-label="Copy constraint"
                              title="Copy constraint"
                            >
                              <Copy className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              className="h-9 w-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-primary hover:bg-white hover:border-primary/30 transition-all shadow-sm cursor-pointer"
                              aria-label="View details"
                              title="View details"
                            >
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              ) : (
                <div className="p-12 text-center">
                  <Search className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-medium text-slate-500">No constraints found</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Try adjusting your search or selected library
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
