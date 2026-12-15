"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  INITIAL_DEMO_AUDIT_LOGS,
  INITIAL_DEMO_PROTOCOLS,
  INITIAL_DEMO_REVIEWS,
} from "@/lib/demo-data";
import {
  AdviserInfo,
  AuditLog,
  EthicsReview,
  Profile,
  Protocol,
  ProtocolStatus,
  ResearchDuration,
  ResearcherEntry,
  ResearcherStatus,
  ReviewRecommendation,
  ReviewType,
  RiskLevel,
  UserRole,
} from "@/types/ethics";

export interface NewProtocolInput {
  title: string;
  pi_name: string;
  pi_email: string;
  department: string;
  review_type: ReviewType;
  risk_level: RiskLevel;
  researcher_status: ResearcherStatus;
  research_type: string;
  research_type_other?: string;
  researchers: ResearcherEntry[];
  adviser: AdviserInfo;
  research_duration: ResearchDuration;
  duration_explanation?: string;
  declaration_signed_name?: string;
  declaration_signature_image?: string;
  declaration_signed_at: string;
  abstract: string;
  study_population: string;
  informed_consent_summary: string;
  data_protection_plan: string;
  funding_source: string;
  start_date: string;
  end_date?: string;
}

export interface NewReviewInput {
  protocol_id: string;
  recommendation: ReviewRecommendation;
  ethical_considerations: string;
  risk_assessment: string;
  consent_adequacy: string;
  comments: string;
}

interface EthicsContextValue {
  isConfigured: boolean;
  loading: boolean;
  userProfile: Profile | null;
  demoRole: UserRole;
  setDemoRole: (role: UserRole) => void;
  protocols: Protocol[];
  profiles: Profile[];
  reviews: EthicsReview[];
  auditLogs: AuditLog[];
  refreshData: () => Promise<void>;
  submitProtocol: (
    input: NewProtocolInput
  ) => Promise<{ id: string; error?: string }>;
  submitReview: (input: NewReviewInput) => Promise<{ error?: string }>;
  updateProtocolStatus: (
    protocolId: string,
    status: ProtocolStatus,
    note?: string
  ) => Promise<{ error?: string }>;
  submitAdditionalForms: (
    protocolId: string,
    forms: {
      abstract: string;
      study_population: string;
      informed_consent_summary: string;
      data_protection_plan: string;
    }
  ) => Promise<{ error?: string }>;
  updateUserRole: (
    userId: string,
    role: UserRole
  ) => Promise<{ error?: string }>;
  updateOwnProfile: (updates: {
    full_name: string;
    department: string;
    institution: string;
  }) => Promise<{ error?: string }>;
  deleteProtocol: (protocolId: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const EthicsContext = createContext<EthicsContextValue | undefined>(undefined);

const DEMO_PROFILES: Record<UserRole, Profile> = {
  researcher: {
    id: "demo-user-1",
    full_name: "Dr. Elena Santos",
    email: "e.santos@uv.edu.ph",
    department: "College of Nursing",
    role: "researcher",
    created_at: "2026-01-01T00:00:00Z",
  },
  checker: {
    id: "demo-checker-1",
    full_name: "Ms. Patricia Reyes",
    email: "checker@uv.edu.ph",
    department: "UV IRB Secretariat",
    role: "checker",
    created_at: "2026-01-01T00:00:00Z",
  },
  accounting: {
    id: "demo-accounting-1",
    full_name: "Mr. Marco Navarro",
    email: "accounting@uv.edu.ph",
    department: "UV Accounting Office",
    role: "accounting",
    created_at: "2026-01-01T00:00:00Z",
  },
  reviewer: {
    id: "demo-reviewer-1",
    full_name: "Dr. Clarissa Mendoza",
    email: "c.mendoza@uv.edu.ph",
    department: "UV Institutional Review Board",
    role: "reviewer",
    created_at: "2026-01-01T00:00:00Z",
  },
  chair: {
    id: "demo-chair-1",
    full_name: "Dr. Ramon Villanueva",
    email: "r.villanueva@uv.edu.ph",
    department: "UV IRB Chair Office",
    role: "chair",
    created_at: "2026-01-01T00:00:00Z",
  },
  admin: {
    id: "demo-admin-1",
    full_name: "UV IRB Admin",
    email: "erc-admin@uv.edu.ph",
    department: "Research Ethics Office",
    role: "admin",
    created_at: "2026-01-01T00:00:00Z",
  },
};

export function EthicsProvider({ children }: { children: React.ReactNode }) {
  const configured = useMemo(() => isSupabaseConfigured(), []);
  const [loading, setLoading] = useState(true);
  const [demoRole, setDemoRole] = useState<UserRole>("chair");
  const [userProfile, setUserProfile] = useState<Profile | null>(null);
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [reviews, setReviews] = useState<EthicsReview[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const refreshData = useCallback(async () => {
    setLoading(true);
    if (!configured) {
      setUserProfile(DEMO_PROFILES[demoRole]);
      setProfiles((prev) =>
        prev.length > 0 ? prev : Object.values(DEMO_PROFILES)
      );
      setProtocols((prev) => (prev.length > 0 ? prev : INITIAL_DEMO_PROTOCOLS));
      setReviews((prev) => (prev.length > 0 ? prev : INITIAL_DEMO_REVIEWS));
      setAuditLogs((prev) => (prev.length > 0 ? prev : INITIAL_DEMO_AUDIT_LOGS));
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (profile) {
          setUserProfile(profile as Profile);
        } else {
          const fallbackProfile: Profile = {
            id: user.id,
            full_name:
              (user.user_metadata?.full_name as string) ||
              user.email?.split("@")[0] ||
              "Portal User",
            email: user.email ?? "",
            institution:
              "University of the Visayas Institutional Review Board",
            department: "General Research",
            role:
              (user.user_metadata?.role as UserRole) || "researcher",
            created_at: user.created_at ?? new Date().toISOString(),
          };
          setUserProfile(fallbackProfile);
        }
      } else {
        setUserProfile(null);
      }

      const [protoRes, profRes, revRes, logRes] = await Promise.all([
        supabase
          .from("protocols")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("reviews")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("audit_logs")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (protoRes.data) setProtocols(protoRes.data as Protocol[]);
      if (profRes.data) setProfiles(profRes.data as Profile[]);
      if (revRes.data) setReviews(revRes.data as EthicsReview[]);
      if (logRes.data) setAuditLogs(logRes.data as AuditLog[]);
    } catch (err) {
      console.error("Failed to fetch Supabase data:", err);
    } finally {
      setLoading(false);
    }
  }, [configured, demoRole]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    if (!configured) return;
    try {
      const supabase = createClient();
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event) => {
        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED" ||
          event === "PASSWORD_RECOVERY"
        ) {
          refreshData();
        }
      });
      return () => {
        subscription.unsubscribe();
      };
    } catch (err) {
      console.error("Auth listener setup error:", err);
    }
  }, [configured, refreshData]);

  useEffect(() => {
    if (!configured) {
      setUserProfile(DEMO_PROFILES[demoRole]);
    }
  }, [configured, demoRole]);

  const submitProtocol = async (input: NewProtocolInput) => {
    const code = `IRB-2026-${String(protocols.length + 1).padStart(3, "0")}`;

    if (!configured) {
      const id = `proto-${Date.now()}`;
      const now = new Date().toISOString();
      const newProtocol: Protocol = {
        id,
        protocol_code: code,
        ...input,
        principal_investigator_id: userProfile?.id ?? "demo-user-1",
        status: "pending_checker",
        start_date: input.start_date || null,
        end_date: input.end_date || null,
        created_at: now,
        updated_at: now,
      };
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        protocol_id: id,
        actor_id: userProfile?.id ?? null,
        actor_name: userProfile?.full_name ?? input.pi_name,
        action: "Initial Research Form Submitted",
        details: `Submitted for ${input.review_type.replace("_", " ")} review (${code}). Pending Checker approval to pay.`,
        created_at: now,
      };
      setProtocols((prev) => [newProtocol, ...prev]);
      setAuditLogs((prev) => [newLog, ...prev]);
      return { id };
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const payload = {
      protocol_code: code,
      principal_investigator_id: user?.id ?? null,
      ...input,
      start_date: input.start_date || null,
      end_date: input.end_date || null,
      actor_name: userProfile?.full_name ?? input.pi_name,
    };

    const { data: created, error } = await supabase.rpc(
      "submit_initial_protocol",
      { payload }
    );

    if (error || !created) {
      return {
        id: "",
        error: error?.message ?? "Failed to submit Initial Research Form.",
      };
    }

    const createdRow = created as Protocol;
    setProtocols((prev) => [createdRow, ...prev]);

    // Send email notification with password-creation link to primary researcher
    if (!user && input.pi_email) {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        email: input.pi_email,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${origin}/create-password?protocol=${createdRow.id}`,
          data: {
            full_name: input.pi_name,
            role: "researcher",
          },
        },
      });
      if (otpErr) {
        console.warn("Email notification / OTP warning:", otpErr.message);
      }
    }

    if (user) {
      await refreshData();
    }
    return { id: createdRow.id };
  };

  const submitReview = async (input: NewReviewInput) => {
    const reviewerName = userProfile?.full_name ?? "Committee Reviewer";

    if (!configured) {
      const now = new Date().toISOString();
      const newReview: EthicsReview = {
        id: `rev-${Date.now()}`,
        protocol_id: input.protocol_id,
        reviewer_id: userProfile?.id ?? null,
        reviewer_name: reviewerName,
        recommendation: input.recommendation,
        ethical_considerations: input.ethical_considerations,
        risk_assessment: input.risk_assessment,
        consent_adequacy: input.consent_adequacy,
        comments: input.comments,
        created_at: now,
      };
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        protocol_id: input.protocol_id,
        actor_id: userProfile?.id ?? null,
        actor_name: reviewerName,
        action: "Ethics Review Submitted",
        details: `Recommendation: ${input.recommendation.replace("_", " ")}`,
        created_at: now,
      };
      setReviews((prev) => [newReview, ...prev]);
      setAuditLogs((prev) => [newLog, ...prev]);
      return {};
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Please sign in to submit a review." };
    }

    const { error } = await supabase.from("reviews").insert({
      protocol_id: input.protocol_id,
      reviewer_id: user.id,
      reviewer_name: reviewerName,
      recommendation: input.recommendation,
      ethical_considerations: input.ethical_considerations,
      risk_assessment: input.risk_assessment,
      consent_adequacy: input.consent_adequacy,
      comments: input.comments,
    });

    if (error) {
      return { error: error.message };
    }

    await supabase.from("audit_logs").insert({
      protocol_id: input.protocol_id,
      actor_id: user.id,
      actor_name: reviewerName,
      action: "Ethics Review Submitted",
      details: `Recommendation: ${input.recommendation.replace("_", " ")}`,
    });

    await refreshData();
    return {};
  };

  const updateProtocolStatus = async (
    protocolId: string,
    status: ProtocolStatus,
    note?: string
  ) => {
    const actorName = userProfile?.full_name ?? "IRB Chair";

    if (!configured) {
      const now = new Date().toISOString();
      setProtocols((prev) =>
        prev.map((p) =>
          p.id === protocolId ? { ...p, status, updated_at: now } : p
        )
      );
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        protocol_id: protocolId,
        actor_id: userProfile?.id ?? null,
        actor_name: actorName,
        action: `Status Updated to ${status.replace("_", " ")}`,
        details: note || null,
        created_at: now,
      };
      setAuditLogs((prev) => [newLog, ...prev]);
      return {};
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Please sign in to update protocol status." };
    }

    const { error } = await supabase
      .from("protocols")
      .update({ status })
      .eq("id", protocolId);

    if (error) {
      return { error: error.message };
    }

    await supabase.from("audit_logs").insert({
      protocol_id: protocolId,
      actor_id: user.id,
      actor_name: actorName,
      action: `Status Updated to ${status.replace("_", " ")}`,
      details: note || null,
    });

    await refreshData();
    return {};
  };

  const submitAdditionalForms = async (
    protocolId: string,
    forms: {
      abstract: string;
      study_population: string;
      informed_consent_summary: string;
      data_protection_plan: string;
    }
  ) => {
    const actorName = userProfile?.full_name ?? "Researcher / User";

    if (!configured) {
      const now = new Date().toISOString();
      setProtocols((prev) =>
        prev.map((p) =>
          p.id === protocolId
            ? { ...p, ...forms, status: "under_review", updated_at: now }
            : p
        )
      );
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        protocol_id: protocolId,
        actor_id: userProfile?.id ?? null,
        actor_name: actorName,
        action: "Additional Required Forms Submitted",
        details: "Researcher submitted full protocol documents for IRB review.",
        created_at: now,
      };
      setAuditLogs((prev) => [newLog, ...prev]);
      return {};
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Please sign in to submit additional forms." };
    }

    const { error } = await supabase
      .from("protocols")
      .update({
        ...forms,
        status: "under_review",
      })
      .eq("id", protocolId);

    if (error) {
      return { error: error.message };
    }

    await supabase.from("audit_logs").insert({
      protocol_id: protocolId,
      actor_id: user.id,
      actor_name: actorName,
      action: "Additional Required Forms Submitted",
      details: "Researcher submitted full protocol documents for IRB review.",
    });

    await refreshData();
    return {};
  };

  const updateUserRole = async (userId: string, role: UserRole) => {
    if (!configured) {
      setProfiles((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role } : u))
      );
      return {};
    }

    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("id", userId);

    if (error) {
      return { error: error.message };
    }

    await refreshData();
    return {};
  };

  const deleteProtocol = async (protocolId: string) => {
    if (!configured) {
      setProtocols((prev) => prev.filter((p) => p.id !== protocolId));
      setReviews((prev) => prev.filter((r) => r.protocol_id !== protocolId));
      setAuditLogs((prev) => prev.filter((l) => l.protocol_id !== protocolId));
      return {};
    }

    const supabase = createClient();
    const { error } = await supabase
      .from("protocols")
      .delete()
      .eq("id", protocolId);

    if (error) {
      return { error: error.message };
    }

    await refreshData();
    return {};
  };

  const updateOwnProfile = async (updates: {
    full_name: string;
    department: string;
    institution: string;
  }) => {
    if (!configured) {
      setUserProfile((prev) => (prev ? { ...prev, ...updates } : prev));
      return {};
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Please sign in to update your profile." };
    }

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        email: user.email ?? userProfile?.email ?? "",
        role: userProfile?.role ?? "researcher",
        ...updates,
      });

    if (error) {
      return { error: error.message };
    }

    await refreshData();
    return {};
  };

  const signOut = async () => {
    if (!configured) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserProfile(null);
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  return (
    <EthicsContext.Provider
      value={{
        isConfigured: configured,
        loading,
        userProfile,
        demoRole,
        setDemoRole,
        protocols,
        profiles,
        reviews,
        auditLogs,
        refreshData,
        submitProtocol,
        submitReview,
        updateProtocolStatus,
        submitAdditionalForms,
        updateUserRole,
        updateOwnProfile,
        deleteProtocol,
        signOut,
      }}
    >
      {children}
    </EthicsContext.Provider>
  );
}

export function useEthics() {
  const ctx = useContext(EthicsContext);
  if (!ctx) {
    throw new Error("useEthics must be used within an EthicsProvider");
  }
  return ctx;
}
