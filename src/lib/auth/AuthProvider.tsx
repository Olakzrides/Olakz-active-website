"use client";
import * as React from "react";
import { tokens, setSignedOutHandler } from "@/lib/api/client";
import * as authApi from "@/lib/api/auth";
import type { User } from "@/lib/api/auth";

interface AuthState {
  user: User | null;
  /** true until we know whether the rider is signed in */
  loading: boolean;
  /** Finish email-code sign-in (also creates the account for new customers). */
  signInWithCode: (email: string, otp: string) => Promise<User>;
  loginWithGoogle: (googleToken: string) => Promise<User>;
  /** Save a phone number (needed before booking; Google sign-ups may not have one). */
  savePhone: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setSignedOutHandler(() => setUser(null));
    if (!tokens.access && !tokens.refresh) {
      setLoading(false);
      return () => setSignedOutHandler(null);
    }
    authApi
      .getProfile()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
    return () => setSignedOutHandler(null);
  }, []);

  const value = React.useMemo<AuthState>(
    () => ({
      user,
      loading,
      signInWithCode: async (email, otp) => {
        const u = await authApi.verifyEmailCode(email, otp);
        setUser(u);
        return u;
      },
      loginWithGoogle: async (googleToken) => {
        const u = await authApi.loginWithGoogle(googleToken);
        setUser(u);
        return u;
      },
      savePhone: async (phone) => {
        await authApi.updatePhone(phone);
        // The backend stores +234… whatever format was typed; reload to show that.
        const u = await authApi.getProfile().catch(() => null);
        setUser((cur) => (u ?? (cur ? { ...cur, phone } : cur)));
      },
      logout: async () => {
        await authApi.logout();
        setUser(null);
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
