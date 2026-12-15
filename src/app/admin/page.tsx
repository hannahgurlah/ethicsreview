"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  History,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  Users,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { StatusBadge } from "@/components/StatusBadge";
import {
  REVIEW_TYPE_LABELS,
  ROLE_LABELS,
  STATUS_CONFIG,
} from "@/lib/constants";
import { ProtocolStatus, UserRole } from "@/types/ethics";

const ALL_ROLES: UserRole[] = [
  "researcher",
  "checker",
  "accounting",
  "reviewer",
  "chair",
  "admin",
];

const ALL_STATUSES: ProtocolStatus[] = [
  "pending_checker",
  "approved_for_payment",
  "payment_verified",
  "under_review",
  "revisions_required",
  "approved",
  "rejected",
  "submitted",
  "draft",
];

export default function AdminConsolePage() {
  const {
    userProfile,
    profiles,
    protocols,
    reviews,
    auditLogs,
    updateUserRole,
    updateProtocolStatus,
    deleteProtocol,
  } = useEthics();

  const [userSearch, setUserSearch] = useState("");
  const [protocolSearch, setProtocolSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const isAdmin = userProfile?.role === "admin";

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter(
      (u) =>
        u.full_name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.department ?? "").toLowerCase().includes(q)
    );
  }, [profiles, userSearch]);

  const filteredProtocols = useMemo(() => {
    const q = protocolSearch.trim().toLowerCase();
    if (!q) return protocols;
    return protocols.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.protocol_code.toLowerCase().includes(q) ||
        p.pi_name.toLowerCase().includes(q) ||
        p.pi_email.toLowerCase().includes(q)
    );
  }, [protocols, protocolSearch]);

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <ShieldCheck className="mx-auto h-10 w-10 text-[#15803d]" />
          <h1 className="mt-3 text-lg font-bold text-[#111827]">
            Administrator Access Required
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Only users with the <strong>Administrator</strong> role can access
            the full system management console.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-block rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleRoleChange = async (userId: string, nextRole: UserRole) => {
    setBusyId(userId);
    setFeedback("");
    setError("");
    const res = await updateUserRole(userId, nextRole);
    setBusyId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setFeedback(`Updated user role to ${ROLE_LABELS[nextRole]}.`);
  };

  const handleStatusChange = async (
    protocolId: string,
    nextStatus: ProtocolStatus
  ) => {
    setBusyId(protocolId);
    setFeedback("");
    setError("");
    const res = await updateProtocolStatus(
      protocolId,
      nextStatus,
      `Admin status override to ${STATUS_CONFIG[nextStatus].label}`
    );
    setBusyId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setFeedback(
      `Updated protocol status to ${STATUS_CONFIG[nextStatus].label}.`
    );
  };

  const handleDelete = async (protocolId: string, code: string) => {
    setBusyId(protocolId);
    setFeedback("");
    setError("");
    const res = await deleteProtocol(protocolId);
    setBusyId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setFeedback(`Deleted protocol ${code}.`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
            UV Institutional Review Board
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">
            Admin Management Console
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage all portal users, roles, protocols, statuses, and audit
            activity.
          </p>
        </div>
        <Link
          href="/submit"
          className="rounded-lg bg-[#15803d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
        >
          + New Initial Research Form
        </Link>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      {/* System Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Users
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#111827]">
            {profiles.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Protocols
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#111827]">
            {protocols.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Pending Checker / Payment
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#15803d]">
            {
              protocols.filter(
                (p) =>
                  p.status === "pending_checker" ||
                  p.status === "submitted" ||
                  p.status === "approved_for_payment"
              ).length
            }
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Submitted Reviews
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#111827]">
            {reviews.length}
          </p>
        </div>
      </div>

      {/* User & Role Management */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#15803d]" />
            <h2 className="text-base font-bold text-[#111827]">
              User &amp; Role Management
            </h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-3 text-xs focus:border-[#111827] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4">Name</th>
                <th className="py-2.5 pr-4">Email</th>
                <th className="py-2.5 pr-4">Department</th>
                <th className="py-2.5 pr-4">Current Role</th>
                <th className="py-2.5">Assign Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-semibold text-slate-900">
                    {user.full_name}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{user.email}</td>
                  <td className="py-3 pr-4 text-slate-600">
                    {user.department || "General"}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      <UserCog className="h-3 w-3 text-[#15803d]" />
                      {ROLE_LABELS[user.role]}
                    </span>
                  </td>
                  <td className="py-3">
                    <select
                      disabled={busyId === user.id}
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user.id, e.target.value as UserRole)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-[#111827] focus:outline-none disabled:opacity-50"
                    >
                      {ALL_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {ROLE_LABELS[r]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    No matching users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Protocol Management */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#15803d]" />
            <h2 className="text-base font-bold text-[#111827]">
              All Protocols &amp; Status Override
            </h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={protocolSearch}
              onChange={(e) => setProtocolSearch(e.target.value)}
              placeholder="Search protocols..."
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-3 text-xs focus:border-[#111827] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4">Code</th>
                <th className="py-2.5 pr-4">Title &amp; Researcher</th>
                <th className="py-2.5 pr-4">Review Type</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 pr-4">Override Status</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProtocols.map((proto) => {
                const statusCfg = STATUS_CONFIG[proto.status];
                return (
                  <tr key={proto.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono font-bold text-[#111827]">
                      {proto.protocol_code}
                    </td>
                    <td className="py-3 pr-4">
                      <Link
                        href={`/protocols/${proto.id}`}
                        className="font-semibold text-slate-900 hover:text-[#15803d] hover:underline"
                      >
                        {proto.title}
                      </Link>
                      <p className="text-[11px] text-slate-500">
                        {proto.pi_name} · {proto.pi_email}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      {REVIEW_TYPE_LABELS[proto.review_type]}
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge
                        label={statusCfg.label}
                        className={statusCfg.className}
                      />
                    </td>
                    <td className="py-3 pr-4">
                      <select
                        disabled={busyId === proto.id}
                        value={proto.status}
                        onChange={(e) =>
                          handleStatusChange(
                            proto.id,
                            e.target.value as ProtocolStatus
                          )
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-[#111827] focus:outline-none disabled:opacity-50"
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {STATUS_CONFIG[st].label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/protocols/${proto.id}`}
                          className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          Manage
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === proto.id}
                          onClick={() =>
                            handleDelete(proto.id, proto.protocol_code)
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProtocols.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    No matching protocols found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* System Audit Trail */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <History className="h-4 w-4 text-slate-600" />
          <h2 className="text-base font-bold text-[#111827]">
            Recent System Audit Logs
          </h2>
        </div>

        {auditLogs.length === 0 ? (
          <p className="text-xs text-slate-500">No audit activity yet.</p>
        ) : (
          <div className="space-y-2.5">
            {auditLogs.slice(0, 15).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-900">
                    {log.action}
                  </span>
                  {log.details && (
                    <span className="ml-2 text-slate-600">— {log.details}</span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500">
                  {log.actor_name} · {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
