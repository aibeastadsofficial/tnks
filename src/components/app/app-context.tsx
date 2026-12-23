"use client";

/**
 * HomeCarey — SPA application context.
 *
 * The whole product lives on the single `/` route: the marketing site and the
 * role-based dashboards are *views* swapped client-side, so navigating never
 * reloads the page (and never replays the construction preloader). Each view
 * refreshes only its own data — that is the "specific page refresh" behaviour.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Role, SessionUser, SlotReservedEvent } from "@/lib/auth-types";
import {
  fetchMe,
  loginRequest,
  logoutRequest,
  registerRequest,
} from "@/lib/client-api";
import { getBookingSocket } from "@/lib/socket";

export type AppView = "site" | "auth" | "customer" | "staff" | "admin";

const VIEW_STORAGE_KEY = "hc_view";

function isAppView(value: string | null): value is AppView {
  return value === "site" || value === "auth" || value === "customer" || value === "staff" || value === "admin";
}

/* SSR renders the site view; on the client the layout effect restores the
 * last view BEFORE first paint, so a refresh drops you back where you were
 * (only that view re-fetches its data — the rest of the site never reloads). */
const useRestoreView = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function dashboardViewFor(role: Role): Exclude<AppView, "site" | "auth"> {
  if (role === "ADMIN") return "admin";
  if (role === "STAFF") return "staff";
  return "customer";
}

export interface AuthOutcome {
  ok: boolean;
  user?: SessionUser;
  error?: string;
}

export interface ReservedPulse {
  n: number;
  event: SlotReservedEvent | null;
}

interface AppContextValue {
  user: SessionUser | null;
  userLoading: boolean;
  view: AppView;
  /** Switch view + scroll to top (no page reload — SPA navigation). */
  navigate: (view: AppView) => void;
  /** Jump to the dashboard matching the signed-in user's role. */
  goToDashboard: () => void;
  login: (email: string, password: string) => Promise<AuthOutcome>;
  register: (
    name: string,
    email: string,
    password: string,
    phone?: string,
  ) => Promise<AuthOutcome>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<SessionUser | null>;
  /** Increments every time any device books a slot (socket "slot:reserved"). */
  reservedPulse: ReservedPulse;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [userLoading, setUserLoading] = useState(true);
  const [view, setView] = useState<AppView>("site");
  const [reservedPulse, setReservedPulse] = useState<ReservedPulse>({
    n: 0,
    event: null,
  });

  /* ── Session bootstrap: hydrate the signed-in user on mount ── */
  const refreshUser = useCallback(async (): Promise<SessionUser | null> => {
    const result = await fetchMe();
    const next = result.ok ? (result.data.user ?? null) : null;
    setUser(next);
    setUserLoading(false);
    return next;
  }, []);

  /* ── View persistence: refresh returns to the SAME view ── */
  useRestoreView(() => {
    try {
      const saved = window.sessionStorage.getItem(VIEW_STORAGE_KEY);
      if (isAppView(saved) && saved !== "site") setView(saved);
    } catch {
      /* private mode — refresh simply lands on the site view */
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(VIEW_STORAGE_KEY, view);
    } catch {
      /* storage unavailable — navigation still works in-memory */
    }
  }, [view]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const result = await fetchMe();
      if (cancelled) return;
      const next = result.ok ? (result.data.user ?? null) : null;
      setUser(next);
      setUserLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /* ── SPA navigation: swap view, reset scroll — never a reload ── */
  const navigate = useCallback((next: AppView) => {
    setView(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const goToDashboard = useCallback(() => {
    setView((current) => {
      const target = user ? dashboardViewFor(user.role) : "auth";
      return current === target ? current : target;
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [user]);

  /* ── Auth actions ── */
  const login = useCallback(
    async (email: string, password: string): Promise<AuthOutcome> => {
      const result = await loginRequest(email.trim(), password);
      if (!result.ok || !result.data.user) {
        return {
          ok: false,
          error: result.data.error ?? "Invalid email or password.",
        };
      }
      setUser(result.data.user);
      setView(dashboardViewFor(result.data.user.role));
      window.scrollTo({ top: 0, behavior: "auto" });
      return { ok: true, user: result.data.user };
    },
    [],
  );

  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string,
      phone?: string,
    ): Promise<AuthOutcome> => {
      const result = await registerRequest(name.trim(), email.trim(), password, phone);
      if (!result.ok || !result.data.user) {
        return {
          ok: false,
          error: result.data.error ?? "Could not create your account.",
        };
      }
      setUser(result.data.user);
      setView("customer");
      window.scrollTo({ top: 0, behavior: "auto" });
      return { ok: true, user: result.data.user };
    },
    [],
  );

  const logout = useCallback(async () => {
    await logoutRequest();
    setUser(null);
    setView("site");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  /* ── Live booking socket → one pulse for every listener ──
   * The DB stays the source of truth; this only nudges views to refetch
   * and lets dashboards react to freshly reserved windows instantly.      */
  useEffect(() => {
    const socket = getBookingSocket();
    const onReserved = (event: SlotReservedEvent) => {
      setReservedPulse((pulse) => ({ n: pulse.n + 1, event }));
    };
    socket.on("slot:reserved", onReserved);
    return () => {
      socket.off("slot:reserved", onReserved);
    };
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      userLoading,
      view,
      navigate,
      goToDashboard,
      login,
      register,
      logout,
      refreshUser,
      reservedPulse,
    }),
    [
      user,
      userLoading,
      view,
      navigate,
      goToDashboard,
      login,
      register,
      logout,
      refreshUser,
      reservedPulse,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return context;
}
