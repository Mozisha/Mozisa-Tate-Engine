"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { FadeIn, PageTransition } from "@/components/motion";

export default function SignupPage() {
  const { signup, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("student");
  const [org, setOrg] = useState("University of the Western Cape");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    signup(email, password, `${firstName} ${lastName}`, role, org);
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

        <div className="w-full max-w-[500px] relative z-10 py-8 sm:py-12">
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
                  Create account
                </h1>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      First Name
                    </label>
                    <Input
                      placeholder="Amara"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Last Name
                    </label>
                    <Input
                      placeholder="Nwosu"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      className="h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Organisation
                    </label>
                    <select
                      className="flex h-12 w-full rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer shadow-sm"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                    >
                      <option value="University of the Western Cape">UWC</option>
                      <option value="Mozisha">Mozisha</option>
                      <option value="GSMA">GSMA</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Your Role
                    </label>
                    <select
                      className="flex h-12 w-full rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer shadow-sm"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option value="student">Student</option>
                      <option value="orchestrator">AI Orchestrator</option>
                      <option value="mentor">Mentor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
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

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full h-14 rounded-2xl font-black shadow-xl shadow-primary/20 mt-4"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </div>
          </FadeIn>

          <p className="text-center text-sm font-bold text-slate-500 mt-10">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-primary hover:text-primary-hover transition-colors"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
