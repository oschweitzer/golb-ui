"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";

type AuthState = {
  /** Email of the logged-in user, or null when logged out. */
  email: string | null;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const value = useMemo(() => ({ email, login: setEmail, logout: () => setEmail(null) }), [email]);
  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthState {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return auth;
}
