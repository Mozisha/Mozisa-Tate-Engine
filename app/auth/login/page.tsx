"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { FadeIn, PageTransition } from "@/components/motion";

export default function LoginPage() {
  const { login, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    login(email, password);
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#D8EAFE]">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
          Verifying session...
        </p>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center bg-[#D8EAFE] p-4 sm:p-6 relative overflow-hidden">
        {/* Background decorative dots */}
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

        <div className="w-full max-w-[440px] relative z-10">
          <Link href="/" className="flex items-center justify-center mb-8 sm:mb-10 group">
            <Image
              src="/mozishaweb.svg"
              alt="Mozisha Logo"
              width={140}
              height={140}
              className="sm:w-[160px] transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <FadeIn>
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl shadow-blue-900/10 border border-white/50">
              <div className="text-center mb-8 sm:mb-10">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Welcome back
                </h1>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 font-medium">
                  Continue your AI orchestration journey
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Password
                  </label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold"
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-bold">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-500 hover:text-slate-900 transition-colors">
                    <input
                      type="checkbox"
                      className="rounded border-slate-200 text-primary focus:ring-primary/20"
                    />
                    Remember me
                  </label>
                  <a href="#" className="text-primary hover:text-primary-hover transition-colors">
                    Forgot password?
                  </a>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full h-14 rounded-2xl font-black shadow-xl shadow-primary/20"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100" />
                </div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                  <span className="bg-white px-4 text-slate-400">or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-2xl border-slate-100 hover:bg-slate-50 font-bold text-slate-600 h-12"
                  onClick={() => login("demo@google.com", "demo")}
                >
                  Google
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-2xl border-slate-100 hover:bg-slate-50 font-bold text-slate-600 h-12"
                  onClick={() => login("demo@microsoft.com", "demo")}
                >
                  Microsoft
                </Button>
              </div>
            </div>
          </FadeIn>

          <p className="text-center text-sm font-bold text-slate-500 mt-10">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/signup"
              className="text-primary hover:text-primary-hover transition-colors"
            >
              Get Started
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
