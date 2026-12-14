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

  if (!protocol) {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-slate-900">
          Protocol Not Found
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          The requested protocol could not be found or you do not have access.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Dashboard
        </Link>
      </div>
    );
  }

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

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 sm:px-10">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Header Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
              {protocol.protocol_code}
            </span>
            <StatusBadge
              label={statusCfg.label}
              className={statusCfg.className}
            />
            <StatusBadge label={riskCfg.label} className={riskCfg.className} />
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {REVIEW_TYPE_LABELS[protocol.review_type]} Review
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Updated {new Date(protocol.updated_at).toLocaleDateString()}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">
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
              {protocol.start_date || "TBD"} → {protocol.end_date || "TBD"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Protocol Details & Reviews */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="h-4 w-4 text-brand-600" />
              <h2 className="text-base font-semibold text-slate-900">
                Protocol Summary & Safeguards
              </h2>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Abstract & Methodology
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {protocol.abstract}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Study Population & Recruitment
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {protocol.study_population}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Informed Consent Plan
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {protocol.informed_consent_summary}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Data Privacy & Security
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {protocol.data_protection_plan}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 px-4 py-3 text-xs text-slate-600">
              <strong className="text-slate-800">Funding Source:</strong>{" "}
              {protocol.funding_source || "Unfunded / Institutional"}
            </div>
          </div>

          {/* Committee Reviews List */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-brand-600" />
                <h2 className="text-base font-semibold text-slate-900">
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

          {/* Submit Review Form (for Reviewer / Chair / Admin) */}
          {canReview && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">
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
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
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
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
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
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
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
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Reviewer Comments & Action Items *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
                >
                  {submittingReview ? "Saving Review..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right Column: Chair Decision Panel & Audit Trail */}
        <div className="space-y-6">
          {canDecide && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldAlert className="h-4 w-4 text-brand-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  IRB Chair Decision
                </h2>
              </div>

              <textarea
                rows={2}
                value={decisionNote}
                onChange={(e) => setDecisionNote(e.target.value)}
                placeholder="Optional decision note for audit trail..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-brand-500 focus:outline-none"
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
                  className="rounded-lg border border-orange-300 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-800 hover:bg-orange-100 disabled:opacity-50"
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
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <History className="h-4 w-4 text-slate-600" />
              <h2 className="text-sm font-semibold text-slate-900">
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
