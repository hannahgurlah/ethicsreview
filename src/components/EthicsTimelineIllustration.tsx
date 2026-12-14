import React from "react";
import { ArrowRight } from "lucide-react";

interface StepNodeProps {
  label: React.ReactNode;
  duration?: string;
}

function FlowBox({ label, duration }: StepNodeProps) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex min-h-[54px] w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-center text-xs font-medium leading-snug text-[#111827] shadow-sm">
        {label}
      </div>
      {duration ? (
        <div className="w-full rounded-lg bg-[#15803d] px-2.5 py-1 text-center text-[11px] font-bold text-white shadow-sm">
          {duration}
        </div>
      ) : (
        <div className="h-[24px] w-full" aria-hidden="true" />
      )}
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="flex items-start justify-center pt-4 text-[#15803d]">
      <ArrowRight className="h-5 w-5 shrink-0 stroke-[2.5]" />
    </div>
  );
}

export function EthicsTimelineIllustration() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
          UV Ethics Review Timeline
        </p>
        <h2 className="mt-1 text-xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-2xl">
          Ethics Review Process: Pre-Data Collection
        </h2>
        <div className="mx-auto mt-3 h-1 w-48 rounded-full bg-[#111827]" />
      </div>

      {/* Horizontal Flowchart */}
      <div className="mt-8 overflow-x-auto pb-2">
        <div className="min-w-[860px]">
          <div className="grid grid-cols-[150px_28px_150px_28px_1fr] items-stretch gap-y-4">
            {/* Tall Column 1: Submission */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-1 items-center justify-center rounded-2xl border border-slate-300 bg-slate-50 p-4 text-center text-xs font-bold leading-relaxed text-[#111827] shadow-sm">
                Submission of
                <br />
                Ethics Review
                <br />
                Requirements*
              </div>
              <div className="rounded-lg bg-[#15803d] px-3 py-1.5 text-center text-xs font-bold text-white shadow-sm">
                0 day
              </div>
            </div>

            {/* Arrow between Col 1 and Col 2 */}
            <div className="flex items-center justify-center pb-8 text-[#15803d]">
              <ArrowRight className="h-6 w-6 stroke-[2.5]" />
            </div>

            {/* Tall Column 2: Initial Review */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-1 items-center justify-center rounded-2xl border border-slate-300 bg-slate-50 p-4 text-center text-xs font-bold leading-relaxed text-[#111827] shadow-sm">
                Initial Review
              </div>
              <div className="rounded-lg bg-[#15803d] px-3 py-1.5 text-center text-xs font-bold text-white shadow-sm">
                1–7 days
              </div>
            </div>

            {/* Branching Arrows Column */}
            <div className="grid grid-rows-4 gap-3 py-1">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-center pt-4 text-[#15803d]"
                >
                  <ArrowRight className="h-5 w-5 stroke-[2.5]" />
                </div>
              ))}
            </div>

            {/* 4 Parallel Decision Rows */}
            <div className="grid grid-rows-4 gap-3 py-1">
              {/* Row 1: Exemption */}
              <div className="grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-start gap-1">
                <FlowBox label="Decision: Exemption" />
                <FlowArrow />
                <FlowBox
                  label="Filing of Exemption Review Application Form"
                  duration="1–3 days"
                />
                <FlowArrow />
                <FlowBox
                  label={
                    <span>
                      Release of <strong>Exemption certificate¹</strong>
                    </span>
                  }
                  duration="5 days"
                />
                <div />
                <div />
              </div>

              {/* Row 2: Expedited */}
              <div className="grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-start gap-1">
                <FlowBox label="Decision: Expedited" />
                <FlowArrow />
                <FlowBox
                  label="Further review by IRB member/s"
                  duration="1–15 days"
                />
                <FlowArrow />
                <FlowBox
                  label="Revision and compliance period²"
                  duration="1–15 days"
                />
                <FlowArrow />
                <FlowBox
                  label={
                    <span>
                      Release of <strong>Notice to Proceed³</strong>
                    </span>
                  }
                  duration="1–8 days"
                />
              </div>

              {/* Row 3: Full Board */}
              <div className="grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-start gap-1">
                <FlowBox label="Decision: Full Board" />
                <FlowArrow />
                <FlowBox
                  label="Review by the IRB board (once a month)"
                  duration="1–30 days"
                />
                <FlowArrow />
                <FlowBox
                  label="Revision and compliance period²"
                  duration="1–20 days"
                />
                <FlowArrow />
                <FlowBox
                  label={
                    <span>
                      Release of <strong>Notice to Proceed⁴</strong>
                    </span>
                  }
                  duration="1–3 days"
                />
              </div>

              {/* Row 4: Violation / Rejection */}
              <div className="grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-start gap-1">
                <FlowBox label="Decision: Violation / Rejection" />
                <FlowArrow />
                <FlowBox
                  label="Release of Violation / Rejection letter"
                  duration="1–5 days"
                />
                <FlowArrow />
                <FlowBox label="Appeal period²" duration="1–15 days" />
                <FlowArrow />
                <FlowBox
                  label={<strong>Final Decision of the Board</strong>}
                  duration="1–3 days"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footnotes */}
      <div className="mt-5 grid grid-cols-1 gap-1.5 border-t border-slate-100 pt-4 text-[11px] text-slate-500 sm:grid-cols-2">
        <p>* Complete initial research details and Principal Investigator declaration.</p>
        <p>¹ Issued upon verification of exempt status and complete documentation.</p>
        <p>² Timeline depends on researcher turnaround for revisions or appeals.</p>
        <p>³,⁴ Official Notice to Proceed granted prior to participant recruitment.</p>
      </div>
    </div>
  );
}
