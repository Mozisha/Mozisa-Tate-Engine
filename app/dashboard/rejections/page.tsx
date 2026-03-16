"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  Clock,
  ChevronDown,
  Eye,
  Share2,
  MoreHorizontal,
  Timer,
  UserCheck,
} from "lucide-react";
import { useState } from "react";

const rejections = [
  {
    id: "1",
    ai_model: "Claude Opus 4",
    original_output:
      "The payment system should integrate with Stripe and PayPal for seamless checkout...",
    recognition:
      "Output assumed Western banking model, ignored mobile money infrastructure prevalent in Africa",
    articulation:
      "In Sub-Saharan Africa, 70% of financial transactions go through mobile money platforms. Ignoring M-Pesa, MTN MoMo means building a product that excludes the majority of users.",
    constraint_rule:
      "Always consider M-Pesa/MTN MoMo as primary payment rails in African fintech contexts",
    tags: ["fintech", "payments", "africa", "mobile-money"],
    quality_score: 8,
    status: "encoded" as const,
    library_type: "team" as const,
    timestamp: "2025-03-11T10:30:00Z",
    supervisor_id: "sup-001",
    review_notes:
      "Excellent identification of payment infrastructure bias. Constraint is well-articulated and immediately actionable.",
    months_compressed: 0.15,
    decision_density_score: 8.5,
  },
  {
    id: "2",
    ai_model: "Gemini 2.5",
    original_output: "Create a clean, modern sign-up form with email and password fields...",
    recognition: "Generated English-only UI copy for a multilingual market",
    articulation:
      "South Africa has 11 official languages. Nigeria alone has 500+. English-only interfaces exclude millions of potential users and signal cultural insensitivity.",
    constraint_rule:
      "Default to multilingual support (English + local languages) for any African-facing product",
    tags: ["ux", "localisation", "africa", "i18n"],
    quality_score: 7,
    status: "reviewed" as const,
    library_type: "enterprise" as const,
    timestamp: "2025-03-11T07:15:00Z",
    supervisor_id: null,
    review_notes: null,
    months_compressed: 0.12,
    decision_density_score: 7.2,
  },
  {
    id: "3",
    ai_model: "GPT-4o",
    original_output: "Deploy the microservices architecture on AWS with auto-scaling...",
    recognition:
      "Proposed cloud-first architecture without considering intermittent connectivity in target regions",
    articulation:
      "Many African regions experience intermittent internet. A cloud-only approach means service outages for hours daily, making the product unreliable for core users.",
    constraint_rule:
      "Always include offline-first capabilities for Sub-Saharan deployment contexts",
    tags: ["architecture", "infrastructure", "africa", "offline-first"],
    quality_score: 9,
    status: "approved" as const,
    library_type: "enterprise" as const,
    timestamp: "2025-03-10T14:00:00Z",
    supervisor_id: "sup-002",
    review_notes:
      "Critical infrastructure insight. This constraint should be promoted to enterprise-wide enforcement.",
    months_compressed: 0.18,
    decision_density_score: 9.1,
  },
  {
    id: "4",
    ai_model: "Claude Sonnet 4",
    original_output:
      "Ensure GDPR compliance by implementing data encryption and right to erasure...",
    recognition:
      "Compliance advice referenced EU GDPR only, missing POPIA and other African data protection frameworks",
    articulation:
      "South Africa's POPIA has specific requirements that differ from GDPR. Operating without POPIA compliance exposes the business to regulatory penalties and reputational risk in the SA market.",
    constraint_rule:
      "Include South Africa's POPIA and relevant African data protection frameworks in all compliance outputs",
    tags: ["compliance", "privacy", "south-africa", "popia"],
    quality_score: 6,
    status: "encoded" as const,
    library_type: "personal" as const,
    timestamp: "2025-03-10T09:00:00Z",
    supervisor_id: null,
    review_notes: null,
    months_compressed: 0.1,
    decision_density_score: 6.3,
  },
  {
    id: "5",
    ai_model: "Claude Opus 4",
    original_output:
      "Use a standard SaaS pricing model: Free, Pro ($29/mo), Enterprise (custom)...",
    recognition:
      "Pricing model uses USD and doesn't account for purchasing power parity in African markets",
    articulation:
      "Average monthly income in many target markets is under $200. Dollar-denominated pricing without PPP adjustment makes the product inaccessible. Need tiered pricing in local currencies.",
    constraint_rule:
      "Always apply purchasing power parity adjustments and offer local currency pricing for African markets",
    tags: ["pricing", "business-model", "africa", "ppp"],
    quality_score: 8,
    status: "encoded" as const,
    library_type: "cohort" as const,
    timestamp: "2025-03-09T16:30:00Z",
    supervisor_id: "sup-001",
    review_notes: "Good catch on PPP. Consider adding specific currency conversion guidance.",
    months_compressed: 0.14,
    decision_density_score: 7.8,
  },
];

const statusColors: Record<string, "default" | "success" | "warning" | "primary"> = {
  encoded: "default",
  reviewed: "warning",
  approved: "success",
};

export default function RejectionsPage() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = rejections.filter(
    (r) =>
      r.recognition.toLowerCase().includes(search.toLowerCase()) ||
      r.constraint_rule.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.includes(search.toLowerCase()))
  );

  return (
    <PageTransition className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-3 mb-1">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-[11px] font-semibold text-primary">
            127 total
          </span>
        </div>
        <h1 className="text-2xl font-semibold">Rejections</h1>
        <p className="text-white text-sm mt-1">
          All your AI output rejections and encoded constraints
        </p>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.1} className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
            aria-hidden="true"
          />
          <Input
            placeholder="Search rejections..."
            aria-label="Search rejections"
            className="pl-11 rounded-xl bg-white/10 border-white/10 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary/40 text-white focus-visible:text-card-foreground placeholder:text-white/40"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" size="md" className="rounded-xl" aria-label="Filter rejections">
          <Filter className="h-4 w-4" aria-hidden="true" /> Filter{" "}
          <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </Button>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
          aria-label="Filter by library"
        >
          <option value="">All Libraries</option>
          <option value="personal">Personal</option>
          <option value="cohort">Cohort</option>
          <option value="team">Team</option>
          <option value="enterprise">Enterprise</option>
        </select>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
          aria-label="Filter by AI model"
        >
          <option value="">All Models</option>
          <option value="claude">Claude</option>
          <option value="gemini">Gemini</option>
          <option value="gpt">GPT</option>
        </select>
      </FadeIn>

      <FadeIn delay={0.15}>
        <p className="text-sm text-white/60" role="status">
          Showing {filtered.length} rejection{filtered.length !== 1 ? "s" : ""}
        </p>
      </FadeIn>

      {/* Rejection List */}
      <StaggerContainer staggerDelay={0.06} className="space-y-3">
        {filtered.map((rejection) => {
          const isExpanded = expandedId === rejection.id;
          return (
            <StaggerItem key={rejection.id}>
              <Card className="rounded-2xl border-border-surface hover:bg-secondary hover:border-secondary hover:scale-[1.005] focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/30 transition-all duration-300 group relative shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-card-foreground group-hover:text-white transition-colors">
                        {rejection.recognition}
                      </p>
                      <p className="text-sm text-primary group-hover:text-surface mt-1.5 font-medium transition-colors">
                        &rarr; {rejection.constraint_rule}
                      </p>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-3 rounded-xl bg-black/5 group-hover:bg-white/10 p-4 transition-colors">
                              <div>
                                <p className="text-xs font-medium text-card-foreground/50 group-hover:text-white/50 uppercase tracking-wider">
                                  Original AI Output
                                </p>
                                <p className="text-sm mt-1 text-card-foreground group-hover:text-white italic">
                                  &quot;{rejection.original_output}&quot;
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-card-foreground/50 group-hover:text-white/50 uppercase tracking-wider">
                                  Business Impact
                                </p>
                                <p className="text-sm mt-1 text-card-foreground group-hover:text-white">
                                  {rejection.articulation}
                                </p>
                              </div>
                              {rejection.supervisor_id && (
                                <div className="border-t border-border-surface group-hover:border-white/10 pt-3">
                                  <p className="text-xs font-medium text-card-foreground/50 group-hover:text-white/50 uppercase tracking-wider flex items-center gap-1.5">
                                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    Supervised Review
                                  </p>
                                  <p className="text-sm mt-1 text-card-foreground group-hover:text-white">
                                    {rejection.review_notes}
                                  </p>
                                </div>
                              )}
                              <div className="border-t border-border-surface group-hover:border-white/10 pt-3">
                                <p className="text-xs font-medium text-card-foreground/50 group-hover:text-white/50 uppercase tracking-wider flex items-center gap-1.5">
                                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                                  Experience Compression
                                </p>
                                <div className="flex items-center gap-4 mt-1.5">
                                  <span className="text-sm font-medium text-card-foreground group-hover:text-white">
                                    {rejection.months_compressed} months compressed
                                  </span>
                                  <span className="text-sm text-card-foreground/60 group-hover:text-white/60">
                                    Decision density:{" "}
                                    <span className="font-semibold text-primary group-hover:text-surface">
                                      {rejection.decision_density_score}x
                                    </span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-center gap-2 mt-3 flex-wrap">
                        {rejection.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[11px] group-hover:bg-white/20 group-hover:text-white"
                          >
                            {tag}
                          </Badge>
                        ))}
                        <Badge
                          variant={statusColors[rejection.status]}
                          className="text-[11px] group-hover:opacity-90"
                        >
                          {rejection.status}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-[11px] group-hover:border-white/30 group-hover:text-white"
                        >
                          {rejection.library_type}
                        </Badge>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-2">
                      <Badge
                        variant="outline"
                        className="text-[11px] group-hover:border-white/30 group-hover:text-white"
                      >
                        {rejection.ai_model}
                      </Badge>
                      <div className="flex items-center gap-1 text-[11px] text-card-foreground/60 group-hover:text-white/60 justify-end">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {new Date(rejection.timestamp).toLocaleDateString("en-ZA", {
                          day: "numeric",
                          month: "short",
                        })}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-primary group-hover:text-surface justify-end">
                        <div
                          className="h-2 w-2 rounded-full bg-primary group-hover:bg-white"
                          aria-hidden="true"
                        />
                        {rejection.quality_score}/10
                      </div>
                      <div className="flex items-center justify-end gap-1 text-[11px] text-rose-600 group-hover:text-white font-medium">
                        <Timer className="h-3 w-3" aria-hidden="true" />
                        {rejection.months_compressed}mo
                      </div>
                      {rejection.supervisor_id && (
                        <div className="flex justify-end">
                          <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 bg-emerald-100/50 text-emerald-800 border border-emerald-200 text-[11px] font-medium group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent">
                            <UserCheck className="h-3 w-3" aria-hidden="true" />
                            Reviewed
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 justify-end pt-1">
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : rejection.id)}
                          className="p-2 rounded-lg hover:bg-black/10 group-hover:hover:bg-white/20 text-card-foreground/60 group-hover:text-white/60 group-hover:hover:text-white transition-colors cursor-pointer"
                          aria-label={isExpanded ? "Hide details" : "View details"}
                          aria-expanded={isExpanded}
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-black/10 group-hover:hover:bg-white/20 text-card-foreground/60 group-hover:text-white/60 group-hover:hover:text-white transition-colors cursor-pointer"
                          aria-label="Share to Commons"
                        >
                          <Share2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-black/10 group-hover:hover:bg-white/20 text-card-foreground/60 group-hover:text-white/60 group-hover:hover:text-white transition-colors cursor-pointer"
                          aria-label="More options"
                        >
                          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </PageTransition>
  );
}
