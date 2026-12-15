"use client";

import React, { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  History,
  Mail,
  ShieldAlert,
  User,
  Users,
  GraduationCap,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { StatusBadge } from "@/components/StatusBadge";
import {
  RECOMMENDATION_CONFIG,
  REVIEW_TYPE_LABELS,
  RISK_LEVEL_CONFIG,
  STATUS_CONFIG,
} from "@/lib/constants";
import { ProtocolStatus, ReviewRecommendation } from "@/types/ethics";

export default function ProtocolDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    protocols,
    reviews,
    auditLogs,
    userProfile,
    submitReview,
    updateProtocolStatus,
    submitAdditionalForms,
  } = useEthics();

  const protocol = useMemo(
    () => protocols.find((p) => p.id === params.id),
    [protocols, params.id]
  );

  const protocolReviews = useMemo(
    () => reviews.filter((r) => r.protocol_id === params.id),
    [reviews, params.id]
  );

  const protocolLogs = useMemo(
    () => auditLogs.filter((l) => l.protocol_id === params.id),
    [auditLogs, params.id]
  );

  const [recommendation, setRecommendation] =
    useState<ReviewRecommendation>("approve");
  const [ethicalConsiderations, setEthicalConsiderations] = useState("");
  const [riskAssessment, setRiskAssessment] = useState("");
  const [consentAdequacy, setConsentAdequacy] = useState("");
  const [comments, setComments] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const [decisionNote, setDecisionNote] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [paymentRef, setPaymentRef] = useState("");

  const [additionalAbstract, setAdditionalAbstract] = useState("");
  const [additionalPopulation, setAdditionalPopulation] = useState("");
  const [additionalConsent, setAdditionalConsent] = useState("");
  const [additionalPrivacy, setAdditionalPrivacy] = useState("");
  const [submittingAdditional, setSubmittingAdditional] = useState(false);
  const [additionalError, setAdditionalError] = useState("");

  if (!protocol) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-lg font-semibold text-slate-900">
            Protocol Not Found
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            The requested protocol could not be found or you do not have access.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isResearcher = userProfile?.role === "researcher";
  const canCheck =
    userProfile?.role === "checker" ||
    userProfile?.role === "chair" ||
    userProfile?.role === "admin";
  const canAccount =
    userProfile?.role === "accounting" ||
    userProfile?.role === "chair" ||
    userProfile?.role === "admin";
  const canReview =
    userProfile?.role === "reviewer" ||
    userProfile?.role === "chair" ||
    userProfile?.role === "admin";
  const canDecide =
    userProfile?.role === "chair" || userProfile?.role === "admin";

  const statusCfg = STATUS_CONFIG[protocol.status];
  const riskCfg = RISK_LEVEL_CONFIG[protocol.risk_level];

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    setReviewError("");
    const res = await submitReview({
      protocol_id: protocol.id,
      recommendation,
      ethical_considerations: ethicalConsiderations,
      risk_assessment: riskAssessment,
      consent_adequacy: consentAdequacy,
      comments,
    });
    setSubmittingReview(false);
    if (res.error) {
      setReviewError(res.error);
      return;
    }
    setEthicalConsiderations("");
    setRiskAssessment("");
    setConsentAdequacy("");
    setComments("");
  };

  const handleDecision = async (nextStatus: ProtocolStatus) => {
    setUpdatingStatus(true);
    await updateProtocolStatus(
      protocol.id,
      nextStatus,
      decisionNote || `Board decision: ${STATUS_CONFIG[nextStatus].label}`
    );
    setDecisionNote("");
    setUpdatingStatus(false);
  };

  const displayResearchType =
    protocol.research_type === "Others" && protocol.research_type_other
      ? `Others (${protocol.research_type_other})`
      : protocol.research_type;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 sm:px-10">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-[#111827]">
              {protocol.protocol_code}
            </span>
            <StatusBadge
              label={statusCfg.label}
              className={statusCfg.className}
            />
            <StatusBadge label={riskCfg.label} className={riskCfg.className} />
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {REVIEW_TYPE_LABELS[protocol.review_type]}
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Updated {new Date(protocol.updated_at).toLocaleDateString()}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-[#111827]">
          {protocol.title}
        </h1>

        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-slate-400" />
            <span>
              <strong className="text-slate-800">{protocol.pi_name}</strong> ·{" "}
              {protocol.department}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-slate-400" />
            <span>{protocol.pi_email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span>
              Start: {protocol.start_date || "TBD"}
              {protocol.research_duration
                ? ` (${protocol.research_duration})`
                : ""}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns */}
        <div className="space-y-6 lg:col-span-2">
          {/* Workflow Status Banner */}
          {(protocol.status === "pending_checker" ||
            protocol.status === "submitted") && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 shadow-sm">
              <p className="font-bold">
                Waiting for Checker Approval to Pay
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                Please wait for the approval for you to pay in order to continue
                submitting the other forms needed.
              </p>
            </div>
          )}

          {protocol.status === "approved_for_payment" && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-sm text-indigo-950 shadow-sm">
              <p className="font-bold">
                Approved for Payment — Pending Accounting Verification
              </p>
              <p className="mt-1 text-xs leading-relaxed text-indigo-900">
                The Checker has approved your initial submission for payment.
                Once Accounting verifies your payment, you can continue
                submitting the other required forms.
              </p>
            </div>
          )}

          {protocol.status === "payment_verified" && (
            <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5 text-sm text-teal-950 shadow-sm">
              <p className="font-bold">
                Payment Verified — Continue Submitting Required Forms
              </p>
              <p className="mt-1 text-xs leading-relaxed text-teal-900">
                Accounting has confirmed your payment. Complete the remaining
                required forms below to submit your protocol for IRB review.
              </p>
            </div>
          )}

          {/* Researcher: Submit Other Required Forms (after payment_verified) */}
          {protocol.status === "payment_verified" &&
            (isResearcher || canDecide) && (
              <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-semibold text-[#111827]">
                  Continue Submission — Other Required Forms
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Provide your full study methodology, population, informed
                  consent, and data privacy details for IRB review.
                </p>

                {additionalError && (
                  <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {additionalError}
                  </div>
                )}

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSubmittingAdditional(true);
                    setAdditionalError("");
                    const res = await submitAdditionalForms(protocol.id, {
                      abstract: additionalAbstract,
                      study_population: additionalPopulation,
                      informed_consent_summary: additionalConsent,
                      data_protection_plan: additionalPrivacy,
                    });
                    setSubmittingAdditional(false);
                    if (res.error) {
                      setAdditionalError(res.error);
                    }
                  }}
                  className="mt-4 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Study Abstract &amp; Methodology *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={additionalAbstract}
                      onChange={(e) => setAdditionalAbstract(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Study Population &amp; Recruitment *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={additionalPopulation}
                      onChange={(e) => setAdditionalPopulation(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Informed Consent Process *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={additionalConsent}
                      onChange={(e) => setAdditionalConsent(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Data Privacy &amp; Confidentiality Plan *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={additionalPrivacy}
                      onChange={(e) => setAdditionalPrivacy(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submittingAdditional}
                    className="rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
                  >
                    {submittingAdditional
                      ? "Submitting Forms..."
                      : "Submit Other Required Forms"}
                  </button>
                </form>
              </div>
            )}
          {/* Classification, Researchers & Adviser */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Users className="h-4 w-4 text-[#15803d]" />
              <h2 className="text-base font-semibold text-[#111827]">
                Researchers, Adviser &amp; Classification
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-3">
                <span className="block font-semibold uppercase tracking-wider text-slate-400">
                  Researcher Status
                </span>
                <span className="mt-1 block font-medium text-slate-800">
                  {protocol.researcher_status || "Not specified"}
                </span>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <span className="block font-semibold uppercase tracking-wider text-slate-400">
                  Research Type
                </span>
                <span className="mt-1 block font-medium text-slate-800">
                  {displayResearchType || "Not specified"}
                </span>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <span className="block font-semibold uppercase tracking-wider text-slate-400">
                  Duration
                </span>
                <span className="mt-1 block font-medium text-slate-800">
                  {protocol.research_duration || "Not specified"}
                </span>
              </div>
            </div>

            {protocol.duration_explanation && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <strong>Duration &gt; 1 Year Explanation:</strong>{" "}
                {protocol.duration_explanation}
              </div>
            )}

            {protocol.researchers && protocol.researchers.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Researcher/s ({protocol.researchers.length})
                </h3>
                <div className="space-y-2">
                  {protocol.researchers.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">
                          {r.last_name}, {r.first_name} {r.middle_name}
                        </span>
                        {i === 0 && (
                          <span className="rounded bg-[#15803d]/15 px-2 py-0.5 text-[10px] font-semibold text-[#166534]">
                            Primary Account Holder
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-slate-600">
                        {r.college_office} · {r.address}
                      </p>
                      <p className="mt-0.5 text-slate-600">
                        {r.email} · {r.mobile_number}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {protocol.adviser && protocol.adviser.last_name && (
              <div className="space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Adviser
                </h3>
                <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-xs">
                  <p className="font-semibold text-slate-900">
                    {protocol.adviser.last_name}, {protocol.adviser.first_name}{" "}
                    {protocol.adviser.middle_name}
                  </p>
                  <p className="mt-1 text-slate-600">
                    {protocol.adviser.address}
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    {protocol.adviser.email}
                    {protocol.adviser.mobile_number
                      ? ` · ${protocol.adviser.mobile_number}`
                      : ""}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Protocol Safeguards */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="h-4 w-4 text-[#15803d]" />
              <h2 className="text-base font-semibold text-[#111827]">
                Protocol Summary &amp; Safeguards
              </h2>
            </div>

            {protocol.abstract && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Abstract &amp; Methodology
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {protocol.abstract}
                </p>
              </div>
            )}

            {protocol.study_population && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Study Population &amp; Recruitment
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {protocol.study_population}
                </p>
              </div>
            )}

            {protocol.informed_consent_summary && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Informed Consent Plan
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {protocol.informed_consent_summary}
                </p>
              </div>
            )}

            {protocol.data_protection_plan && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Data Privacy &amp; Security
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {protocol.data_protection_plan}
                </p>
              </div>
            )}

            {/* Signed Declaration */}
            {(protocol.declaration_signed_name ||
              protocol.declaration_signature_image) && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                <p className="text-xs font-bold text-emerald-900">
                  Principal Investigator Declaration Signed (UV IRB)
                </p>
                {protocol.declaration_signature_image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={protocol.declaration_signature_image}
                    alt="PI Signature"
                    className="max-h-20 rounded border border-emerald-200 bg-white p-1.5 object-contain"
                  />
                )}
                <p className="text-xs text-emerald-800">
                  Signed by:{" "}
                  <strong>{protocol.declaration_signed_name}</strong>
                  {protocol.declaration_signed_at &&
                    ` on ${new Date(
                      protocol.declaration_signed_at
                    ).toLocaleString()}`}
                </p>
              </div>
            )}

            <div className="rounded-lg bg-slate-50 px-4 py-3 text-xs text-slate-600">
              <strong className="text-slate-800">Funding Source:</strong>{" "}
              {protocol.funding_source || "Unfunded / Institutional"}
            </div>
          </div>

          {/* Committee Reviews List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-[#15803d]" />
                <h2 className="text-base font-semibold text-[#111827]">
                  Committee Reviews ({protocolReviews.length})
                </h2>
              </div>
            </div>

            {protocolReviews.length === 0 ? (
              <p className="text-sm text-slate-500">
                No reviewer evaluations have been submitted yet.
              </p>
            ) : (
              <div className="space-y-4">
                {protocolReviews.map((rev) => {
                  const recCfg = RECOMMENDATION_CONFIG[rev.recommendation];
                  return (
                    <div
                      key={rev.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {rev.reviewer_name}
                        </span>
                        <div className="flex items-center gap-2">
                          <StatusBadge
                            label={recCfg.label}
                            className={recCfg.className}
                          />
                          <span className="text-xs text-slate-500">
                            {new Date(rev.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-700">
                        <strong>Ethical Considerations:</strong>{" "}
                        {rev.ethical_considerations}
                      </p>
                      <p className="text-xs text-slate-700">
                        <strong>Risk Assessment:</strong> {rev.risk_assessment}
                      </p>
                      <p className="text-xs text-slate-700">
                        <strong>Consent Adequacy:</strong>{" "}
                        {rev.consent_adequacy}
                      </p>
                      <p className="text-xs text-slate-700">
                        <strong>Comments to PI:</strong> {rev.comments}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Submit Review Form */}
          {canReview && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-[#111827]">
                Submit Ethical Review
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Evaluate human-subjects protections, risk-benefit ratio, and
                consent adequacy.
              </p>

              {reviewError && (
                <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                  {reviewError}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Recommendation *
                  </label>
                  <select
                    value={recommendation}
                    onChange={(e) =>
                      setRecommendation(e.target.value as ReviewRecommendation)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  >
                    <option value="approve">Approve</option>
                    <option value="minor_revisions">Minor Revisions</option>
                    <option value="major_revisions">Major Revisions</option>
                    <option value="reject">Reject</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Ethical Considerations *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={ethicalConsiderations}
                    onChange={(e) => setEthicalConsiderations(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Risk Assessment *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={riskAssessment}
                      onChange={(e) => setRiskAssessment(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Informed Consent Adequacy *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={consentAdequacy}
                      onChange={(e) => setConsentAdequacy(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Reviewer Comments &amp; Action Items *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
                >
                  {submittingReview ? "Saving Review..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right Column: Checker, Accounting, Chair Decision & Audit Trail */}
        <div className="space-y-6">
          {canCheck &&
            (protocol.status === "pending_checker" ||
              protocol.status === "submitted") && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <ShieldAlert className="h-4 w-4 text-[#15803d]" />
                  <h2 className="text-sm font-semibold text-[#111827]">
                    Checker Verification
                  </h2>
                </div>
                <p className="text-xs text-slate-600">
                  Verify the Initial Research Form details and approve the
                  researcher to proceed with payment.
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    disabled={updatingStatus}
                    onClick={() =>
                      updateProtocolStatus(
                        protocol.id,
                        "approved_for_payment",
                        "Checker approved initial details for payment."
                      )
                    }
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#15803d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve for Payment
                  </button>
                  <button
                    disabled={updatingStatus}
                    onClick={() => handleDecision("revisions_required")}
                    className="rounded-lg border border-orange-300 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-800 hover:bg-orange-100 disabled:opacity-50"
                  >
                    Request Revisions
                  </button>
                </div>
              </div>
            )}

          {canAccount && protocol.status === "approved_for_payment" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldAlert className="h-4 w-4 text-[#15803d]" />
                <h2 className="text-sm font-semibold text-[#111827]">
                  Accounting Payment Verification
                </h2>
              </div>
              <input
                type="text"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                placeholder="Official Receipt / Reference No. (optional)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />
              <button
                disabled={updatingStatus}
                onClick={async () => {
                  setUpdatingStatus(true);
                  await updateProtocolStatus(
                    protocol.id,
                    "payment_verified",
                    paymentRef.trim()
                      ? `Payment verified (Ref: ${paymentRef.trim()}). Researcher unlocked to submit other forms.`
                      : "Payment verified by Accounting. Researcher unlocked to submit other forms."
                  );
                  setPaymentRef("");
                  setUpdatingStatus(false);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#15803d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Confirm Payment &amp; Unlock Forms
              </button>
            </div>
          )}

          {canDecide && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldAlert className="h-4 w-4 text-[#15803d]" />
                <h2 className="text-sm font-semibold text-[#111827]">
                  IRB Chair Decision
                </h2>
              </div>

              <textarea
                rows={2}
                value={decisionNote}
                onChange={(e) => setDecisionNote(e.target.value)}
                placeholder="Optional decision note for audit trail..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />

              <div className="grid grid-cols-1 gap-2">
                <button
                  disabled={updatingStatus}
                  onClick={() => handleDecision("under_review")}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50"
                >
                  <Clock className="h-3.5 w-3.5" />
                  Mark Under Review
                </button>
                <button
                  disabled={updatingStatus}
                  onClick={() => handleDecision("revisions_required")}
                  className="rounded-lg border border-orange-300 bg-green-50 px-3 py-2 text-xs font-semibold text-orange-800 hover:bg-orange-100 disabled:opacity-50"
                >
                  Request Revisions
                </button>
                <button
                  disabled={updatingStatus}
                  onClick={() => handleDecision("approved")}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Approve Protocol
                </button>
                <button
                  disabled={updatingStatus}
                  onClick={() => handleDecision("rejected")}
                  className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                >
                  Reject Protocol
                </button>
              </div>
            </div>
          )}

          {/* Audit Trail */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <History className="h-4 w-4 text-slate-600" />
              <h2 className="text-sm font-semibold text-[#111827]">
                Audit Trail
              </h2>
            </div>

            {protocolLogs.length === 0 ? (
              <p className="text-xs text-slate-500">No activity recorded yet.</p>
            ) : (
              <ol className="space-y-3">
                {protocolLogs.map((log) => (
                  <li
                    key={log.id}
                    className="border-l-2 border-slate-200 pl-3 text-xs"
                  >
                    <p className="font-semibold text-slate-800">{log.action}</p>
                    {log.details && (
                      <p className="mt-0.5 text-slate-600">{log.details}</p>
                    )}
                    <p className="mt-1 text-[11px] text-slate-400">
                      {log.actor_name} ·{" "}
                      {new Date(log.created_at).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
