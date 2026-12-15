"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, User } from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { ROLE_LABELS } from "@/lib/constants";

export default function UserProfilePage() {
  const { userProfile, isConfigured, updateOwnProfile } = useEthics();

  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("");
  const [institution, setInstitution] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (userProfile) {
      setFullName(userProfile.full_name || "");
      setDepartment(userProfile.department || "");
      setInstitution(
        userProfile.institution ||
          "University of the Visayas Institutional Review Board"
      );
    }
  }, [userProfile]);

  if (isConfigured && !userProfile) {
    return (
      <div className="mx-auto max-w-xl px-6 py-12 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <ShieldCheck className="mx-auto h-10 w-10 text-[#15803d]" />
          <h1 className="mt-3 text-lg font-bold text-[#111827]">
            Sign In Required
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Please sign in to view and manage your user profile.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            Go to Portal Login
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved("");
    setError("");
    const res = await updateOwnProfile({
      full_name: fullName.trim(),
      department: department.trim(),
      institution: institution.trim(),
    });
    setSaving(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setSaved("Profile updated successfully.");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-6 py-8 sm:px-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
          UV Institutional Review Board
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">
          User Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          View your portal role and update your account details.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-white">
            <User className="h-6 w-6 text-[#22c55e]" />
          </div>
          <div>
            <p className="text-base font-bold text-[#111827]">
              {userProfile?.full_name}
            </p>
            <p className="text-xs text-slate-500">
              {userProfile?.email} ·{" "}
              <span className="font-semibold text-[#15803d]">
                {userProfile ? ROLE_LABELS[userProfile.role] : ""}
              </span>
            </p>
          </div>
        </div>

        {saved && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            {saved}
          </div>
        )}
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              disabled
              value={userProfile?.email || ""}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              Department / College / Office
            </label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              Institution
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
