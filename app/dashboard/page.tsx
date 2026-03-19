"use client";

import { useEffect, useState } from "react";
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
  Timer,
  Zap,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { DashboardSkeleton } from "@/components/skeletons";

interface DashboardStats {
  totalRejections: number;
  avgQualityScore: number;
  totalLoops: number;
  completedLoops: number;
  totalConstraints: number;
  totalMonthsCompressed: number;
  averageDecisionDensity: number;
  recentRejections: RecentRejection[];
}

interface RecentRejection {
  id: string;
  recognition: string;
  constraintRule: string;
  tags: string[];
  aiModel: string;
  timestamp: string;
  qualityScore: number;
  monthsCompressed: number;
}

interface JudgmentLoopProgress {
  totalLoops: number;
  completedLoops: number;
  inProgressLoops: number;
  stepCounts: Record<string, number>;
  totalCyclesAcrossAllLoops: number;
}

interface Constraint {
  id: string;
  rule: string;
  tags: string[];
  uses: number;
  qualityAvg: number;
  source: string;
}

function formatRelativeTime(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  if (diffWeeks < 5) return `${diffWeeks} week${diffWeeks !== 1 ? "s" : ""} ago`;
  return `${diffMonths} month${diffMonths !== 1 ? "s" : ""} ago`;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const firstName = user?.firstName || "there";

  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [loopProgress, setLoopProgress] = useState<JudgmentLoopProgress | null>(null);
  const [constraints, setConstraints] = useState<Constraint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const [statsRes, progressRes, constraintsRes] = await Promise.all([
          api.get<DashboardStats>("/dashboard/stats"),
          api.get<JudgmentLoopProgress>("/judgment-loops/progress"),
          api.get<{ data: Constraint[] }>("/constraints?limit=3"),
        ]);

        setDashboardStats(statsRes);
        setLoopProgress(progressRes);
        setConstraints(constraintsRes.data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [authLoading]);

  if (loading || authLoading) {
    return (
      <PageTransition>
        <DashboardSkeleton />
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <div>
            <p className="text-sm font-bold text-slate-900">Failed to load dashboard</p>
            <p className="text-sm text-slate-500 mt-1">{error}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
            className="font-bold"
          >
            Try again
          </Button>
        </div>
      </PageTransition>
    );
  }

  const stats = [
    {
      label: "Total Rejections",
      value: String(dashboardStats?.totalRejections ?? 0),
      icon: XCircle,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Constraints Encoded",
      value: String(dashboardStats?.totalConstraints ?? 0),
      icon: BookOpen,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Reused Constraints",
      value: String(dashboardStats?.totalConstraints ?? 0),
      icon: Repeat,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Avg Quality Score",
      value: String(dashboardStats?.avgQualityScore ?? 0),
      icon: TrendingUp,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Months Compressed",
      value: String(dashboardStats?.totalMonthsCompressed ?? 0),
      icon: Timer,
      color: "bg-rose-50 text-rose-600",
    },
    {
      label: "Decision Density",
      value: `${dashboardStats?.averageDecisionDensity ?? 0}x`,
      icon: Zap,
      color: "bg-cyan-50 text-cyan-600",
    },
  ];

  const recentRejections = dashboardStats?.recentRejections ?? [];
  const monthsCompressed = dashboardStats?.totalMonthsCompressed ?? 0;
  const compressionTarget = 18;
  const compressionPercent = Math.round((monthsCompressed / compressionTarget) * 100);

  const sc = loopProgress?.stepCounts ?? {};
  const loopSteps = loopProgress
    ? [
        {
          step: "Set Intents",
          count: sc["intent_statement"] ?? 0,
          color: "bg-blue-100 text-blue-600",
        },
        {
          step: "AI Executions",
          count: sc["ai_execution"] ?? 0,
          color: "bg-cyan-100 text-cyan-600",
        },
        {
          step: "Decision Logs",
          count: sc["decision_log"] ?? 0,
          color: "bg-amber-100 text-amber-600",
        },
        {
          step: "Output Critiques",
          count: sc["output_critique"] ?? 0,
          color: "bg-orange-100 text-orange-600",
        },
        {
          step: "Supervised Reviews",
          count: sc["supervised_review"] ?? 0,
          color: "bg-emerald-100 text-emerald-600",
        },
        {
          step: "Portfolio Evidence",
          count: sc["portfolio_evidence"] ?? 0,
          color: "bg-rose-100 text-rose-600",
        },
      ]
    : [];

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
                <p className="text-2xl font-extrabold text-primary">{monthsCompressed}</p>
                <p className="text-xs text-slate-500 font-bold">of {compressionTarget} months</p>
              </div>
            </div>
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700"
                style={{ width: `${(monthsCompressed / compressionTarget) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-slate-500 font-bold">
              <span>0 months</span>
              <span className="text-primary uppercase tracking-wider">
                {compressionPercent}% of target reached
              </span>
              <span>{compressionTarget} months</span>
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
              {recentRejections.length === 0 ? (
                <div className="text-center py-8">
                  <XCircle className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-500">No rejections yet</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Start rejecting AI outputs to build your taste bar
                  </p>
                </div>
              ) : (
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
                              {rejection.constraintRule}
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
                              {rejection.aiModel}
                            </Badge>
                            <div className="flex items-center gap-1 text-[11px] text-slate-400 font-bold justify-end uppercase tracking-tighter">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(rejection.timestamp)}
                            </div>
                            <div className="flex items-center justify-end gap-1.5">
                              <div className="h-2 w-2 rounded-full bg-primary" />
                              <span className="text-[11px] font-extrabold text-slate-900">
                                {rejection.qualityScore}/10
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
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
              {constraints.length === 0 ? (
                <div className="text-center py-8">
                  <BookOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-500">No constraints yet</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Encode rejections to create reusable constraints
                  </p>
                </div>
              ) : (
                <StaggerContainer staggerDelay={0.1} className="space-y-4">
                  {constraints.map((constraint, i) => (
                    <StaggerItem key={constraint.id}>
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
                        {i < constraints.length - 1 && <hr className="border-slate-100" />}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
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
              className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6"
            >
              {[
                { step: "Set Intents", count: 14, color: "bg-blue-100 text-blue-600" },
                { step: "AI Executions", count: 23, color: "bg-cyan-100 text-cyan-600" },
                { step: "Decision Logs", count: 19, color: "bg-amber-100 text-amber-600" },
                { step: "Output Critiques", count: 18, color: "bg-orange-100 text-orange-600" },
                { step: "Supervised Reviews", count: 11, color: "bg-emerald-100 text-emerald-600" },
                { step: "Portfolio Evidence", count: 8, color: "bg-rose-100 text-rose-600" },
              ].map((item, i) => (
                <StaggerItem key={item.step}>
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
              ))}
            </StaggerContainer>
          </CardContent>
        </Card>
      </FadeIn>
    </PageTransition>
  );
}
