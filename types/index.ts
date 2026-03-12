export type UserRole = "student" | "orchestrator" | "mentor" | "admin";
export type OrgType = "university" | "enterprise";
export type LibraryType = "personal" | "cohort" | "team" | "enterprise";
export type LibraryVisibility = "private" | "cohort" | "enterprise" | "commons";
export type RejectionStatus = "encoded" | "reviewed" | "approved" | "archived";

export interface Organisation {
  id: string;
  name: string;
  type: OrgType;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  org_id: string;
  role: UserRole;
  library_visibility: string;
  organisation?: Organisation;
}

export interface Rejection {
  id: string;
  user_id: string;
  org_id: string;
  library_type: LibraryType;
  timestamp: string;
  ai_model_used: string;
  original_ai_output_snippet: string;
  recognition: string;
  articulation: string;
  constraint_rule: string;
  domain_tags: string[];
  linked_intent_id: string | null;
  quality_score: number;
  status: RejectionStatus;
  is_anonymised: boolean;
  supervisor_id: string | null;
  review_notes: string | null;
  months_compressed: number;
  decision_density_score: number;
}

export interface Library {
  id: string;
  org_id: string;
  name: string;
  visibility: LibraryVisibility;
}

export interface PortfolioEntry {
  id: string;
  rejection_id: string;
  user_id: string;
  exported_at: string;
  rejection?: Rejection;
}

export interface Portfolio {
  id: string;
  user_id: string;
  total_months_compressed: number;
  average_decision_density: number;
  generated_at: string;
}

export interface DashboardStats {
  totalRejections: number;
  constraintsEncoded: number;
  reusedConstraints: number;
  qualityScore: number;
  totalMonthsCompressed: number;
  averageDecisionDensity: number;
  completedLoopCycles: number;
}

export type JudgmentLoopStep =
  | "intent_statement"
  | "ai_execution"
  | "decision_log"
  | "output_critique"
  | "supervised_review"
  | "portfolio_evidence";

export interface JudgmentLoopState {
  currentStep: JudgmentLoopStep;
  completedSteps: JudgmentLoopStep[];
  startedAt: string;
  lastUpdatedAt: string;
}

export interface IntentStatement {
  id: string;
  user_id: string;
  org_id: string;
  title: string;
  description: string;
  success_criteria: string;
  constraints: string;
  harm_if_wrong: string;
  created_at: string;
  status: "draft" | "active" | "completed";
}

export interface AIExecution {
  id: string;
  intent_id: string;
  user_id: string;
  ai_model_used: string;
  prompt_sent: string;
  output_received: string;
  executed_at: string;
}

export interface DecisionLog {
  id: string;
  execution_id: string;
  user_id: string;
  decision: "accept" | "reject" | "partial";
  reasoning: string;
  ai_influence: string;
  confidence_level: number;
  logged_at: string;
}

export interface OutputCritique {
  id: string;
  decision_log_id: string;
  user_id: string;
  logical_coherence: string;
  model_assumptions: string;
  bias_leakage: string;
  blind_spots: string;
  constraint_rule: string;
  created_at: string;
}
