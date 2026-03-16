import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Zap, BookOpen, Globe, BarChart3, Briefcase } from "lucide-react";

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
      "Complete data isolation per organisation. Row-level security, encryption, and Cape Town data sovereignty.",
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
      "Opt-in anonymised sharing to build a continent-wide constraint library. Full veto rights, Mozisha + GSMA governance.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex min-h-[88px] max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center">
            <div className="flex items-center justify-center">
              <Image src="/mozishaweb.svg" alt="Mozisha Logo" width={150} height={150} />
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark mb-6">
            <Zap className="h-4 w-4" />
            The infrastructure for human-led AI orchestration
          </div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Turn every AI rejection into a <span className="text-primary">reusable constraint</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            The Taste Engine captures your judgment when AI gets it wrong, encodes it as searchable
            constraints, and makes your expertise auditable, scalable, and sharable.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button variant="primary" size="lg">
                Start Building Your Taste Bar <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                View Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Judgment Loop */}
      <section className="py-16 px-6 bg-muted/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">The Mozisha Judgment Loop</h2>
          <p className="mt-2 text-muted-foreground">
            A systematic process that turns human oversight into institutional knowledge
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { step: "1", label: "Intent Statement" },
              { step: "2", label: "AI Execution" },
              { step: "3", label: "Decision Log" },
              { step: "4", label: "Output Critique" },
              { step: "5", label: "Supervised Review" },
              { step: "6", label: "Portfolio Evidence" },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white font-semibold text-lg">
                  {item.step}
                </div>
                <p className="mt-2 text-sm font-medium text-center">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Built for African AI Orchestration
            </h2>
            <p className="mt-2 text-muted-foreground">
              Every feature designed to make human judgment the competitive advantage
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-colors"
              >
                <div className="rounded-lg bg-primary-light p-2.5 w-fit">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-card-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-card-foreground/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary-dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to build your taste bar?
          </h2>
          <p className="mt-3 text-primary-light/80 text-lg">
            Join the UWC pilot and start turning your AI rejections into portfolio evidence.
          </p>
          <div className="mt-8">
            <Link href="/auth/signup">
              <Button variant="secondary" size="lg">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 bg-card/30">
        <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center justify-center">
              <Image src="/mozishaweb.svg" alt="Mozisha Logo" width={20} height={20} />
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-muted-foreground">
                &copy; 2026 Mozisha. All rights reserved.
              </p>
            </div>
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
