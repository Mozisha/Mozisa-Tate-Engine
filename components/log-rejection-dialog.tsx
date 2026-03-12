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
            >
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-lg font-semibold"
            >
              Rejection Logged!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-2 text-sm text-muted-foreground"
            >
              Your constraint has been encoded and saved to your {libraryType} library.
              {supervisorId && " Assigned for supervised review."}
            </motion.p>
            {constraintRule && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 mx-auto max-w-md rounded-lg bg-primary-light p-3 text-sm text-primary-dark font-medium"
              >
                <Sparkles className="h-4 w-4 inline mr-1.5" />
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
            <DialogTitle>Log AI Output Rejection</DialogTitle>
            <DialogDescription>
              Capture what went wrong, why it matters, and encode a reusable constraint.
            </DialogDescription>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* AI Model */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
              >
                <label className="block text-sm font-medium mb-1.5">AI Model Used</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  required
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
                <label className="block text-sm font-medium mb-1.5">
                  Original AI Output (snippet)
                </label>
                <Textarea
                  placeholder="Paste the AI output you're rejecting..."
                  rows={3}
                  value={originalOutput}
                  onChange={(e) => setOriginalOutput(e.target.value)}
                  required
                />
              </motion.div>

              {/* Recognition */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
              >
                <label className="block text-sm font-medium mb-1.5">
                  Recognition{" "}
                  <span className="text-muted-foreground font-normal">— What was wrong?</span>
                </label>
                <Textarea
                  placeholder="The output assumed a Western banking model that doesn't account for mobile money..."
                  rows={2}
                  value={recognition}
                  onChange={(e) => setRecognition(e.target.value)}
                  required
                />
              </motion.div>

              {/* Articulation */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-sm font-medium mb-1.5">
                  Articulation{" "}
                  <span className="text-muted-foreground font-normal">
                    — Why does it matter + business impact?
                  </span>
                </label>
                <Textarea
                  placeholder="In Sub-Saharan Africa, 70% of financial transactions go through mobile money. Ignoring this means..."
                  rows={2}
                  value={articulation}
                  onChange={(e) => setArticulation(e.target.value)}
                  required
                />
              </motion.div>

              {/* Constraint Rule */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
              >
                <label className="block text-sm font-medium mb-1.5">
                  Constraint Rule{" "}
                  <span className="text-muted-foreground font-normal">
                    — Reusable rule or prompt
                  </span>
                </label>
                <Textarea
                  placeholder="Always consider mobile money (M-Pesa, MTN MoMo) as primary payment infrastructure in African fintech contexts."
                  rows={2}
                  value={constraintRule}
                  onChange={(e) => setConstraintRule(e.target.value)}
                  required
                />
              </motion.div>

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium mb-1.5">Domain Tags</label>
                <Input
                  placeholder="Type a tag and press Enter..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={addTag}
                />
                <AnimatePresence>
                  {tags.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-wrap gap-1.5 mt-2"
                    >
                      {tags.map((tag) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Badge variant="secondary" className="gap-1">
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="cursor-pointer"
                            >
                              <X className="h-3 w-3" />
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
                  <label className="block text-sm font-medium mb-1.5">Save to Library</label>
                  <select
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
                  <label className="block text-sm font-medium mb-1.5">Quality Score (1–10)</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={qualityScore}
                      onChange={(e) => setQualityScore(Number(e.target.value))}
                      className="flex-1 accent-[#7D21CD]"
                    />
                    <span className="text-lg font-semibold text-primary w-8 text-center">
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
                <label className="block text-sm font-medium mb-1.5">
                  Supervisor Assignment{" "}
                  <span className="text-muted-foreground font-normal">
                    — Step 5: Supervised Review (optional)
                  </span>
                </label>
                <select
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
                <Button type="submit" variant="primary">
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
