"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { FadeIn, PageTransition } from "@/components/motion";
import { useToast } from "@/lib/toast-context";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginForm) {
    setServerError(null);
    try {
      await login(data.email, data.password);
      toast("Welcome back!", "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed. Please try again.";
      setServerError(msg);
      toast(msg, "error");
    }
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

              {serverError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm font-bold text-red-600">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className={`h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold ${errors.email ? "border-red-300 focus-visible:ring-red-200" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-xs font-bold text-red-500 ml-1">{errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Password
                  </label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    {...register("password")}
                    className={`h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold ${errors.password ? "border-red-300 focus-visible:ring-red-200" : ""}`}
                  />
                  {errors.password && (
                    <p className="text-xs font-bold text-red-500 ml-1">{errors.password.message}</p>
                  )}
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
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </div>
          </FadeIn>

          <p className="text-center text-sm font-bold text-slate-500 mt-10">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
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
