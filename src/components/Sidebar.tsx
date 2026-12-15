"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FileText,
  FilePlus2,
  ClipboardCheck,
  BarChart3,
  Settings,
  User,
  LogOut,
  LogIn,
  ChevronRight,
  ShieldCheck,
  Users,
  Menu,
  X,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import { ROLE_LABELS } from "@/lib/constants";
import { UserRole } from "@/types/ethics";

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    isConfigured,
    userProfile,
    demoRole,
    setDemoRole,
    signOut,
  } = useEthics();

  if (
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/submit" ||
    pathname === "/create-password"
  ) {
    return null;
  }

  const role = userProfile?.role ?? "researcher";

  const mainNav =
    role === "researcher"
      ? [
          {
            href: "/researcher",
            label: "Submitted Initial Form",
            icon: FilePlus2,
            hasArrow: true,
          },
          {
            href: "/researcher#forms-listing",
            label: "Listing of all Forms",
            icon: ClipboardCheck,
            hasArrow: true,
          },
        ]
      : role === "admin"
      ? [
          {
            href: "/dashboard",
            label: "Dashboard",
            icon: LayoutGrid,
            hasArrow: true,
          },
          {
            href: "/dashboard#protocols-table",
            label: "Researches Listing",
            icon: FileText,
            hasArrow: true,
          },
          {
            href: "/admin#users",
            label: "User Listing",
            icon: Users,
            hasArrow: true,
          },
          {
            href: "/setup",
            label: "Reports",
            icon: BarChart3,
            hasArrow: true,
          },
        ]
      : role === "accounting"
      ? [
          {
            href: "/dashboard",
            label: "Dashboard",
            icon: LayoutGrid,
            hasArrow: true,
          },
          {
            href: "/dashboard#protocols-table",
            label: "Researches Listing",
            icon: FileText,
            hasArrow: true,
          },
        ]
      : [
          // Reviewer, Checker, IRB Chair
          {
            href: "/dashboard",
            label: "Dashboard",
            icon: LayoutGrid,
            hasArrow: true,
          },
          {
            href: "/dashboard#protocols-table",
            label: "Researches Listing",
            icon: FileText,
            hasArrow: true,
          },
          {
            href: "/setup",
            label: "Reports",
            icon: BarChart3,
            hasArrow: true,
          },
        ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#111827] text-white">
      <div>
        {/* Brand Header */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-5 py-6"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#111827] shadow-md">
            <ShieldCheck className="h-6 w-6 text-[#15803d]" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-white">
              UV IRB Portal
            </span>
            <span className="block text-[11px] text-slate-300">
              {ROLE_LABELS[role]}
            </span>
          </div>
        </Link>

        {/* Main Navigation */}
        <nav className="mt-2 space-y-1 px-3">
          {mainNav.map(({ href, label, icon: Icon, hasArrow }) => {
            const baseHref = href.split("#")[0];
            const isActive =
              pathname === baseHref && !href.includes("#");

            return (
              <Link
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-slate-300 group-hover:text-white" />
                  {label}
                </span>
                {hasArrow && (
                  <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-white" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility & Auth */}
      <div className="space-y-3 px-3 pb-4 pt-6">
        <div className="space-y-1">
          {role === "admin" && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <Settings className="h-4 w-4 text-slate-300" />
              Admin Console
            </Link>
          )}

          <Link
            href="/profile"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            <User className="h-4 w-4 shrink-0 text-slate-300" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {userProfile ? userProfile.full_name : "Guest"}
              </p>
              <p className="truncate text-[11px] text-slate-300">
                {userProfile
                  ? `${ROLE_LABELS[userProfile.role]} · Profile`
                  : "Not signed in"}
              </p>
            </div>
          </Link>

          {!isConfigured && (
            <div className="px-3.5 py-1">
              <select
                value={demoRole}
                onChange={(e) => setDemoRole(e.target.value as UserRole)}
                aria-label="Switch demo role"
                className="w-full rounded bg-white/10 px-2 py-1 text-xs font-medium text-white focus:outline-none"
              >
                <option value="researcher" className="text-slate-900">
                  Role: Researcher / User
                </option>
                <option value="checker" className="text-slate-900">
                  Role: Checker
                </option>
                <option value="accounting" className="text-slate-900">
                  Role: Accounting
                </option>
                <option value="reviewer" className="text-slate-900">
                  Role: Reviewer
                </option>
                <option value="chair" className="text-slate-900">
                  Role: IRB Chair
                </option>
                <option value="admin" className="text-slate-900">
                  Role: Administrator
                </option>
              </select>
            </div>
          )}
        </div>

        {isConfigured && userProfile ? (
          <button
            onClick={signOut}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] shadow-sm transition hover:bg-slate-100"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        ) : (
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] shadow-sm transition hover:bg-slate-100"
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-[#111827] px-4 py-3 text-white lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111827]">
            <ShieldCheck className="h-4 w-4 text-[#15803d]" />
          </div>
          <span className="text-sm font-bold">UV IRB Portal</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-1.5 text-white hover:bg-white/10"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>
    </>
  );
}
