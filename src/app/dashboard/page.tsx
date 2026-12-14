"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { StatusBadge } from "@/components/StatusBadge";
import {
  REVIEW_TYPE_LABELS,
  RISK_LEVEL_CONFIG,
  ROLE_LABELS,
  STATUS_CONFIG,
} from "@/lib/constants";
import { ProtocolStatus, ReviewType } from "@/types/ethics";

export default function DashboardPage() {
  const { isConfigured, loading, protocols, reviews, userProfile } =
    useEthics();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProtocolStatus | "all">(
    "all"
  );
  const [typeFilter, setTypeFilter] = useState<ReviewType | "all">("all");

  const stats = useMemo(() => {
    return {
      total: protocols.length,
      underReview: protocols.filter(
        (p) => p.status === "submitted" || p.status === "under_review"
      ).length,
      revisions: protocols.filter((p) => p.status === "revisions_required")
        .length,
      approved: protocols.filter((p) => p.status === "approved").length,
      reviewsCount: reviews.length,
    };
  }, [protocols, reviews]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return protocols.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.protocol_code.toLowerCase().includes(q) ||
        p.pi_name.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      const matchesType = typeFilter === "all" || p.review_type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [protocols, search, statusFilter, typeFilter]);

  const firstProtocolId = protocols[0]?.id ?? "proto-1";

  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      {/* Top White Hero Header + Live Summary Card */}
      <section className="border-b border-slate-200/80 bg-white px-6 py-8 sm:px-10 lg:py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-wide text-[#15803d]">
              {userProfile ? ROLE_LABELS[userProfile.role] : "IRB"} Dashboard
            </p>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Ethics Review Overview
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Manage research protocols, committee reviews, ethical compliance,
              and IRB approvals from one secure workspace.
            </p>

            {!isConfigured && (
              <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs text-green-900">
                <span className="font-semibold">Demo Mode Active</span>
                <span className="text-green-700">·</span>
                <Link
                  href="/setup"
                  className="font-semibold text-[#166534] underline hover:text-[#14532d]"
                >
                  Connect Supabase &amp; Deploy to Vercel
                </Link>
              </div>
            )}
          </div>

          {/* Floating Live Summary Card */}
          <div className="w-full max-w-sm rounded-2xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-200/60">
            <p className="text-xs font-bold text-[#15803d]">Live Summary</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <p className="text-2xl font-extrabold text-[#111827]">
                  {stats.total}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Protocols</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <p className="text-2xl font-extrabold text-[#111827]">
                  {stats.underReview}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Active Review</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <p className="text-2xl font-extrabold text-[#111827]">
                  {stats.revisions}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Revisions Req.</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <p className="text-2xl font-extrabold text-[#111827]">
                  {stats.approved}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Approved</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <p className="text-2xl font-extrabold text-[#111827]">
                  {stats.reviewsCount}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Reviews Filed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Soft-Blue Workspace */}
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-8 sm:px-10">
        {/* 2x2 Quick Action Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-bold text-[#15803d]">Protocols</p>
              <h2 className="mt-1.5 text-lg font-bold text-[#111827]">
                Protocol Records
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Browse submitted human-subjects studies, risk levels, and
                current IRB statuses.
              </p>
            </div>
            <div className="mt-5">
              <a
                href="#protocols-table"
                className="inline-flex items-center rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-green-700/20 transition hover:bg-[#166534]"
              >
                Open Protocols
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-bold text-[#15803d]">Submissions</p>
              <h2 className="mt-1.5 text-lg font-bold text-[#111827]">
                Initial Research Form
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Complete the initial research application with researcher team,
                adviser, timeline, and funding details.
              </p>
            </div>
            <div className="mt-5">
              <Link
                href="/submit"
                className="inline-flex items-center rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-green-700/20 transition hover:bg-[#166534]"
              >
                Open Initial Research Form
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-bold text-[#15803d]">Committee</p>
              <h2 className="mt-1.5 text-lg font-bold text-[#111827]">
                Ethical Reviews &amp; Decisions
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Evaluate risk-benefit ratios, submit reviewer feedback, and
                record board determinations.
              </p>
            </div>
            <div className="mt-5">
              <Link
                href={`/protocols/${firstProtocolId}`}
                className="inline-flex items-center rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-green-700/20 transition hover:bg-[#166534]"
              >
                Open Review Workspace
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-bold text-[#15803d]">Infrastructure</p>
              <h2 className="mt-1.5 text-lg font-bold text-[#111827]">
                Supabase &amp; Vercel Setup
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Configure PostgreSQL Row-Level Security on Supabase and deploy
                to Vercel production.
              </p>
            </div>
            <div className="mt-5">
              <Link
                href="/setup"
                className="inline-flex items-center rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-green-700/20 transition hover:bg-[#166534]"
              >
                View Setup Guide
              </Link>
            </div>
          </div>
        </div>

        {/* Protocols Listing Table */}
        <section id="protocols-table" className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by code, title, PI, or department..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-[#111827] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as ProtocolStatus | "all")
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#111827] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="under_review">Under Review</option>
                <option value="revisions_required">Revisions Required</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as ReviewType | "all")
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#111827] focus:outline-none"
              >
                <option value="all">All Review Types</option>
                <option value="expedited">Expedited</option>
                <option value="exempt">Exempted</option>
                <option value="full_board">Full Board</option>
                <option value="not_applicable">Not Applicable</option>
              </select>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
            {loading ? (
              <div className="p-12 text-center text-sm text-slate-500">
                Loading protocols...
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No protocols match your current filters.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Protocol</th>
                      <th className="px-5 py-3.5">Principal Investigator</th>
                      <th className="px-5 py-3.5">Review Type</th>
                      <th className="px-5 py-3.5">Risk</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((protocol) => {
                      const statusCfg = STATUS_CONFIG[protocol.status];
                      const riskCfg = RISK_LEVEL_CONFIG[protocol.risk_level];
                      return (
                        <tr
                          key={protocol.id}
                          className="transition hover:bg-slate-50/75"
                        >
                          <td className="px-5 py-4">
                            <div className="font-mono text-xs font-bold text-[#111827]">
                              {protocol.protocol_code}
                            </div>
                            <div className="mt-0.5 max-w-md font-medium text-slate-900">
                              {protocol.title}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="font-medium text-slate-800">
                              {protocol.pi_name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {protocol.department}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-slate-700">
                            {REVIEW_TYPE_LABELS[protocol.review_type]}
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge
                              label={riskCfg.label}
                              className={riskCfg.className}
                            />
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge
                              label={statusCfg.label}
                              className={statusCfg.className}
                            />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Link
                              href={`/protocols/${protocol.id}`}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#15803d] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#166534]"
                            >
                              Open
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
