import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Database, Rocket } from "lucide-react";

export default function SetupGuidePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-6 py-8 sm:px-10">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Supabase & Vercel Production Setup
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Follow these steps to connect your PostgreSQL database on Supabase
            and deploy this Next.js app to Vercel.
          </p>
        </div>

        <section className="space-y-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Database className="h-5 w-5 text-emerald-600" />
            <h2>1. Configure Supabase Database</h2>
          </div>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
            <li>
              Create a new project in{" "}
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand-600 underline"
              >
                Supabase Dashboard
              </a>
              .
            </li>
            <li>
              Open <strong>SQL Editor</strong> and run the entire{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                supabase/schema.sql
              </code>{" "}
              file from this repository. It creates{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                profiles
              </code>
              ,{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                protocols
              </code>
              ,{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                protocol_assignments
              </code>
              ,{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                reviews
              </code>
              ,{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                audit_logs
              </code>
              , and Row-Level Security (RLS) policies.
            </li>
            <li>
              Copy your <strong>Project URL</strong> and{" "}
              <strong>anon public key</strong> from{" "}
              <em>Project Settings → API</em> into{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                .env.local
              </code>
              :
              <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
                {`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co\nNEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}
              </pre>
            </li>
          </ol>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Rocket className="h-5 w-5 text-brand-600" />
            <h2>2. Deploy to Vercel</h2>
          </div>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
            <li>Push this folder to a GitHub, GitLab, or Bitbucket repository.</li>
            <li>
              Import the repository in{" "}
              <a
                href="https://vercel.com/new"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand-600 underline"
              >
                Vercel
              </a>{" "}
              (Next.js preset is detected automatically, and{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                vercel.json
              </code>{" "}
              is included).
            </li>
            <li>
              Add{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>{" "}
              under <strong>Settings → Environment Variables</strong>.
            </li>
            <li>
              Deploy! In Supabase <em>Authentication → URL Configuration</em>,
              add your Vercel production URL to <strong>Site URL</strong> and{" "}
              <strong>Redirect URLs</strong>.
            </li>
          </ol>
        </section>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            Once environment variables are set, Demo Mode automatically switches
            to live Supabase Auth & PostgreSQL queries.
          </span>
        </div>
      </div>
    </div>
  );
}
