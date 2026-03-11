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

export interface DashboardStats {
  totalRejections: number;
  constraintsEncoded: number;
  reusedConstraints: number;
  qualityScore: number;
}
