import { AuditLog, EthicsReview, Protocol } from "@/types/ethics";

export const INITIAL_DEMO_PROTOCOLS: Protocol[] = [
  {
    id: "proto-1",
    protocol_code: "IRB-2026-001",
    title: "Mobile Telehealth Adherence Among Rural Hypertension Patients",
    principal_investigator_id: "demo-user-1",
    pi_name: "Santos, Elena M.",
    pi_email: "e.santos@uv.edu.ph",
    department: "College of Nursing",
    review_type: "expedited",
    risk_level: "minimal",
    status: "under_review",
    researcher_status: "Faculty/Staff Research",
    research_type: "Survey",
    researchers: [
      {
        last_name: "Santos",
        first_name: "Elena",
        middle_name: "Mendoza",
        college_office: "College of Nursing",
        address: "Osmeña Blvd, Cebu City",
        mobile_number: "09171234567",
        email: "e.santos@uv.edu.ph",
      },
    ],
    adviser: {
      last_name: "Villanueva",
      first_name: "Ramon",
      middle_name: "Cruz",
      address: "College of Nursing, UV Main Campus",
      email: "r.villanueva@uv.edu.ph",
      mobile_number: "09189876543",
    },
    research_duration: "6 - 12 months",
    declaration_signed_name: "Elena M. Santos",
    declaration_signed_at: "2026-12-01T09:15:00Z",
    abstract:
      "A 12-week prospective observational study evaluating SMS-based medication reminders and blood pressure self-monitoring among adult hypertension patients in rural barangay health centers.",
    study_population:
      "180 adult patients aged 30–70 diagnosed with Stage 1 or Stage 2 hypertension, recruited across 3 rural clinics.",
    informed_consent_summary:
      "Written informed consent obtained in Cebuano and English prior to enrollment. Participants may withdraw at any point without affecting clinical care.",
    data_protection_plan:
      "All patient records are de-identified using coded IDs. Encrypted data stored in Supabase with role-based access control; master key retained offline by PI.",
    funding_source: "Department of Health Research Grant",
    start_date: "2026-02-01",
    end_date: "2026-08-30",
    created_at: "2026-12-01T09:15:00Z",
    updated_at: "2026-12-10T14:20:00Z",
  },
  {
    id: "proto-2",
    protocol_code: "IRB-2026-002",
    title: "AI-Assisted Triage Usability in Emergency Nursing Workflows",
    principal_investigator_id: "demo-user-2",
    pi_name: "Reyes, Marcus D.",
    pi_email: "m.reyes@uv.edu.ph",
    department: "College of Computing Studies",
    review_type: "full_board",
    risk_level: "moderate",
    status: "revisions_required",
    researcher_status: "Master’s Research",
    research_type: "Quasi-Experimental",
    researchers: [
      {
        last_name: "Reyes",
        first_name: "Marcus",
        middle_name: "Dizon",
        college_office: "College of Computing Studies",
        address: "Banilad, Cebu City",
        mobile_number: "09225551234",
        email: "m.reyes@uv.edu.ph",
      },
    ],
    adviser: {
      last_name: "Mendoza",
      first_name: "Clarissa",
      middle_name: "Lim",
      address: "Graduate School, UV",
      email: "c.mendoza@uv.edu.ph",
    },
    research_duration: "6 - 12 months",
    declaration_signed_name: "Marcus D. Reyes",
    declaration_signed_at: "2026-11-18T11:00:00Z",
    abstract:
      "Mixed-methods simulation study assessing cognitive load and diagnostic accuracy when emergency nurses use an AI triage decision-support prototype on synthetic clinical vignettes.",
    study_population:
      "45 licensed emergency department nurses with at least 1 year of triage experience.",
    informed_consent_summary:
      "Electronic and signed consent detailing voluntary participation, anonymization of performance metrics, and zero impact on employment evaluations.",
    data_protection_plan:
      "No real patient data is used. Simulation logs are pseudonymized and purged 24 months post-publication.",
    funding_source: "Institutional Innovation Fund",
    start_date: "2026-03-15",
    end_date: "2026-09-15",
    created_at: "2026-11-18T11:00:00Z",
    updated_at: "2026-12-08T16:45:00Z",
  },
  {
    id: "proto-3",
    protocol_code: "IRB-2026-003",
    title: "Undergraduate Sleep Hygiene & Academic Burnout Survey",
    principal_investigator_id: "demo-user-1",
    pi_name: "Santos, Elena M.",
    pi_email: "e.santos@uv.edu.ph",
    department: "College of Arts and Sciences",
    review_type: "exempt",
    risk_level: "minimal",
    status: "approved",
    researcher_status: "Undergraduate Research",
    research_type: "Survey",
    researchers: [
      {
        last_name: "Santos",
        first_name: "Elena",
        middle_name: "Mendoza",
        college_office: "College of Arts and Sciences",
        address: "Osmeña Blvd, Cebu City",
        mobile_number: "09171234567",
        email: "e.santos@uv.edu.ph",
      },
    ],
    research_duration: "3 - 6 months",
    declaration_signed_name: "Elena M. Santos",
    declaration_signed_at: "2026-11-05T08:30:00Z",
    abstract:
      "Anonymous cross-sectional online questionnaire examining correlations between late-night screen exposure, sleep quality (PSQI), and self-reported academic burnout.",
    study_population:
      "400 undergraduate students aged 18+ across four university colleges.",
    informed_consent_summary:
      "Digital information sheet and click-to-consent landing page. No IP addresses or student IDs are collected.",
    data_protection_plan:
      "Fully anonymous survey responses exported as aggregated CSVs stored on encrypted institutional cloud storage.",
    funding_source: "Unfunded / Institutional",
    start_date: "2026-01-10",
    end_date: "2026-05-20",
    created_at: "2026-11-05T08:30:00Z",
    updated_at: "2026-11-25T10:10:00Z",
  },
];

export const INITIAL_DEMO_REVIEWS: EthicsReview[] = [
  {
    id: "rev-1",
    protocol_id: "proto-2",
    reviewer_id: "demo-reviewer-1",
    reviewer_name: "Dr. Clarissa Mendoza",
    recommendation: "minor_revisions",
    ethical_considerations:
      "Low clinical risk since synthetic vignettes are used, but workplace coercion must be mitigated because department supervisors may be aware of recruitment.",
    risk_assessment:
      "Moderate psychological/professional risk if individual nurse scores are inadvertently exposed.",
    consent_adequacy:
      "Adequate overall, though the consent form should explicitly state that hospital management will never receive individual performance scores.",
    comments:
      "Please revise Section 4 of the informed consent form to guarantee supervisor blinding and clarify how participants can withdraw their simulation logs.",
    created_at: "2026-12-08T16:40:00Z",
  },
  {
    id: "rev-2",
    protocol_id: "proto-3",
    reviewer_id: "demo-reviewer-1",
    reviewer_name: "Dr. Clarissa Mendoza",
    recommendation: "approve",
    ethical_considerations:
      "Anonymous survey design minimizes privacy risks. Mental health support hotline links are appropriately included on the debriefing page.",
    risk_assessment: "Minimal risk; no personally identifiable data collected.",
    consent_adequacy: "Clear, concise, and age-appropriate digital consent.",
    comments: "Recommended for expedited/exempt approval as submitted.",
    created_at: "2026-11-24T13:15:00Z",
  },
];

export const INITIAL_DEMO_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    protocol_id: "proto-1",
    actor_id: "demo-user-1",
    actor_name: "Dr. Elena Santos",
    action: "Protocol Submitted",
    details: "Initial submission for Expedited Review (IRB-2026-001).",
    created_at: "2026-12-01T09:15:00Z",
  },
  {
    id: "log-2",
    protocol_id: "proto-1",
    actor_id: "demo-chair-1",
    actor_name: "Dr. Ramon Villanueva (Chair)",
    action: "Status Changed to Under Review",
    details: "Assigned to Ethics Reviewer for expedited evaluation.",
    created_at: "2026-12-10T14:20:00Z",
  },
  {
    id: "log-3",
    protocol_id: "proto-2",
    actor_id: "demo-chair-1",
    actor_name: "Dr. Ramon Villanueva (Chair)",
    action: "Revisions Requested",
    details:
      "Board requested consent form clarification regarding supervisor blinding.",
    created_at: "2026-12-08T16:45:00Z",
  },
  {
    id: "log-4",
    protocol_id: "proto-3",
    actor_id: "demo-chair-1",
    actor_name: "Dr. Ramon Villanueva (Chair)",
    action: "Protocol Approved",
    details: "Exempt determination granted for 12 months.",
    created_at: "2026-11-25T10:10:00Z",
  },
];
