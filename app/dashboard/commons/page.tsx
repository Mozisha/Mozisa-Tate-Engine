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
              <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-900">
                <Globe className="h-6 w-6 text-primary" />
                Pan-African Constraint Commons
              </h1>
              <p className="text-slate-500 text-sm mt-1 font-medium">
                Community-contributed, anonymised constraints for African AI orchestration
              </p>
            </div>
            <Button variant="secondary" className="rounded-xl shadow-lg shadow-secondary/20">
              <Upload className="h-4 w-4 mr-2" /> Contribute Anonymised
            </Button>
          </div>
        </FadeIn>

        {/* Info Banner */}
        <FadeIn delay={0.1}>
          <Card className="border-0 border-l-4 border-l-primary rounded-xl bg-slate-900 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
              <Shield className="h-24 w-24 text-white" />
            </div>
            <CardContent className="p-6 flex items-start gap-4 relative z-10">
              <div className="rounded-lg bg-primary/20 p-2.5">
                <Shield className="h-6 w-6 text-primary shrink-0" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-bold text-white tracking-tight">
                  Privacy-First Commons
                </p>
                <p className="text-sm text-slate-300 mt-2 font-medium leading-relaxed max-w-3xl">
                  All contributions are automatically anonymised — company names, client data, and
                  user IDs are stripped. Mozisha + GSMA review every contribution before
                  publication. You have full veto and removal rights at any time.
                </p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Stats */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {statCards.map((stat, index) => (
            <StaggerItem key={stat.label}>
              <ScaleIn delay={0.15 + index * 0.1}>
                <Card className="overflow-hidden border-slate-200/60 shadow-sm rounded-2xl bg-white hover:shadow-md transition-all duration-300">
                  <div className={`h-1.5 bg-gradient-to-r ${stat.gradient}`} />
                  <CardContent className="p-6 text-center relative">
                    <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-[13px] text-slate-500 mt-2 font-bold uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </ScaleIn>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Search */}
        <FadeIn delay={0.3}>
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search the commons... (e.g. 'African payments fairness')"
              className="pl-11 h-12 rounded-xl bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-sm font-medium focus-visible:ring-primary/20"
            />
          </div>
        </FadeIn>

        {/* Commons Constraints */}
        <FadeIn delay={0.4}>
          <Card className="rounded-2xl border-slate-200 shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b border-slate-50 pb-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-slate-900 font-bold">Commons Constraints</CardTitle>
                  <CardDescription className="text-slate-500 font-medium">
                    Reviewed and approved by Mozisha + GSMA
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <StaggerContainer className="divide-y divide-slate-50">
                {commonsConstraints.map((constraint) => (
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
                              variant="secondary"
                              className="text-[10px] font-bold bg-slate-100 text-slate-500"
                            >
                              {tag}
                            </Badge>
                          ))}
                          <Badge
                            variant="outline"
                            className="text-[10px] font-bold border-slate-200 text-slate-400"
                          >
                            {constraint.region}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right shrink-0 space-y-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span className="text-sm font-extrabold text-slate-900">
                            {constraint.quality_avg}/10
                          </span>
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <div className="flex -space-x-1.5">
                            {avatarColors
                              .slice(0, Math.min(constraint.contributors, 4))
                              .map((color, i) => (
                                <div
                                  key={i}
                                  className={`h-4 w-4 rounded-full ${color} ring-2 ring-white shadow-sm`}
                                />
                              ))}
                            {constraint.contributors > 4 && (
                              <div className="h-4 w-4 rounded-full bg-slate-100 ring-2 ring-white shadow-sm flex items-center justify-center text-[8px] font-bold text-slate-500">
                                +{constraint.contributors - 4}
                              </div>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter">
                            {constraint.contributors} contributors
                          </p>
                        </div>
                        <button
                          className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-200 text-slate-400 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all shadow-sm cursor-pointer"
                          title="Import to library"
                        >
                          <Eye className="h-4 w-4" />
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
          <Card className="border border-slate-200/60 rounded-2xl bg-white shadow-sm overflow-hidden">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="rounded-xl bg-amber-50 p-2.5">
                <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-slate-900 tracking-tight">Governance</p>
                <p className="text-sm text-slate-600 font-medium leading-relaxed max-w-3xl">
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
