import {
  ProtocolStatus,
  ResearchDuration,
  ResearcherStatus,
  ReviewRecommendation,
  ReviewType,
  RiskLevel,
  UserRole,
} from "@/types/ethics";

export const STATUS_CONFIG: Record<
  ProtocolStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-slate-100 text-slate-700 border-slate-200",
  },
  submitted: {
    label: "Submitted",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  pending_checker: {
    label: "Pending Checker Approval",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  approved_for_payment: {
    label: "Approved for Payment",
    className: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  payment_verified: {
    label: "Payment Verified",
    className: "bg-teal-50 text-teal-700 border-teal-200",
  },
  under_review: {
    label: "Under Review",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  revisions_required: {
    label: "Revisions Required",
    className: "bg-orange-50 text-orange-700 border-orange-200",
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  rejected: {
    label: "Rejected",
    className: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export const REVIEW_TYPE_LABELS: Record<ReviewType, string> = {
  expedited: "Expedited",
  exempt: "Exempted",
  full_board: "Full Board",
  not_applicable: "Not Applicable",
};

export const RESEARCHER_STATUS_OPTIONS: ResearcherStatus[] = [
  "Undergraduate Research",
  "Master’s Research",
  "Doctoral Research",
  "Faculty/Staff Research",
];

export const RESEARCH_TYPE_OPTIONS: string[] = [
  "Ethnography",
  "Survey",
  "Data Mining",
  "Grounded Theory",
  "Experimental / Clinical Trial",
  "Qualitative-Descriptive",
  "Quasi-Experimental",
  "Others",
];

export const DURATION_OPTIONS: ResearchDuration[] = [
  "3 - 6 months",
  "6 - 12 months",
  "More than 1 year",
];

export const DEFAULT_COLLEGE_OFFICES: string[] = [
  "College of Nursing",
  "College of Teacher Education",
  "College of Arts and Sciences",
  "College of Medicine",
  "College of Computing Studies",
  "Graduate School",
  "Office of Research and Development",
  "Public Health & Epidemiology",
  "Health Informatics",
  "Psychology",
];

export const RISK_LEVEL_CONFIG: Record<
  RiskLevel,
  { label: string; className: string }
> = {
  minimal: {
    label: "Minimal Risk",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  moderate: {
    label: "Moderate Risk",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  high: {
    label: "High Risk",
    className: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export const RECOMMENDATION_CONFIG: Record<
  ReviewRecommendation,
  { label: string; className: string }
> = {
  approve: {
    label: "Approve",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  minor_revisions: {
    label: "Minor Revisions",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  major_revisions: {
    label: "Major Revisions",
    className: "bg-orange-50 text-orange-700 border-orange-200",
  },
  reject: {
    label: "Reject",
    className: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export const ROLE_LABELS: Record<UserRole, string> = {
  researcher: "Researcher / User",
  checker: "Checker",
  accounting: "Accounting",
  reviewer: "Reviewer",
  chair: "IRB Chair",
  admin: "Administrator",
};
