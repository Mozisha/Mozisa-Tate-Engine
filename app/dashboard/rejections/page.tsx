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
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-[11px] font-bold text-primary">
            127 total rejections
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Rejections</h1>
        <p className="text-slate-500 text-sm mt-1 font-medium">
          All your AI output rejections and encoded constraints
        </p>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.1} className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            placeholder="Search rejections, constraints, or tags..."
            aria-label="Search rejections"
            className="pl-11 rounded-xl bg-white border-slate-200 focus-visible:ring-2 focus-visible:ring-primary/20 text-slate-900 placeholder:text-slate-400 shadow-sm font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          size="md"
          className="rounded-xl border-slate-200 text-slate-600 font-bold hover:bg-slate-50 shadow-sm"
          aria-label="Filter rejections"
        >
          <Filter className="h-4 w-4 mr-2" aria-hidden="true" /> Filter{" "}
          <ChevronDown className="h-3 w-3 ml-2 text-slate-400" aria-hidden="true" />
        </Button>
        <select
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          aria-label="Filter by library"
        >
          <option value="">All Libraries</option>
          <option value="personal">Personal</option>
          <option value="cohort">Cohort</option>
          <option value="team">Team</option>
          <option value="enterprise">Enterprise</option>
        </select>
        <select
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          aria-label="Filter by AI model"
        >
          <option value="">All Models</option>
          <option value="claude">Claude</option>
          <option value="gemini">Gemini</option>
          <option value="gpt">GPT</option>
        </select>
      </FadeIn>

      <FadeIn delay={0.15}>
        <p className="text-sm text-slate-500 font-bold" role="status">
          Showing {filtered.length} rejection{filtered.length !== 1 ? "s" : ""}
        </p>
      </FadeIn>

      {/* Rejection List */}
      <StaggerContainer staggerDelay={0.06} className="space-y-4">
        {filtered.map((rejection) => {
          const isExpanded = expandedId === rejection.id;
          return (
            <StaggerItem key={rejection.id}>
              <Card className="rounded-2xl border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 group relative bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-5 flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 leading-relaxed group-hover:text-primary transition-colors">
                        {rejection.recognition}
                      </p>
                      <p className="text-sm text-slate-600 mt-2 font-semibold flex items-start gap-1.5">
                        <span className="mt-px shrink-0 text-primary/60">&rarr;</span>
                        {rejection.constraint_rule}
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
                            <div className="mt-5 space-y-4 rounded-xl bg-slate-50 p-5 border border-slate-100">
                              <div>
                                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                                  Original AI Output
                                </p>
                                <p className="text-[13px] mt-2 text-slate-700 italic font-medium leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                                  &quot;{rejection.original_output}&quot;
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                                  Business Impact & Articulation
                                </p>
                                <p className="text-sm mt-2 text-slate-700 font-medium leading-relaxed">
                                  {rejection.articulation}
                                </p>
                              </div>
                              {rejection.supervisor_id && (
                                <div className="border-t border-slate-200 pt-4">
                                  <p className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
                                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    Supervised Review
                                  </p>
                                  <p className="text-sm mt-2 text-slate-700 font-medium">
                                    {rejection.review_notes}
                                  </p>
                                </div>
                              )}
                              <div className="border-t border-slate-200 pt-4">
                                <p className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest flex items-center gap-1.5">
                                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                                  Experience Compression
                                </p>
                                <div className="flex items-center gap-6 mt-2">
                                  <span className="text-sm font-bold text-slate-900">
                                    {rejection.months_compressed} months compressed
                                  </span>
                                  <span className="text-sm text-slate-500 font-bold">
                                    Decision density:{" "}
                                    <span className="text-primary">
                                      {rejection.decision_density_score}x
                                    </span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-center gap-2 mt-5 flex-wrap">
                        {rejection.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[10px] font-bold bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
                          >
                            {tag}
                          </Badge>
                        ))}
                        <Badge
                          variant={statusColors[rejection.status]}
                          className="text-[10px] font-bold"
                        >
                          {rejection.status}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-[10px] font-bold border-slate-200 text-slate-400"
                        >
                          {rejection.library_type}
                        </Badge>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-3">
                      <Badge
                        variant="outline"
                        className="text-[10px] font-bold border-slate-200 text-slate-500"
                      >
                        {rejection.ai_model}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold justify-end uppercase tracking-tighter">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {new Date(rejection.timestamp).toLocaleDateString("en-ZA", {
                          day: "numeric",
                          month: "short",
                        })}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 justify-end">
                        <div className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                        {rejection.quality_score}/10
                      </div>
                      <div className="flex items-center justify-end gap-1.5 text-[11px] text-rose-600 font-bold">
                        <Timer className="h-3 w-3" aria-hidden="true" />
                        {rejection.months_compressed}mo
                      </div>

                      <div className="flex items-center gap-1 justify-end pt-2">
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : rejection.id)}
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all cursor-pointer shadow-sm border border-transparent hover:border-slate-200"
                          aria-label={isExpanded ? "Hide details" : "View details"}
                          aria-expanded={isExpanded}
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all cursor-pointer shadow-sm border border-transparent hover:border-slate-200"
                          aria-label="Share to Commons"
                        >
                          <Share2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all cursor-pointer shadow-sm border border-transparent hover:border-slate-200"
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
