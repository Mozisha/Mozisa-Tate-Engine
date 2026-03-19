"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageTransition, FadeIn } from "@/components/motion";
import { motion, AnimatePresence } from "motion/react";
import {
  Target,
  Bot,
  FileText,
  XCircle,
  UserCheck,
  Briefcase,
  ChevronRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Timer,
  Zap,
  AlertTriangle,
  Info,
  Award,
  BookOpen,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  History,
  Loader2,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/lib/toast-context";
import { JudgmentLoopSkeleton } from "@/components/skeletons";
import type { JudgmentLoop, JudgmentLoopProgress } from "@/types";

const STEPS = [
  {
    key: "intent_statement",
    label: "Set Intent",
    description: "Define the human goal before the AI starts.",
    clues: "Problem framing, clarity of thinking, responsibility awareness",
    icon: Target,
    color: "bg-purple-100 text-purple-600",
  },
  {
    key: "ai_execution",
    label: "Execute",
    description: "Orchestrate your AI models.",
    clues: "Ability to orchestrate AI without dependency",
    icon: Bot,
    color: "bg-blue-100 text-blue-600",
  },
  {
    key: "decision_log",
    label: "Critique & Reject",
    description: "Log exactly why the AI's output wasn't good enough.",
    clues: "Judgment quality, reasoning under uncertainty, transparency",
    icon: FileText,
    color: "bg-amber-100 text-amber-600",
  },
  {
    key: "output_critique",
    label: "Encode",
    description: 'Turn that rejection into a reusable rule (your "Taste Bar").',
    clues: "Critical thinking, statistical judgment, ethical awareness",
    icon: XCircle,
    color: "bg-orange-100 text-orange-600",
  },
  {
    key: "portfolio_evidence",
    label: "Prove It",
    description: "Auto-generate a verified portfolio of your AI judgment.",
    clues: "Employer trust, readiness for real work, evidence of experience",
    icon: Briefcase,
    color: "bg-pink-100 text-pink-600",
  },
] as const;

interface CycleRecord {
  cycle: number;
  aiModel: string;
  prompt: string;
  output: string;
  decision: "accept" | "reject" | "partial";
  reasoning: string;
  constraintRule: string;
}

export default function JudgmentLoopPage() {
  useAuth();
  const { toast } = useToast();
  const [activeStep, setActiveStep] = useState(0);
  const [loopStarted, setLoopStarted] = useState(false);

  // API state
  const [loopId, setLoopId] = useState<string | null>(null);
  const [completedLoopsData, setCompletedLoopsData] = useState<JudgmentLoop[]>([]);
  const [completedLoopsLoading, setCompletedLoopsLoading] = useState(true);
  const [completedLoopsError, setCompletedLoopsError] = useState<string | null>(null);
  const [progress, setProgress] = useState<JudgmentLoopProgress | null>(null);
  const [progressLoading, setProgressLoading] = useState(true);
  const [progressError, setProgressError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Cycle tracking
  const [currentCycle, setCurrentCycle] = useState(1);
  const [cycleHistory, setCycleHistory] = useState<CycleRecord[]>([]);
  const [showCycleChoice, setShowCycleChoice] = useState(false);
  const [showCycleHistory, setShowCycleHistory] = useState(false);

  // Step 1: Set Intent
  const [intentTitle, setIntentTitle] = useState("");
  const [successCriteria, setSuccessCriteria] = useState("");
  const [constraints, setConstraints] = useState("");
  const [harmIfWrong, setHarmIfWrong] = useState("");

  // Step 2: AI Execution
  const [aiModel, setAiModel] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiOutput, setAiOutput] = useState("");

  // Step 3: Decision & Reasoning Log
  const [decision, setDecision] = useState<"accept" | "reject" | "partial">("reject");
  const [reasoning, setReasoning] = useState("");
  const [aiInfluence, setAiInfluence] = useState("");

  // Step 4: Structured Critique
  const [critiqueLogical, setCritiqueLogical] = useState("");
  const [critiqueAssumptions, setCritiqueAssumptions] = useState("");
  const [critiqueBias, setCritiqueBias] = useState("");
  const [critiqueBlindSpots, setCritiqueBlindSpots] = useState("");
  const [constraintRule, setConstraintRule] = useState("");

  // Step 5: Portfolio — reflection
  const [whatWorked, setWhatWorked] = useState("");
  const [whatFailed, setWhatFailed] = useState("");

  const [completed, setCompleted] = useState(false);

  // Fetch completed loops from API
  const fetchCompletedLoops = useCallback(async () => {
    setCompletedLoopsLoading(true);
    setCompletedLoopsError(null);
    try {
      const res = await api.get<{ data: JudgmentLoop[] }>("/judgment-loops?limit=10");
      setCompletedLoopsData(res.data ?? []);
    } catch (err) {
      setCompletedLoopsError(err instanceof Error ? err.message : "Failed to load completed loops");
    } finally {
      setCompletedLoopsLoading(false);
    }
  }, []);

  // Fetch progress stats from API
  const fetchProgress = useCallback(async () => {
    setProgressLoading(true);
    setProgressError(null);
    try {
      const data = await api.get<JudgmentLoopProgress>("/judgment-loops/progress");
      setProgress(data);
    } catch (err) {
      setProgressError(err instanceof Error ? err.message : "Failed to load progress");
    } finally {
      setProgressLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCompletedLoops();
    fetchProgress();
  }, [fetchCompletedLoops, fetchProgress]);

  function canAdvance(): boolean {
    if (submitting) return false;
    switch (activeStep) {
      case 0:
        return (
          intentTitle.trim().length > 0 &&
          successCriteria.trim().length > 0 &&
          constraints.trim().length > 0 &&
          harmIfWrong.trim().length > 0
        );
      case 1:
        return aiModel.length > 0 && aiOutput.trim().length > 0;
      case 2:
        return reasoning.trim().length > 0 && aiInfluence.trim().length > 0;
      case 3:
        return critiqueLogical.trim().length > 0 && constraintRule.trim().length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  }

  function saveCycleToHistory() {
    setCycleHistory((prev) => [
      ...prev,
      {
        cycle: currentCycle,
        aiModel,
        prompt: aiPrompt,
        output: aiOutput,
        decision,
        reasoning,
        constraintRule,
      },
    ]);
  }

  function resetCycleFields() {
    setAiModel("");
    setAiPrompt("");
    setAiOutput("");
    setDecision("reject");
    setReasoning("");
    setAiInfluence("");
    setCritiqueLogical("");
    setCritiqueAssumptions("");
    setCritiqueBias("");
    setCritiqueBlindSpots("");
    setConstraintRule("");
  }

  function handleCycleRetry() {
    saveCycleToHistory();
    resetCycleFields();
    setCurrentCycle((c) => c + 1);
    setActiveStep(1);
    setShowCycleChoice(false);
  }

  function handleCycleContinue() {
    setActiveStep(4);
    setShowCycleChoice(false);
  }

  async function advanceLoopStep(stepBody: Record<string, unknown>) {
    if (!loopId) return;
    setSubmitting(true);
    try {
      await api.post(`/judgment-loops/${loopId}/advance`, stepBody);
    } catch (err) {
      console.error("Failed to advance loop step:", err);
      // Allow the user to continue even if the API call fails
    } finally {
      setSubmitting(false);
    }
  }

  async function handleNext() {
    if (activeStep === 1) {
      // Advancing from AI Execution step
      await advanceLoopStep({
        aiModelUsed: aiModel,
        promptSent: aiPrompt,
        outputReceived: aiOutput,
      });
    }

    if (activeStep === 2) {
      // Advancing from Decision Log step
      await advanceLoopStep({
        decision,
        reasoning,
        aiInfluence,
      });
    }

    if (activeStep === 3) {
      // Advancing from Output Critique / Encode step
      await advanceLoopStep({
        logicalCoherence: critiqueLogical,
        modelAssumptions: critiqueAssumptions,
        biasLeakage: critiqueBias,
        blindSpots: critiqueBlindSpots,
        constraintRule,
      });

      // After Encode step — decision-based routing
      if (decision === "reject") {
        handleCycleRetry();
        return;
      } else if (decision === "accept") {
        handleCycleContinue();
        return;
      } else if (decision === "partial") {
        setShowCycleChoice(true);
        return;
      }
    }

    if (activeStep === 4) {
      // Advancing from Portfolio Evidence step
      await advanceLoopStep({
        whatWorked,
        whatFailed,
      });
    }

    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    } else {
      setCompleted(true);
      toast("Judgment loop completed!", "success");
      // Refresh data after completing a loop
      fetchCompletedLoops();
      fetchProgress();
    }
  }

  async function handleBeginLoop() {
    setSubmitting(true);
    try {
      const data = await api.post<JudgmentLoop>("/judgment-loops", {
        title: intentTitle,
        successCriteria,
        constraints,
        harmIfWrong,
      });
      setLoopId(data.id);
      setLoopStarted(true);
      setActiveStep(1);
      toast("Judgment loop started", "success");
    } catch {
      toast("Could not save loop to server — continuing locally", "warning");
      setLoopStarted(true);
      setActiveStep(1);
    } finally {
      setSubmitting(false);
    }
  }

  function resetLoop() {
    setActiveStep(0);
    setLoopStarted(false);
    setCompleted(false);
    setLoopId(null);
    setCurrentCycle(1);
    setCycleHistory([]);
    setShowCycleChoice(false);
    setShowCycleHistory(false);
    setIntentTitle("");
    setSuccessCriteria("");
    setConstraints("");
    setHarmIfWrong("");
    setAiModel("");
    setAiPrompt("");
    setAiOutput("");
    setDecision("reject");
    setReasoning("");
    setAiInfluence("");
    setCritiqueLogical("");
    setCritiqueAssumptions("");
    setCritiqueBias("");
    setCritiqueBlindSpots("");
    setConstraintRule("");
    setWhatWorked("");
    setWhatFailed("");
  }

  function formatRelativeTime(dateStr?: string): string {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
  }

  if (completedLoopsLoading && progressLoading) {
    return (
      <PageTransition>
        <JudgmentLoopSkeleton />
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Judgment Loop</h1>
              <p className="text-slate-500 text-sm mt-1 font-medium">
                Verify your experience through structured AI orchestration
              </p>
            </div>
            <div className="flex items-center gap-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="bg-rose-50 p-2 rounded-xl">
                  <Timer className="h-5 w-5 text-rose-600" />
                </div>
                <div>
                  {progressLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-slate-300" />
                  ) : progressError ? (
                    <p className="text-lg font-extrabold text-slate-300 leading-none">--</p>
                  ) : (
                    <p className="text-lg font-extrabold text-slate-900 leading-none">
                      {progress?.completedLoops ?? 0}
                    </p>
                  )}
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    loops completed
                  </p>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-100" />
              <div className="flex items-center gap-2">
                <div className="bg-cyan-50 p-2 rounded-xl">
                  <Zap className="h-5 w-5 text-cyan-600" />
                </div>
                <div>
                  {progressLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-slate-300" />
                  ) : progressError ? (
                    <p className="text-lg font-extrabold text-slate-300 leading-none">--</p>
                  ) : (
                    <p className="text-lg font-extrabold text-slate-900 leading-none">
                      {(progress?.totalMonthsCompressed ?? 0).toFixed(1)}mo
                    </p>
                  )}
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    compressed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Step Progress Bar */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden">
            <CardContent className="p-4">
              <nav className="flex items-center gap-2" aria-label="Judgment Loop Progress">
                {STEPS.map((step, i) => {
                  const isCompleted = loopStarted && i < activeStep;
                  const isCurrent = loopStarted && i === activeStep && !completed;
                  return (
                    <div key={step.key} className="flex items-center flex-1">
                      <button
                        onClick={() =>
                          loopStarted && i <= activeStep && !completed ? setActiveStep(i) : null
                        }
                        aria-current={isCurrent ? "step" : undefined}
                        aria-label={`${step.label}${isCompleted ? " - Completed" : isCurrent ? " - Current Step" : ""}`}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 w-full transition-all duration-300 border ${
                          isCurrent
                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]"
                            : isCompleted
                              ? "bg-emerald-50 text-emerald-600 border-emerald-100 cursor-pointer hover:bg-emerald-100"
                              : "bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100"
                        }`}
                      >
                        <div
                          className={`rounded-lg p-1.5 shrink-0 ${
                            isCurrent ? "bg-white/20" : isCompleted ? "bg-emerald-100" : "bg-white"
                          }`}
                          aria-hidden="true"
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <step.icon className="h-4 w-4" />
                          )}
                        </div>
                        <div className="hidden xl:block text-left min-w-0">
                          <p
                            className={`text-[11px] font-extrabold truncate uppercase tracking-tight ${isCurrent || isCompleted ? "text-inherit" : "text-slate-800"}`}
                          >
                            {step.label}
                          </p>
                        </div>
                      </button>
                      {i < STEPS.length - 1 && (
                        <div className="flex items-center justify-center px-1">
                          <ChevronRight
                            className={`h-5 w-5 shrink-0 ${isCompleted ? "text-emerald-500" : "text-slate-900"}`}
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Main Content */}
        <FadeIn delay={0.2}>
          <AnimatePresence mode="wait">
            {!loopStarted ? (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="rounded-2xl border-slate-200 bg-white shadow-xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
                  <CardContent className="p-16 text-center relative z-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      Start a New Judgment Loop
                    </h2>
                    <p className="text-slate-500 mt-4 max-w-md mx-auto text-lg font-medium leading-relaxed">
                      Walk through all 6 steps of the Mozisha Judgment Loop. Each completed loop
                      compresses junior experience into verifiable portfolio evidence.
                    </p>
                    <div className="mt-10 p-5 rounded-2xl bg-amber-50 border border-amber-100 max-w-sm mx-auto">
                      <p className="text-sm text-amber-700 font-bold italic flex items-center justify-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                        AI use without documented intent is invalid.
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      size="lg"
                      className="mt-10 rounded-2xl shadow-2xl shadow-secondary/30 px-12 h-14 text-lg font-extrabold"
                      onClick={() => setLoopStarted(true)}
                    >
                      <Target className="h-5 w-5 mr-2" />
                      Begin Loop
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ) : completed ? (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="rounded-2xl border-slate-200 bg-white shadow-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
                  <CardContent className="p-16 text-center relative z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="mx-auto h-24 w-24 rounded-full bg-emerald-50 flex items-center justify-center mb-8 border border-emerald-100 shadow-lg shadow-emerald-500/10"
                    >
                      <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                    </motion.div>
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                      Loop Completed!
                    </h2>
                    <p className="text-slate-600 mt-4 text-xl font-medium">
                      You&apos;ve completed a full 6-step Judgment Loop cycle.
                    </p>
                    <div className="flex items-center justify-center gap-16 mt-12 bg-slate-50 p-8 rounded-3xl border border-slate-100 max-w-3xl mx-auto shadow-inner">
                      <div className="text-center">
                        <p className="text-5xl font-black text-slate-900">+0.15</p>
                        <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-widest mt-2">
                          months compressed
                        </p>
                      </div>
                      <div className="h-16 w-px bg-slate-200" />
                      <div className="text-center">
                        <p className="text-5xl font-black text-primary">8.2x</p>
                        <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-widest mt-2">
                          decision density
                        </p>
                      </div>
                      {currentCycle > 1 && (
                        <>
                          <div className="h-16 w-px bg-slate-200" />
                          <div className="text-center">
                            <p className="text-5xl font-black text-amber-600">{currentCycle}</p>
                            <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-widest mt-2">
                              cycles completed
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                    {constraintRule && (
                      <div className="mt-10 mx-auto max-w-xl rounded-2xl bg-primary/5 border border-primary/10 p-8 text-lg text-slate-900 font-bold shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                          <BookOpen className="h-16 w-16" />
                        </div>
                        <span className="text-primary mr-2 uppercase tracking-tight text-xs font-black block mb-2">
                          New Encoded Constraint:
                        </span>
                        <span className="relative z-10 italic leading-relaxed">
                          &ldquo;{constraintRule}&rdquo;
                        </span>
                      </div>
                    )}
                    <div className="mt-12 flex items-center justify-center gap-4">
                      <Button
                        variant="primary"
                        size="lg"
                        className="rounded-2xl px-10 h-14 font-extrabold shadow-2xl shadow-primary/30"
                        onClick={resetLoop}
                      >
                        <RotateCcw className="h-5 w-5 mr-2" /> Start New Loop
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${activeStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="rounded-2xl border-slate-200 bg-white shadow-xl overflow-hidden">
                  <CardHeader className="p-10 pb-6 border-b border-slate-50">
                    <div className="flex items-start gap-6">
                      <div
                        className={`h-16 w-16 rounded-2xl ${STEPS[activeStep].color} flex items-center justify-center shadow-md shrink-0`}
                        aria-hidden="true"
                      >
                        {(() => {
                          const Icon = STEPS[activeStep].icon;
                          return <Icon className="h-8 w-8" />;
                        })()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                            Step {activeStep + 1}: {STEPS[activeStep].label}
                          </h2>
                          <div className="bg-primary/10 text-primary text-[10px] font-black px-3 py-1 rounded-full border border-primary/20 uppercase tracking-widest">
                            {activeStep + 1} / 5
                          </div>
                          {currentCycle > 1 && (
                            <div className="bg-amber-100 text-amber-700 text-[10px] font-black px-3 py-1 rounded-full border border-amber-200 uppercase tracking-widest flex items-center gap-1">
                              <RefreshCw className="h-3 w-3" />
                              Cycle {currentCycle}
                            </div>
                          )}
                        </div>
                        <p className="text-slate-600 text-xl mt-2 font-semibold">
                          {STEPS[activeStep].description}
                        </p>

                        <div className="flex items-center gap-3 mt-5 bg-slate-50 self-start px-4 py-2 rounded-xl border border-slate-100">
                          <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span className="text-[13px] text-slate-600 font-bold">
                            <span className="text-slate-400 uppercase tracking-tighter mr-1">
                              clues:
                            </span>
                            {STEPS[activeStep].clues}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-10 pt-8 space-y-8">
                    {/* ===================== Step 1: Set Intent ===================== */}
                    {activeStep === 0 && (
                      <div className="space-y-8" role="form" aria-labelledby="step-1-title">
                        <h3 id="step-1-title" className="sr-only">
                          Set Intent Form
                        </h3>
                        <div className="rounded-2xl bg-primary/5 border border-primary/10 p-5">
                          <p className="text-sm font-bold text-primary flex items-center gap-3">
                            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                            Mozisha Rule: AI use without documented intent is invalid.
                          </p>
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="intent-decision"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            What real decision is this meant to support?
                          </label>
                          <Input
                            id="intent-decision"
                            placeholder="e.g., Determine the right payment integration strategy for the Kenyan market"
                            value={intentTitle}
                            onChange={(e) => setIntentTitle(e.target.value)}
                            className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 h-14 rounded-xl focus-visible:ring-primary/20 text-lg font-bold shadow-sm"
                          />
                          <p className="text-xs text-slate-400 font-bold italic pl-1">
                            Think about business impact: pricing, targeting, allocation, risk
                            assessment...
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label
                              htmlFor="success-criteria"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              What does success look like?
                            </label>
                            <Textarea
                              id="success-criteria"
                              placeholder="Define measurable success criteria..."
                              rows={4}
                              value={successCriteria}
                              onChange={(e) => setSuccessCriteria(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 rounded-xl font-medium leading-relaxed"
                            />
                          </div>
                          <div className="space-y-3">
                            <label
                              htmlFor="constraints"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              What constraints matter?
                            </label>
                            <Textarea
                              id="constraints"
                              placeholder="Fairness, cost, time, data quality, stakeholder risk..."
                              rows={4}
                              value={constraints}
                              onChange={(e) => setConstraints(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 rounded-xl font-medium leading-relaxed"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="harm-if-wrong"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            What would a wrong answer harm?
                          </label>
                          <Textarea
                            id="harm-if-wrong"
                            placeholder="Who or what is at risk if the AI output is blindly accepted?"
                            rows={3}
                            value={harmIfWrong}
                            onChange={(e) => setHarmIfWrong(e.target.value)}
                            className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 rounded-xl font-medium leading-relaxed"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 2: AI Execution ===================== */}
                    {activeStep === 1 && (
                      <div className="space-y-8" role="form" aria-labelledby="step-2-title">
                        <h3 id="step-2-title" className="sr-only">
                          AI Execution Form
                        </h3>
                        <div className="rounded-3xl bg-slate-900 p-8 border border-slate-800 space-y-6 shadow-xl relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <Target className="h-32 w-32 text-white" />
                          </div>
                          <div className="relative z-10">
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">
                              Your Documented Intent
                            </p>
                            <p className="text-2xl font-extrabold text-white tracking-tight">
                              {intentTitle}
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/5 relative z-10">
                            <div>
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                                Success Criteria
                              </p>
                              <p className="text-[13px] text-slate-300 font-medium leading-relaxed">
                                {successCriteria}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                                Constraints
                              </p>
                              <p className="text-[13px] text-slate-300 font-medium leading-relaxed">
                                {constraints || "None specified"}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="ai-model"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            AI Model Used
                          </label>
                          <select
                            id="ai-model"
                            className="flex h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm cursor-pointer"
                            value={aiModel}
                            onChange={(e) => setAiModel(e.target.value)}
                          >
                            <option value="">Select model...</option>
                            <option value="claude-opus-4">Claude Opus 4</option>
                            <option value="claude-sonnet-4">Claude Sonnet 4</option>
                            <option value="gemini-2.5">Gemini 2.5</option>
                            <option value="gpt-4o">GPT-4o</option>
                            <option value="cursor">Cursor</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="ai-prompt"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            Copy and paste the prompt you used on the AI.
                          </label>
                          <Textarea
                            id="ai-prompt"
                            placeholder="Paste the exact prompt you sent to the AI..."
                            rows={4}
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 rounded-xl font-medium leading-relaxed"
                          />
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="ai-output"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            Copy and paste the AI response .
                          </label>
                          <Textarea
                            id="ai-output"
                            placeholder="Paste the complete AI response here..."
                            rows={8}
                            value={aiOutput}
                            onChange={(e) => setAiOutput(e.target.value)}
                            className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300 rounded-xl font-mono text-xs p-6 shadow-inner leading-relaxed"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 3: Critique & Reject ===================== */}
                    {activeStep === 2 && (
                      <div className="space-y-8" role="form" aria-labelledby="step-3-title">
                        <h3 id="step-3-title" className="sr-only">
                          Critique & Reject Form
                        </h3>
                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 shadow-inner relative overflow-hidden group">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                            AI Output Preview
                          </p>
                          <p className="text-sm text-slate-700 font-mono italic leading-relaxed line-clamp-4 relative z-10">
                            &quot;{aiOutput}&quot;
                          </p>
                        </div>
                        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-5">
                          <p className="text-sm font-bold text-amber-700 flex items-center gap-3">
                            <AlertTriangle className="h-5 w-5 text-amber-500" aria-hidden="true" />
                            Mozisha Rule: Uncritical acceptance is penalised.
                          </p>
                        </div>
                        <div className="space-y-4">
                          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">
                            Your Judgment Decision
                          </label>
                          <div className="flex gap-4" role="radiogroup" aria-label="Your Decision">
                            {(["reject", "partial", "accept"] as const).map((d) => (
                              <button
                                key={d}
                                type="button"
                                role="radio"
                                aria-checked={decision === d}
                                onClick={() => setDecision(d)}
                                className={`flex-1 rounded-2xl border-2 py-6 text-sm font-black uppercase tracking-widest transition-all cursor-pointer shadow-sm ${
                                  decision === d
                                    ? d === "reject"
                                      ? "border-red-500 bg-red-50 text-red-600 shadow-red-500/10"
                                      : d === "partial"
                                        ? "border-amber-500 bg-amber-50 text-amber-600 shadow-amber-500/10"
                                        : "border-emerald-500 bg-emerald-50 text-emerald-600 shadow-emerald-500/10"
                                    : "border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-300 hover:bg-white"
                                }`}
                              >
                                {d}
                              </button>
                            ))}
                          </div>
                          {decision === "accept" && (
                            <FadeIn>
                              <p
                                className="text-sm text-amber-700 font-bold mt-4 flex items-center gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100 shadow-sm"
                                role="alert"
                              >
                                <Clock className="h-5 w-5 text-amber-500" aria-hidden="true" />
                                <span>
                                  <span className="text-amber-600 uppercase text-xs font-black mr-2">
                                    Auto-Flagged:
                                  </span>{" "}
                                  Uncritical acceptance requires mandatory mentor review.
                                </span>
                              </p>
                            </FadeIn>
                          )}
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="reasoning"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            Why did you make this decision?
                          </label>
                          <Textarea
                            id="reasoning"
                            placeholder="Explain your logic — what did you accept, reject, or change?"
                            rows={4}
                            value={reasoning}
                            onChange={(e) => setReasoning(e.target.value)}
                            className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl shadow-sm"
                          />
                        </div>
                        <div className="space-y-3">
                          <label
                            htmlFor="ai-influence"
                            className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                          >
                            How did AI change (or not) your reasoning?
                          </label>
                          <Textarea
                            id="ai-influence"
                            placeholder="Did the output shift your thinking? Reinforce it? Or fail entirely?"
                            rows={3}
                            value={aiInfluence}
                            onChange={(e) => setAiInfluence(e.target.value)}
                            className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl shadow-sm"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 4: Encode ===================== */}
                    {activeStep === 3 && (
                      <div className="space-y-8" role="form" aria-labelledby="step-4-title">
                        <h3 id="step-4-title" className="sr-only">
                          Encode Form
                        </h3>
                        <div className="rounded-2xl bg-orange-50 border border-orange-100 p-5">
                          <p className="text-sm font-bold text-orange-700 flex items-center gap-3">
                            <AlertTriangle className="h-5 w-5 text-orange-500" aria-hidden="true" />
                            Mozisha Rule: At least one AI suggestion MUST be rejected/revised.
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label
                              htmlFor="critique-logical"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              Logical Sense?
                            </label>
                            <Textarea
                              id="critique-logical"
                              placeholder="Coherence relative to intent..."
                              rows={4}
                              value={critiqueLogical}
                              onChange={(e) => setCritiqueLogical(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl"
                            />
                          </div>
                          <div className="space-y-3">
                            <label
                              htmlFor="critique-assumptions"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              Implicit Assumptions?
                            </label>
                            <Textarea
                              id="critique-assumptions"
                              placeholder="What is the model assuming?"
                              rows={4}
                              value={critiqueAssumptions}
                              onChange={(e) => setCritiqueAssumptions(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl"
                            />
                          </div>
                          <div className="space-y-3">
                            <label
                              htmlFor="critique-bias"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              Bias or Leakage?
                            </label>
                            <Textarea
                              id="critique-bias"
                              placeholder="Cultural, data, or geographic bias..."
                              rows={4}
                              value={critiqueBias}
                              onChange={(e) => setCritiqueBias(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl"
                            />
                          </div>
                          <div className="space-y-3">
                            <label
                              htmlFor="critique-blind-spots"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              Model Blind Spots?
                            </label>
                            <Textarea
                              id="critique-blind-spots"
                              placeholder="What context is missing?"
                              rows={4}
                              value={critiqueBlindSpots}
                              onChange={(e) => setCritiqueBlindSpots(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="border-t border-slate-100 pt-8 space-y-4">
                          <label
                            htmlFor="constraint-rule"
                            className="block text-sm font-black text-primary uppercase tracking-widest flex items-center gap-2"
                          >
                            <BookOpen className="h-4 w-4" />
                            Taste Bar Rule
                          </label>
                          <Textarea
                            id="constraint-rule"
                            placeholder="Reusable rule to prevent this issue in future... (e.g. Always include POPIA compliance for SA fintech)"
                            rows={4}
                            value={constraintRule}
                            onChange={(e) => setConstraintRule(e.target.value)}
                            className="bg-primary/5 border-primary/20 text-slate-900 text-xl font-bold rounded-2xl focus-visible:ring-primary/20 p-8 shadow-sm placeholder:text-slate-300 leading-relaxed"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 5: Prove It ===================== */}
                    {activeStep === 4 && (
                      <div className="space-y-8" role="form" aria-labelledby="step-5-title">
                        <h3 id="step-5-title" className="sr-only">
                          Prove It Form
                        </h3>
                        <div className="rounded-3xl bg-slate-900 p-10 border border-slate-800 space-y-8 shadow-2xl relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <Award className="h-48 w-48 text-white" />
                          </div>
                          <div className="flex items-center justify-between relative z-10">
                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">
                              Verified Portfolio Proof
                            </p>
                            <Badge
                              variant="success"
                              className="font-extrabold px-3 py-1 text-[10px] uppercase tracking-wider bg-emerald-500 text-white"
                            >
                              Ready for Review
                            </Badge>
                          </div>

                          <div className="space-y-6 relative z-10">
                            <div>
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                                Action
                              </p>
                              <p className="text-2xl font-extrabold text-white tracking-tight">
                                {intentTitle}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-10 py-6 border-y border-white/5">
                              <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                                  Decision Taken
                                </p>
                                <p
                                  className={`text-base font-black uppercase tracking-widest ${
                                    decision === "reject"
                                      ? "text-red-500"
                                      : decision === "partial"
                                        ? "text-amber-500"
                                        : "text-emerald-500"
                                  }`}
                                >
                                  {decision}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                                  AI Model Supervised
                                </p>
                                <p className="text-base font-bold text-white uppercase tracking-tight">
                                  {aiModel}
                                </p>
                              </div>
                            </div>

                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 group-hover:bg-white/10 transition-colors duration-500">
                              <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">
                                Taste Bar Rule
                              </p>
                              <p className="text-xl font-bold text-white italic leading-relaxed">
                                &ldquo;{constraintRule}&rdquo;
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-12 pt-4 relative z-10">
                            <div className="flex items-center gap-3">
                              <div className="bg-primary/20 p-2 rounded-xl">
                                <Timer className="h-6 w-6 text-primary" aria-hidden="true" />
                              </div>
                              <span className="text-3xl font-black text-white">+0.15mo</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-secondary/20 p-2 rounded-xl">
                                <Zap className="h-6 w-6 text-secondary" aria-hidden="true" />
                              </div>
                              <span className="text-3xl font-black text-white">8.2x</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                          <div className="space-y-3">
                            <label
                              htmlFor="what-worked"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              What worked?
                            </label>
                            <Textarea
                              id="what-worked"
                              placeholder="analytical approaches that proved effective..."
                              rows={4}
                              value={whatWorked}
                              onChange={(e) => setWhatWorked(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl shadow-sm"
                            />
                          </div>
                          <div className="space-y-3">
                            <label
                              htmlFor="what-failed"
                              className="block text-xs font-black text-slate-400 uppercase tracking-widest"
                            >
                              What failed?
                            </label>
                            <Textarea
                              id="what-failed"
                              placeholder="limitations encountered..."
                              rows={4}
                              value={whatFailed}
                              onChange={(e) => setWhatFailed(e.target.value)}
                              className="bg-white border-slate-200 text-slate-900 font-medium leading-relaxed rounded-xl shadow-sm"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Cycle Choice Dialog for partial decisions */}
                    {showCycleChoice && (
                      <FadeIn>
                        <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-8 space-y-6">
                          <div className="flex items-center gap-3">
                            <div className="bg-amber-100 p-2 rounded-xl">
                              <AlertTriangle className="h-6 w-6 text-amber-600" />
                            </div>
                            <div>
                              <h3 className="text-lg font-extrabold text-slate-900">
                                Partial Decision — What Next?
                              </h3>
                              <p className="text-sm text-slate-500 font-medium">
                                The output was partially acceptable. Choose how to proceed.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              onClick={handleCycleRetry}
                              className="rounded-2xl border-2 border-slate-200 bg-white p-6 text-left hover:border-primary hover:bg-primary/5 transition-all group cursor-pointer"
                            >
                              <RefreshCw className="h-8 w-8 text-slate-400 group-hover:text-primary mb-3 transition-colors" />
                              <p className="font-extrabold text-slate-900 text-lg">
                                Retry with New AI
                              </p>
                              <p className="text-sm text-slate-500 font-medium mt-1">
                                Go back to Execute step with a fresh AI attempt
                              </p>
                            </button>
                            <button
                              onClick={handleCycleContinue}
                              className="rounded-2xl border-2 border-slate-200 bg-white p-6 text-left hover:border-emerald-500 hover:bg-emerald-50 transition-all group cursor-pointer"
                            >
                              <Briefcase className="h-8 w-8 text-slate-400 group-hover:text-emerald-500 mb-3 transition-colors" />
                              <p className="font-extrabold text-slate-900 text-lg">
                                Continue to Portfolio
                              </p>
                              <p className="text-sm text-slate-500 font-medium mt-1">
                                Accept this partial result and generate portfolio evidence
                              </p>
                            </button>
                          </div>
                        </div>
                      </FadeIn>
                    )}

                    {/* Cycle History Panel in Prove It step */}
                    {activeStep === 4 && cycleHistory.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                        <button
                          onClick={() => setShowCycleHistory(!showCycleHistory)}
                          className="w-full flex items-center justify-between p-5 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <History className="h-5 w-5 text-slate-400" />
                            <span className="text-sm font-extrabold text-slate-700 uppercase tracking-widest">
                              Cycle History ({cycleHistory.length}{" "}
                              {cycleHistory.length === 1 ? "previous cycle" : "previous cycles"})
                            </span>
                          </div>
                          {showCycleHistory ? (
                            <ChevronUp className="h-5 w-5 text-slate-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-slate-400" />
                          )}
                        </button>
                        {showCycleHistory && (
                          <div className="border-t border-slate-200 divide-y divide-slate-200">
                            {cycleHistory.map((cyc) => (
                              <div key={cyc.cycle} className="p-5 space-y-3">
                                <div className="flex items-center gap-3">
                                  <Badge
                                    variant="outline"
                                    className="text-[10px] font-black uppercase tracking-widest"
                                  >
                                    Cycle {cyc.cycle}
                                  </Badge>
                                  <Badge
                                    variant={cyc.decision === "reject" ? "destructive" : "warning"}
                                    className="text-[10px] uppercase font-bold tracking-widest"
                                  >
                                    {cyc.decision}
                                  </Badge>
                                  <span className="text-[11px] text-slate-400 font-bold">
                                    {cyc.aiModel}
                                  </span>
                                </div>
                                <p className="text-sm text-slate-600 font-medium italic">
                                  {cyc.reasoning}
                                </p>
                                {cyc.constraintRule && (
                                  <p className="text-sm text-primary font-bold border-l-2 border-primary/20 pl-3">
                                    &ldquo;{cyc.constraintRule}&rdquo;
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between pt-10 border-t border-slate-100">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-slate-500 hover:bg-slate-100 px-8 h-12 font-bold transition-all"
                        onClick={() => {
                          if (activeStep === 0) {
                            resetLoop();
                          } else if (activeStep === 1 && currentCycle > 1) {
                            // During retry, cancel goes back to step 3 read-only or resets
                            resetLoop();
                          } else {
                            setActiveStep(activeStep - 1);
                          }
                        }}
                        aria-label={
                          activeStep === 0
                            ? "Cancel loop"
                            : activeStep === 1 && currentCycle > 1
                              ? "Cancel retry"
                              : "Go back to previous step"
                        }
                      >
                        {activeStep === 0
                          ? "Cancel"
                          : activeStep === 1 && currentCycle > 1
                            ? "Cancel Retry"
                            : "Back"}
                      </Button>
                      {!showCycleChoice && (
                        <Button
                          variant="primary"
                          className="rounded-2xl shadow-xl shadow-primary/20 px-12 h-14 text-lg font-extrabold transition-all"
                          onClick={activeStep === 0 && !loopId ? handleBeginLoop : handleNext}
                          disabled={!canAdvance()}
                          aria-label={
                            activeStep === 4
                              ? "Complete judgment loop"
                              : activeStep === 3
                                ? decision === "reject"
                                  ? "Retry with AI"
                                  : decision === "accept"
                                    ? "Continue to Portfolio"
                                    : "Choose next step"
                                : "Go to next step"
                          }
                        >
                          {submitting && (
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" aria-hidden="true" />
                          )}
                          {activeStep === 4
                            ? "Complete Loop"
                            : activeStep === 3
                              ? decision === "reject"
                                ? "Retry with AI"
                                : decision === "accept"
                                  ? "Continue to Portfolio"
                                  : "Choose Next Step..."
                              : activeStep === 0 && !loopId
                                ? "Submit Intent & Continue"
                                : "Continue"}
                          {activeStep === 3 && decision === "reject" ? (
                            <RefreshCw className="h-5 w-5 ml-2" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-6 w-6 ml-2" aria-hidden="true" />
                          )}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>

        {/* Completed Loops History */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl border-slate-200 bg-white shadow-xl overflow-hidden">
            <CardHeader className="p-8 pb-4 border-b border-slate-50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-slate-900 font-bold">Recent Completed Loops</CardTitle>
                  <CardDescription className="text-slate-500 font-medium">
                    Full 6-step judgment cycles with compression results
                  </CardDescription>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/20 font-extrabold px-3 py-1 text-[10px] uppercase tracking-widest"
                >
                  {completedLoopsLoading ? "..." : completedLoopsData.length} recent loops
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {completedLoopsLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-slate-300" />
                  <span className="ml-3 text-sm text-slate-400 font-medium">
                    Loading completed loops...
                  </span>
                </div>
              ) : completedLoopsError ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <AlertTriangle className="h-8 w-8 text-amber-400" />
                  <p className="text-sm text-slate-500 font-medium">{completedLoopsError}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary font-bold"
                    onClick={fetchCompletedLoops}
                  >
                    <RefreshCw className="h-4 w-4 mr-1" /> Retry
                  </Button>
                </div>
              ) : completedLoopsData.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 gap-2">
                  <History className="h-8 w-8 text-slate-300" />
                  <p className="text-sm text-slate-400 font-medium">
                    No completed loops yet. Start your first Judgment Loop above.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-50">
                  {completedLoopsData.map((loop) => (
                    <div
                      key={loop.id}
                      className="p-8 hover:bg-slate-50 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-8">
                        <div className="flex-1 min-w-0">
                          <p className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors tracking-tight leading-snug">
                            {loop.intent}
                          </p>
                          {loop.constraint && (
                            <p className="text-sm text-slate-500 mt-2 font-semibold italic border-l-2 border-slate-100 pl-4 py-1">
                              &ldquo;{loop.constraint}&rdquo;
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-5">
                            {loop.aiModel && (
                              <Badge
                                variant="outline"
                                className="text-[10px] text-slate-400 border-slate-200 font-bold uppercase tracking-widest"
                              >
                                {loop.aiModel}
                              </Badge>
                            )}
                            {loop.decision && (
                              <Badge
                                variant={loop.decision === "reject" ? "destructive" : "warning"}
                                className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5"
                              >
                                {loop.decision}
                              </Badge>
                            )}
                            {loop.supervisor && (
                              <span className="inline-flex items-center gap-2 text-[11px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                                <UserCheck className="h-3.5 w-3.5" />
                                {loop.supervisor}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0 space-y-3">
                          <div className="flex items-center justify-end gap-2 text-2xl font-black text-slate-900">
                            <Timer className="h-5 w-5 text-primary" />+
                            {loop.monthsCompressed != null ? `${loop.monthsCompressed}mo` : "—"}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold justify-end uppercase tracking-tighter">
                            <Clock className="h-3.5 w-3.5" />
                            {formatRelativeTime(loop.completedAt)}
                          </div>
                          <div
                            className="flex justify-end gap-1 pt-3"
                            aria-label="Progress completion score"
                          >
                            {[1, 2, 3, 4, 5, 6].map((s) => {
                              const stepKeys: string[] = [
                                "intent_statement",
                                "ai_execution",
                                "decision_log",
                                "output_critique",
                                "supervised_review",
                                "portfolio_evidence",
                              ];
                              const isStepCompleted =
                                loop.completedSteps &&
                                loop.completedSteps.includes(
                                  stepKeys[s - 1] as (typeof loop.completedSteps)[number]
                                );
                              return (
                                <div
                                  key={s}
                                  className={`h-1.5 w-4 rounded-full shadow-sm ${
                                    isStepCompleted
                                      ? "bg-emerald-500 shadow-emerald-500/20"
                                      : "bg-slate-200"
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
