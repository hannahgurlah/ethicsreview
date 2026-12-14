"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { ReviewType, RiskLevel } from "@/types/ethics";

export default function SubmitProtocolPage() {
  const router = useRouter();
  const { submitProtocol, userProfile } = useEthics();

  const [title, setTitle] = useState("");
  const [piName, setPiName] = useState(userProfile?.full_name ?? "");
  const [piEmail, setPiEmail] = useState(userProfile?.email ?? "");
  const [department, setDepartment] = useState(
    userProfile?.department ?? "Public Health"
  );
  const [reviewType, setReviewType] = useState<ReviewType>("expedited");
  const [riskLevel, setRiskLevel] = useState<RiskLevel>("minimal");
  const [fundingSource, setFundingSource] = useState("Unfunded / Institutional");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [abstract, setAbstract] = useState("");
  const [studyPopulation, setStudyPopulation] = useState("");
  const [informedConsent, setInformedConsent] = useState("");
  const [dataProtection, setDataProtection] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const result = await submitProtocol({
      title,
      pi_name: piName,
      pi_email: piEmail,
      department,
      review_type: reviewType,
      risk_level: riskLevel,
      abstract,
      study_population: studyPopulation,
      informed_consent_summary: informedConsent,
      data_protection_plan: dataProtection,
      funding_source: fundingSource,
      start_date: startDate,
      end_date: endDate,
    });

    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.push(`/protocols/${result.id}`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-6 py-8 sm:px-10">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-xl font-bold text-slate-900">
          Submit New Research Ethics Protocol
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Complete all required IRB sections for ethical compliance evaluation.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-4">
            <h2 className="border-b border-slate-100 pb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              1. Protocol & Investigator Information
            </h2>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Study Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Community-Based Telehealth Adherence Study"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Principal Investigator (PI) *
                </label>
                <input
                  type="text"
                  required
                  value={piName}
                  onChange={(e) => setPiName(e.target.value)}
                  placeholder="Dr. Juan Dela Cruz"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  PI Email *
                </label>
                <input
                  type="email"
                  required
                  value={piEmail}
                  onChange={(e) => setPiEmail(e.target.value)}
                  placeholder="pi@university.edu"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Department *
                </label>
                <input
                  type="text"
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Review Category *
                </label>
                <select
                  value={reviewType}
                  onChange={(e) => setReviewType(e.target.value as ReviewType)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                >
                  <option value="exempt">Exempt</option>
                  <option value="expedited">Expedited</option>
                  <option value="full_board">Full Board</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Estimated Risk Level *
                </label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value as RiskLevel)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                >
                  <option value="minimal">Minimal Risk</option>
                  <option value="moderate">Moderate Risk</option>
                  <option value="high">High Risk</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Funding Source
                </label>
                <input
                  type="text"
                  value={fundingSource}
                  onChange={(e) => setFundingSource(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Proposed Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Proposed End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="border-b border-slate-100 pb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              2. Ethical & Methodological Safeguards
            </h2>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Study Abstract & Objectives *
              </label>
              <textarea
                required
                rows={3}
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
                placeholder="Summarize the research aims, methodology, and expected outcomes..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Study Population & Recruitment *
              </label>
              <textarea
                required
                rows={2}
                value={studyPopulation}
                onChange={(e) => setStudyPopulation(e.target.value)}
                placeholder="Describe target sample size, inclusion/exclusion criteria, and any vulnerable groups..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Informed Consent Process *
              </label>
              <textarea
                required
                rows={2}
                value={informedConsent}
                onChange={(e) => setInformedConsent(e.target.value)}
                placeholder="Explain how consent will be obtained, languages provided, and withdrawal rights..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Data Privacy & Confidentiality Plan *
              </label>
              <textarea
                required
                rows={2}
                value={dataProtection}
                onChange={(e) => setDataProtection(e.target.value)}
                placeholder="Detail anonymization/de-identification, encryption, access control, and retention..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <Link
              href="/"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Submitting..." : "Submit Protocol"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
