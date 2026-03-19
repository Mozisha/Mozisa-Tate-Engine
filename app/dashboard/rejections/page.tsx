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
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/lib/toast-context";
import { RejectionsSkeleton } from "@/components/skeletons";
import type { Rejection, PaginatedResponse } from "@/types";

const statusColors: Record<string, "default" | "success" | "warning" | "primary"> = {
  encoded: "default",
  reviewed: "warning",
  approved: "success",
};

export default function RejectionsPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rejections, setRejections] = useState<Rejection[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sharingId, setSharingId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRejections() {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get<PaginatedResponse<Rejection>>("/rejections?page=1&limit=20");
        setRejections(res.data);
        setTotal(res.total);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load rejections");
      } finally {
        setLoading(false);
      }
    }

    fetchRejections();
  }, []);

  const handleShareToCommons = useCallback(
    async (rejectionId: string) => {
      try {
        setSharingId(rejectionId);
        await api.post(`/rejections/${rejectionId}/share-to-commons`);
        toast("Shared to Pan-African Commons", "success");
      } catch {
        toast("Failed to share to commons", "error");
      } finally {
        setSharingId(null);
      }
    },
    [toast]
  );

  const filtered = rejections.filter(
    (r) =>
      r.recognition.toLowerCase().includes(search.toLowerCase()) ||
      r.constraintRule.toLowerCase().includes(search.toLowerCase()) ||
      r.domainTags.some((t) => t.includes(search.toLowerCase()))
  );

  return (
    <PageTransition className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-3 mb-1">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-[11px] font-bold text-primary">
            {total} total rejection{total !== 1 ? "s" : ""}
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

      {/* Loading State */}
      {loading && <RejectionsSkeleton />}

      {/* Error State */}
      {error && !loading && (
        <FadeIn className="flex flex-col items-center justify-center py-20 gap-3">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <p className="text-sm font-medium text-red-600">{error}</p>
          <Button
            variant="outline"
            size="md"
            className="rounded-xl"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </FadeIn>
      )}

      {/* Rejection List */}
      {!loading && !error && (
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
                          {rejection.constraintRule}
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
                                    &quot;{rejection.originalAiOutputSnippet}&quot;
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
                                {rejection.supervisorId && (
                                  <div className="border-t border-slate-200 pt-4">
                                    <p className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
                                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                      Supervised Review
                                    </p>
                                    <p className="text-sm mt-2 text-slate-700 font-medium">
                                      {rejection.reviewNotes}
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
                                      {rejection.monthsCompressed} months compressed
                                    </span>
                                    <span className="text-sm text-slate-500 font-bold">
                                      Decision density:{" "}
                                      <span className="text-primary">
                                        {rejection.decisionDensityScore}x
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex items-center gap-2 mt-5 flex-wrap">
                          {rejection.domainTags.map((tag) => (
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
                            {rejection.libraryType}
                          </Badge>
                        </div>
                      </div>

                      <div className="text-right shrink-0 space-y-3">
                        <Badge
                          variant="outline"
                          className="text-[10px] font-bold border-slate-200 text-slate-500"
                        >
                          {rejection.aiModelUsed}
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
                          {rejection.qualityScore}/10
                        </div>
                        <div className="flex items-center justify-end gap-1.5 text-[11px] text-rose-600 font-bold">
                          <Timer className="h-3 w-3" aria-hidden="true" />
                          {rejection.monthsCompressed}mo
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
                            onClick={() => handleShareToCommons(rejection.id)}
                            disabled={sharingId === rejection.id}
                            className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all cursor-pointer shadow-sm border border-transparent hover:border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Share to Commons"
                          >
                            {sharingId === rejection.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            ) : (
                              <Share2 className="h-4 w-4" aria-hidden="true" />
                            )}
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
      )}
    </PageTransition>
  );
}
