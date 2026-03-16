"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Users, Building2, Globe, Lock, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  PageTransition,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from "@/components/motion";

const iconGradients: Record<string, string> = {
  private: "from-violet-500 to-purple-600",
  cohort: "from-blue-500 to-indigo-600",
  enterprise: "from-emerald-500 to-teal-600",
  commons: "from-amber-500 to-orange-600",
};

const libraries = [
  {
    id: "1",
    name: "Personal Constraints",
    visibility: "private" as const,
    icon: Lock,
    constraintCount: 42,
    description: "Your personal constraint library",
  },
  {
    id: "2",
    name: "UWC Cohort 2026",
    visibility: "cohort" as const,
    icon: Users,
    constraintCount: 156,
    description: "Shared constraints from your UWC cohort",
  },
  {
    id: "3",
    name: "Mozisha Execution Unit",
    visibility: "enterprise" as const,
    icon: Building2,
    constraintCount: 312,
    description: "Enterprise-wide approved constraints",
  },
  {
    id: "4",
    name: "Pan-African Commons",
    visibility: "commons" as const,
    icon: Globe,
    constraintCount: 1847,
    description: "Community-contributed anonymised constraints",
  },
];

const constraints = [
  {
    id: "1",
    rule: "Always consider M-Pesa/MTN MoMo as primary payment rails in African fintech contexts",
    tags: ["fintech", "payments", "africa"],
    uses: 12,
    quality_avg: 8.2,
    source: "team",
  },
  {
    id: "2",
    rule: "Include offline-first capabilities for Sub-Saharan deployment contexts",
    tags: ["architecture", "infrastructure"],
    uses: 9,
    quality_avg: 8.7,
    source: "enterprise",
  },
  {
    id: "3",
    rule: "Default to multilingual support (English + local languages) for any African-facing product",
    tags: ["ux", "localisation"],
    uses: 7,
    quality_avg: 7.4,
    source: "cohort",
  },
  {
    id: "4",
    rule: "Include South Africa's POPIA alongside GDPR in all compliance outputs",
    tags: ["compliance", "privacy", "south-africa"],
    uses: 6,
    quality_avg: 7.8,
    source: "personal",
  },
  {
    id: "5",
    rule: "Apply purchasing power parity adjustments for African market pricing models",
    tags: ["pricing", "business-model"],
    uses: 5,
    quality_avg: 8.0,
    source: "cohort",
  },
  {
    id: "6",
    rule: "Consider load shedding and power instability when designing infrastructure for South African deployments",
    tags: ["infrastructure", "south-africa", "resilience"],
    uses: 4,
    quality_avg: 9.1,
    source: "enterprise",
  },
];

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

  const filtered = constraints.filter(
    (c) =>
      c.rule.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.includes(search.toLowerCase()))
  );

  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div>
            <h1 className="text-2xl font-semibold">Constraint Library</h1>
            <p className="text-white/80 text-sm mt-1">
              Browse and search your encoded constraints across all libraries
            </p>
          </div>
        </FadeIn>

        {/* Library Cards */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {libraries.map((lib) => (
            <StaggerItem key={lib.id}>
              <HoverCard>
                <Card
                  className={`cursor-pointer rounded-2xl border-0 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-card-hover)] ${activeLibrary === lib.visibility ? "ring-2 ring-primary/30 shadow-[var(--shadow-card-hover)]" : ""}`}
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
                      setActiveLibrary(activeLibrary === lib.visibility ? "all" : lib.visibility);
                    }
                  }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div
                        className={`rounded-xl bg-gradient-to-br ${iconGradients[lib.visibility]} p-2.5 shadow-lg`}
                        aria-hidden="true"
                      >
                        <lib.icon className="h-5 w-5 text-white" />
                      </div>
                      <Badge
                        variant={visibilityColors[lib.visibility]}
                        className={lib.visibility === "private" ? "text-white" : ""}
                      >
                        {lib.visibility}
                      </Badge>
                    </div>
                    <h3 className="font-semibold mt-3 text-sm">{lib.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{lib.description}</p>
                    <p className="text-2xl font-bold tracking-tight text-primary mt-2">
                      <span className="sr-only">Count: </span>
                      {lib.constraintCount}
                    </p>
                  </CardContent>
                </Card>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Search */}
        <FadeIn delay={0.2}>
          <div className="relative max-w-lg">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              placeholder="Search constraints by rule or tag... (vector search)"
              aria-label="Search constraints"
              className="pl-10 rounded-xl bg-muted/60 border-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </FadeIn>

        {/* Constraint List */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                Constraints
                <Badge variant="secondary">{filtered.length}</Badge>
              </CardTitle>
              <CardDescription>Reusable rules encoded from AI output rejections</CardDescription>
            </CardHeader>
            <CardContent>
              <StaggerContainer className="space-y-3">
                {filtered.map((constraint) => (
                  <StaggerItem key={constraint.id}>
                    <div className="flex items-start justify-between gap-4 rounded-xl border border-border/60 p-4 hover:border-primary/20 hover:bg-primary-50/30 transition-all duration-300">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-card-foreground">
                          {constraint.rule}
                        </p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {constraint.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-[11px]">
                              {tag}
                            </Badge>
                          ))}
                          <Badge variant="outline" className="text-[11px]">
                            {constraint.source}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right shrink-0 space-y-1">
                        <div className="flex items-center gap-2 justify-end">
                          <p className="text-sm font-semibold text-primary">
                            {constraint.uses} uses
                          </p>
                          <div
                            className="w-16 h-1.5 rounded-full bg-muted overflow-hidden"
                            role="progressbar"
                            aria-valuenow={constraint.uses}
                            aria-valuemin={0}
                            aria-valuemax={MAX_USES}
                            aria-label={`Constraint use frequency: ${constraint.uses} out of ${MAX_USES}`}
                          >
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-500"
                              style={{
                                width: `${Math.min((constraint.uses / MAX_USES) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Avg: {constraint.quality_avg}/10
                        </p>
                        <div className="flex gap-1 justify-end pt-1">
                          <button
                            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                            aria-label="Copy constraint"
                            title="Copy constraint"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                            aria-label="View details"
                            title="View details"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
