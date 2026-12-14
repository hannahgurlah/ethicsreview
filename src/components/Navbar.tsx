"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  FilePlus2,
  LayoutDashboard,
  Settings,
  LogIn,
  LogOut,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { ROLE_LABELS } from "@/lib/constants";
import { UserRole } from "@/types/ethics";

export function Navbar() {
  const pathname = usePathname();
  const { isConfigured, userProfile, demoRole, setDemoRole, signOut } =
    useEthics();

  const navLinks = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/submit", label: "Submit Protocol", icon: FilePlus2 },
    { href: "/setup", label: "Supabase & Vercel Setup", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-slate-900">
                EthicsReview IRB
              </span>
              <span className="block text-[11px] text-slate-500">
                Research Ethics Portal
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {!isConfigured ? (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1">
              <span className="text-xs font-medium text-amber-800">
                Demo Role:
              </span>
              <select
                value={demoRole}
                onChange={(e) => setDemoRole(e.target.value as UserRole)}
                className="rounded border border-amber-300 bg-white px-2 py-0.5 text-xs font-medium text-slate-800 focus:outline-none"
                aria-label="Switch demo role"
              >
                <option value="researcher">Researcher (PI)</option>
                <option value="reviewer">Ethics Reviewer</option>
                <option value="chair">IRB Chair</option>
              </select>
            </div>
          ) : userProfile ? (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-900">
                  {userProfile.full_name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {ROLE_LABELS[userProfile.role]}
                </p>
              </div>
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
