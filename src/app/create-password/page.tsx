"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useEthics } from "@/components/EthicsProvider";

function CreatePasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const protocolId = searchParams.get("protocol");
  const { refreshData } = useEthics();
  const configured = isSupabaseConfigured();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionReady, setSessionReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      if (!configured) {
        setSessionReady(true);
        setCheckingSession(false);
        return;
      }

      const supabase = createClient();
      const code = searchParams.get("code");
      if (code) {
        await supabase.auth.exchangeCodeForSession(code);
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSessionReady(Boolean(session));
      setCheckingSession(false);
    };

    init();
  }, [configured, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!configured) {
      router.push(protocolId ? `/protocols/${protocolId}` : "/researcher");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const { error: updateErr } = await supabase.auth.updateUser({ password });
    setSaving(false);

    if (updateErr) {
      setError(updateErr.message);
      return;
    }

    await refreshData();
    router.push(protocolId ? `/protocols/${protocolId}` : "/researcher");
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7] px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-white">
            <KeyRound className="h-5 w-5 text-[#22c55e]" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#111827]">
            Create Your Portal Password
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            University of the Visayas Institutional Review Board (UV IRB)
          </p>
        </div>

        {checkingSession ? (
          <p className="mt-6 text-center text-sm text-slate-500">
            Verifying your email link...
          </p>
        ) : !sessionReady ? (
          <div className="mt-6 space-y-4 text-center">
            <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              Your verification link has expired or is invalid. Please sign in or
              request a new link from the login page.
            </p>
            <Link
              href="/login"
              className="inline-block rounded-lg bg-[#15803d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              Go to Portal Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700">
                New Password *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#15803d] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Confirm Password *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#15803d] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              {saving ? "Saving Password..." : "Save Password & Continue"}
            </button>

            <div className="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803d]" />
              <span>
                You will be redirected to your individual Researcher page.
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function CreatePasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f6f8f7] px-6 py-12 text-center text-sm text-slate-500">
          Loading...
        </div>
      }
    >
      <CreatePasswordContent />
    </Suspense>
  );
}
