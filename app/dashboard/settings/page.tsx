"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageTransition, FadeIn } from "@/components/motion";
import { User, Building2, Shield, Link as LinkIcon, Key, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { useToast } from "@/lib/toast-context";
import { SettingsSkeleton } from "@/components/skeletons";
import type { Integration, ApiKey } from "@/types";

export default function SettingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [generatingKey, setGeneratingKey] = useState(false);
  const [connectingIntegration, setConnectingIntegration] = useState<string | null>(null);
  const [exportingData, setExportingData] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize profile fields from auth context
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
    }
  }, [user]);

  // Fetch integrations and API keys on mount
  useEffect(() => {
    async function fetchData() {
      try {
        const [integrationsRes, apiKeysRes] = await Promise.all([
          api.get<Integration[]>("/integrations"),
          api.get<ApiKey[]>("/user/api-key"),
        ]);
        setIntegrations(integrationsRes);
        setApiKeys(apiKeysRes);
      } catch {
        // Silently handle fetch errors — page still renders with auth data
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSaveProfile = useCallback(async () => {
    setSaving(true);
    setSaveSuccess(false);
    try {
      await api.patch("/user/profile", { firstName, lastName });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      toast("Profile updated successfully", "success");
    } catch {
      toast("Failed to save profile", "error");
    } finally {
      setSaving(false);
    }
  }, [firstName, lastName, toast]);

  const handleRegenerateKey = useCallback(async () => {
    setGeneratingKey(true);
    try {
      const newKey = await api.post<ApiKey>("/user/api-key");
      setApiKeys((prev) => [...prev, newKey]);
      toast("API key generated", "success");
    } catch {
      toast("Failed to generate API key", "error");
    } finally {
      setGeneratingKey(false);
    }
  }, [toast]);

  const handleRevokeKey = useCallback(
    async (id: string) => {
      try {
        await api.delete(`/user/api-key/${id}`);
        setApiKeys((prev) => prev.filter((k) => k.id !== id));
        toast("API key revoked", "success");
      } catch {
        toast("Failed to revoke API key", "error");
      }
    },
    [toast]
  );

  const handleConnectIntegration = useCallback(
    async (name: string) => {
      setConnectingIntegration(name);
      try {
        await api.post(`/integrations/${encodeURIComponent(name)}/connect`);
        setIntegrations((prev) =>
          prev.map((i) => (i.name === name ? { ...i, status: "connected" as const } : i))
        );
        toast(`${name} connected`, "success");
      } catch {
        toast(`Failed to connect ${name}`, "error");
      } finally {
        setConnectingIntegration(null);
      }
    },
    [toast]
  );

  const handleExportData = useCallback(async () => {
    setExportingData(true);
    try {
      await api.post("/user/export-data");
      toast("Data export requested — you'll receive it via email", "success");
    } catch {
      toast("Failed to request data export", "error");
    } finally {
      setExportingData(false);
    }
  }, [toast]);

  // Mask an API key for display
  const maskKey = (key: string) => {
    if (key.length <= 12) return key;
    return key.slice(0, 8) + "\u2022".repeat(16);
  };

  if (loading) {
    return (
      <PageTransition>
        <SettingsSkeleton />
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">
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
                  <Input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Last name</label>
                  <Input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <Input value={user?.email ?? ""} disabled className="rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Role</label>
                <div className="flex items-center gap-2">
                  <Badge variant="primary">
                    {user?.role
                      ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                      : "Unknown"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Assigned by your organisation admin
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  className="rounded-xl shadow-md shadow-primary/20"
                  onClick={handleSaveProfile}
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
                {saveSuccess && (
                  <span className="text-xs text-emerald-600 font-medium">
                    Profile updated successfully
                  </span>
                )}
              </div>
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
                  <p className="text-sm font-medium">
                    {user?.organisation?.name ?? "No organisation"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {user?.organisation?.type
                      ? user.organisation.type.charAt(0).toUpperCase() +
                        user.organisation.type.slice(1)
                      : "Unknown type"}
                  </p>
                </div>
                <Badge variant="secondary">{user?.organisation?.type ?? "unknown"}</Badge>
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
                <input type="checkbox" className="mt-1 rounded border-border accent-secondary" />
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
                  className="mt-1 rounded border-border accent-secondary"
                />
                <div>
                  <p className="text-sm font-medium">Audit trail logging</p>
                  <p className="text-xs text-muted-foreground">
                    Log every view and export for compliance and portfolio verification.
                  </p>
                </div>
              </label>
              <div className="pt-2">
                <Button
                  variant="destructive"
                  size="sm"
                  className="rounded-xl"
                  onClick={handleExportData}
                  disabled={exportingData}
                >
                  {exportingData ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Exporting...
                    </>
                  ) : (
                    "Request Data Export"
                  )}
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
              {integrations.length === 0 ? (
                <p className="text-sm text-muted-foreground py-2">No integrations available.</p>
              ) : (
                integrations.map((integration) => (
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
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl"
                        onClick={() => handleConnectIntegration(integration.name)}
                        disabled={connectingIntegration === integration.name}
                      >
                        {connectingIntegration === integration.name ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Connect"
                        )}
                      </Button>
                    )}
                  </div>
                ))
              )}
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
            <CardContent className="space-y-3">
              {apiKeys.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No API keys generated yet. Click below to create one.
                </p>
              ) : (
                apiKeys.map((apiKey) => (
                  <div key={apiKey.id} className="flex items-center gap-3">
                    <Input
                      value={maskKey(apiKey.key)}
                      disabled
                      className="rounded-xl bg-muted/60 border-0 font-mono"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-xl text-destructive hover:text-destructive"
                      onClick={() => handleRevokeKey(apiKey.id)}
                    >
                      Revoke
                    </Button>
                  </div>
                ))
              )}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  onClick={handleRegenerateKey}
                  disabled={generatingKey}
                >
                  {generatingKey ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Generating...
                    </>
                  ) : (
                    "Regenerate"
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Use this key for REST API access and Zapier/Make.com integrations.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
