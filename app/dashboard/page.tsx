"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PageTransition,
  StaggerContainer,
  StaggerItem,
  FadeIn,
  HoverCard,
  AnimatedNumber,
} from "@/components/motion";
import {
  XCircle,
  BookOpen,
  Repeat,
  TrendingUp,
  ArrowUpRight,
  Clock,
  Sparkles,
  ArrowUp,
  Timer,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const stats = [
  {
    label: "Total Rejections",
    value: "127",
    change: "+12",
    trend: "this week",
    icon: XCircle,
    gradient: "from-purple-500 to-violet-600",
  },
  {
    label: "Constraints Encoded",
    value: "98",
    change: "77%",
    trend: "encode rate",
    icon: BookOpen,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    label: "Reused Constraints",
    value: "34",
    change: "35%",
    trend: "reuse rate",
    icon: Repeat,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    label: "Avg Quality Score",
    value: "7.4",
    change: "+0.6",
    trend: "this month",
    icon: TrendingUp,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    label: "Months Compressed",
    value: "4.7",
    change: "+0.8",
    trend: "this month",
    icon: Timer,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    label: "Decision Density",
    value: "8.2x",
    change: "+1.2",
    trend: "vs baseline",
    icon: Zap,
    gradient: "from-cyan-500 to-blue-600",
  },
];

const recentRejections = [
  {
    id: "1",
    recognition: "Output assumed Western banking model, ignored mobile money infrastructure",
    constraint_rule: "Always consider M-Pesa/MTN MoMo as primary payment rails in African fintech",
    tags: ["fintech", "payments", "africa"],
    ai_model: "Claude Opus 4",
    timestamp: "2 hours ago",
    quality_score: 8,
    months_compressed: 0.15,
  },
  {
    id: "2",
    recognition: "Generated English-only UI copy for a multilingual market",
    constraint_rule:
      "Default to multilingual support (English + local languages) for any African-facing product",
    tags: ["ux", "localisation", "africa"],
    ai_model: "Gemini 2.5",
    timestamp: "5 hours ago",
    quality_score: 7,
    months_compressed: 0.12,
  },
  {
    id: "3",
    recognition: "Proposed cloud-first architecture without considering intermittent connectivity",
    constraint_rule:
      "Always include offline-first capabilities for Sub-Saharan deployment contexts",
    tags: ["architecture", "infrastructure", "africa"],
    ai_model: "GPT-4o",
    timestamp: "1 day ago",
    quality_score: 9,
    months_compressed: 0.18,
  },
  {
    id: "4",
    recognition: "Compliance advice referenced EU GDPR only, missing POPIA requirements",
    constraint_rule:
      "Include South Africa's POPIA and relevant African data protection frameworks in all compliance outputs",
    tags: ["compliance", "privacy", "south-africa"],
    ai_model: "Claude Sonnet 4",
    timestamp: "1 day ago",
    quality_score: 6,
    months_compressed: 0.1,
  },
];

const topConstraints = [
  {
    rule: "Always consider mobile money as primary payment infrastructure in African fintech contexts",
    uses: 12,
    tags: ["fintech", "payments"],
  },
  {
    rule: "Include offline-first capabilities for Sub-Saharan deployment contexts",
    uses: 9,
    tags: ["architecture", "infrastructure"],
  },
  {
    rule: "Default to multilingual support for African-facing products",
    uses: 7,
    tags: ["ux", "localisation"],
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.email?.split("@")[0] || "there";

  return (
    <PageTransition className="space-y-8">
      {/* Welcome Header */}
      <FadeIn>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome , <span className="text-white">{firstName}</span>
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Here&apos;s your judgment activity and taste bar overview
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-medium">
              Taste bar: <span className="text-primary">Level 3</span>
            </span>
          </div>
        </div>
      </FadeIn>

      {/* Stats Grid */}
      <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <HoverCard>
              <Card className="overflow-hidden border-0 shadow-[var(--shadow-card)]">
                <CardContent className="p-5 relative">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-[13px] text-card-foreground/70 font-medium">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold tracking-tight">
                        <AnimatedNumber value={stat.value} />
                      </p>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="flex items-center gap-0.5 text-emerald-600 font-semibold">
                          <ArrowUp className="h-3 w-3" />
                          {stat.change}
                        </span>
                        <span className="text-card-foreground/60">{stat.trend}</span>
                      </div>
                    </div>
                    <div
                      className={`rounded-xl bg-gradient-to-br ${stat.gradient} p-2.5 shadow-lg`}
                    >
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  {/* Subtle decorative gradient */}
                  <div
                    className={`absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-gradient-to-br ${stat.gradient} opacity-[0.04] blur-xl`}
                  />
                </CardContent>
              </Card>
            </HoverCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Experience Compression Summary */}
      <FadeIn delay={0.15}>
        <Card className="overflow-hidden border-0 shadow-[var(--shadow-card)]">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 p-2.5 shadow-lg">
                  <Timer className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Experience Compression</p>
                  <p className="text-xs text-card-foreground/60">
                    Junior experience months compressed through AI judgment
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">4.7</p>
                <p className="text-xs text-card-foreground/60">of 18 months</p>
              </div>
            </div>
            <div className="h-3 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-600 transition-all"
                style={{ width: `${(4.7 / 18) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-card-foreground/60">
              <span>0 months</span>
              <span className="font-medium text-primary">26% of target</span>
              <span>18 months</span>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Rejections */}
        <FadeIn delay={0.2} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Rejections</CardTitle>
                  <CardDescription>Latest AI output rejections from your workflow</CardDescription>
                </div>
                <Link href="/dashboard/rejections">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                    View all <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <StaggerContainer staggerDelay={0.08} className="space-y-3">
                {recentRejections.map((rejection) => (
                  <StaggerItem key={rejection.id}>
                    <div className="group rounded-xl border border-border-surface p-4 hover:bg-secondary hover:border-secondary transition-all duration-300 cursor-pointer shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-card-foreground group-hover:text-white leading-relaxed">
                            {rejection.recognition}
                          </p>
                          <p className="text-[13px] text-primary group-hover:text-surface mt-2 font-medium flex items-start gap-1.5">
                            <span className="mt-px shrink-0 text-primary/40 group-hover:text-white/40">
                              &rarr;
                            </span>
                            {rejection.constraint_rule}
                          </p>
                          <div className="flex items-center gap-1.5 mt-3">
                            {rejection.tags.map((tag) => (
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
                          <Badge
                            variant="outline"
                            className="text-[11px] font-normal group-hover:border-white/30 group-hover:text-white"
                          >
                            {rejection.ai_model}
                          </Badge>
                          <div className="flex items-center gap-1 text-[11px] text-card-foreground/60 group-hover:text-white/60 justify-end">
                            <Clock className="h-3 w-3" />
                            {rejection.timestamp}
                          </div>
                          <div className="flex items-center justify-end gap-1">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-[11px] font-semibold text-primary">
                              {rejection.quality_score}/10
                            </span>
                          </div>
                          <div className="flex items-center justify-end gap-1 text-[11px] text-rose-600 font-medium">
                            <Timer className="h-3 w-3" />
                            {rejection.months_compressed}mo
                          </div>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Top Constraints */}
        <FadeIn delay={0.3}>
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Top Constraints</CardTitle>
              <CardDescription>Most reused rules in your library</CardDescription>
            </CardHeader>
            <CardContent>
              <StaggerContainer staggerDelay={0.1} className="space-y-4">
                {topConstraints.map((constraint, i) => (
                  <StaggerItem key={i}>
                    <div className="group space-y-2.5">
                      <p className="text-sm font-medium leading-relaxed group-hover:text-primary transition-colors cursor-pointer">
                        {constraint.rule}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1.5">
                          {constraint.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-[11px]">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="h-1.5 w-8 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary transition-all"
                              style={{ width: `${(constraint.uses / 12) * 100}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-card-foreground/60 font-semibold whitespace-nowrap">
                            {constraint.uses} uses
                          </span>
                        </div>
                      </div>
                      {i < topConstraints.length - 1 && <hr className="border-border/60" />}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Judgment Loop Status */}
      <FadeIn delay={0.4}>
        <Card className="overflow-hidden">
          <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />
          <CardHeader className="relative">
            <CardTitle>Judgment Loop Progress</CardTitle>
            <CardDescription>
              Your journey through the Mozisha Judgment Loop this week
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <StaggerContainer
              staggerDelay={0.08}
              className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
            >
              {[
                { step: "Intent Statements", count: 14, color: "from-purple-500 to-violet-600" },
                { step: "AI Executions", count: 23, color: "from-blue-500 to-cyan-500" },
                { step: "Decision Logs", count: 19, color: "from-amber-500 to-yellow-500" },
                { step: "Output Critiques", count: 18, color: "from-orange-500 to-red-500" },
                { step: "Supervised Reviews", count: 11, color: "from-emerald-500 to-green-500" },
                { step: "Portfolio Evidence", count: 8, color: "from-pink-500 to-rose-500" },
              ].map((item, i) => (
                <StaggerItem key={item.step}>
                  <div className="text-center group cursor-pointer">
                    <div
                      className={`mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <AnimatedNumber value={String(item.count)} />
                    </div>
                    <p className="text-[11px] text-white/60 mt-2.5 font-medium leading-tight">
                      {item.step}
                    </p>
                    {/* Connector line */}
                    {i < 5 && (
                      <div
                        className="hidden lg:block absolute top-1/2 -translate-y-1/2"
                        style={{ left: `${(i + 1) * (100 / 6)}%`, width: "2%" }}
                      ></div>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </CardContent>
        </Card>
      </FadeIn>
    </PageTransition>
  );
}
