"use client";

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

const weeklyData = [
  { week: "Week 1", rejections: 8, constraints: 5, reuses: 1 },
  { week: "Week 2", rejections: 15, constraints: 12, reuses: 3 },
  { week: "Week 3", rejections: 22, constraints: 18, reuses: 7 },
  { week: "Week 4", rejections: 31, constraints: 24, reuses: 11 },
  { week: "Week 5", rejections: 27, constraints: 21, reuses: 14 },
  { week: "Week 6", rejections: 24, constraints: 18, reuses: 12 },
];

const modelBreakdown = [
  { model: "Claude Opus 4", rejections: 48, percentage: 38 },
  { model: "Gemini 2.5", rejections: 32, percentage: 25 },
  { model: "GPT-4o", rejections: 25, percentage: 20 },
  { model: "Claude Sonnet 4", rejections: 15, percentage: 12 },
  { model: "Cursor", rejections: 7, percentage: 5 },
];

const topDomains = [
  { domain: "fintech", count: 34, percentage: 27 },
  { domain: "infrastructure", count: 22, percentage: 17 },
  { domain: "compliance", count: 18, percentage: 14 },
  { domain: "ux", count: 16, percentage: 13 },
  { domain: "localisation", count: 14, percentage: 11 },
  { domain: "pricing", count: 12, percentage: 9 },
  { domain: "architecture", count: 11, percentage: 9 },
];

const compressionData = [
  { week: "Week 1", monthsCompressed: 0.3, density: 5.2 },
  { week: "Week 2", monthsCompressed: 0.6, density: 6.1 },
  { week: "Week 3", monthsCompressed: 0.9, density: 7.0 },
  { week: "Week 4", monthsCompressed: 1.2, density: 7.8 },
  { week: "Week 5", monthsCompressed: 0.9, density: 8.2 },
  { week: "Week 6", monthsCompressed: 0.8, density: 8.5 },
];

const cohortLeaderboard = [
  { name: "Amara N.", rejections: 67, density: "82%", avgScore: 8.1, monthsCompressed: 5.8 },
  { name: "Thabo M.", rejections: 54, density: "75%", avgScore: 7.8, monthsCompressed: 4.7 },
  { name: "Fatima K.", rejections: 49, density: "71%", avgScore: 8.4, monthsCompressed: 4.2 },
  { name: "David O.", rejections: 42, density: "68%", avgScore: 7.2, monthsCompressed: 3.5 },
  { name: "Zanele P.", rejections: 38, density: "65%", avgScore: 7.9, monthsCompressed: 3.1 },
];

export default function AnalyticsPage() {
  const maxRejections = Math.max(...weeklyData.map((d) => d.rejections));

  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div>
            <h1 className="text-2xl font-semibold">Analytics</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track judgment growth, constraint density, and team performance
            </p>
          </div>
        </FadeIn>

        {/* Weekly Activity Chart (CSS-based) */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Weekly Activity
              </CardTitle>
              <CardDescription>
                Rejections, constraints encoded, and constraint reuses over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none rounded-xl" />
                <div className="relative flex items-end gap-3 h-48">
                  {weeklyData.map((week, i) => (
                    <div key={week.week} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full flex gap-0.5 items-end justify-center"
                        style={{ height: "160px" }}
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
                          title={`${week.rejections} rejections`}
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
                          title={`${week.constraints} constraints`}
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
                          title={`${week.reuses} reuses`}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{week.week}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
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
            </CardContent>
          </Card>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Model Breakdown */}
          <FadeIn delay={0.2}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Rejections by AI Model
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {modelBreakdown.map((model, i) => (
                    <div key={model.model}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="font-medium">{model.model}</span>
                        <span className="text-muted-foreground">
                          {model.rejections} ({model.percentage}%)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                        <AnimatedBar
                          percentage={model.percentage}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-primary-600"
                          delay={0.3 + i * 0.08}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Domain Tags */}
          <FadeIn delay={0.3}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-primary" />
                  Top Domain Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topDomains.map((domain, i) => (
                    <div key={domain.domain}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <Badge variant="secondary" className="text-[11px]">
                          {domain.domain}
                        </Badge>
                        <span className="text-muted-foreground">
                          {domain.count} constraints ({domain.percentage}%)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                        <AnimatedBar
                          percentage={(domain.percentage / topDomains[0].percentage) * 100}
                          className="h-full rounded-full bg-primary/70"
                          delay={0.4 + i * 0.08}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Experience Compression Trends */}
        <FadeIn delay={0.35}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Timer className="h-5 w-5 text-primary" />
                Experience Compression Trends
              </CardTitle>
              <CardDescription>Weekly months compressed and decision density score</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none rounded-xl" />
                <div className="relative flex items-end gap-3 h-48">
                  {compressionData.map((week, i) => {
                    const maxMonths = Math.max(...compressionData.map((d) => d.monthsCompressed));
                    return (
                      <div key={week.week} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full flex gap-0.5 items-end justify-center"
                          style={{ height: "160px" }}
                        >
                          <motion.div
                            className="w-5 bg-gradient-to-t from-rose-500 to-pink-400 rounded-t-md"
                            initial={{ height: 0 }}
                            animate={{ height: `${(week.monthsCompressed / maxMonths) * 100}%` }}
                            transition={{
                              duration: 0.6,
                              delay: i * 0.08,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            title={`${week.monthsCompressed} months`}
                          />
                          <motion.div
                            className="w-5 bg-gradient-to-t from-cyan-500 to-blue-400 rounded-t-md"
                            initial={{ height: 0 }}
                            animate={{ height: `${(week.density / 10) * 100}%` }}
                            transition={{
                              duration: 0.6,
                              delay: i * 0.08 + 0.1,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            title={`${week.density}x density`}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{week.week}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-400" />
                  Months Compressed
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-400" />
                  Decision Density
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Cohort Leaderboard (for lecturers/admins) */}
        <FadeIn delay={0.4}>
          <Card className="rounded-2xl">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Cohort Judgment Leaderboard
                  </CardTitle>
                  <CardDescription>
                    Heat-map of judgment growth across the cohort (lecturer view)
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Rank
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Student
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Rejections
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Density
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Avg Score
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
                        Mo. Compressed
                      </th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">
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
                                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center">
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
                                <Timer className="h-3 w-3" />
                                {student.monthsCompressed}
                              </span>
                            </td>
                            <td className="py-3 px-2">
                              <div className="flex items-center gap-2">
                                <div className="h-2.5 w-20 rounded-full bg-muted overflow-hidden">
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
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
