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
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Constraints Encoded",
    value: "98",
    change: "77%",
    trend: "encode rate",
    icon: BookOpen,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Reused Constraints",
    value: "34",
    change: "35%",
    trend: "reuse rate",
    icon: Repeat,
    color: "bg-amber-50 text-amber-600",
  },
  {
    label: "Avg Quality Score",
    value: "7.4",
    change: "+0.6",
    trend: "this month",
    icon: TrendingUp,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Months Compressed",
    value: "4.7",
    change: "+0.8",
    trend: "this month",
    icon: Timer,
    color: "bg-rose-50 text-rose-600",
  },
  {
    label: "Decision Density",
    value: "8.2x",
    change: "+1.2",
    trend: "vs baseline",
    icon: Zap,
    color: "bg-cyan-50 text-cyan-600",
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
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome, <span className="text-primary">{firstName}</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              Here&apos;s your judgment activity and taste bar overview
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-semibold">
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
              <Card className="overflow-hidden border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-[13px] text-slate-500 font-bold uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                        <AnimatedNumber value={stat.value} />
                      </p>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="flex items-center gap-0.5 text-emerald-600 font-bold">
                          <ArrowUp className="h-3 w-3" />
                          {stat.change}
                        </span>
                        <span className="text-slate-400 font-medium">{stat.trend}</span>
                      </div>
                    </div>
                    <div className={`rounded-xl ${stat.color} p-2.5 shadow-sm`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </HoverCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Experience Compression Summary */}
      <FadeIn delay={0.15}>
        <Card className="overflow-hidden border-slate-200/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-rose-50 p-2.5 text-rose-600 shadow-sm">
                  <Timer className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Experience Compression</p>
                  <p className="text-xs text-slate-500 font-medium">
                    Junior experience months compressed through AI judgment
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold text-primary">4.7</p>
                <p className="text-xs text-slate-500 font-bold">of 18 months</p>
              </div>
            </div>
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700"
                style={{ width: `${(4.7 / 18) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-slate-500 font-bold">
              <span>0 months</span>
              <span className="text-primary uppercase tracking-wider">26% of target reached</span>
              <span>18 months</span>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Rejections */}
        <FadeIn delay={0.2} className="lg:col-span-2">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-slate-900 font-bold">Recent Rejections</CardTitle>
                  <CardDescription className="text-slate-500 font-medium">
                    Latest AI output rejections from your workflow
                  </CardDescription>
                </div>
                <Link href="/dashboard/rejections">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary hover:bg-primary/5 font-bold"
                  >
                    View all <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <StaggerContainer staggerDelay={0.08} className="space-y-3">
                {recentRejections.map((rejection) => (
                  <StaggerItem key={rejection.id}>
                    <div className="group rounded-xl border border-slate-100 p-4 hover:bg-slate-50 hover:border-slate-200 transition-all duration-300 cursor-pointer shadow-sm bg-white">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900 leading-relaxed group-hover:text-primary transition-colors">
                            {rejection.recognition}
                          </p>
                          <p className="text-[13px] text-slate-600 mt-2 font-semibold flex items-start gap-1.5">
                            <span className="mt-px shrink-0 text-primary/60">&rarr;</span>
                            {rejection.constraint_rule}
                          </p>
                          <div className="flex items-center gap-1.5 mt-4">
                            {rejection.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-[11px] font-bold bg-slate-100 text-slate-600 hover:bg-slate-200"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right shrink-0 space-y-2">
                          <Badge
                            variant="outline"
                            className="text-[11px] font-bold border-slate-200 text-slate-500"
                          >
                            {rejection.ai_model}
                          </Badge>
                          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-bold justify-end uppercase tracking-tighter">
                            <Clock className="h-3 w-3" />
                            {rejection.timestamp}
                          </div>
                          <div className="flex items-center justify-end gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-[11px] font-extrabold text-slate-900">
                              {rejection.quality_score}/10
                            </span>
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
          <Card className="h-fit border-slate-200/60 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-900 font-bold">Top Constraints</CardTitle>
              <CardDescription className="text-slate-500 font-medium">
                Most reused rules in your library
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StaggerContainer staggerDelay={0.1} className="space-y-4">
                {topConstraints.map((constraint, i) => (
                  <StaggerItem key={i}>
                    <div className="group space-y-3">
                      <p className="text-sm font-bold text-slate-800 leading-relaxed group-hover:text-primary transition-colors cursor-pointer">
                        {constraint.rule}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1.5">
                          {constraint.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-[10px] font-bold bg-slate-100 text-slate-500"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-primary font-extrabold whitespace-nowrap">
                            {constraint.uses} uses
                          </span>
                        </div>
                      </div>
                      {i < topConstraints.length - 1 && <hr className="border-slate-100" />}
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
        <Card className="overflow-hidden border-slate-200/60 shadow-sm bg-white relative">
          <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
          <CardHeader className="relative pb-6">
            <CardTitle className="text-slate-900 font-bold">Judgment Loop Progress</CardTitle>
            <CardDescription className="text-slate-500 font-medium">
              Your journey through the Mozisha Judgment Loop this week
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <StaggerContainer
              staggerDelay={0.08}
              className="flex flex-wrap items-center justify-between gap-4"
            >
              {[
                { step: "Set Intents", count: 14, color: "bg-blue-100 text-blue-600" },
                { step: "AI Executions", count: 23, color: "bg-cyan-100 text-cyan-600" },
                { step: "Decision Logs", count: 19, color: "bg-amber-100 text-amber-600" },
                { step: "Output Critiques", count: 18, color: "bg-orange-100 text-orange-600" },
                { step: "Supervised Reviews", count: 11, color: "bg-emerald-100 text-emerald-600" },
                { step: "Portfolio Evidence", count: 8, color: "bg-rose-100 text-rose-600" },
              ].map((item, i, arr) => (
                <div key={item.step} className="flex items-center gap-4 flex-1 min-w-[120px]">
                  <StaggerItem className="flex-1">
                    <div className="text-center group cursor-pointer">
                      <div
                        className={`mx-auto h-14 w-14 rounded-2xl ${item.color} flex items-center justify-center font-extrabold text-xl shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300`}
                      >
                        <AnimatedNumber value={String(item.count)} />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-3 font-bold leading-tight uppercase tracking-tighter">
                        {item.step}
                      </p>
                    </div>
                  </StaggerItem>
                  {i < arr.length - 1 && (
                    <div className="hidden sm:block text-slate-200 shrink-0">
                      <ArrowUpRight className="h-5 w-5 rotate-45" />
                    </div>
                  )}
                </div>
              ))}
            </StaggerContainer>
          </CardContent>
        </Card>
      </FadeIn>
    </PageTransition>
  );
}
