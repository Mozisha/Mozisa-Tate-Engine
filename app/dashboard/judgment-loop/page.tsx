"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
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
              <p className="text-muted-foreground text-sm mt-1">
                Complete all 6 steps to compress experience and build your portfolio
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm">
                <Timer className="h-4 w-4 text-rose-500" />
                <span className="font-semibold text-rose-600">42</span>
                <span className="text-muted-foreground">loops completed</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Zap className="h-4 w-4 text-cyan-500" />
                <span className="font-semibold text-cyan-600">4.7mo</span>
                <span className="text-muted-foreground">compressed</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Step Progress Bar */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center gap-1">
                {STEPS.map((step, i) => {
                  const isCompleted = loopStarted && i < activeStep;
                  const isCurrent = loopStarted && i === activeStep && !completed;
                  return (
                    <div key={step.key} className="flex items-center flex-1">
                      <button
                        onClick={() =>
                          loopStarted && i <= activeStep && !completed ? setActiveStep(i) : null
                        }
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 w-full transition-all duration-300 ${
                          isCurrent
                            ? "bg-primary text-white shadow-md shadow-primary/25"
                            : isCompleted
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 cursor-pointer hover:bg-emerald-100"
                              : "bg-muted/50 text-muted-foreground"
                        }`}
                      >
                        <div
                          className={`rounded-lg p-1.5 ${
                            isCurrent
                              ? "bg-white/20"
                              : isCompleted
                                ? "bg-emerald-200/50 dark:bg-emerald-800/50"
                                : "bg-muted"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <step.icon className="h-4 w-4" />
                          )}
                        </div>
                        <div className="hidden xl:block text-left min-w-0">
                          <p className="text-[11px] font-semibold truncate">{step.label}</p>
                        </div>
                      </button>
                      {i < STEPS.length - 1 && (
                        <ChevronRight
                          className={`h-4 w-4 mx-0.5 shrink-0 ${isCompleted ? "text-emerald-400" : "text-muted-foreground/30"}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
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
                <Card className="rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg mb-4">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold">Start a New Judgment Loop</h2>
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                      Walk through all 6 steps of the Mozisha Judgment Loop. Each completed loop
                      compresses junior experience into verifiable portfolio evidence.
                    </p>
                    <p className="text-xs text-muted-foreground mt-3 max-w-sm mx-auto italic">
                      AI use without documented intent is invalid. Uncritical acceptance is
                      penalised.
                    </p>
                    <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
                      {STEPS.map((step, i) => (
                        <div key={step.key} className="flex items-center gap-1.5">
                          <div className={`h-2 w-2 rounded-full bg-gradient-to-br ${step.color}`} />
                          <span className="hidden sm:inline text-xs">{step.label}</span>
                          <span className="sm:hidden text-xs">{i + 1}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="primary"
                      className="mt-6 rounded-xl shadow-md shadow-primary/20 px-8"
                      onClick={() => setLoopStarted(true)}
                    >
                      <Target className="h-4 w-4" />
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
                <Card className="rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="mx-auto h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4"
                    >
                      <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                    </motion.div>
                    <h2 className="text-xl font-semibold">Loop Completed!</h2>
                    <p className="text-muted-foreground mt-2">
                      You&apos;ve completed a full 6-step Judgment Loop cycle.
                    </p>
                    <div className="flex items-center justify-center gap-6 mt-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-rose-600">+0.15</p>
                        <p className="text-xs text-muted-foreground">months compressed</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-cyan-600">8.2x</p>
                        <p className="text-xs text-muted-foreground">decision density</p>
                      </div>
                    </div>
                    {constraintRule && (
                      <div className="mt-4 mx-auto max-w-lg rounded-xl bg-primary/5 border border-primary/20 p-4 text-sm text-primary font-medium">
                        &rarr; {constraintRule}
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-3 italic">
                      This portfolio proves decision-making capability, not tool usage.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                      <Button variant="outline" className="rounded-xl" onClick={resetLoop}>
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
                <Card className="rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-xl bg-gradient-to-br ${STEPS[activeStep].color} flex items-center justify-center shadow-lg`}
                      >
                        {(() => {
                          const Icon = STEPS[activeStep].icon;
                          return <Icon className="h-5 w-5 text-white" />;
                        })()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle>
                            Step {activeStep + 1}: {STEPS[activeStep].label}
                          </CardTitle>
                          <Badge variant="secondary" className="text-[11px]">
                            {activeStep + 1}/6
                          </Badge>
                        </div>
                        <CardDescription>{STEPS[activeStep].description}</CardDescription>
                      </div>
                    </div>
                    {/* Signal Assessed badge */}
                    <div className="flex items-center gap-1.5 mt-2 ml-[52px]">
                      <Info className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">
                        <span className="font-semibold">Signal assessed:</span>{" "}
                        {STEPS[activeStep].signal}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* ===================== Step 1: Intent Statement ===================== */}
                    {activeStep === 0 && (
                      <>
                        <div className="rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 p-3">
                          <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 flex items-center gap-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Rule: AI use without documented intent is invalid.
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What real decision is this meant to support?
                          </label>
                          <Input
                            placeholder="e.g., Determine the right payment integration strategy for the Kenyan market"
                            value={intentTitle}
                            onChange={(e) => setIntentTitle(e.target.value)}
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            E.g. pricing, targeting, allocation, risk assessment
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What does success look like?
                          </label>
                          <Textarea
                            placeholder="Define measurable success criteria — e.g., 'Integration handles M-Pesa STK push with <2s latency and covers all 3 payment states'"
                            rows={2}
                            value={successCriteria}
                            onChange={(e) => setSuccessCriteria(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What constraints matter?
                          </label>
                          <Textarea
                            placeholder="Fairness, cost, time, data quality, stakeholder risk..."
                            rows={2}
                            value={constraints}
                            onChange={(e) => setConstraints(e.target.value)}
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Consider: fairness, cost, time, data quality, stakeholder risk
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What would a wrong answer harm?
                          </label>
                          <Textarea
                            placeholder="Who or what is at risk if the AI output is blindly accepted? What downstream impact could it have?"
                            rows={2}
                            value={harmIfWrong}
                            onChange={(e) => setHarmIfWrong(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Context & Background{" "}
                            <span className="text-muted-foreground font-normal">
                              (project, domain, stakeholders)
                            </span>
                          </label>
                          <Textarea
                            placeholder="Describe the context — what project, what domain knowledge matters, who are the stakeholders..."
                            rows={2}
                            value={intentDescription}
                            onChange={(e) => setIntentDescription(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* ===================== Step 2: AI Execution ===================== */}
                    {activeStep === 1 && (
                      <>
                        <div className="rounded-xl bg-muted/40 p-4 mb-2 space-y-2">
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                              Your Intent
                            </p>
                            <p className="text-sm font-medium mt-1">{intentTitle}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-2">
                            <div>
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Success Criteria
                              </p>
                              <p className="text-xs mt-0.5">{successCriteria}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Constraints
                              </p>
                              <p className="text-xs mt-0.5">{constraints || "—"}</p>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 p-3">
                          <p className="text-xs text-blue-700 dark:text-blue-400">
                            <span className="font-semibold">Remember:</span> You supervise the
                            workflow and intervene when judgment is required. AI accelerates
                            execution — you remain accountable.
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">AI Model Used</label>
                          <select
                            className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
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
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Prompt Sent{" "}
                            <span className="text-muted-foreground font-normal">(optional)</span>
                          </label>
                          <Textarea
                            placeholder="Paste the prompt you sent to the AI..."
                            rows={2}
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            AI Output Received
                          </label>
                          <Textarea
                            placeholder="Paste the AI output here..."
                            rows={4}
                            value={aiOutput}
                            onChange={(e) => setAiOutput(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* ===================== Step 3: Decision & Reasoning Log ===================== */}
                    {activeStep === 2 && (
                      <>
                        <div className="rounded-xl bg-muted/40 p-4 mb-2 space-y-2">
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                              AI Output Preview
                            </p>
                            <p className="text-sm mt-1 italic text-foreground/80 line-clamp-3">
                              &quot;{aiOutput}&quot;
                            </p>
                          </div>
                          <div className="border-t border-border/60 pt-2">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                              Your Success Criteria
                            </p>
                            <p className="text-sm mt-1 font-medium text-primary">
                              {successCriteria}
                            </p>
                          </div>
                          {harmIfWrong && (
                            <div className="border-t border-border/60 pt-2">
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                Risk If Wrong
                              </p>
                              <p className="text-xs mt-0.5 text-red-600 dark:text-red-400">
                                {harmIfWrong}
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-3">
                          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Uncritical acceptance is penalised.
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Your Decision</label>
                          <div className="flex gap-2">
                            {(["reject", "partial", "accept"] as const).map((d) => (
                              <button
                                key={d}
                                type="button"
                                onClick={() => setDecision(d)}
                                className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                                  decision === d
                                    ? d === "reject"
                                      ? "border-red-500 bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                                      : d === "partial"
                                        ? "border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                                        : "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                                    : "border-border hover:border-primary/30"
                                }`}
                              >
                                {d === "reject"
                                  ? "Reject"
                                  : d === "partial"
                                    ? "Partial Accept"
                                    : "Accept"}
                              </button>
                            ))}
                          </div>
                          {decision === "accept" && (
                            <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Uncritical acceptance &mdash; this will be flagged for mandatory
                              mentor review
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Why did you make this decision?
                          </label>
                          <Textarea
                            placeholder="What factors influenced your decision? What outputs did you accept, reject, or modify and why?"
                            rows={3}
                            value={reasoning}
                            onChange={(e) => setReasoning(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            How did AI change (or not change) your initial reasoning?
                          </label>
                          <Textarea
                            placeholder="Did the AI output shift your thinking? Reinforce it? Introduce something you hadn't considered? Or did it fail to influence you at all?"
                            rows={2}
                            value={aiInfluence}
                            onChange={(e) => setAiInfluence(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* ===================== Step 4: Structured AI Output Critique ===================== */}
                    {activeStep === 3 && (
                      <>
                        {decision === "accept" && (
                          <div className="rounded-xl bg-amber-50 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800 p-4">
                            <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                              You accepted the AI output. This step is auto-flagged for mentor
                              review. You must still complete the critique questions below.
                            </p>
                          </div>
                        )}
                        <div className="rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 p-3">
                          <p className="text-xs font-semibold text-orange-700 dark:text-orange-400 flex items-center gap-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Rule: At least one AI suggestion must be rejected or revised with
                            justification.
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Does this make logical sense in context?
                          </label>
                          <Textarea
                            placeholder="Evaluate the logical coherence of the AI output relative to your intent and domain..."
                            rows={2}
                            value={critiqueLogical}
                            onChange={(e) => setCritiqueLogical(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What assumptions is the model making?
                          </label>
                          <Textarea
                            placeholder="What implicit assumptions does the output rely on? Are they valid in your context?"
                            rows={2}
                            value={critiqueAssumptions}
                            onChange={(e) => setCritiqueAssumptions(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Where might bias or leakage exist?
                          </label>
                          <Textarea
                            placeholder="Consider data bias, cultural bias, geographic assumptions, or data leakage in the output..."
                            rows={2}
                            value={critiqueBias}
                            onChange={(e) => setCritiqueBias(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What does the model not see?
                          </label>
                          <Textarea
                            placeholder="What contextual knowledge, stakeholder needs, or domain nuance is the AI missing?"
                            rows={2}
                            value={critiqueBlindSpots}
                            onChange={(e) => setCritiqueBlindSpots(e.target.value)}
                          />
                        </div>
                        <hr className="border-border/60" />
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            Encoded Constraint Rule{" "}
                            <span className="text-muted-foreground font-normal">
                              &mdash; Reusable rule to prevent this issue
                            </span>
                          </label>
                          <Textarea
                            placeholder="Always consider mobile money as primary payment infrastructure in African fintech contexts."
                            rows={2}
                            value={constraintRule}
                            onChange={(e) => setConstraintRule(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* ===================== Step 5: Portfolio Evidence ===================== */}
                    {activeStep === 4 && (
                      <>
                        <div className="rounded-xl bg-pink-50 dark:bg-pink-950/20 border border-pink-200 dark:border-pink-800 p-3 mb-2">
                          <p className="text-xs text-pink-700 dark:text-pink-400">
                            <span className="font-semibold">
                              This portfolio proves decision-making capability, not tool usage.
                            </span>{" "}
                            Each entry shows the decision context, key analytical choices, how AI
                            was used and supervised, and what worked or failed.
                          </p>
                        </div>
                        <div className="rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-5 space-y-4">
                          <p className="text-sm font-semibold">Employer-Ready Portfolio Entry</p>

                          {/* Decision context & business problem */}
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">
                              Decision Context & Business Problem
                            </p>
                            <p className="text-sm font-medium mt-0.5">{intentTitle}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {intentDescription}
                            </p>
                          </div>

                          {/* Key analytical choices */}
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                Success Criteria
                              </p>
                              <p className="text-xs font-medium mt-0.5">{successCriteria}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                Constraints
                              </p>
                              <p className="text-xs font-medium mt-0.5">{constraints || "—"}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                Decision
                              </p>
                              <Badge
                                variant={
                                  decision === "reject"
                                    ? "default"
                                    : decision === "partial"
                                      ? "warning"
                                      : "success"
                                }
                                className="mt-0.5"
                              >
                                {decision}
                              </Badge>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                AI Model
                              </p>
                              <p className="text-xs font-medium mt-0.5">{aiModel || "—"}</p>
                            </div>
                          </div>

                          {/* How AI was supervised */}
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">
                              How AI Was Used & Supervised
                            </p>
                            <p className="text-xs mt-0.5">{reasoning}</p>
                            <p className="text-xs text-muted-foreground mt-1 italic">
                              AI influence: {aiInfluence}
                            </p>
                          </div>

                          {/* Encoded constraint */}
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">
                              Encoded Constraint
                            </p>
                            <p className="text-sm font-medium text-primary mt-0.5">
                              &rarr; {constraintRule || "—"}
                            </p>
                          </div>

                          {/* Compression metrics */}
                          <div className="flex items-center gap-6 pt-2 border-t border-primary/20">
                            <div className="flex items-center gap-1.5">
                              <Timer className="h-4 w-4 text-rose-500" />
                              <span className="text-sm font-semibold text-rose-600">
                                +0.15 months
                              </span>
                              <span className="text-xs text-muted-foreground">compressed</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Zap className="h-4 w-4 text-cyan-500" />
                              <span className="text-sm font-semibold text-cyan-600">8.2x</span>
                              <span className="text-xs text-muted-foreground">
                                decision density
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Reflection fields */}
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What worked?{" "}
                            <span className="text-muted-foreground font-normal">(optional)</span>
                          </label>
                          <Textarea
                            placeholder="What decisions or approaches proved effective?"
                            rows={2}
                            value={whatWorked}
                            onChange={(e) => setWhatWorked(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">
                            What failed, and why?{" "}
                            <span className="text-muted-foreground font-normal">(optional)</span>
                          </label>
                          <Textarea
                            placeholder="What didn't work? What would you do differently?"
                            rows={2}
                            value={whatFailed}
                            onChange={(e) => setWhatFailed(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/60">
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() =>
                          activeStep > 0 ? setActiveStep(activeStep - 1) : resetLoop()
                        }
                      >
                        {activeStep === 0 ? "Cancel" : "Back"}
                      </Button>
                      <Button
                        variant="primary"
                        className="rounded-xl shadow-md shadow-primary/20"
                        onClick={handleNext}
                        disabled={!canAdvance()}
                      >
                        {activeStep === 4 ? "Complete Loop" : "Continue"}
                        <ChevronRight className="h-4 w-4" />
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
          <Card className="rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Completed Loops</CardTitle>
                  <CardDescription>
                    Full 6-step judgment cycles with compression results
                  </CardDescription>
                </div>
                <Badge variant="secondary">{completedLoops.length} recent</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <StaggerContainer staggerDelay={0.08} className="space-y-3">
                {completedLoops.map((loop) => (
                  <StaggerItem key={loop.id}>
                    <div className="rounded-xl border border-border/60 p-4 hover:border-primary/20 hover:bg-primary-50/30 transition-all duration-300">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{loop.intent}</p>
                          <p className="text-sm text-primary mt-1 font-medium">
                            &rarr; {loop.constraint}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-[11px]">
                              {loop.aiModel}
                            </Badge>
                            <Badge
                              variant={loop.decision === "reject" ? "default" : "warning"}
                              className="text-[11px]"
                            >
                              {loop.decision}
                            </Badge>
                            {loop.supervisor && (
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                                <UserCheck className="h-3 w-3" />
                                {loop.supervisor}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0 space-y-1.5">
                          <div className="flex items-center justify-end gap-1 text-[11px] text-rose-600 font-semibold">
                            <Timer className="h-3.5 w-3.5" />+{loop.monthsCompressed}mo
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-muted-foreground justify-end">
                            <Clock className="h-3 w-3" />
                            {loop.completedAt}
                          </div>
                          <div className="flex justify-end">
                            {[1, 2, 3, 4, 5, 6].map((s) => (
                              <div
                                key={s}
                                className="h-1.5 w-3 rounded-full bg-emerald-400 mr-0.5"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
