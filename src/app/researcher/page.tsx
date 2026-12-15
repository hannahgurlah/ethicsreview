"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  FilePlus2,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { StatusBadge } from "@/components/StatusBadge";
import { REVIEW_TYPE_LABELS, STATUS_CONFIG } from "@/lib/constants";

export default function ResearcherPortalPage() {
  const { userProfile, protocols, isConfigured } = useEthics();

  const myProtocols = useMemo(() => {
    if (!isConfigured || !userProfile) return protocols;
    const email = userProfile.email.toLowerCase();
    return protocols.filter(
      (p) =>
        p.principal_investigator_id === userProfile.id ||
        p.pi_email.toLowerCase() === email
    );
  }, [protocols, userProfile, isConfigured]);

  const activeProtocol = myProtocols[0] ?? null;

  const isPaymentVerified =
    activeProtocol?.status === "payment_verified" ||
    activeProtocol?.status === "under_review" ||
    activeProtocol?.status === "revisions_required" ||
    activeProtocol?.status === "approved";

  const hasAdditionalForms = Boolean(
    activeProtocol?.abstract &&
      activeProtocol?.study_population &&
      activeProtocol?.informed_consent_summary &&
      activeProtocol?.data_protection_plan
  );

  const requiredForms = [
    {
      name: "Initial Research Form",
      description:
        "Researcher & adviser details, study classification, timeline, funding source, and signed PI declaration.",
      status: activeProtocol ? "Completed" : "Not Submitted",
      ready: true,
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
    {
      name: "Study Protocol & Methodology Form",
      description:
        "Detailed study abstract, objectives, research design, and methodological procedures.",
      status: hasAdditionalForms
        ? "Completed"
        : isPaymentVerified
        ? "Ready to Comply"
        : "Locked (Awaiting Payment Approval)",
      ready: isPaymentVerified,
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
    {
      name: "Study Population & Recruitment Plan",
      description:
        "Inclusion/exclusion criteria, sample size, and participant recruitment procedures.",
      status: hasAdditionalForms
        ? "Completed"
        : isPaymentVerified
        ? "Ready to Comply"
        : "Locked (Awaiting Payment Approval)",
      ready: isPaymentVerified,
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
    {
      name: "Informed Consent Form (ICF)",
      description:
        "Participant information sheet, voluntary consent process, and withdrawal assurances.",
      status: hasAdditionalForms
        ? "Completed"
        : isPaymentVerified
        ? "Ready to Comply"
        : "Locked (Awaiting Payment Approval)",
      ready: isPaymentVerified,
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
    {
      name: "Data Privacy & Confidentiality Plan",
      description:
        "Data anonymization, secure storage, retention period, and access controls.",
      status: hasAdditionalForms
        ? "Completed"
        : isPaymentVerified
        ? "Ready to Comply"
        : "Locked (Awaiting Payment Approval)",
      ready: isPaymentVerified,
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
    {
      name: "Continuing Review Approval Form",
      description:
        "Annual progress and ethical compliance report required after IRB approval.",
      status:
        activeProtocol?.status === "approved"
          ? "Active Requirement"
          : "Post-Approval Requirement",
      ready: activeProtocol?.status === "approved",
      href: activeProtocol ? `/protocols/${activeProtocol.id}` : "/submit",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-8 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
            UV Institutional Review Board — Researcher Portal
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">
            Welcome{userProfile ? `, ${userProfile.full_name}` : ""}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your submitted Initial Research Form and comply with all
            required IRB forms.
          </p>
        </div>
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
        >
          <FilePlus2 className="h-4 w-4" />
          New Initial Research Form
        </Link>
      </div>

      {/* Section 1: Submitted Initial Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <FileCheck2 className="h-4 w-4 text-[#15803d]" />
          <h2 className="text-base font-bold text-[#111827]">
            Submitted Initial Form
          </h2>
        </div>

        {myProtocols.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-6 text-center">
            <p className="text-sm text-slate-600">
              No Initial Research Form submitted under this account yet.
            </p>
            <Link
              href="/submit"
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#15803d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              Submit Initial Research Form
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myProtocols.map((proto) => {
              const statusCfg = STATUS_CONFIG[proto.status];
              return (
                <div
                  key={proto.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-xs font-bold text-[#111827] border border-slate-200">
                        {proto.protocol_code}
                      </span>
                      <StatusBadge
                        label={statusCfg.label}
                        className={statusCfg.className}
                      />
                      <span className="text-xs text-slate-500">
                        {REVIEW_TYPE_LABELS[proto.review_type]}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#111827]">
                      {proto.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Primary Account Holder: {proto.pi_email} · Submitted{" "}
                      {new Date(proto.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <Link
                    href={`/protocols/${proto.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f2937]"
                  >
                    Open Protocol &amp; Forms
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Listing of all Forms */}
      <section
        id="forms-listing"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ClipboardList className="h-4 w-4 text-[#15803d]" />
          <h2 className="text-base font-bold text-[#111827]">
            Listing of All Forms (Compliance Checklist)
          </h2>
        </div>

        <p className="text-xs text-slate-600">
          All forms below must be complied with to complete your IRB submission.
          Additional compliance forms unlock once Checker approves your initial
          submission for payment and Accounting verifies your payment.
        </p>

        <div className="divide-y divide-slate-100">
          {requiredForms.map((form) => (
            <div
              key={form.name}
              className="flex flex-wrap items-center justify-between gap-4 py-4"
            >
              <div className="max-w-2xl space-y-1">
                <div className="flex items-center gap-2">
                  {form.status === "Completed" ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : form.ready ? (
                    <Clock className="h-4 w-4 text-amber-600" />
                  ) : (
                    <Lock className="h-4 w-4 text-slate-400" />
                  )}
                  <h3 className="text-sm font-semibold text-[#111827]">
                    {form.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-600">{form.description}</p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    form.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : form.ready
                      ? "bg-amber-50 text-amber-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {form.status}
                </span>
                {form.ready && (
                  <Link
                    href={form.href}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-slate-50"
                  >
                    Open
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
