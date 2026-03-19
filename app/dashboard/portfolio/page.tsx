"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  FileJson,
  FileText,
  CheckCircle2,
  Clock,
  TrendingUp,
  Timer,
  Zap,
} from "lucide-react";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";

const portfolioStats = [
  {
    label: "Months Compressed",
    value: "4.7",
    description: "of junior experience",
    icon: Timer,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    label: "Avg Decision Density",
    value: "8.2x",
    description: "vs baseline",
    icon: Zap,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    label: "Completed Loop Cycles",
    value: "42",
    description: "Full 6-step loops",
    icon: TrendingUp,
    gradient: "from-purple-500 to-violet-600",
  },
  {
    label: "Mentor Sign-offs",
    value: "18",
    icon: CheckCircle2,
    gradient: "from-emerald-500 to-teal-600",
  },
];

const portfolioEntries = [
  {
    id: "1",
    constraint:
      "Always consider M-Pesa/MTN MoMo as primary payment rails in African fintech contexts",
    recognition: "Output assumed Western banking model",
    quality_score: 8,
    mentor_signed: true,
    tags: ["fintech", "payments"],
    date: "11 Mar 2026",
    months_compressed: 0.15,
  },
  {
    id: "2",
    constraint: "Include offline-first capabilities for Sub-Saharan deployment contexts",
    recognition: "Cloud-first architecture ignored connectivity challenges",
    quality_score: 9,
    mentor_signed: true,
    tags: ["architecture", "infrastructure"],
    date: "10 Mar 2026",
    months_compressed: 0.18,
  },
  {
    id: "3",
    constraint: "Consider load shedding when designing SA infrastructure",
    recognition: "Power stability assumed for always-on services",
    quality_score: 9,
    mentor_signed: true,
    tags: ["infrastructure", "south-africa"],
    date: "9 Mar 2026",
    months_compressed: 0.2,
  },
  {
    id: "4",
    constraint: "Apply PPP adjustments for African market pricing",
    recognition: "USD-only pricing model proposed",
    quality_score: 8,
    mentor_signed: false,
    tags: ["pricing", "business-model"],
    date: "8 Mar 2026",
    months_compressed: 0.14,
  },
  {
    id: "5",
    constraint: "Default to multilingual support for African-facing products",
    recognition: "English-only UI for multilingual market",
    quality_score: 7,
    mentor_signed: false,
    tags: ["ux", "localisation"],
    date: "7 Mar 2026",
    months_compressed: 0.12,
  },
];

export default function PortfolioPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Proof-of-Work Portfolio</h1>
              <p className="text-slate-500 text-sm mt-1">
                Your auditable evidence of compressed experience and AI orchestration skill
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="rounded-xl"
                aria-label="Export portfolio as JSON"
              >
                <FileJson className="h-4 w-4" aria-hidden="true" /> Export JSON
              </Button>
              <Button
                variant="secondary"
                className="rounded-xl shadow-md shadow-secondary/20"
                aria-label="Generate portfolio PDF"
              >
                <FileText className="h-4 w-4" aria-hidden="true" /> Generate PDF
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Portfolio Stats */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <Card className="overflow-hidden rounded-2xl border-0 shadow-[var(--shadow-card)]">
                <CardContent className="p-5 relative">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-[13px] text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                      {stat.description && (
                        <p className="text-xs text-muted-foreground">{stat.description}</p>
                      )}
                    </div>
                    <div
                      className={`rounded-xl bg-gradient-to-br ${stat.gradient} p-2.5 shadow-lg`}
                      aria-hidden="true"
                    >
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  {/* Subtle decorative gradient */}
                  <div
                    className={`absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-gradient-to-br ${stat.gradient} opacity-[0.04] blur-xl`}
                    aria-hidden="true"
                  />
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Experience Compression Summary */}
        <FadeIn delay={0.25}>
          <Card className="overflow-hidden rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 p-3 shadow-lg"
                    aria-hidden="true"
                  >
                    <Timer className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">Experience Compression Summary</p>
                    <p className="text-sm text-muted-foreground">
                      Months of junior experience compressed through structured AI judgment
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">4.7</p>
                  <p className="text-sm text-muted-foreground">of 18 months target</p>
                </div>
              </div>
              <div
                className="h-4 rounded-full bg-muted overflow-hidden"
                role="progressbar"
                aria-valuenow={4.7}
                aria-valuemin={0}
                aria-valuemax={18}
                aria-label="Experience compression progress"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-600 transition-all"
                  style={{ width: `${(4.7 / 18) * 100}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                <span>0 months</span>
                <span className="font-medium text-primary">26% of 18-month target</span>
                <span>18 months</span>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Portfolio Preview */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
                    Portfolio Entries
                  </CardTitle>
                  <CardDescription>
                    High-quality constraints eligible for portfolio inclusion (score ≥ 7)
                  </CardDescription>
                </div>
                <Badge variant="secondary">{portfolioEntries.length} entries</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <StaggerContainer className="space-y-3">
                {portfolioEntries.map((entry) => (
                  <StaggerItem key={entry.id}>
                    <div
                      className="group flex items-start justify-between gap-4 rounded-xl border border-border/60 p-4 hover:bg-secondary transition-all duration-300 cursor-pointer shadow-sm"
                      role="button"
                      tabIndex={0}
                      aria-label={`View details for constraint: ${entry.constraint}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-card-foreground group-hover:text-white transition-colors">
                            {entry.constraint}
                          </p>
                        </div>
                        <p className="text-sm text-card-foreground/70 group-hover:text-white/70 mt-1 transition-colors">
                          {entry.recognition}
                        </p>
                        <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                          {entry.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-[11px] group-hover:bg-white/20 group-hover:text-white"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right shrink-0 space-y-1.5">
                        <div className="flex items-center justify-end gap-1">
                          <div
                            className="h-2 w-2 rounded-full bg-primary group-hover:bg-white"
                            aria-hidden="true"
                          />
                          <span className="text-[11px] font-semibold text-primary group-hover:text-surface">
                            {entry.quality_score}/10
                          </span>
                        </div>
                        <div className="flex items-center justify-end gap-1 text-[11px] text-rose-600 group-hover:text-white font-medium">
                          <Timer className="h-3 w-3" aria-hidden="true" />
                          {entry.months_compressed}mo
                        </div>
                        <div className="flex items-center gap-1 text-xs justify-end">
                          {entry.mentor_signed ? (
                            <Badge
                              variant="success"
                              className="gap-1 px-2 py-0.5 group-hover:bg-white/20 group-hover:text-white"
                            >
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              Mentor signed
                            </Badge>
                          ) : (
                            <Badge
                              variant="default"
                              className="gap-1 px-2 py-0.5 bg-black/5 text-card-foreground/60 group-hover:bg-white/10 group-hover:text-white/60"
                            >
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              Awaiting review
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-card-foreground/50 group-hover:text-white/50">
                          {entry.date}
                        </p>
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
