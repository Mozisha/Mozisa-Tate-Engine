"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageTransition, FadeIn } from "@/components/motion";
import { User, Building2, Shield, Link as LinkIcon, Key } from "lucide-react";

export default function SettingsPage() {
  return (
    <PageTransition>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your account, organisation, and privacy preferences
          </p>
        </div>

        {/* Profile */}
        <FadeIn delay={0.1}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 p-2 shadow-lg">
                  <User className="h-5 w-5 text-white" />
                </span>
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">First name</label>
                  <Input defaultValue="Jane" className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Last name</label>
                  <Input defaultValue="Doe" className="rounded-xl" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <Input defaultValue="jane.doe@uwc.ac.za" disabled className="rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Role</label>
                <div className="flex items-center gap-2">
                  <Badge variant="primary">Student</Badge>
                  <span className="text-xs text-muted-foreground">
                    Assigned by your organisation admin
                  </span>
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                className="rounded-xl shadow-md shadow-primary/20"
              >
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Organisation */}
        <FadeIn delay={0.2}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2 shadow-lg">
                  <Building2 className="h-5 w-5 text-white" />
                </span>
                Organisation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/60 hover:bg-muted/70 transition-colors duration-200">
                <div>
                  <p className="text-sm font-medium">University of the Western Cape</p>
                  <p className="text-xs text-muted-foreground">University · 156 members</p>
                </div>
                <Badge variant="secondary">university</Badge>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Default Library Visibility
                </label>
                <select className="flex h-10 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
                  <option value="personal">Personal (only you)</option>
                  <option value="cohort">Cohort (your class/group)</option>
                  <option value="enterprise">Enterprise (whole org)</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Privacy */}
        <FadeIn delay={0.3}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-2 shadow-lg">
                  <Shield className="h-5 w-5 text-white" />
                </span>
                Privacy & Data
              </CardTitle>
              <CardDescription>Control how your data is used and shared</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 rounded border-border accent-[#7D21CD]" />
                <div>
                  <p className="text-sm font-medium">Enable Pan-African Commons contributions</p>
                  <p className="text-xs text-muted-foreground">
                    Allow one-click anonymised sharing of your constraints to the Commons. All data
                    is stripped of identifying information before submission.
                  </p>
                </div>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded border-border accent-[#7D21CD]"
                />
                <div>
                  <p className="text-sm font-medium">Audit trail logging</p>
                  <p className="text-xs text-muted-foreground">
                    Log every view and export for compliance and portfolio verification.
                  </p>
                </div>
              </label>
              <div className="pt-2">
                <Button variant="destructive" size="sm" className="rounded-xl">
                  Request Data Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Integrations */}
        <FadeIn delay={0.4}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 p-2 shadow-lg">
                  <LinkIcon className="h-5 w-5 text-white" />
                </span>
                Integrations
              </CardTitle>
              <CardDescription>Connect your AI tools and workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Claude Desktop (MCP)", status: "connected" },
                { name: "Cursor IDE (MCP)", status: "not connected" },
                { name: "Slack Bot", status: "not connected" },
                { name: "Chrome Extension", status: "not connected" },
                { name: "Canvas LMS", status: "not connected" },
              ].map((integration) => (
                <div
                  key={integration.name}
                  className="flex items-center justify-between p-3 rounded-xl border border-border/60 hover:border-primary/20 hover:bg-primary-50/30 transition-all duration-300"
                >
                  <span className="text-sm font-medium">{integration.name}</span>
                  {integration.status === "connected" ? (
                    <span className="rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-medium">
                      Connected
                    </span>
                  ) : (
                    <Button variant="outline" size="sm" className="rounded-xl">
                      Connect
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        {/* API Key */}
        <FadeIn delay={0.5}>
          <Card className="rounded-2xl border-0 shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 p-2 shadow-lg">
                  <Key className="h-5 w-5 text-white" />
                </span>
                API Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Input
                  value="te_live_••••••••••••••••"
                  disabled
                  className="rounded-xl bg-muted/60 border-0 font-mono"
                />
                <Button variant="outline" size="sm" className="rounded-xl">
                  Regenerate
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Use this key for REST API access and Zapier/Make.com integrations.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
