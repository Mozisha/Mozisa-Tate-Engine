"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import type { User } from "@/types";

const MOCK_USER: User = {
  id: "mock-user-001",
  email: "",
  org_id: "org-uwc-001",
  role: "orchestrator",
  library_visibility: "personal",
  organisation: {
    id: "org-uwc-001",
    name: "University of the Western Cape",
    type: "university",
    created_at: "2026-01-15T00:00:00Z",
  },
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => void;
  signup: (email: string, password: string, name: string, role: string, org: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => {},
  signup: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem("te_mock_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;
    const isAuthPage = pathname.startsWith("/auth");
    const isDashboard = pathname.startsWith("/dashboard");

    if (!user && isDashboard) {
      router.replace("/auth/login");
    }
    if (user && isAuthPage) {
      router.replace("/dashboard");
    }
  }, [user, loading, pathname, router]);

  function login(email: string, _password: string) {
    const mockUser = { ...MOCK_USER, email };
    localStorage.setItem("te_mock_user", JSON.stringify(mockUser));
    setUser(mockUser);
    router.push("/dashboard");
  }

  function signup(email: string, _password: string, name: string, role: string, org: string) {
    const mockUser: User = {
      ...MOCK_USER,
      email,
      role: (role as User["role"]) || "student",
      organisation: {
        ...MOCK_USER.organisation!,
        name: org || "University of the Western Cape",
      },
    };
    localStorage.setItem("te_mock_user", JSON.stringify(mockUser));
    setUser(mockUser);
    router.push("/dashboard");
  }

  function logout() {
    localStorage.removeItem("te_mock_user");
    setUser(null);
    router.push("/auth/login");
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
