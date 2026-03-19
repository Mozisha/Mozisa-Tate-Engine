"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Target, Flame, Trophy, Timer } from "lucide-react";
import { motion } from "motion/react";
import {
  PageTransition,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedBar,
} from "@/components/motion";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { AnalyticsSkeleton } from "@/components/skeletons";
import type {
  WeeklyActivity,
  ModelBreakdown,
  DomainTag,
  CompressionTrend,
  LeaderboardEntry,
} from "@/types";

export default function AnalyticsPage() {
  const { user } = useAuth();

  const [weeklyData, setWeeklyData] = useState<WeeklyActivity[]>([]);
  const [modelBreakdown, setModelBreakdown] = useState<ModelBreakdown[]>([]);
  const [topDomains, setTopDomains] = useState<DomainTag[]>([]);
  const [compressionData, setCompressionData] = useState<CompressionTrend[]>([]);
  const [cohortLeaderboard, setCohortLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const canViewLeaderboard = user?.role === "mentor" || user?.role === "admin";

  useEffect(() => {
    async function fetchData() {
      try {
        const [weekly, models, domains, compression, ...rest] = await Promise.all([
          api.get<WeeklyActivity[]>("/analytics/dashboard"),
          api.get<ModelBreakdown[]>("/analytics/model-breakdown"),
          api.get<DomainTag[]>("/analytics/domain-tags"),
          api.get<CompressionTrend[]>("/analytics/compression-trends"),
          ...(canViewLeaderboard
            ? [api.get<LeaderboardEntry[]>("/analytics/cohort-leaderboard")]
            : []),
        ]);

        setWeeklyData(weekly);
        setModelBreakdown(models);
        setTopDomains(domains);
        setCompressionData(compression);
        if (canViewLeaderboard && rest[0]) {
          setCohortLeaderboard(rest[0] as LeaderboardEntry[]);
        }
      } catch (error) {
        console.error("Failed to fetch analytics data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [canViewLeaderboard]);

  if (loading) {
    return (
      <PageTransition>
        <AnalyticsSkeleton />
      </PageTransition>
    );
  }

  const maxRejections =
    weeklyData.length > 0 ? Math.max(...weeklyData.map((d) => d.rejections)) : 1;

  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div>
            <h1 className="text-2xl font-semibold">Analytics</h1>
            <p className="text-slate-500 text-sm mt-1">
              Track judgment growth, constraint density, and team performance
            </p>
          </div>
        </FadeIn>

        {/* Weekly Activity Chart (CSS-based) */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" aria-hidden="true" />
                Weekly Activity
              </CardTitle>
              <CardDescription>
                Rejections, constraints encoded, and constraint reuses over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              {weeklyData.length > 0 ? (
                <>
                  <div
                    className="relative"
                    role="graphics-document"
                    aria-label="Weekly Activity Chart showing rejections, constraints, and reuses"
                  >
                    <div
                      className="absolute inset-0 bg-dots opacity-20 pointer-events-none rounded-xl"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-end gap-3 h-48">
                      {weeklyData.map((week, i) => (
                        <div key={week.week} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full flex gap-0.5 items-end justify-center"
                            style={{ height: "160px" }}
                            role="group"
                            aria-label={`Activity for ${week.week}`}
                          >
                            <motion.div
                              className="w-4 bg-primary rounded-t-md"
                              initial={{ height: 0 }}
                              animate={{ height: `${(week.rejections / maxRejections) * 100}%` }}
                              transition={{
                                duration: 0.6,
                                delay: i * 0.08,
                                ease: [0.25, 0.46, 0.45, 0.94],
                              }}
                              aria-label={`${week.rejections} rejections`}
                              role="img"
                            />
                            <motion.div
                              className="w-4 bg-primary/50 rounded-t-md"
                              initial={{ height: 0 }}
                              animate={{ height: `${(week.constraints / maxRejections) * 100}%` }}
                              transition={{
                                duration: 0.6,
                                delay: i * 0.08 + 0.1,
                                ease: [0.25, 0.46, 0.45, 0.94],
                              }}
                              aria-label={`${week.constraints} constraints`}
                              role="img"
                            />
                            <motion.div
                              className="w-4 bg-primary-light rounded-t-md"
                              initial={{ height: 0 }}
                              animate={{ height: `${(week.reuses / maxRejections) * 100}%` }}
                              transition={{
                                duration: 0.6,
                                delay: i * 0.08 + 0.2,
                                ease: [0.25, 0.46, 0.45, 0.94],
                              }}
                              aria-label={`${week.reuses} reuses`}
                              role="img"
                            />
                          </div>
                          <p className="text-xs text-card-foreground/60">{week.week}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-6 mt-4" aria-hidden="true">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      Rejections
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-full bg-primary/50" />
                      Constraints
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-full bg-primary-light" />
                      Reuses
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No weekly activity data yet.
                </p>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Model Breakdown */}
          <FadeIn delay={0.2}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" aria-hidden="true" />
                  Rejections by AI Model
                </CardTitle>
              </CardHeader>
              <CardContent>
                {modelBreakdown.length > 0 ? (
                  <div className="space-y-3" role="list" aria-label="Rejections by AI Model">
                    {modelBreakdown.map((model, i) => (
                      <div key={model.model} role="listitem">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="font-medium">{model.model}</span>
                          <span className="text-muted-foreground">
                            {model.rejections} ({model.percentage}%)
                          </span>
                        </div>
                        <div
                          className="h-2.5 rounded-full bg-muted overflow-hidden"
                          role="progressbar"
                          aria-valuenow={model.percentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <AnimatedBar
                            percentage={model.percentage}
                            className="h-full rounded-full bg-gradient-to-r from-primary to-primary-600"
                            delay={0.3 + i * 0.08}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No model breakdown data yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Domain Tags */}
          <FadeIn delay={0.3}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-primary" aria-hidden="true" />
                  Top Domain Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                {topDomains.length > 0 ? (
                  <div className="space-y-3" role="list" aria-label="Top Domain Tags">
                    {topDomains.map((domain, i) => (
                      <div key={domain.domain} role="listitem">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <Badge variant="secondary" className="text-[11px]">
                            {domain.domain}
                          </Badge>
                          <span className="text-muted-foreground">
                            {domain.count} constraints ({domain.percentage}%)
                          </span>
                        </div>
                        <div
                          className="h-2.5 rounded-full bg-muted overflow-hidden"
                          role="progressbar"
                          aria-valuenow={domain.percentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <AnimatedBar
                            percentage={(domain.percentage / topDomains[0].percentage) * 100}
                            className="h-full rounded-full bg-primary/70"
                            delay={0.4 + i * 0.08}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No domain tag data yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Experience Compression Trends */}
        <FadeIn delay={0.35}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Timer className="h-5 w-5 text-primary" aria-hidden="true" />
                Experience Compression Trends
              </CardTitle>
              <CardDescription>Weekly months compressed and decision density score</CardDescription>
            </CardHeader>
            <CardContent>
              {compressionData.length > 0 ? (
                <>
                  <div
                    className="relative"
                    role="graphics-document"
                    aria-label="Experience Compression Trends Chart"
                  >
                    <div
                      className="absolute inset-0 bg-dots opacity-20 pointer-events-none rounded-xl"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-end gap-3 h-48">
                      {compressionData.map((week, i) => {
                        const maxMonths = Math.max(
                          ...compressionData.map((d) => d.monthsCompressed)
                        );
                        return (
                          <div key={week.week} className="flex-1 flex flex-col items-center gap-1">
                            <div
                              className="w-full flex gap-0.5 items-end justify-center"
                              style={{ height: "160px" }}
                              role="group"
                              aria-label={`Compression for ${week.week}`}
                            >
                              <motion.div
                                className="w-5 bg-gradient-to-t from-primary to-primary/60 rounded-t-md"
                                initial={{ height: 0 }}
                                animate={{
                                  height: `${(week.monthsCompressed / maxMonths) * 100}%`,
                                }}
                                transition={{
                                  duration: 0.6,
                                  delay: i * 0.08,
                                  ease: [0.25, 0.46, 0.45, 0.94],
                                }}
                                aria-label={`${week.monthsCompressed} months compressed`}
                                role="img"
                              />
                              <motion.div
                                className="w-5 bg-gradient-to-t from-secondary to-secondary/60 rounded-t-md"
                                initial={{ height: 0 }}
                                animate={{ height: `${(week.density / 10) * 100}%` }}
                                transition={{
                                  duration: 0.6,
                                  delay: i * 0.08 + 0.1,
                                  ease: [0.25, 0.46, 0.45, 0.94],
                                }}
                                aria-label={`${week.density}x density score`}
                                role="img"
                              />
                            </div>
                            <p className="text-xs text-card-foreground/60">{week.week}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-6 mt-4" aria-hidden="true">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      Months Compressed
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-full bg-secondary" />
                      Decision Density
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No compression trend data yet.
                </p>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        {/* Cohort Leaderboard (for mentors/admins only) */}
        {canViewLeaderboard && (
          <FadeIn delay={0.4}>
            <Card className="rounded-2xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div
                    className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Trophy className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Cohort Judgment Leaderboard
                    </CardTitle>
                    <CardDescription className="text-card-foreground/80">
                      Heat-map of judgment growth across the cohort (lecturer view)
                    </CardDescription>{" "}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {cohortLeaderboard.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" aria-label="Cohort Judgment Leaderboard">
                      <thead>
                        <tr className="border-b border-border">
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Rank
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Student
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Rejections
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Density
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Avg Score
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Mo. Compressed
                          </th>
                          <th
                            className="text-left py-3 px-2 font-medium text-card-foreground/60"
                            scope="col"
                          >
                            Heat
                          </th>
                        </tr>
                      </thead>
                      <StaggerContainer className="contents">
                        {cohortLeaderboard.map((student, i) => {
                          const heat = Math.min(100, (student.rejections / 70) * 100);
                          return (
                            <StaggerItem key={student.name} className="contents">
                              <tr className="border-b border-border/50 hover:bg-muted/50">
                                <td className="py-3 px-2">
                                  {i < 3 ? (
                                    <div
                                      className="h-7 w-7 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center"
                                      aria-label={`Rank ${i + 1}`}
                                    >
                                      {i + 1}
                                    </div>
                                  ) : (
                                    <span className="font-semibold text-muted-foreground pl-2">
                                      {i + 1}
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 px-2 font-semibold">{student.name}</td>
                                <td className="py-3 px-2">{student.rejections}</td>
                                <td className="py-3 px-2">{student.density}</td>
                                <td className="py-3 px-2">{student.avgScore}/10</td>
                                <td className="py-3 px-2">
                                  <span className="inline-flex items-center gap-1 text-rose-600 font-medium">
                                    <Timer className="h-3 w-3" aria-hidden="true" />
                                    {student.monthsCompressed}
                                  </span>
                                </td>
                                <td className="py-3 px-2">
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="h-2.5 w-20 rounded-full bg-muted overflow-hidden"
                                      role="progressbar"
                                      aria-valuenow={heat}
                                      aria-valuemin={0}
                                      aria-valuemax={100}
                                      aria-label="Judgment growth heat-map"
                                    >
                                      <AnimatedBar
                                        percentage={heat}
                                        className={`h-full rounded-full ${
                                          heat >= 70
                                            ? "bg-gradient-to-r from-primary via-primary-600 to-emerald-500"
                                            : "bg-primary/60"
                                        }`}
                                        delay={0.5 + i * 0.1}
                                      />
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </StaggerItem>
                          );
                        })}
                      </StaggerContainer>
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No cohort leaderboard data yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        )}
      </div>
    </PageTransition>
  );
}
