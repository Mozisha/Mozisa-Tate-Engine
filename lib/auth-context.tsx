"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import type { User, AuthResponse } from "@/types";
import { api, setTokens, clearTokens } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (dto: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
    orgName: string;
    orgType: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  error: null,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  // On mount, check for existing token and fetch user
  useEffect(() => {
    async function init() {
      const token = typeof window !== "undefined" ? localStorage.getItem("te_access_token") : null;
      if (!token) return;

      try {
        const u = await api.get<User>("/users/me");
        setUser(u);
      } catch {
        clearTokens();
      }
    }

    init().finally(() => setLoading(false));
  }, []);

  // Route protection
  useEffect(() => {
    if (loading) return;
    const isAuthPage = pathname === "/login" || pathname === "/signup";
    const isDashboard = pathname.startsWith("/dashboard");

    if (!user && isDashboard) {
      router.replace("/login");
    }
    if (user && isAuthPage) {
      router.replace("/dashboard");
    }
  }, [user, loading, pathname, router]);

  const login = useCallback(
    async (email: string, password: string) => {
      setError(null);
      const res = await api.post<AuthResponse>("/auth/login", { email, password });
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      router.push("/dashboard");
    },
    [router]
  );

  const signup = useCallback(
    async (dto: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      role: string;
      orgName: string;
      orgType: string;
    }) => {
      setError(null);
      const res = await api.post<AuthResponse>("/auth/signup", dto);
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      router.push("/dashboard");
    },
    [router]
  );

  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
