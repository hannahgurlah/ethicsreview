"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useEthics } from "@/components/EthicsProvider";

export default function LoginPage() {
  const router = useRouter();
  const { refreshData } = useEthics();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!configured) {
    return (
      <div className="px-6 py-12 sm:px-10">
        <div className="mx-auto max-w-md space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#15803d]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Main Landing Page
          </Link>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <ShieldCheck className="mx-auto h-10 w-10 text-[#15803d]" />
            <h1 className="mt-3 text-lg font-bold text-[#111827]">
              Supabase Not Configured Yet
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Add your Supabase URL and Anon Key to <code>.env.local</code> to
              enable authentication.
            </p>
            <Link
              href="/setup"
              className="mt-5 inline-block rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              View Setup Guide
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { data: authData, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (signInError) {
      setLoading(false);
      setError(signInError.message);
      return;
    }

    let destination = "/dashboard";
    if (authData.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();
      if (profile?.role === "researcher") {
        destination = "/researcher";
      }
    }

    setLoading(false);
    await refreshData();
    router.push(destination);
  };

  return (
    <div className="px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#15803d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Main Landing Page
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-white">
              <ShieldCheck className="h-6 w-6 text-[#22c55e]" />
            </div>
            <h1 className="mt-4 text-xl font-bold text-[#111827]">
              Sign In to UV IRB Portal
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              University of the Visayas Institutional Review Board
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Institutional Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@uv.edu.ph"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#15803d] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#15803d] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Sign In"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
            Accounts for researchers are provisioned using the primary
            researcher&apos;s email from the{" "}
            <Link
              href="/submit"
              className="font-semibold text-[#15803d] hover:underline"
            >
              Initial Research Form
            </Link>{" "}
            and notified via email upon submission.
          </p>
        </div>
      </div>
    </div>
  );
}
