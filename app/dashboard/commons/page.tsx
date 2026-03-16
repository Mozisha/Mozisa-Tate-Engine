"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Globe, Search, Shield, Upload, Eye, BookOpen, AlertTriangle } from "lucide-react";
import {
  PageTransition,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  ScaleIn,
} from "@/components/motion";

const commonsConstraints = [
  {
    id: "1",
    rule: "Always consider mobile money platforms as primary payment infrastructure in African fintech contexts",
    tags: ["fintech", "payments", "mobile-money"],
    contributors: 14,
    quality_avg: 8.5,
    region: "Pan-African",
  },
  {
    id: "2",
    rule: "Design for intermittent connectivity as the default, not the exception, in Sub-Saharan deployments",
    tags: ["infrastructure", "offline-first", "resilience"],
    contributors: 11,
    quality_avg: 8.9,
    region: "Sub-Saharan",
  },
  {
    id: "3",
    rule: "Include local data protection laws (POPIA, NDPR, DPA) alongside GDPR in compliance outputs",
    tags: ["compliance", "privacy", "data-protection"],
    contributors: 9,
    quality_avg: 8.2,
    region: "Pan-African",
  },
  {
    id: "4",
    rule: "Account for youth demographic (median age ~19) when designing African market UX",
    tags: ["ux", "demographics", "mobile-first"],
    contributors: 7,
    quality_avg: 7.8,
    region: "Pan-African",
  },
  {
    id: "5",
    rule: "Factor in informal economy dynamics when modeling African business processes",
    tags: ["business-model", "economics", "informal-economy"],
    contributors: 6,
    quality_avg: 8.1,
    region: "Pan-African",
  },
];

const avatarColors = [
  "bg-primary",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-violet-500",
  "bg-rose-500",
];

const statCards = [
  {
    value: "1,847",
    label: "Total Constraints",
    gradient: "from-primary to-primary/70",
  },
  {
    value: "23",
    label: "Contributing Organisations",
    gradient: "from-emerald-500 to-emerald-400",
  },
  {
    value: "8.3",
    label: "Average Quality Score",
    gradient: "from-amber-500 to-amber-400",
  },
];

export default function CommonsPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-semibold flex items-center gap-2">
                <Globe className="h-6 w-6 text-primary" />
                Pan-African Constraint Commons
              </h1>
              <p className="text-white/80 text-sm mt-1">
                Community-contributed, anonymised constraints for African AI orchestration
              </p>
            </div>
            <Button variant="primary" className="rounded-xl shadow-md shadow-primary/20">
              <Upload className="h-4 w-4" /> Contribute Anonymised
            </Button>
          </div>
        </FadeIn>

        {/* Info Banner */}
        <FadeIn delay={0.1}>
          <Card className="border-0 border-l-4 border-l-primary rounded-xl bg-primary-dark shadow-md shadow-primary/10">
            <CardContent className="p-4 flex items-start gap-3">
              <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-white">Privacy-First Commons</p>
                <p className="text-sm text-white/90 mt-0.5">
                  All contributions are automatically anonymised — company names, client data, and
                  user IDs are stripped. Mozisha + GSMA review every contribution before
                  publication. You have full veto and removal rights at any time.
                </p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Stats */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statCards.map((stat, index) => (
            <StaggerItem key={stat.label}>
              <ScaleIn delay={0.15 + index * 0.1}>
                <Card className="overflow-hidden border-0 shadow-[var(--shadow-card)] rounded-2xl">
                  <div className={`h-1 bg-gradient-to-r ${stat.gradient}`} />
                  <CardContent className="p-5 text-center relative">
                    <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    {/* Subtle gradient bg overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-[0.03] pointer-events-none`}
                    />
                  </CardContent>
                </Card>
              </ScaleIn>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Search */}
        <FadeIn delay={0.3}>
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search the commons... (e.g. 'African payments fairness')"
              className="pl-10 rounded-xl bg-muted/60 border-0"
            />
          </div>
        </FadeIn>

        {/* Commons Constraints */}
        <FadeIn delay={0.4}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Commons Constraints
              </CardTitle>
              <CardDescription>Reviewed and approved by Mozisha + GSMA</CardDescription>
            </CardHeader>
            <CardContent>
              <StaggerContainer className="space-y-3">
                {commonsConstraints.map((constraint) => (
                  <StaggerItem key={constraint.id}>
                    <div className="flex items-start justify-between gap-4 rounded-xl border border-border/60 p-4 hover:border-primary/20 hover:bg-primary-50/30 transition-all duration-300">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{constraint.rule}</p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {constraint.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-[11px]">
                              {tag}
                            </Badge>
                          ))}
                          <Badge variant="outline" className="text-[11px]">
                            {constraint.region}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right shrink-0 space-y-1.5">
                        <div className="flex items-center justify-end gap-1">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span className="text-sm font-semibold text-primary">
                            {constraint.quality_avg}/10
                          </span>
                        </div>
                        <div className="flex items-center justify-end gap-1.5">
                          <div className="flex -space-x-1">
                            {avatarColors
                              .slice(0, Math.min(constraint.contributors, 4))
                              .map((color, i) => (
                                <div
                                  key={i}
                                  className={`h-3 w-3 rounded-full ${color} ring-1 ring-white`}
                                />
                              ))}
                            {constraint.contributors > 4 && (
                              <div className="h-3 w-3 rounded-full bg-muted ring-1 ring-white" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{constraint.contributors}</p>
                        </div>
                        <button
                          className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          title="Import to library"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Governance Notice */}
        <FadeIn delay={0.5}>
          <Card className="border-0 border-l-4 border-l-amber-500 rounded-xl bg-amber-50/50 dark:bg-amber-950/20">
            <CardContent className="p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800 dark:text-amber-200">Governance</p>
                <p className="text-sm text-amber-700 dark:text-amber-300 mt-0.5">
                  Contributors retain full veto rights. Any constraint can be removed at any time by
                  the original contributor. The Commons is governed jointly by Mozisha and GSMA with
                  transparent review processes.
                </p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
