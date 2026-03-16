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
} from "lucide-react";
import { useState } from "react";

const STEPS = [
  {
    key: "intent_statement",
    label: "Intent Statement",
    description: "Humans decide what matters before AI is used",
    signal: "Problem framing, clarity of thinking, responsibility awareness",
    icon: Target,
    color: "from-purple-500 to-violet-600",
  },
  {
    key: "ai_execution",
    label: "AI Execution",
    description: "AI accelerates execution; humans remain accountable",
    signal: "Ability to orchestrate AI without dependency",
    icon: Bot,
    color: "from-blue-500 to-cyan-500",
  },
  {
    key: "decision_log",
    label: "Decision & Reasoning Log",
    description: "Judgment is documented, not assumed",
    signal: "Judgment quality, reasoning under uncertainty, transparency",
    icon: FileText,
    color: "from-amber-500 to-yellow-500",
  },
  {
    key: "output_critique",
    label: "Structured AI Output Critique",
    description: "AI outputs are challenged, not consumed",
    signal: "Critical thinking, statistical judgment, ethical awareness",
    icon: XCircle,
    color: "from-orange-500 to-red-500",
  },
  {
    key: "portfolio_evidence",
    label: "Portfolio Evidence",
    description: "Experience becomes employability",
    signal: "Employer trust, readiness for real work, evidence of experience",
    icon: Briefcase,
    color: "from-pink-500 to-rose-500",
  },
] as const;

// Mock completed loops
const completedLoops = [
  {
    id: "loop-1",
    intent: "Design mobile money integration for Kenyan market",
    aiModel: "Claude Opus 4",
    decision: "reject" as const,
    constraint: "Always consider M-Pesa as primary payment rail in East African fintech",
    supervisor: "Dr. Amara Okafor",
    monthsCompressed: 0.15,
    completedAt: "2 hours ago",
  },
  {
    id: "loop-2",
    intent: "Create deployment architecture for SA enterprise client",
    aiModel: "GPT-4o",
    decision: "reject" as const,
    constraint: "Include offline-first capabilities for Sub-Saharan deployment contexts",
    supervisor: "Prof. Thabo Mbeki",
    monthsCompressed: 0.18,
    completedAt: "5 hours ago",
  },
  {
    id: "loop-3",
    intent: "Draft compliance requirements for pan-African SaaS",
    aiModel: "Claude Sonnet 4",
    decision: "partial" as const,
    constraint: "Include POPIA and relevant African data protection frameworks alongside GDPR",
    supervisor: null,
    monthsCompressed: 0.1,
    completedAt: "1 day ago",
  },
];

export default function JudgmentLoopPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [loopStarted, setLoopStarted] = useState(false);

  // Step 1: Intent Statement
  const [intentTitle, setIntentTitle] = useState("");
  const [intentDescription, setIntentDescription] = useState("");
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

  function canAdvance(): boolean {
    switch (activeStep) {
      case 0:
        return (
          intentTitle.trim().length > 0 &&
          intentDescription.trim().length > 0 &&
          successCriteria.trim().length > 0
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

  function handleNext() {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    } else {
      setCompleted(true);
    }
  }

  function resetLoop() {
    setActiveStep(0);
    setLoopStarted(false);
    setCompleted(false);
    setIntentTitle("");
    setIntentDescription("");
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

  return (
    <PageTransition>
      <div className="space-y-6">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Judgment Loop</h1>
              <p className="text-white text-sm mt-1">
                Complete all 6 steps to compress experience and build your portfolio
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm">
                <Timer className="h-4 w-4 text-rose-500" />
                <span className="font-semibold text-rose-600">42</span>
                <span className="text-white/60">loops completed</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Zap className="h-4 w-4 text-cyan-500" />
                <span className="font-semibold text-cyan-600">4.7mo</span>
                <span className="text-white/60">compressed</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Step Progress Bar */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl overflow-hidden bg-primary-dark border-primary/20 shadow-xl shadow-black/20">
            <CardContent className="p-4">
              <nav className="flex items-center gap-1.5" aria-label="Judgment Loop Progress">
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
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 w-full transition-all duration-300 ${
                          isCurrent
                            ? "bg-primary text-white shadow-lg shadow-primary/30 scale-[1.02]"
                            : isCompleted
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-pointer hover:bg-emerald-500/30"
                              : "bg-white/5 text-white/40 hover:bg-white/10 border border-white/5"
                        }`}
                      >
                        <div
                          className={`rounded-lg p-1.5 shrink-0 ${
                            isCurrent
                              ? "bg-white/20"
                              : isCompleted
                                ? "bg-emerald-500/20"
                                : "bg-white/5"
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
                            className={`text-[11px] font-bold truncate ${isCurrent || isCompleted ? "text-white" : "text-white/60"}`}
                          >
                            {step.label}
                          </p>
                        </div>
                      </button>
                      {i < STEPS.length - 1 && (
                        <ChevronRight
                          className={`h-4 w-4 mx-0.5 shrink-0 ${isCompleted ? "text-emerald-500" : "text-white/10"}`}
                          aria-hidden="true"
                        />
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
                <Card className="rounded-2xl bg-primary-dark border-primary/20 shadow-xl">
                  <CardContent className="p-10 text-center">
                    <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl shadow-primary/20 mb-6">
                      <Target className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Start a New Judgment Loop</h2>
                    <p className="text-white/70 mt-3 max-w-md mx-auto text-base">
                      Walk through all 6 steps of the Mozisha Judgment Loop. Each completed loop
                      compresses junior experience into verifiable portfolio evidence.
                    </p>
                    <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/10 max-w-sm mx-auto">
                      <p className="text-xs text-primary font-medium italic flex items-center justify-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        AI use without documented intent is invalid.
                      </p>
                    </div>
                    <Button
                      variant="primary"
                      size="lg"
                      className="mt-8 rounded-2xl shadow-xl shadow-primary/30 px-10 font-bold"
                      onClick={() => setLoopStarted(true)}
                    >
                      <Target className="h-5 w-5" />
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
                <Card className="rounded-2xl bg-primary-dark border-primary/20 shadow-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                  <CardContent className="p-12 text-center relative z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="mx-auto h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30"
                    >
                      <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-white">Loop Completed!</h2>
                    <p className="text-white/70 mt-3 text-lg">
                      You&apos;ve completed a full 6-step Judgment Loop cycle.
                    </p>
                    <div className="flex items-center justify-center gap-10 mt-8">
                      <div className="text-center">
                        <p className="text-4xl font-black text-white">+0.15</p>
                        <p className="text-xs text-white/50 uppercase tracking-widest mt-1">
                          months compressed
                        </p>
                      </div>
                      <div className="h-12 w-px bg-white/10" />
                      <div className="text-center">
                        <p className="text-4xl font-black text-primary">8.2x</p>
                        <p className="text-xs text-white/50 uppercase tracking-widest mt-1">
                          decision density
                        </p>
                      </div>
                    </div>
                    {constraintRule && (
                      <div className="mt-8 mx-auto max-w-lg rounded-2xl bg-white/5 border border-white/10 p-6 text-sm text-white font-medium shadow-inner">
                        <span className="text-primary mr-2">New Constraint:</span> {constraintRule}
                      </div>
                    )}
                    <div className="mt-10 flex items-center justify-center gap-4">
                      <Button
                        variant="primary"
                        className="rounded-2xl px-8 shadow-xl shadow-primary/20"
                        onClick={resetLoop}
                      >
                        <RotateCcw className="h-4 w-4" /> Start New Loop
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
                <Card className="rounded-2xl bg-primary-dark border-primary/20 shadow-2xl">
                  <CardHeader className="p-8 pb-4">
                    <div className="flex items-start gap-5">
                      <div
                        className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${STEPS[activeStep].color} flex items-center justify-center shadow-lg shadow-black/20 shrink-0`}
                        aria-hidden="true"
                      >
                        {(() => {
                          const Icon = STEPS[activeStep].icon;
                          return <Icon className="h-7 w-7 text-white" />;
                        })()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h2 className="text-2xl font-bold text-white">
                            Step {activeStep + 1}: {STEPS[activeStep].label}
                          </h2>
                          <div className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full border border-primary/30 uppercase tracking-wider">
                            {activeStep + 1} / 6
                          </div>
                        </div>
                        <p className="text-white/70 text-lg mt-1 font-medium">
                          {STEPS[activeStep].description}
                        </p>

                        <div className="flex items-center gap-2 mt-4 bg-white/5 self-start px-3 py-1.5 rounded-full border border-white/5">
                          <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span className="text-xs text-white/80">
                            <span className="font-bold text-white">Signal:</span>{" "}
                            {STEPS[activeStep].signal}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 pt-4 space-y-6">
                    {/* ===================== Step 1: Intent Statement ===================== */}
                    {activeStep === 0 && (
                      <div className="space-y-6" role="form" aria-labelledby="step-1-title">
                        <h3 id="step-1-title" className="sr-only">
                          Intent Statement Form
                        </h3>
                        <div className="rounded-2xl bg-primary/10 border border-primary/20 p-4">
                          <p className="text-sm font-bold text-white flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-primary" aria-hidden="true" />
                            Mozisha Rule: AI use without documented intent is invalid.
                          </p>
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="intent-decision"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            What real decision is this meant to support?
                          </label>
                          <Input
                            id="intent-decision"
                            placeholder="e.g., Determine the right payment integration strategy for the Kenyan market"
                            value={intentTitle}
                            onChange={(e) => setIntentTitle(e.target.value)}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-12 rounded-xl focus:border-primary/50"
                          />
                          <p className="text-xs text-white/40 italic">
                            Think about business impact: pricing, targeting, allocation, risk
                            assessment...
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label
                              htmlFor="success-criteria"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              What does success look like?
                            </label>
                            <Textarea
                              id="success-criteria"
                              placeholder="Define measurable success criteria..."
                              rows={3}
                              value={successCriteria}
                              onChange={(e) => setSuccessCriteria(e.target.value)}
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <label
                              htmlFor="constraints"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              What constraints matter?
                            </label>
                            <Textarea
                              id="constraints"
                              placeholder="Fairness, cost, time, data quality, stakeholder risk..."
                              rows={3}
                              value={constraints}
                              onChange={(e) => setConstraints(e.target.value)}
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="harm-if-wrong"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            What would a wrong answer harm?
                          </label>
                          <Textarea
                            id="harm-if-wrong"
                            placeholder="Who or what is at risk if the AI output is blindly accepted?"
                            rows={2}
                            value={harmIfWrong}
                            onChange={(e) => setHarmIfWrong(e.target.value)}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="intent-context"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            Context & Background
                          </label>
                          <Textarea
                            id="intent-context"
                            placeholder="Describe the context — project, domain, stakeholders..."
                            rows={2}
                            value={intentDescription}
                            onChange={(e) => setIntentDescription(e.target.value)}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 2: AI Execution ===================== */}
                    {activeStep === 1 && (
                      <div className="space-y-6" role="form" aria-labelledby="step-2-title">
                        <h3 id="step-2-title" className="sr-only">
                          AI Execution Form
                        </h3>
                        <div className="rounded-2xl bg-white/5 p-6 border border-white/10 space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest">
                              Your Intent
                            </p>
                            <p className="text-lg font-bold text-white mt-1">{intentTitle}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                                Success Criteria
                              </p>
                              <p className="text-sm text-white/80 mt-1">{successCriteria}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                                Constraints
                              </p>
                              <p className="text-sm text-white/80 mt-1">
                                {constraints || "None specified"}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="ai-model"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            AI Model Used
                          </label>
                          <select
                            id="ai-model"
                            className="flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                            value={aiModel}
                            onChange={(e) => setAiModel(e.target.value)}
                          >
                            <option value="" className="bg-primary-dark">
                              Select model...
                            </option>
                            <option value="claude-opus-4" className="bg-primary-dark">
                              Claude Opus 4
                            </option>
                            <option value="claude-sonnet-4" className="bg-primary-dark">
                              Claude Sonnet 4
                            </option>
                            <option value="gemini-2.5" className="bg-primary-dark">
                              Gemini 2.5
                            </option>
                            <option value="gpt-4o" className="bg-primary-dark">
                              GPT-4o
                            </option>
                            <option value="cursor" className="bg-primary-dark">
                              Cursor
                            </option>
                            <option value="other" className="bg-primary-dark">
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="ai-prompt"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            Prompt Sent
                          </label>
                          <Textarea
                            id="ai-prompt"
                            placeholder="Paste the exact prompt you sent to the AI..."
                            rows={3}
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="ai-output"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            AI Output Received
                          </label>
                          <Textarea
                            id="ai-output"
                            placeholder="Paste the complete AI response here..."
                            rows={6}
                            value={aiOutput}
                            onChange={(e) => setAiOutput(e.target.value)}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl font-mono text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 3: Decision & Reasoning Log ===================== */}
                    {activeStep === 2 && (
                      <div className="space-y-6" role="form" aria-labelledby="step-3-title">
                        <h3 id="step-3-title" className="sr-only">
                          Decision & Reasoning Log Form
                        </h3>
                        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 overflow-hidden">
                          <p className="text-[10px] font-black text-primary uppercase tracking-widest">
                            AI Output Preview
                          </p>
                          <p className="text-sm text-white/60 mt-2 font-mono italic bg-black/20 p-4 rounded-xl line-clamp-4">
                            &quot;{aiOutput}&quot;
                          </p>
                        </div>
                        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4">
                          <p className="text-sm font-bold text-amber-400 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                            Mozisha Rule: Uncritical acceptance is penalised.
                          </p>
                        </div>
                        <div className="space-y-3">
                          <label className="block text-sm font-bold text-white uppercase tracking-wider">
                            Your Decision
                          </label>
                          <div className="flex gap-3" role="radiogroup" aria-label="Your Decision">
                            {(["reject", "partial", "accept"] as const).map((d) => (
                              <button
                                key={d}
                                type="button"
                                role="radio"
                                aria-checked={decision === d}
                                onClick={() => setDecision(d)}
                                className={`flex-1 rounded-2xl border-2 py-4 text-sm font-black uppercase tracking-widest transition-all cursor-pointer ${
                                  decision === d
                                    ? d === "reject"
                                      ? "border-red-500 bg-red-500/20 text-red-400"
                                      : d === "partial"
                                        ? "border-amber-500 bg-amber-500/20 text-amber-400"
                                        : "border-emerald-500 bg-emerald-500/20 text-emerald-400"
                                    : "border-white/10 bg-white/5 text-white/40 hover:border-primary/30"
                                }`}
                              >
                                {d}
                              </button>
                            ))}
                          </div>
                          {decision === "accept" && (
                            <p
                              className="text-xs text-amber-400 font-bold mt-2 flex items-center gap-2 bg-amber-400/5 p-3 rounded-xl border border-amber-400/10"
                              role="alert"
                            >
                              <Clock className="h-4 w-4" aria-hidden="true" />
                              AUTO-FLAGGED: Uncritical acceptance requires mandatory mentor review.
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="reasoning"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            Why did you make this decision?
                          </label>
                          <Textarea
                            id="reasoning"
                            placeholder="Explain your logic — what did you accept, reject, or change?"
                            rows={4}
                            value={reasoning}
                            onChange={(e) => setReasoning(e.target.value)}
                            className="bg-white/5 border-white/10 text-white rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="ai-influence"
                            className="block text-sm font-bold text-white uppercase tracking-wider"
                          >
                            How did AI change (or not) your reasoning?
                          </label>
                          <Textarea
                            id="ai-influence"
                            placeholder="Did the output shift your thinking? Reinforce it? Or fail entirely?"
                            rows={2}
                            value={aiInfluence}
                            onChange={(e) => setAiInfluence(e.target.value)}
                            className="bg-white/5 border-white/10 text-white rounded-xl"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 4: Structured AI Output Critique ===================== */}
                    {activeStep === 3 && (
                      <div className="space-y-6" role="form" aria-labelledby="step-4-title">
                        <h3 id="step-4-title" className="sr-only">
                          Structured AI Output Critique Form
                        </h3>
                        <div className="rounded-2xl bg-orange-500/10 border border-orange-500/20 p-4">
                          <p className="text-sm font-bold text-orange-400 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                            Mozisha Rule: At least one AI suggestion MUST be rejected/revised.
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label
                              htmlFor="critique-logical"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              Logical Sense?
                            </label>
                            <Textarea
                              id="critique-logical"
                              placeholder="Coherence relative to intent..."
                              rows={3}
                              value={critiqueLogical}
                              onChange={(e) => setCritiqueLogical(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <label
                              htmlFor="critique-assumptions"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              Implicit Assumptions?
                            </label>
                            <Textarea
                              id="critique-assumptions"
                              placeholder="What is the model assuming?"
                              rows={3}
                              value={critiqueAssumptions}
                              onChange={(e) => setCritiqueAssumptions(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <label
                              htmlFor="critique-bias"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              Bias or Leakage?
                            </label>
                            <Textarea
                              id="critique-bias"
                              placeholder="Cultural, data, or geographic bias..."
                              rows={3}
                              value={critiqueBias}
                              onChange={(e) => setCritiqueBias(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <label
                              htmlFor="critique-blind-spots"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              Model Blind Spots?
                            </label>
                            <Textarea
                              id="critique-blind-spots"
                              placeholder="What context is missing?"
                              rows={3}
                              value={critiqueBlindSpots}
                              onChange={(e) => setCritiqueBlindSpots(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="border-t border-white/10 pt-6 space-y-3">
                          <label
                            htmlFor="constraint-rule"
                            className="block text-base font-black text-primary uppercase tracking-widest"
                          >
                            Encoded Constraint Rule
                          </label>
                          <Textarea
                            id="constraint-rule"
                            placeholder="Reusable rule to prevent this issue in future... (e.g. Always include POPIA compliance for SA fintech)"
                            rows={3}
                            value={constraintRule}
                            onChange={(e) => setConstraintRule(e.target.value)}
                            className="bg-primary/5 border-primary/30 text-white text-lg font-bold rounded-2xl focus:border-primary p-6"
                          />
                        </div>
                      </div>
                    )}

                    {/* ===================== Step 5: Portfolio Evidence ===================== */}
                    {activeStep === 4 && (
                      <div className="space-y-6" role="form" aria-labelledby="step-5-title">
                        <h3 id="step-5-title" className="sr-only">
                          Portfolio Evidence Form
                        </h3>
                        <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 p-8 space-y-6 shadow-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Award className="h-32 w-32 text-white" />
                          </div>
                          <div className="flex items-center justify-between relative z-10">
                            <p className="text-xs font-black text-primary uppercase tracking-[0.2em]">
                              Portfolio Proof-of-Work
                            </p>
                            <Badge variant="success" className="font-bold">
                              Ready for Review
                            </Badge>
                          </div>

                          <div className="space-y-4 relative z-10">
                            <div>
                              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                                Decision Context
                              </p>
                              <p className="text-xl font-bold text-white mt-1">{intentTitle}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 py-4 border-y border-white/10">
                              <div>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                                  Decision
                                </p>
                                <p
                                  className={`text-sm font-black uppercase tracking-widest mt-1 ${
                                    decision === "reject"
                                      ? "text-red-400"
                                      : decision === "partial"
                                        ? "text-amber-400"
                                        : "text-emerald-400"
                                  }`}
                                >
                                  {decision}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                                  AI Supervised
                                </p>
                                <p className="text-sm font-bold text-white mt-1">{aiModel}</p>
                              </div>
                            </div>

                            <div>
                              <p className="text-[10px] font-black text-primary uppercase tracking-widest">
                                Judgment Constraint
                              </p>
                              <p className="text-lg font-bold text-white mt-1 italic">
                                &ldquo;{constraintRule}&rdquo;
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-10 pt-4 relative z-10">
                            <div className="flex items-center gap-2">
                              <Timer className="h-5 w-5 text-primary" aria-hidden="true" />
                              <span className="text-xl font-black text-white">+0.15mo</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Zap className="h-5 w-5 text-secondary" aria-hidden="true" />
                              <span className="text-xl font-black text-white">8.2x</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                          <div className="space-y-2">
                            <label
                              htmlFor="what-worked"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              What worked?
                            </label>
                            <Textarea
                              id="what-worked"
                              placeholder="analytical approaches that proved effective..."
                              rows={3}
                              value={whatWorked}
                              onChange={(e) => setWhatWorked(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <label
                              htmlFor="what-failed"
                              className="block text-sm font-bold text-white uppercase tracking-wider"
                            >
                              What failed?
                            </label>
                            <Textarea
                              id="what-failed"
                              placeholder="limitations encountered..."
                              rows={3}
                              value={whatFailed}
                              onChange={(e) => setWhatFailed(e.target.value)}
                              className="bg-white/5 border-white/10 text-white rounded-xl"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between pt-8 border-t border-white/10">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-white hover:bg-white/10 px-8 h-12 font-bold"
                        onClick={() =>
                          activeStep > 0 ? setActiveStep(activeStep - 1) : resetLoop()
                        }
                        aria-label={activeStep === 0 ? "Cancel loop" : "Go back to previous step"}
                      >
                        {activeStep === 0 ? "Cancel" : "Back"}
                      </Button>
                      <Button
                        variant="primary"
                        className="rounded-2xl shadow-xl shadow-primary/30 px-10 h-12 font-bold"
                        onClick={handleNext}
                        disabled={!canAdvance()}
                        aria-label={activeStep === 4 ? "Complete judgment loop" : "Go to next step"}
                      >
                        {activeStep === 4 ? "Complete Loop" : "Continue"}
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>

        {/* Completed Loops History */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl bg-primary-dark border-primary/20 shadow-xl overflow-hidden">
            <CardHeader className="p-6 pb-2 border-b border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white font-bold">Recent Completed Loops</CardTitle>
                  <CardDescription className="text-white/50">
                    Full 6-step judgment cycles with compression results
                  </CardDescription>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-primary/20 text-primary border-primary/30 font-bold"
                >
                  {completedLoops.length} recent
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {completedLoops.map((loop) => (
                  <div
                    key={loop.id}
                    className="p-6 hover:bg-white/5 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-bold text-white group-hover:text-primary transition-colors">
                          {loop.intent}
                        </p>
                        <p className="text-sm text-white/70 mt-2 font-medium italic">
                          &ldquo;{loop.constraint}&rdquo;
                        </p>
                        <div className="flex items-center gap-3 mt-4">
                          <Badge
                            variant="outline"
                            className="text-[10px] text-white/40 border-white/10 uppercase tracking-widest"
                          >
                            {loop.aiModel}
                          </Badge>
                          <Badge
                            variant={loop.decision === "reject" ? "destructive" : "warning"}
                            className="text-[10px] uppercase tracking-widest"
                          >
                            {loop.decision}
                          </Badge>
                          {loop.supervisor && (
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold">
                              <UserCheck className="h-3.5 w-3.5" />
                              {loop.supervisor}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right shrink-0 space-y-2">
                        <div className="flex items-center justify-end gap-1.5 text-lg font-black text-white">
                          <Timer className="h-4 w-4 text-primary" />+{loop.monthsCompressed}mo
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-white/30 justify-end uppercase tracking-tighter">
                          <Clock className="h-3 w-3" />
                          {loop.completedAt}
                        </div>
                        <div
                          className="flex justify-end gap-0.5 pt-2"
                          aria-label="Progress completion score"
                        >
                          {[1, 2, 3, 4, 5, 6].map((s) => (
                            <div
                              key={s}
                              className="h-1.5 w-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
