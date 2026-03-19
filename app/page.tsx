import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Shield,
  Zap,
  BookOpen,
  Globe,
  BarChart3,
  Briefcase,
  FileText,
  Cpu,
  CheckSquare,
  MessageSquare,
  Users,
  Award,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Zero-Friction Capture",
    description:
      "Log AI output rejections in one click from Claude, Gemini, Cursor, Slack, or any tool via MCP.",
  },
  {
    icon: BookOpen,
    title: "Constraint Library",
    description:
      "Every rejection becomes a reusable, searchable constraint rule. Vector-powered semantic search across your entire library.",
  },
  {
    icon: Shield,
    title: "Private by Default",
    description:
      "Complete data isolation per organisation. Row-level security, encryption, and  data sovereignty.",
  },
  {
    icon: Briefcase,
    title: "Proof-of-Work Portfolio",
    description:
      "Generate auditable portfolios showing your judgment growth. Credit-bearing for university modules with mentor sign-off.",
  },
  {
    icon: BarChart3,
    title: "Judgment Analytics",
    description:
      "Track rejection density, constraint reuse, quality scores, and cohort heat-maps for lecturers and admins.",
  },
  {
    icon: Globe,
    title: "Pan-African Commons",
    description:
      "Don't start from scratch. Opt-in to share your rules anonymously and get access to a continent-wide library of AI standards built by other top orchestrators.",
  },
];

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-[#D8EAFE] text-slate-900"
      style={{
        backgroundImage: 'url("/images/Mozisha-background.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-blue-200/50 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex min-h-[72px] md:min-h-[88px] max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
          <Link href="/" className="flex items-center">
            <div className="flex items-center justify-center">
              <Image
                src="/mozishaweb.svg"
                alt="Mozisha Logo"
                width={120}
                height={120}
                className="md:w-[150px]"
              />
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-700 hover:text-slate-900 hover:bg-white/50 font-semibold md:text-base"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="secondary">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 sm:pt-48 pb-20 sm:pb-32 px-4 sm:px-6 relative overflow-hidden">
        {/* Subtle Overlay to ensure text readability */}
        <div className="absolute inset-0 z-0 bg-white/30 backdrop-blur-[1px]" />

        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-semibold text-primary mb-6 sm:mb-8 border border-primary/20 backdrop-blur-md">
            <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            The infrastructure for human-led AI orchestration
          </div>
          <h1 className="text-3xl font-extrabold leading-[1.15] sm:text-5xl lg:text-7xl text-slate-900 tracking-tight">
            Turn every AI rejection into a{" "}
            <span className="text-secondary">reusable constraint</span>
          </h1>
          <p className="mx-auto mt-6 sm:mt-8 max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed font-medium">
            Capture AI mistakes. Encode your standards. Compress years of experience into verified
            expertise.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 px-8 text-base sm:text-lg shadow-xl shadow-secondary/25"
              >
                Start Building Your Taste Bar <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Judgment Loop */}
      <section className="mt-20 sm:mt-32 px-4 sm:px-6 relative overflow-hidden bg-[#fcfeff] py-16 sm:py-24">
        {/* Artistic Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-6 border border-primary/20 backdrop-blur-md">
            <Zap className="h-4 w-4 fill-primary/40" />
            The Engine
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-900">
            The Mozisha Judgment Loop
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-medium">
            Turn human judgment into verifiable experience. A six-step systematic pipeline that
            converts raw intuition into institutional knowledge.
          </p>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {[
              {
                step: "01",
                label: "Set Intent",
                desc: "Define clear parameters and goals before AI execution begins.",
                icon: FileText,
              },
              {
                step: "02",
                label: "AI Execution",
                desc: "Initial draft generated by models like Claude or Gemini.",
                icon: Cpu,
              },
              {
                step: "03",
                label: "Decision Log",
                desc: "Human orchestrator reviews and flags structural flaws.",
                icon: CheckSquare,
              },
              {
                step: "04",
                label: "Output Critique",
                desc: "Detailed breakdown of why the AI output was rejected.",
                icon: MessageSquare,
              },
              {
                step: "05",
                label: "Supervised Review",
                desc: "Senior mentor signs off on the critique quality.",
                icon: Users,
              },
              {
                step: "06",
                label: "Portfolio Evidence",
                desc: "The encoded constraint becomes a verified portfolio asset.",
                icon: Award,
              },
            ].map((item, index) => (
              <div key={item.step} className="group relative z-10 w-full">
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-[2rem] blur-lg opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative h-full bg-white/80 backdrop-blur-xl border border-blue-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-left">
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-4 bg-[#D8EAFE] rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <span className="text-6xl font-black text-slate-900/5 group-hover:text-primary/10 transition-colors duration-300 pointer-events-none select-none tracking-tighter">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#D8EAFE]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl text-slate-900">
              Built for African AI Orchestration
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-medium">
              Every feature designed to make human judgment the competitive advantage
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-blue-200/60 bg-white/80 p-6 sm:p-8 hover:border-primary/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
              >
                <div className="rounded-xl bg-primary/10 p-3 w-fit">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 text-lg sm:text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="mx-auto max-w-3xl text-center relative z-10">
          <h2 className="text-2xl font-bold sm:text-5xl tracking-tight leading-tight">
            Ready to build your <span className="text-primary">taste bar?</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-slate-300 font-medium">
            Join the next generation of AI orchestrators turning judgment into a hard asset.
          </p>

          <div className="mt-10">
            <Link href="/auth/signup">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 px-10 text-base sm:text-lg shadow-2xl shadow-primary/40"
              >
                Get Started Free <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-200/50 py-12 sm:py-16 px-4 sm:px-6 bg-white/40">
        <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="flex flex-col items-center md:items-start gap-4 sm:gap-6">
            <Link href="/" className="flex items-center">
              <Image
                src="/mozishaweb.svg"
                alt="Mozisha Logo"
                width={120}
                height={120}
                className="md:w-[140px]"
              />
            </Link>
            <div className="text-center md:text-left">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                &copy; 2026 Mozisha. All rights reserved.
              </p>
            </div>
          </div>
          <div className="flex gap-6 sm:gap-8 text-xs sm:text-sm font-semibold text-slate-600">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
