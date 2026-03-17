"use client";

import { Dialog, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";

interface LogRejectionDialogProps {
  open: boolean;
  onClose: () => void;
}

export function LogRejectionDialog({ open, onClose }: LogRejectionDialogProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [step, setStep] = useState<"form" | "success">("form");
  const [aiModel, setAiModel] = useState("");
  const [originalOutput, setOriginalOutput] = useState("");
  const [recognition, setRecognition] = useState("");
  const [articulation, setArticulation] = useState("");
  const [constraintRule, setConstraintRule] = useState("");
  const [libraryType, setLibraryType] = useState("personal");
  const [qualityScore, setQualityScore] = useState(5);
  const [supervisorId, setSupervisorId] = useState("");

  function addTag(e: React.KeyboardEvent) {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim().toLowerCase())) {
        setTags([...tags, tagInput.trim().toLowerCase()]);
      }
      setTagInput("");
    }
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  function resetForm() {
    setAiModel("");
    setOriginalOutput("");
    setRecognition("");
    setArticulation("");
    setConstraintRule("");
    setTags([]);
    setLibraryType("personal");
    setQualityScore(5);
    setSupervisorId("");
    setStep("form");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Mock save — show success
    setStep("success");
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <AnimatePresence mode="wait">
        {step === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="py-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 15 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"
              aria-hidden="true"
            >
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-lg font-semibold"
              id="rejection-logged-title"
            >
              Rejection Logged!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-2 text-sm text-muted-foreground"
              role="status"
            >
              Your constraint has been encoded and saved to your {libraryType} library.
              {supervisorId && " Assigned for supervised review."}
            </motion.p>
            {constraintRule && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 mx-auto max-w-md rounded-lg bg-primary-light p-3 text-sm text-primary-dark font-medium shadow-sm"
                aria-label="Encoded constraint rule"
              >
                <Sparkles className="h-4 w-4 inline mr-1.5" aria-hidden="true" />
                {constraintRule}
              </motion.div>
            )}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 flex items-center justify-center gap-3"
            >
              <Button variant="outline" onClick={handleClose}>
                Done
              </Button>
              <Button variant="primary" onClick={resetForm}>
                Log Another
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <DialogTitle id="log-rejection-title" className="text-primary-dark">
              Log AI Output Rejection
            </DialogTitle>
            <DialogDescription>
              Capture what went wrong, why it matters, and encode a reusable constraint.
            </DialogDescription>

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
              aria-labelledby="log-rejection-title"
            >
              {/* AI Model */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
              >
                <label
                  htmlFor="ai-model-select"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  AI Model Used
                </label>
                <select
                  id="ai-model-select"
                  className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  required
                  aria-required="true"
                >
                  <option value="">Select model...</option>
                  <option value="claude-opus-4">Claude Opus 4</option>
                  <option value="claude-sonnet-4">Claude Sonnet 4</option>
                  <option value="gemini-2.5">Gemini 2.5</option>
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="cursor">Cursor</option>
                  <option value="other">Other</option>
                </select>
              </motion.div>

              {/* Original output */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label
                  htmlFor="original-ai-output"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Original AI Output (snippet)
                </label>
                <Textarea
                  id="original-ai-output"
                  placeholder="Paste the AI output you're rejecting..."
                  rows={3}
                  value={originalOutput}
                  onChange={(e) => setOriginalOutput(e.target.value)}
                  required
                  aria-required="true"
                />
              </motion.div>

              {/* Recognition */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
              >
                <label
                  htmlFor="recognition-input"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Recognition{" "}
                  <span className="text-muted-foreground font-normal">— What was wrong?</span>
                </label>
                <Textarea
                  id="recognition-input"
                  placeholder="The output assumed a Western banking model that doesn't account for mobile money..."
                  rows={2}
                  value={recognition}
                  onChange={(e) => setRecognition(e.target.value)}
                  required
                  aria-required="true"
                />
              </motion.div>

              {/* Articulation */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label
                  htmlFor="articulation-input"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Articulation{" "}
                  <span className="text-muted-foreground font-normal">
                    — Why does it matter + business impact?
                  </span>
                </label>
                <Textarea
                  id="articulation-input"
                  placeholder="In Sub-Saharan Africa, 70% of financial transactions go through mobile money. Ignoring this means..."
                  rows={2}
                  value={articulation}
                  onChange={(e) => setArticulation(e.target.value)}
                  required
                  aria-required="true"
                />
              </motion.div>

              {/* Constraint Rule */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
              >
                <label
                  htmlFor="constraint-rule-input"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Constraint Rule{" "}
                  <span className="text-muted-foreground font-normal">
                    — Reusable rule or prompt
                  </span>
                </label>
                <Textarea
                  id="constraint-rule-input"
                  placeholder="Always consider mobile money (M-Pesa, MTN MoMo) as primary payment infrastructure in African fintech contexts."
                  rows={2}
                  value={constraintRule}
                  onChange={(e) => setConstraintRule(e.target.value)}
                  required
                  aria-required="true"
                />
              </motion.div>

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label
                  htmlFor="tag-input"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Domain Tags
                </label>
                <Input
                  id="tag-input"
                  placeholder="Type a tag and press Enter..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={addTag}
                  aria-describedby="tag-instructions"
                />
                <p id="tag-instructions" className="sr-only">
                  Type a tag and press enter to add it. Added tags will appear below.
                </p>
                <AnimatePresence>
                  {tags.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-wrap gap-1.5 mt-2"
                      role="list"
                      aria-label="Current tags"
                    >
                      {tags.map((tag) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.15 }}
                          role="listitem"
                        >
                          <Badge variant="secondary" className="gap-1">
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="cursor-pointer hover:bg-muted-foreground/20 rounded-full p-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                              aria-label={`Remove tag ${tag}`}
                            >
                              <X className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </Badge>
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Library Type + Quality Score */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <label
                    htmlFor="library-type-select"
                    className="block text-sm font-bold mb-1.5 text-primary-dark"
                  >
                    Save to Library
                  </label>
                  <select
                    id="library-type-select"
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    value={libraryType}
                    onChange={(e) => setLibraryType(e.target.value)}
                  >
                    <option value="personal">Personal Library</option>
                    <option value="cohort">Cohort Library</option>
                    <option value="team">Team Library</option>
                    <option value="enterprise">Enterprise Library</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="quality-score-input"
                    className="block text-sm font-bold mb-1.5 text-primary-dark"
                  >
                    Quality Score (1–10)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      id="quality-score-input"
                      type="range"
                      min={1}
                      max={10}
                      value={qualityScore}
                      onChange={(e) => setQualityScore(Number(e.target.value))}
                      className="flex-1 accent-secondary"
                      aria-valuemin={1}
                      aria-valuemax={10}
                      aria-valuenow={qualityScore}
                    />
                    <span
                      className="text-lg font-semibold text-primary w-8 text-center"
                      aria-hidden="true"
                    >
                      {qualityScore}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Supervisor Assignment (Step 5) */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.38 }}
              >
                <label
                  htmlFor="supervisor-assignment-select"
                  className="block text-sm font-bold mb-1.5 text-primary-dark"
                >
                  Supervisor Assignment{" "}
                  <span className="text-muted-foreground font-normal">
                    — Step 5: Supervised Review (optional)
                  </span>
                </label>
                <select
                  id="supervisor-assignment-select"
                  className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  value={supervisorId}
                  onChange={(e) => setSupervisorId(e.target.value)}
                >
                  <option value="">No supervisor (skip review)</option>
                  <option value="sup-001">Dr. Amara Okafor</option>
                  <option value="sup-002">Prof. Thabo Mbeki</option>
                  <option value="sup-003">Dr. Fatima Hassan</option>
                </select>
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center justify-end gap-3 pt-2"
              >
                <Button type="button" variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="secondary">
                  Log Rejection
                </Button>
              </motion.div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
