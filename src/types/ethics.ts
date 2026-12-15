export type UserRole =
  | "researcher"
  | "checker"
  | "accounting"
  | "reviewer"
  | "chair"
  | "admin";

export type ReviewType = "exempt" | "expedited" | "full_board" | "not_applicable";

export type RiskLevel = "minimal" | "moderate" | "high";

export type ProtocolStatus =
  | "draft"
  | "submitted"
  | "pending_checker"
  | "approved_for_payment"
  | "payment_verified"
  | "under_review"
  | "revisions_required"
  | "approved"
  | "rejected";

export type ReviewRecommendation =
  | "approve"
  | "minor_revisions"
  | "major_revisions"
  | "reject";

export type ResearcherStatus =
  | "Undergraduate Research"
  | "Master’s Research"
  | "Doctoral Research"
  | "Faculty/Staff Research";

export type ResearchDuration =
  | "3 - 6 months"
  | "6 - 12 months"
  | "More than 1 year";

export interface ResearcherEntry {
  last_name: string;
  first_name: string;
  middle_name: string;
  college_office: string;
  address: string;
  mobile_number: string;
  email: string;
}

export interface AdviserInfo {
  last_name: string;
  first_name: string;
  middle_name: string;
  address: string;
  email: string;
  mobile_number?: string;
}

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
  researcher_status?: ResearcherStatus;
  research_type?: string;
  research_type_other?: string | null;
  researchers?: ResearcherEntry[];
  adviser?: AdviserInfo | null;
  research_duration?: ResearchDuration;
  duration_explanation?: string | null;
  declaration_signed_name?: string | null;
  declaration_signature_image?: string | null;
  declaration_signed_at?: string | null;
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
