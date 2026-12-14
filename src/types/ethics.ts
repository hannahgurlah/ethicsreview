export type UserRole = "researcher" | "reviewer" | "chair" | "admin";

export type ReviewType = "exempt" | "expedited" | "full_board";

export type RiskLevel = "minimal" | "moderate" | "high";

export type ProtocolStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "revisions_required"
  | "approved"
  | "rejected";

export type ReviewRecommendation =
  | "approve"
  | "minor_revisions"
  | "major_revisions"
  | "reject";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  institution?: string;
  department?: string;
  role: UserRole;
  created_at: string;
}

export interface Protocol {
  id: string;
  protocol_code: string;
  title: string;
  principal_investigator_id: string | null;
  pi_name: string;
  pi_email: string;
  department: string;
  review_type: ReviewType;
  risk_level: RiskLevel;
  status: ProtocolStatus;
  abstract: string;
  study_population: string;
  informed_consent_summary: string;
  data_protection_plan: string;
  funding_source: string;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface EthicsReview {
  id: string;
  protocol_id: string;
  reviewer_id: string | null;
  reviewer_name: string;
  recommendation: ReviewRecommendation;
  ethical_considerations: string;
  risk_assessment: string;
  consent_adequacy: string;
  comments: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  protocol_id: string;
  actor_id: string | null;
  actor_name: string;
  action: string;
  details: string | null;
  created_at: string;
}
