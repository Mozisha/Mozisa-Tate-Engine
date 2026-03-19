export type UserRole = "student" | "orchestrator" | "mentor" | "admin";
export type OrgType = "university" | "enterprise";
export type LibraryType = "personal" | "cohort" | "team" | "enterprise";
export type LibraryVisibility = "private" | "cohort" | "enterprise" | "commons";
export type RejectionStatus = "encoded" | "reviewed" | "approved" | "archived";

export interface Organisation {
  id: string;
  name: string;
  type: OrgType;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  orgId: string;
  role: UserRole;
  avatarUrl: string | null;
  libraryVisibility: string;
  createdAt: string;
  organisation?: Organisation;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface Rejection {
  id: string;
  userId: string;
  orgId: string;
  libraryType: LibraryType;
  timestamp: string;
  aiModelUsed: string;
  originalAiOutputSnippet: string;
  recognition: string;
  articulation: string;
  constraintRule: string;
  domainTags: string[];
  linkedIntentId: string | null;
  qualityScore: number;
  status: RejectionStatus;
  isAnonymised: boolean;
  supervisorId: string | null;
  reviewNotes: string | null;
  monthsCompressed: number;
  decisionDensityScore: number;
}

export interface Library {
  id: string;
  orgId: string;
  name: string;
  visibility: LibraryVisibility;
  constraintCount?: number;
  description?: string;
}

export interface Constraint {
  id: string;
  rule: string;
  tags: string[];
  uses: number;
  qualityAvg: number;
  source: string;
}

export interface PortfolioEntry {
  id: string;
  rejectionId: string;
  userId: string;
  exportedAt: string;
  constraint: string;
  recognition: string;
  qualityScore: number;
  mentorSigned: boolean;
  tags: string[];
  date: string;
  monthsCompressed: number;
  rejection?: Rejection;
}

export interface Portfolio {
  id: string;
  userId: string;
  totalMonthsCompressed: number;
  averageDecisionDensity: number;
  completedLoopCycles: number;
  mentorSignoffs: number;
  generatedAt: string;
}

export interface DashboardStats {
  totalRejections: number;
  avgQualityScore: number;
  totalLoops: number;
  completedLoops: number;
  totalConstraints: number;
  totalMonthsCompressed: number;
  averageDecisionDensity: number;
  recentRejections: DashboardRejection[];
}

export interface DashboardRejection {
  id: string;
  recognition: string;
  constraintRule: string;
  tags: string[];
  aiModel: string;
  timestamp: string;
  qualityScore: number;
  monthsCompressed: number;
}

export type JudgmentLoopStep =
  | "intent_statement"
  | "ai_execution"
  | "decision_log"
  | "output_critique"
  | "supervised_review"
  | "portfolio_evidence";

export interface JudgmentLoop {
  id: string;
  userId: string;
  currentStep: JudgmentLoopStep;
  completedSteps: JudgmentLoopStep[];
  startedAt: string;
  lastUpdatedAt: string;
  intent?: string;
  aiModel?: string;
  decision?: "accept" | "reject" | "partial";
  constraint?: string;
  supervisor?: string | null;
  monthsCompressed?: number;
  completedAt?: string;
}

export interface JudgmentLoopProgress {
  totalLoops: number;
  completedLoops: number;
  totalMonthsCompressed: number;
  stepCounts: {
    intentStatements: number;
    aiExecutions: number;
    decisionLogs: number;
    outputCritiques: number;
    supervisedReviews: number;
    portfolioEvidence: number;
  };
}

export interface IntentStatement {
  id: string;
  userId: string;
  orgId: string;
  title: string;
  description: string;
  successCriteria: string;
  constraints: string;
  harmIfWrong: string;
  createdAt: string;
  status: "draft" | "active" | "completed";
}

export interface AIExecution {
  id: string;
  intentId: string;
  userId: string;
  aiModelUsed: string;
  promptSent: string;
  outputReceived: string;
  executedAt: string;
}

export interface DecisionLog {
  id: string;
  executionId: string;
  userId: string;
  decision: "accept" | "reject" | "partial";
  reasoning: string;
  aiInfluence: string;
  confidenceLevel: number;
  loggedAt: string;
}

export interface OutputCritique {
  id: string;
  decisionLogId: string;
  userId: string;
  logicalCoherence: string;
  modelAssumptions: string;
  biasLeakage: string;
  blindSpots: string;
  constraintRule: string;
  createdAt: string;
}

export interface CommonsConstraint {
  id: string;
  rule: string;
  tags: string[];
  contributors: number;
  qualityAvg: number;
  region: string;
}

export interface CommonsStats {
  totalConstraints: number;
  contributingOrganisations: number;
  averageQualityScore: number;
}

export interface WeeklyActivity {
  week: string;
  rejections: number;
  constraints: number;
  reuses: number;
}

export interface ModelBreakdown {
  model: string;
  rejections: number;
  percentage: number;
}

export interface DomainTag {
  domain: string;
  count: number;
  percentage: number;
}

export interface CompressionTrend {
  week: string;
  monthsCompressed: number;
  density: number;
}

export interface LeaderboardEntry {
  name: string;
  rejections: number;
  density: string;
  avgScore: number;
  monthsCompressed: number;
}

export interface Integration {
  name: string;
  status: "connected" | "not connected";
}

export interface ApiKey {
  id: string;
  key: string;
  createdAt: string;
}
