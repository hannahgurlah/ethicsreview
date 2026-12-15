"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  Info,
  ShieldCheck,
} from "lucide-react";
import { useEthics } from "@/components/EthicsProvider";
import {
  DEFAULT_COLLEGE_OFFICES,
  DURATION_OPTIONS,
  RESEARCHER_STATUS_OPTIONS,
  RESEARCH_TYPE_OPTIONS,
} from "@/lib/constants";
import {
  AdviserInfo,
  ResearchDuration,
  ResearcherEntry,
  ResearcherStatus,
  ReviewType,
  RiskLevel,
} from "@/types/ethics";

const emptyResearcher = (): ResearcherEntry => ({
  last_name: "",
  first_name: "",
  middle_name: "",
  college_office: "",
  address: "",
  mobile_number: "",
  email: "",
});

export default function InitialResearchFormPage() {
  const router = useRouter();
  const { submitProtocol, protocols, userProfile } = useEthics();

  // Autocomplete list from default colleges + existing protocol data
  const collegeSuggestions = useMemo(() => {
    const set = new Set<string>(DEFAULT_COLLEGE_OFFICES);
    protocols.forEach((p) => {
      if (p.department) set.add(p.department);
      p.researchers?.forEach((r) => {
        if (r.college_office) set.add(r.college_office);
      });
    });
    return Array.from(set).sort();
  }, [protocols]);

  // Core protocol fields
  const [reviewType, setReviewType] = useState<ReviewType>("expedited");
  const [researcherStatus, setResearcherStatus] = useState<ResearcherStatus>(
    "Undergraduate Research"
  );
  const [title, setTitle] = useState("");
  const [researchType, setResearchType] = useState<string>("Survey");
  const [researchTypeOther, setResearchTypeOther] = useState("");
  const [riskLevel] = useState<RiskLevel>("minimal");

  // Researchers (d)
  const [researchers, setResearchers] = useState<ResearcherEntry[]>([
    emptyResearcher(),
  ]);

  // Adviser (e)
  const [adviser, setAdviser] = useState<AdviserInfo>({
    last_name: "",
    first_name: "",
    middle_name: "",
    address: "",
    email: "",
    mobile_number: "",
  });

  // Schedule & Duration (f & g)
  const [startDate, setStartDate] = useState("");
  const [duration, setDuration] = useState<ResearchDuration>("3 - 6 months");
  const [durationExplanation, setDurationExplanation] = useState("");

  // Funding Source Section
  const [isFunded, setIsFunded] = useState<"yes" | "no">("no");
  const [funderName, setFunderName] = useState("");

  // Declaration Modal State
  const [showDeclarationModal, setShowDeclarationModal] = useState(false);
  const [signatureMode, setSignatureMode] = useState<"typed" | "image">(
    "typed"
  );
  const [signedName, setSignedName] = useState("");
  const [signatureImage, setSignatureImage] = useState<string>("");
  const [signatureFileName, setSignatureFileName] = useState<string>("");
  const [modalError, setModalError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const updateResearcher = (
    index: number,
    field: keyof ResearcherEntry,
    value: string
  ) => {
    setResearchers((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const addResearcher = () => {
    setResearchers((prev) => [...prev, emptyResearcher()]);
  };

  const removeResearcher = (index: number) => {
    if (researchers.length <= 1) return;
    setResearchers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleOpenDeclaration = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (researchType === "Others" && !researchTypeOther.trim()) {
      setError("Please specify the Research Type under Others.");
      return;
    }
    if (duration === "More than 1 year" && !durationExplanation.trim()) {
      setError(
        "Please provide an explanation for research duration exceeding 1 year."
      );
      return;
    }
    if (isFunded === "yes" && !funderName.trim()) {
      setError("Please encode the name of the funder / funding agency.");
      return;
    }

    const first = researchers[0];
    if (!signedName && first.first_name && first.last_name) {
      setSignedName(
        `${first.first_name} ${first.middle_name ? first.middle_name + " " : ""}${first.last_name}`
      );
    }

    setModalError("");
    setShowDeclarationModal(true);
  };

  const handleSignatureImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setModalError("Please upload a valid image file (PNG, JPG, WEBP).");
      return;
    }
    setModalError("");
    setSignatureFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSignatureImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmSubmit = async () => {
    setModalError("");
    if (signatureMode === "typed" && !signedName.trim()) {
      setModalError("Please enter your complete name to sign the declaration.");
      return;
    }
    if (signatureMode === "image" && !signatureImage) {
      setModalError("Please attach your signature image to confirm.");
      return;
    }

    setSubmitting(true);
    const primary = researchers[0];
    const piName = `${primary.last_name}, ${primary.first_name}${
      primary.middle_name ? ` ${primary.middle_name.charAt(0)}.` : ""
    }`;

    const result = await submitProtocol({
      title,
      pi_name: piName,
      pi_email: primary.email,
      department: primary.college_office || "General Research",
      review_type: reviewType,
      risk_level: riskLevel,
      researcher_status: researcherStatus,
      research_type: researchType,
      research_type_other:
        researchType === "Others" ? researchTypeOther.trim() : undefined,
      researchers,
      adviser,
      research_duration: duration,
      duration_explanation:
        duration === "More than 1 year"
          ? durationExplanation.trim()
          : undefined,
      declaration_signed_name:
        signatureMode === "typed"
          ? signedName.trim()
          : signedName.trim() || piName,
      declaration_signature_image:
        signatureMode === "image" ? signatureImage : undefined,
      declaration_signed_at: new Date().toISOString(),
      abstract: "",
      study_population: "",
      informed_consent_summary: "",
      data_protection_plan: "",
      funding_source:
        isFunded === "yes" ? funderName.trim() : "Unfunded / Not Applicable",
      start_date: startDate,
    });

    setSubmitting(false);

    if (result.error) {
      setModalError(result.error);
      return;
    }

    setShowDeclarationModal(false);
    setSubmittedId(result.id);
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      {/* Clean Top Bar matching Landing Page */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111827] text-white">
              <ShieldCheck className="h-5 w-5 text-[#15803d]" />
            </div>
            <span className="text-sm font-bold text-[#111827]">
              UV Institutional Review Board
            </span>
          </Link>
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

      <div className="mx-auto max-w-4xl space-y-6 px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#111827]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Main Page
          </Link>
        </div>

        <datalist id="college-offices">
          {collegeSuggestions.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wide text-[#15803d]">
            UV Institutional Review Board
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">
            Initial Research Form
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Complete all required sections below. You will be asked to sign the
            Principal Investigator Declaration upon submission.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleOpenDeclaration} className="mt-6 space-y-8">
            {/* Section 1: Initial Review & Basic Study Info */}
            <div className="space-y-4">
              <h2 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-[#111827]">
                Initial Review &amp; Study Classification
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Level of Initial Review *
                  </label>
                  <select
                    value={reviewType}
                    onChange={(e) =>
                      setReviewType(e.target.value as ReviewType)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  >
                    <option value="expedited">Expedited</option>
                    <option value="exempt">Exempted</option>
                    <option value="full_board">Full Board</option>
                    <option value="not_applicable">Not Applicable</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Researcher/s Status *
                  </label>
                  <select
                    value={researcherStatus}
                    onChange={(e) =>
                      setResearcherStatus(e.target.value as ResearcherStatus)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  >
                    {RESEARCHER_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Research Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter the complete title of your research study"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Research Type *
                </label>
                <select
                  value={researchType}
                  onChange={(e) => setResearchType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                >
                  {RESEARCH_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {researchType === "Others" && (
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Please specify Research Type *
                  </label>
                  <input
                    type="text"
                    required
                    value={researchTypeOther}
                    onChange={(e) => setResearchTypeOther(e.target.value)}
                    placeholder="Specify your research design/type"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Section 2: Researchers (d) */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                  Researcher/s Information
                </h2>
                <button
                  type="button"
                  onClick={addResearcher}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#111827] px-3 py-1 text-xs font-semibold text-[#111827] hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Researcher
                </button>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs text-green-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                <span>
                  If multiple researchers are listed, the{" "}
                  <strong>first researcher&apos;s email</strong> will be used as
                  the primary account holder.
                </span>
              </div>

              <div className="space-y-4">
                {researchers.map((researcher, idx) => (
                  <div
                    key={idx}
                    className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#111827]">
                        Researcher #{idx + 1}{" "}
                        {idx === 0 && (
                          <span className="ml-1.5 rounded bg-[#15803d]/15 px-2 py-0.5 text-[10px] font-semibold text-[#166534]">
                            Primary Account Holder
                          </span>
                        )}
                      </span>
                      {researchers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeResearcher(idx)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Lastname *
                        </label>
                        <input
                          type="text"
                          required
                          value={researcher.last_name}
                          onChange={(e) =>
                            updateResearcher(idx, "last_name", e.target.value)
                          }
                          placeholder="Dela Cruz"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Firstname *
                        </label>
                        <input
                          type="text"
                          required
                          value={researcher.first_name}
                          onChange={(e) =>
                            updateResearcher(idx, "first_name", e.target.value)
                          }
                          placeholder="Juan"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Middlename
                        </label>
                        <input
                          type="text"
                          value={researcher.middle_name}
                          onChange={(e) =>
                            updateResearcher(idx, "middle_name", e.target.value)
                          }
                          placeholder="Santos"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Researcher&apos;s College / Office *
                        </label>
                        <input
                          type="text"
                          required
                          list="college-offices"
                          value={researcher.college_office}
                          onChange={(e) =>
                            updateResearcher(
                              idx,
                              "college_office",
                              e.target.value
                            )
                          }
                          placeholder="Start typing to autocomplete..."
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Researcher&apos;s Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={researcher.address}
                          onChange={(e) =>
                            updateResearcher(idx, "address", e.target.value)
                          }
                          placeholder="Complete address"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Researcher&apos;s Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={researcher.mobile_number}
                          onChange={(e) =>
                            updateResearcher(
                              idx,
                              "mobile_number",
                              e.target.value
                            )
                          }
                          placeholder="09XXXXXXXXX"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Researcher&apos;s Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={researcher.email}
                          onChange={(e) =>
                            updateResearcher(idx, "email", e.target.value)
                          }
                          placeholder="researcher@uv.edu.ph"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Adviser (e) */}
            <div className="space-y-4">
              <h2 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-[#111827]">
                Adviser Information
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Lastname *
                  </label>
                  <input
                    type="text"
                    required
                    value={adviser.last_name}
                    onChange={(e) =>
                      setAdviser({ ...adviser, last_name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Firstname *
                  </label>
                  <input
                    type="text"
                    required
                    value={adviser.first_name}
                    onChange={(e) =>
                      setAdviser({ ...adviser, first_name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Middle Name
                  </label>
                  <input
                    type="text"
                    value={adviser.middle_name}
                    onChange={(e) =>
                      setAdviser({ ...adviser, middle_name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={adviser.address}
                    onChange={(e) =>
                      setAdviser({ ...adviser, address: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={adviser.email}
                    onChange={(e) =>
                      setAdviser({ ...adviser, email: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Adviser Mobile Number (if applicable)
                  </label>
                  <input
                    type="tel"
                    value={adviser.mobile_number}
                    onChange={(e) =>
                      setAdviser({ ...adviser, mobile_number: e.target.value })
                    }
                    placeholder="Optional"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Schedule & Duration (f & g) */}
            <div className="space-y-4">
              <h2 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-[#111827]">
                Timeline &amp; Duration
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Proposed Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Approximate Research Duration *
                  </label>
                  <select
                    value={duration}
                    onChange={(e) =>
                      setDuration(e.target.value as ResearchDuration)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  >
                    {DURATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {duration === "More than 1 year" && (
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Explanation for Duration Exceeding 1 Year *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={durationExplanation}
                    onChange={(e) => setDurationExplanation(e.target.value)}
                    placeholder="Explain why the study requires more than 1 year..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Section 5: Funding Source */}
            <div className="space-y-4">
              <h2 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-[#111827]">
                Funding Source
              </h2>

              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Is this study funded by an agency, company, or similar
                  institution? *
                </p>
                <div className="flex gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <input
                      type="radio"
                      name="is_funded"
                      value="yes"
                      checked={isFunded === "yes"}
                      onChange={() => setIsFunded("yes")}
                      className="accent-[#15803d]"
                    />
                    Yes
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <input
                      type="radio"
                      name="is_funded"
                      value="no"
                      checked={isFunded === "no"}
                      onChange={() => {
                        setIsFunded("no");
                        setFunderName("");
                      }}
                      className="accent-[#15803d]"
                    />
                    No
                  </label>
                </div>
              </div>

              {isFunded === "yes" && (
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Name of Funder / Funding Agency *
                  </label>
                  <input
                    type="text"
                    required
                    value={funderName}
                    onChange={(e) => setFunderName(e.target.value)}
                    placeholder="Encode the complete name of the funder or funding agency"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#111827] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
              <Link
                href="/"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#166534]"
              >
                <Send className="h-4 w-4" />
                Submit
              </button>
            </div>
          </form>
        </div>

        {/* UV IRB Declaration Modal */}
        {showDeclarationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#15803d]">
                    Principal Investigator Sign-Off
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#111827]">
                    Declaration To be Signed by the Principal Investigator:
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDeclarationModal(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close declaration modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
                I am aware of the ethical aspects of this research project. I
                undertake to commit and submit the &lsquo;Continuing Review
                Approval Form&rsquo; on an annual basis to the University of the
                Visayas Institutional Review Board (UV IRB). I will ensure that
                changes in approved research protocols are reported promptly and
                are not initiated without approval by the UV IRB, except when
                necessary to eliminate apparent immediate hazards to the
                participant. I will ensure that all adverse or unforeseen problems
                arising from the research project are reported in a timely
                fashion to the UV IRB. I will undertake to provide notification
                when the study is complete and if it fails to start or is
                abandoned.
              </div>

              {/* Signature Mode Selector */}
              <div className="mt-5 space-y-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSignatureMode("typed")}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      signatureMode === "typed"
                        ? "border-[#111827] bg-[#111827] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Type Complete Name
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignatureMode("image")}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      signatureMode === "image"
                        ? "border-[#111827] bg-[#111827] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Attach Signature Image
                  </button>
                </div>

                {signatureMode === "typed" ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Complete Name (Digital Signature) *
                    </label>
                    <input
                      type="text"
                      value={signedName}
                      onChange={(e) => setSignedName(e.target.value)}
                      placeholder="Firstname Middlename Lastname"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-slate-700">
                      Upload Signature Image (PNG, JPG, WEBP) *
                    </label>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center hover:border-[#111827]">
                      <Upload className="h-6 w-6 text-slate-400" />
                      <span className="mt-2 text-xs font-medium text-slate-700">
                        {signatureFileName || "Click to choose signature image"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSignatureImageUpload}
                        className="hidden"
                      />
                    </label>

                    {signatureImage && (
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="mb-1 text-[11px] font-medium text-slate-500">
                          Signature Preview:
                        </p>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={signatureImage}
                          alt="Principal Investigator Signature Preview"
                          className="max-h-24 object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}

                {modalError && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {modalError}
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowDeclarationModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleConfirmSubmit}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#166534] disabled:opacity-50"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting ? "Submitting..." : "Confirm"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Post-Submission Wait-for-Payment-Approval Prompt Modal */}
        {submittedId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-[#15803d]">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <h2 className="mt-4 text-center text-xl font-bold text-[#111827]">
                Initial Research Form Submitted
              </h2>

              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center text-sm leading-relaxed font-medium text-amber-950">
                Please wait for the approval for you to pay in order to continue
                submitting the other forms needed.
              </p>

              <p className="mt-3 text-center text-xs leading-relaxed text-slate-600">
                An email notification with a link to create your portal password
                has been sent to{" "}
                <strong className="text-slate-800">
                  {researchers[0]?.email || "your email"}
                </strong>
                . Once your password is set, you can access your individual
                Researcher page to track approval and submit the remaining forms.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                {userProfile ? (
                  <>
                    <button
                      type="button"
                      onClick={() => router.push(`/protocols/${submittedId}`)}
                      className="inline-flex items-center justify-center rounded-lg bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#166534]"
                    >
                      View Protocol Status
                    </button>
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Back to Main Page
                    </Link>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="inline-flex items-center justify-center rounded-lg bg-[#15803d] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#166534]"
                  >
                    Back to Landing Page
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
