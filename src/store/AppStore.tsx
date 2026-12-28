import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createSeedState } from "./seed";
import type {
  AppState,
  Application,
  IconName,
  Job,
  Message,
  Role,
  SeekFilters,
  User,
  VerificationStatus,
} from "./types";
import { detectIdentity, identityMatches, uid } from "@/lib/utils";

const STORAGE_KEY = "swipehire:v1";

export interface SignInResult {
  ok: boolean;
  reason?: "invalid" | "no-account" | "wrong-password" | "ok";
  user?: User;
}

interface AppContextValue {
  state: AppState;
  currentUser: User | null;
  userById: (id: string) => User | null;
  jobById: (id: string) => Job | null;
  companyOf: (job: Job) => User | null;
  signIn: (identity: string, password: string) => SignInResult;
  signUp: (role: Role, identity: string, password: string) => { ok: boolean; user?: User };
  saveStep: (step: number, patch: Partial<User>) => void;
  updateProfile: (patch: Partial<User>) => void;
  logout: () => void;
  applyToJob: (jobId: string) => "already" | "draft" | "sent";
  skipJob: (jobId: string) => void;
  withdrawApplication: (applicationId: string) => void;
  finalizeDraft: (applicationId: string) => void;
  shortlist: (applicationId: string) => "shortlisted" | "draft";
  companyHire: (jobId: string, seekerId: string) => "shortlisted" | "draft";
  rejectCandidate: (applicationId: string) => void;
  postJob: (job: Omit<Job, "id" | "postedAt" | "companyId">) => Job;
  setVerification: (status: VerificationStatus) => void;
  sendMessage: (threadId: string, fromId: string, text: string) => void;
  setFilters: (patch: Partial<SeekFilters>) => void;
  clearPendingMatch: () => void;
  showToast: (text: string, icon?: IconName) => void;
  resetDemo: () => void;
  hideToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => ({ ...createSeedState(), hydrated: false }));
  const stateRef = useRef(state);
  stateRef.current = state;

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AppState;
          setState({ ...parsed, hydrated: true });
        } else {
          setState((s) => ({ ...s, hydrated: true }));
        }
      } catch {
        setState((s) => ({ ...s, hydrated: true }));
      }
    })();
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
    }, 250);
  }, [state]);

  const currentUser = state.session ? state.users[state.session.userId] ?? null : null;

  const userById = useCallback((id: string) => stateRef.current.users[id] ?? null, []);
  const jobById = useCallback((id: string) => stateRef.current.jobs.find((j) => j.id === id) ?? null, []);
  const companyOf = useCallback((job: Job) => stateRef.current.users[job.companyId] ?? null, []);

  const showToast = useCallback((text: string, icon?: IconName) => {
    const id = uid();
    setState((s) => ({ ...s, toast: { id, text, icon } }));
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setState((s) => (s.toast?.id === id ? { ...s, toast: null } : s));
    }, 2600);
  }, []);

  const hideToast = useCallback(() => {
    setState((s) => ({ ...s, toast: null }));
  }, []);

  const updateUser = useCallback((userId: string, updater: (u: User) => User) => {
    setState((s) => {
      const user = s.users[userId];
      if (!user) return s;
      return { ...s, users: { ...s.users, [userId]: updater(user) } };
    });
  }, []);

  const signIn = useCallback(
    (identityRaw: string, password: string): SignInResult => {
      const identity = detectIdentity(identityRaw);
      if (!identity) return { ok: false, reason: "invalid" };
      const all = Object.values(stateRef.current.users);
      const user = all.find((u) => identityMatches(u.identity, identity));
      if (!user) return { ok: false, reason: "no-account" };
      if (user.password !== password) return { ok: false, reason: "wrong-password" };
      setState((s) => ({ ...s, session: { userId: user.id }, toast: null }));
      return { ok: true, user };
    },
    [],
  );

  const signUp = useCallback(
    (role: Role, identityRaw: string, password: string) => {
      const identity = detectIdentity(identityRaw);
      if (!identity) return { ok: false };
      const user: User = {
        id: uid(),
        role,
        identity,
        password,
        createdAt: new Date().toISOString(),
        onboardingStep: 0,
        profileComplete: false,
        verification: "unverified",
        location: "Manchester",
        ...(role === "seeker"
          ? {
              seeker: { name: "", dob: "", experience: [], projects: [], skills: [], education: [], bio: "", headline: "" },
            }
          : {
              company: {
                name: "",
                incorporationDate: "",
                phone: "",
                email: "",
                location: "Manchester",
                ownerName: "",
                ownerTitle: "",
                website: "",
              },
            }),
      };
      setState((s) => ({
        ...s,
        users: { ...s.users, [user.id]: user },
        session: { userId: user.id },
        toast: null,
      }));
      return { ok: true, user };
    },
    [],
  );

  const saveStep = useCallback((step: number, patch: Partial<User>) => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me) return;
    updateUser(me.id, (u) => ({
      ...u,
      ...patch,
      onboardingStep: Math.max(step, u.onboardingStep),
      profileComplete: patch.profileComplete ?? u.profileComplete,
    }));
  }, [updateUser]);

  const updateProfile = useCallback((patch: Partial<User>) => {
    const s = stateRef.current;
    const user = s.session ? s.users[s.session.userId] ?? null : null;
    if (!user) return;
    updateUser(user.id, (u) => {
      const next: User = { ...u, ...patch };
      if (patch.seeker) next.seeker = { ...u.seeker!, ...patch.seeker };
      if (patch.company) next.company = { ...u.company!, ...patch.company };
      return next;
    });
  }, [updateUser]);

  const logout = useCallback(() => {
    setState((s) => ({ ...s, session: null, pendingMatch: null }));
  }, []);

  const applyToJob = useCallback((jobId: string): "already" | "draft" | "sent" => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me || me.role !== "seeker") return "already";
    const job = s.jobs.find((j) => j.id === jobId);
    if (!job) return "already";
    const existing = s.applications.find(
      (a) => a.jobId === jobId && a.seekerId === me.id,
    );
    if (existing) return "already";
    const verified = me.verification === "verified" || me.verification === "pending";
    const app: Application = {
      id: uid(),
      jobId,
      companyId: job.companyId,
      seekerId: me.id,
      status: verified ? "sent" : "draft",
      shortlistDraft: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, applications: [...s.applications, app] }));
    return verified ? "sent" : "draft";
  }, []);

  const skipJob = useCallback((jobId: string) => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me) return;
    setState((st) => ({ ...st }));
    void jobId;
  }, []);

  const withdrawApplication = useCallback((applicationId: string) => {
    setState((s) => ({
      ...s,
      applications: s.applications.filter((a) => a.id !== applicationId),
      threads: Object.fromEntries(Object.entries(s.threads).filter(([k]) => k !== applicationId)),
    }));
  }, []);

  const finalizeDraft = useCallback((applicationId: string) => {
    setState((s) => ({
      ...s,
      applications: s.applications.map((a) =>
        a.id === applicationId && a.status === "draft"
          ? { ...a, status: "sent" as const, updatedAt: new Date().toISOString() }
          : a,
      ),
    }));
  }, []);

  const shortlist = useCallback((applicationId: string): "shortlisted" | "draft" => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me || me.role !== "company") return "draft";
    const app = s.applications.find((a) => a.id === applicationId);
    if (!app) return "draft";
    if (app.status === "notSelected") return "draft";
    const verified = me.verification === "verified" || me.verification === "pending";
    if (!verified) {
      setState((s) => ({
        ...s,
        applications: s.applications.map((a) =>
          a.id === applicationId ? { ...a, shortlistDraft: true, updatedAt: new Date().toISOString() } : a,
        ),
      }));
      return "draft";
    }
    setState((s) => ({
      ...s,
      applications: s.applications.map((a) =>
        a.id === applicationId
          ? { ...a, status: "shortlisted" as const, shortlistDraft: false, updatedAt: new Date().toISOString() }
          : a,
      ),
      pendingMatch: applicationId,
    }));
    return "shortlisted";
  }, []);

  const rejectCandidate = useCallback((applicationId: string) => {
    setState((s) => ({
      ...s,
      applications: s.applications.map((a) =>
        a.id === applicationId && a.status !== "notSelected"
          ? { ...a, status: "notSelected" as const, shortlistDraft: false, updatedAt: new Date().toISOString() }
          : a,
      ),
    }));
  }, []);

  const companyHire = useCallback((jobId: string, seekerId: string): "shortlisted" | "draft" => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me || me.role !== "company") return "draft";
    const job = s.jobs.find((j) => j.id === jobId);
    if (!job) return "draft";
    const existing = s.applications.find((a) => a.jobId === jobId && a.seekerId === seekerId);
    const verified = me.verification === "verified" || me.verification === "pending";
    const now = new Date().toISOString();
    setState((s) => {
      let pending: string | null = null;
      const apps = existing
        ? s.applications.map((a) => {
            if (a.id === existing.id && a.status !== "notSelected") {
              if (verified) {
                if (!pending) pending = a.id;
                return { ...a, status: "shortlisted" as const, shortlistDraft: false, updatedAt: now };
              }
              return { ...a, shortlistDraft: true, updatedAt: now };
            }
            return a;
          })
        : [
            ...s.applications,
            {
              id: uid(),
              jobId,
              companyId: me.id,
              seekerId,
              status: verified ? ("shortlisted" as const) : ("sent" as const),
              shortlistDraft: !verified,
              createdAt: now,
              updatedAt: now,
            },
          ];
      if (!existing && verified) pending = apps[apps.length - 1].id;
      return { ...s, applications: apps, pendingMatch: pending ?? s.pendingMatch };
    });
    return verified ? "shortlisted" : "draft";
  }, []);

  const setVerification = useCallback((status: VerificationStatus) => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me) return;
    updateUser(me.id, (u) => ({ ...u, verification: status }));
    if (status === "verified") {
      setState((s) => {
        let pendingMatchId: string | null = null;
        let apps = s.applications.map((a) => {
          const mine = a.seekerId === me.id;
          const shortlistedByMe = a.companyId === me.id;
          if (mine && a.status === "draft") {
            return { ...a, status: "sent" as const, updatedAt: new Date().toISOString() };
          }
          if (shortlistedByMe && a.shortlistDraft) {
            if (!pendingMatchId) pendingMatchId = a.id;
            return { ...a, status: "shortlisted" as const, shortlistDraft: false, updatedAt: new Date().toISOString() };
          }
          return a;
        });
        return { ...s, applications: apps, pendingMatch: pendingMatchId ?? s.pendingMatch };
      });
    }
  }, [updateUser]);

  const postJob = useCallback((job: Omit<Job, "id" | "postedAt" | "companyId">) => {
    const s = stateRef.current;
    const me = s.session ? s.users[s.session.userId] ?? null : null;
    if (!me || me.role !== "company") throw new Error("no company");
    const created: Job = {
      ...job,
      id: uid(),
      companyId: me.id,
      postedAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, jobs: [created, ...s.jobs] }));
    return created;
  }, []);

  const sendMessage = useCallback((threadId: string, fromId: string, text: string) => {
    const msg: Message = {
      id: uid(),
      fromId,
      text,
      at: new Date().toISOString(),
    };
    setState((s) => ({
      ...s,
      threads: {
        ...s.threads,
        [threadId]: [...(s.threads[threadId] ?? []), msg],
      },
    }));
  }, []);

  const setFilters = useCallback((patch: Partial<SeekFilters>) => {
    setState((s) => ({ ...s, filters: { ...s.filters, ...patch } }));
  }, []);

  const clearPendingMatch = useCallback(() => {
    setState((s) => ({ ...s, pendingMatch: null }));
  }, []);

  const resetDemo = useCallback(() => {
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setState({ ...createSeedState(), hydrated: true });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      currentUser,
      userById,
      jobById,
      companyOf,
      signIn,
      signUp,
      saveStep,
      updateProfile,
      logout,
      applyToJob,
      skipJob,
      withdrawApplication,
      finalizeDraft,
      shortlist,
      companyHire,
      rejectCandidate,
      postJob,
      setVerification,
      sendMessage,
      setFilters,
      clearPendingMatch,
      showToast,
      resetDemo,
      hideToast,
    }),
    [
      state,
      currentUser,
      userById,
      jobById,
      companyOf,
      signIn,
      signUp,
      saveStep,
      updateProfile,
      logout,
      applyToJob,
      skipJob,
      withdrawApplication,
      finalizeDraft,
      shortlist,
      companyHire,
      rejectCandidate,
      postJob,
      setVerification,
      sendMessage,
      setFilters,
      clearPendingMatch,
      showToast,
      resetDemo,
      hideToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
