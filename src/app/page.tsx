import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { EthicsTimelineIllustration } from "@/components/EthicsTimelineIllustration";

const COMMITTEE_MEMBERS = {
  chair: {
    role: "IRB Chairperson",
    name: "To Be Assigned",
    affiliation: "University of the Visayas",
  },
  officers: [
    {
      role: "Vice Chairperson",
      name: "To Be Assigned",
      affiliation: "Research & Graduate Studies",
    },
    {
      role: "IRB Secretary / Secretariat",
      name: "To Be Assigned",
      affiliation: "UV Research Ethics Office",
    },
  ],
  members: [
    {
      role: "Medical / Health Sciences Member",
      name: "To Be Assigned",
      affiliation: "College of Nursing & Allied Health",
    },
    {
      role: "Social & Behavioral Sciences Member",
      name: "To Be Assigned",
      affiliation: "College of Arts & Sciences",
    },
    {
      role: "Bioethics & Legal Representative",
      name: "To Be Assigned",
      affiliation: "Institutional Compliance",
    },
    {
      role: "Non-Scientific / Community Representative",
      name: "To Be Assigned",
      affiliation: "External Community Sector",
    },
  ],
};

export default function CommitteeLandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      {/* Clean Top Bar (No Sidebar) */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111827] text-white">
              <ShieldCheck className="h-5 w-5 text-[#15803d]" />
            </div>
            <span className="text-sm font-bold text-[#111827]">
              UV Institutional Review Board
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f2937]"
            >
              Portal Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white px-6 py-12 sm:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-[#166534]">
            <ShieldCheck className="h-3.5 w-3.5" />
            University of the Visayas Institutional Review Board (UV IRB)
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
            Safeguarding Ethical Integrity in Research
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            The Institutional Review Board (IRB) is an independent institutional
            body responsible for reviewing, approving, and monitoring research
            protocols to ensure rights, safety, dignity, and well-being are
            protected at every stage.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-green-700/25 transition hover:bg-[#166534]"
            >
              Click here to submit your research for us to Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* One-Page Overview Sections */}
      <div className="mx-auto max-w-6xl space-y-12 px-6 py-10 sm:px-10">
        {/* Core Mandate */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#15803d]">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#111827]">
              Participant Protection
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Evaluates informed consent processes, privacy safeguards, and
              equitable recruitment—especially for vulnerable populations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#15803d]">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#111827]">
              Independent Review
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Multidisciplinary reviewers assess risk-to-benefit ratios and
              methodological soundness before data collection begins.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#15803d]">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#111827]">
              Continuing Oversight
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Monitors annual continuing reviews, protocol amendments, adverse
              events, and final study completion reports.
            </p>
          </div>
        </section>

        {/* Institutional Review Board Organization Structure */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
              Governance &amp; Membership
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#111827]">
              Institutional Review Board Organization Structure
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Multidisciplinary board structure overseeing protocol review,
              scientific merit, bioethics, and community representation.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center">
            {/* Tier 1: Chairperson */}
            <div className="w-full max-w-xs rounded-xl border-2 border-[#15803d] bg-[#111827] p-4 text-center text-white shadow-md">
              <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#15803d] text-white">
                <UserCheck className="h-4 w-4" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-green-400">
                {COMMITTEE_MEMBERS.chair.role}
              </p>
              <p className="mt-1 text-sm font-bold">
                {COMMITTEE_MEMBERS.chair.name}
              </p>
              <p className="text-xs text-slate-300">
                {COMMITTEE_MEMBERS.chair.affiliation}
              </p>
            </div>

            {/* Vertical Connector */}
            <div className="h-6 w-0.5 bg-slate-300" />

            {/* Tier 2: Vice Chair & Secretary */}
            <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              {COMMITTEE_MEMBERS.officers.map((officer) => (
                <div
                  key={officer.role}
                  className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-center shadow-sm"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803d]">
                    {officer.role}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#111827]">
                    {officer.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {officer.affiliation}
                  </p>
                </div>
              ))}
            </div>

            {/* Vertical Connector */}
            <div className="h-6 w-0.5 bg-slate-300" />

            {/* Tier 3: Committee Members */}
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITTEE_MEMBERS.members.map((member) => (
                <div
                  key={member.role}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803d]">
                    {member.role}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#111827]">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {member.affiliation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ethics Review Timeline Illustration */}
        <section>
          <EthicsTimelineIllustration />
        </section>

        {/* Review Categories & Investigator Commitments */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
              Review Pathways
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#111827]">
              Levels of Initial Review
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="rounded-xl bg-slate-50 p-3.5">
                <strong className="text-[#111827]">Exempted Review:</strong>{" "}
                Minimal-risk studies such as anonymous educational surveys or
                publicly available non-identifiable data.
              </li>
              <li className="rounded-xl bg-slate-50 p-3.5">
                <strong className="text-[#111827]">Expedited Review:</strong>{" "}
                Research involving no more than minimal risk evaluated by the
                Chair or designated committee reviewers.
              </li>
              <li className="rounded-xl bg-slate-50 p-3.5">
                <strong className="text-[#111827]">Full Board Review:</strong>{" "}
                Studies involving greater than minimal risk, clinical trials, or
                vulnerable participant groups convened by the full committee.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
              Compliance Standards
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#111827]">
              Principal Investigator Responsibilities
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Submit the <strong>Continuing Review Approval Form</strong>{" "}
                  annually to the UV IRB for ongoing studies.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Obtain prior IRB approval before initiating any protocol
                  amendments, except to eliminate immediate participant hazards.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Report all adverse or unforeseen problems promptly to the
                  committee.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Notify the UV IRB when the study is completed, fails to
                  start, or is abandoned.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Bottom Action Callout */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#111827] p-7 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold">
              Ready to submit your research protocol?
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              Complete the initial research detail form with your team, adviser,
              and Principal Investigator declaration.
            </p>
          </div>
          <Link
            href="/submit"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#166534]"
          >
            Click here to submit your research for us to Review
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
