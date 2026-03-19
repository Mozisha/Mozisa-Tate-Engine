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

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  role: z.enum(["student", "orchestrator", "mentor", "admin"]),
  orgName: z.string().min(1, "Organisation is required"),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signup, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: "student",
      orgName: "University of the Western Cape",
    },
  });

  async function onSubmit(data: SignupForm) {
    setServerError(null);
    try {
      await signup({
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        orgName: data.orgName,
        orgType: "university",
      });
      toast("Account created successfully!", "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Signup failed. Please try again.";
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

              {serverError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm font-bold text-red-600">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      First Name
                    </label>
                    <Input
                      placeholder="Amara"
                      {...register("firstName")}
                      className={`h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold ${errors.firstName ? "border-red-300 focus-visible:ring-red-200" : ""}`}
                    />
                    {errors.firstName && (
                      <p className="text-xs font-bold text-red-500 ml-1">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Last Name
                    </label>
                    <Input
                      placeholder="Nwosu"
                      {...register("lastName")}
                      className={`h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold ${errors.lastName ? "border-red-300 focus-visible:ring-red-200" : ""}`}
                    />
                    {errors.lastName && (
                      <p className="text-xs font-bold text-red-500 ml-1">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Organisation
                    </label>
                    <select
                      {...register("orgName")}
                      className="flex h-12 w-full rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer shadow-sm"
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
                      {...register("role")}
                      className="flex h-12 w-full rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer shadow-sm"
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
                    {...register("password")}
                    className={`h-12 rounded-xl bg-slate-50 border-slate-100 focus-visible:bg-white focus-visible:ring-primary/20 font-bold ${errors.password ? "border-red-300 focus-visible:ring-red-200" : ""}`}
                  />
                  {errors.password && (
                    <p className="text-xs font-bold text-red-500 ml-1">{errors.password.message}</p>
                  )}
                  <p className="text-[10px] text-slate-400 font-medium ml-1">
                    Min 8 characters, one uppercase letter, one number
                  </p>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full h-14 rounded-2xl font-black shadow-xl shadow-primary/20 mt-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </div>
          </FadeIn>

          <p className="text-center text-sm font-bold text-slate-500 mt-10">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:text-primary-hover transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
