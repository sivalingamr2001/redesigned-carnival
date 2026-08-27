import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { jwtDecode } from "jwt-decode";
import { authApi } from "@/api/endpoints";
import { tokenStore } from "@/api/tokenStore";
import { setUnauthorizedHandler } from "@/api/client";
import type { DecodedToken } from "@/types/models";

interface CurrentUser {
  userId: string;
  userName: string;
  role: string;
}

interface AuthContextValue {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  login: (userName: string, password: string) => Promise<void>;
  logout: (reason?: "manual" | "expired" | "idle") => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const IDLE_TIMEOUT_MINUTES = 15;

function decodeUser(token: string): CurrentUser | null {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    if (decoded.exp * 1000 < Date.now()) return null;
    return {
      userId: (decoded.sub as string) ?? "",
      userName: (decoded.unique_name as string) ?? "",
      role: (decoded.role as string) ?? "User",
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [logoutReason, setLogoutReason] = useState<"manual" | "expired" | "idle" | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const logout = (reason: "manual" | "expired" | "idle" = "manual") => {
    tokenStore.clear();
    setUser(null);
    setLogoutReason(reason);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => logout("expired"));
  }, []);

  const login = async (userName: string, password: string) => {
    const response = await authApi.login(userName, password);
    tokenStore.set(response.token);
    setUser(decodeUser(response.token));
    setLogoutReason(null);
  };

  useEffect(() => {
    if (!user) return;
    const resetTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => logout("idle"), IDLE_TIMEOUT_MINUTES * 60 * 1000);
    };
    const events: (keyof WindowEventMap)[] = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];
    events.forEach((e) => window.addEventListener(e, resetTimer, { passive: true }));
    resetTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.userId]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      {logoutReason && logoutReason !== "manual" && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-ink text-white text-sm px-4 py-2.5 rounded-lg shadow-lg z-[90]">
          {logoutReason === "idle" ? "You were signed out after 15 minutes of inactivity." : "Your session ended. Please sign in again."}
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
