"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Database,
  ExternalLink,
  Inbox,
  Layers,
  Lock,
  LogOut,
  Moon,
  Palette,
  Plus,
  RefreshCw,
  Sun,
  Trash2,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useTheme } from "@/components/ThemeProvider";
import type { ThemePreset } from "@/config/themes";
import type { InquiryData, InquiryStatus, ProjectData, SiteSettingsData } from "@/data/defaults";

type AdminTab = "themes" | "inquiries" | "projects";

interface AdminOverviewResponse {
  settings: SiteSettingsData;
  themes: ThemePreset[];
  projects: ProjectData[];
  inquiries: InquiryData[];
}

export function AdminDashboardClient({ initialAuthenticated }: { initialAuthenticated: boolean }) {
  const router = useRouter();
  const { previewTheme, resetToDefault } = useTheme();
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("themes");
  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Add project form state
  const [showNewProject, setShowNewProject] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newCategory, setNewCategory] = useState("SaaS & Web Apps");
  const [newClient, setNewClient] = useState("");
  const [newTechStack, setNewTechStack] = useState("Next.js, TypeScript, MySQL");
  const [newLiveUrl, setNewLiveUrl] = useState("");

  const flashFeedback = (message: string) => {
    setErrorMsg(null);
    setFeedback(message);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/admin/overview", { cache: "no-store" });
      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!response.ok) {
        throw new Error("Failed to load overview");
      }
      const json = (await response.json()) as AdminOverviewResponse;
      setData(json);
    } catch {
      setErrorMsg("Could not load studio data from MySQL.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadOverview();
    }
  }, [authenticated, loadOverview]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        setAuthError(body.error ?? "Invalid password.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  const handleSetDefaultTheme = async (slug: string) => {
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeThemeSlug: slug }),
      });
      if (!response.ok) throw new Error();
      previewTheme(slug);
      flashFeedback(`Saved "${slug}" as the default theme.`);
      router.refresh();
      await loadOverview();
    } catch {
      setErrorMsg("Failed to update default theme in MySQL.");
    }
  };

  const handleToggleAllowSwitch = async (nextValue: boolean) => {
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allowThemeSwitch: nextValue }),
      });
      if (!response.ok) throw new Error();
      if (!nextValue) resetToDefault();
      flashFeedback(
        nextValue ? "Navbar theme switcher enabled." : "Navbar theme switcher hidden for visitors."
      );
      router.refresh();
      await loadOverview();
    } catch {
      setErrorMsg("Failed to update theme switcher setting.");
    }
  };

  const handleInquiryStatus = async (id: number, status: InquiryStatus) => {
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error();
      flashFeedback(`Inquiry #${id} marked as ${status}.`);
      await loadOverview();
    } catch {
      setErrorMsg("Unable to update inquiry status.");
    }
  };

  const handleToggleProject = async (
    projectId: number,
    patch: { published?: boolean; featured?: boolean }
  ) => {
    try {
      const response = await fetch(`/api/admin/projects/${projectId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!response.ok) throw new Error();
      flashFeedback("Project visibility updated.");
      await loadOverview();
    } catch {
      setErrorMsg("Failed to update project.");
    }
  };

  const handleDeleteProject = async (projectId: number, title: string) => {
    try {
      const response = await fetch(`/api/admin/projects/${projectId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error();
      setConfirmDeleteId(null);
      flashFeedback(`Removed "${title}".`);
      router.refresh();
      await loadOverview();
    } catch {
      setErrorMsg("Failed to delete project.");
    }
  };

  const handleCreateProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          tagline: newTagline,
          summary: newSummary,
          primaryCategory: newCategory,
          client: newClient || "Client Partner",
          techStack: newTechStack,
          liveUrl: newLiveUrl,
          published: true,
          featured: true,
        }),
      });
      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        setErrorMsg(body.error ?? "Failed to create project.");
        return;
      }
      setNewTitle("");
      setNewTagline("");
      setNewSummary("");
      setNewClient("");
      setNewLiveUrl("");
      setShowNewProject(false);
      flashFeedback("Created new showcase project in MySQL.");
      await loadOverview();
    } catch {
      setErrorMsg("Failed to create project.");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md py-16">
        <div className="rounded-2xl border border-hairline bg-surface p-8 shadow-xs">
          <div className="mb-5">
            <BrandMark variant="full" href="/admin" />
          </div>
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
            <Lock className="h-4 w-4" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">
            Studio Admin Control
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            Manage configured MySQL themes, review incoming project inquiries, and toggle showcase
            entries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-ink">
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                required
                className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
              />
            </div>

            {authError && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-cta-bg px-4 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Sign In"}
            </button>
          </form>

          <p className="mt-5 font-mono text-[11px] text-ink-muted">
            Configured via <span className="text-ink">ADMIN_PASSWORD</span> in{" "}
            <span className="text-ink">.env</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
            <Database className="h-3 w-3" aria-hidden="true" />
            Prisma · MySQL Connected
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
            Studio Admin & Theme Config
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadOverview()}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-accent-border bg-accent-soft px-4 py-3 text-sm font-medium text-accent"
        >
          {feedback}
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-500"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Admin sections">
        {(
          [
            { id: "themes", label: "Theme & Site Config", icon: Palette, count: data?.themes.length },
            { id: "inquiries", label: "Inquiries", icon: Inbox, count: data?.inquiries.length },
            { id: "projects", label: "Showcase Projects", icon: Layers, count: data?.projects.length },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-cta-bg text-cta-text"
                  : "border border-hairline bg-surface text-ink-secondary hover:border-hairline-hover hover:text-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
              {item.count !== undefined && (
                <span className="rounded-full bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!data && loading && (
        <div className="rounded-2xl border border-hairline bg-surface p-10 text-center text-sm text-ink-muted">
          Loading MySQL records...
        </div>
      )}

      {data && tab === "themes" && (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                Allow Visitor Theme Switching
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Controls whether the live preset picker appears in the public navbar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleToggleAllowSwitch(!data.settings.allowThemeSwitch)}
              className={`inline-flex h-9 items-center rounded-full px-4 font-mono text-xs font-medium transition-colors ${
                data.settings.allowThemeSwitch
                  ? "border border-accent-border bg-accent-soft text-accent"
                  : "border border-hairline bg-canvas text-ink-muted"
              }`}
            >
              {data.settings.allowThemeSwitch ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {data.themes.map((theme) => {
              const isCurrentDefault = data.settings.activeThemeSlug === theme.slug;
              return (
                <div
                  key={theme.slug}
                  className={`rounded-2xl border p-5 transition-colors ${
                    isCurrentDefault
                      ? "border-accent-border bg-accent-soft/40"
                      : "border-hairline bg-surface"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-ink">{theme.name}</h3>
                        <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] capitalize text-ink-muted">
                          {theme.mode === "light" ? (
                            <Sun className="h-2.5 w-2.5" aria-hidden="true" />
                          ) : (
                            <Moon className="h-2.5 w-2.5" aria-hidden="true" />
                          )}
                          {theme.mode}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {theme.description}
                      </p>
                    </div>
                    {isCurrentDefault && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cta-bg px-2.5 py-1 font-mono text-[10px] font-medium text-cta-text">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Default
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    {[
                      { label: "Canvas", color: theme.tokens.canvas },
                      { label: "Surface", color: theme.tokens.surface },
                      { label: "Border", color: theme.tokens.border },
                      { label: "Ink", color: theme.tokens.ink },
                      { label: "Accent", color: theme.tokens.accent },
                    ].map((swatch) => (
                      <div key={swatch.label} className="flex flex-col items-center gap-1">
                        <span
                          className="h-7 w-7 rounded-lg border border-hairline"
                          style={{ backgroundColor: swatch.color }}
                          title={`${swatch.label}: ${swatch.color}`}
                        />
                        <span className="font-mono text-[9px] text-ink-muted">{swatch.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => previewTheme(theme.slug)}
                      className="inline-flex h-8 items-center rounded-lg border border-hairline bg-canvas px-3 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                    >
                      Preview Live
                    </button>
                    {!isCurrentDefault && (
                      <button
                        type="button"
                        onClick={() => void handleSetDefaultTheme(theme.slug)}
                        className="inline-flex h-8 items-center rounded-lg bg-cta-bg px-3 text-xs font-medium text-cta-text transition-colors hover:bg-cta-hover"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {data && tab === "inquiries" && (
        <div className="space-y-4">
          {data.inquiries.length === 0 ? (
            <div className="rounded-2xl border border-hairline bg-surface p-12 text-center">
              <p className="text-sm font-medium text-ink">No inquiries submitted yet.</p>
              <p className="mt-1 text-xs text-ink-muted">
                Submissions from the contact form on <span className="font-mono">/</span> appear
                here automatically from MySQL.
              </p>
            </div>
          ) : (
            data.inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-hairline bg-surface p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        NVS-{String(inq.id).padStart(4, "0")}
                      </span>
                      <h3 className="font-display text-base font-bold text-ink">{inq.name}</h3>
                      {inq.company && (
                        <span className="text-xs text-ink-muted">· {inq.company}</span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                      <a href={`mailto:${inq.email}`} className="underline hover:text-ink">
                        {inq.email}
                      </a>
                      <span>·</span>
                      <span className="font-mono">{inq.budgetRange}</span>
                      <span>·</span>
                      <span className="font-mono text-ink-muted">
                        {new Date(inq.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(["NEW", "REVIEWED", "ARCHIVED"] as InquiryStatus[]).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => void handleInquiryStatus(inq.id, status)}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                          inq.status === status
                            ? "bg-cta-bg text-cta-text"
                            : "border border-hairline bg-canvas text-ink-muted hover:text-ink"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-3 rounded-xl border border-hairline bg-canvas p-3.5 text-sm leading-relaxed text-ink-secondary">
                  {inq.brief}
                </p>

                {inq.projectTypes.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {inq.projectTypes.map((type) => (
                      <span
                        key={type}
                        className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {data && tab === "projects" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-ink-secondary">
              Toggle visibility or add new showcase case studies stored in MySQL.
            </p>
            <button
              type="button"
              onClick={() => setShowNewProject((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cta-bg px-3.5 text-xs font-medium text-cta-text transition-colors hover:bg-cta-hover"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Project
            </button>
          </div>

          {showNewProject && (
            <form
              onSubmit={handleCreateProject}
              className="space-y-4 rounded-2xl border border-hairline bg-surface p-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Project title (e.g. Helio Cloud)"
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
                />
                <input
                  required
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  placeholder="Client name"
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
                />
                <input
                  required
                  value={newTagline}
                  onChange={(e) => setNewTagline(e.target.value)}
                  placeholder="One-line tagline"
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted sm:col-span-2"
                />
                <textarea
                  required
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Short case study summary..."
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted sm:col-span-2"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>SaaS & Web Apps</option>
                  <option>AI & Automation</option>
                  <option>Developer Tools</option>
                  <option>Mobile</option>
                  <option>Cloud & Data</option>
                </select>
                <input
                  value={newTechStack}
                  onChange={(e) => setNewTechStack(e.target.value)}
                  placeholder="Tech stack (comma-separated)"
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
                />
                <input
                  value={newLiveUrl}
                  onChange={(e) => setNewLiveUrl(e.target.value)}
                  placeholder="Live URL (optional)"
                  className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted sm:col-span-2"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="inline-flex h-9 items-center rounded-lg bg-cta-bg px-4 text-xs font-medium text-cta-text"
                >
                  Save Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewProject(false)}
                  className="inline-flex h-9 items-center rounded-lg border border-hairline bg-canvas px-4 text-xs font-medium text-ink-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
            <div className="divide-y divide-hairline">
              {data.projects.map((project) => (
                <div
                  key={project.slug}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 font-display text-sm font-bold text-ink hover:text-accent"
                      >
                        {project.title}
                        <ExternalLink className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                      </Link>
                      <span className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                        {project.primaryCategory}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-secondary">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.id !== undefined && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            void handleToggleProject(project.id!, { featured: !project.featured })
                          }
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium ${
                            project.featured
                              ? "border border-accent-border bg-accent-soft text-accent"
                              : "border border-hairline bg-canvas text-ink-muted"
                          }`}
                        >
                          {project.featured ? "Featured" : "Standard"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void handleToggleProject(project.id!, {
                              published: !project.published,
                            })
                          }
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium ${
                            project.published
                              ? "bg-cta-bg text-cta-text"
                              : "border border-hairline bg-canvas text-ink-muted"
                          }`}
                        >
                          {project.published ? "Published" : "Draft"}
                        </button>
                        {confirmDeleteId === project.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleDeleteProject(project.id!, project.title)}
                              className="rounded-md bg-red-600 px-2 py-1 font-mono text-[10px] font-medium text-white hover:bg-red-700"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-md border border-hairline bg-canvas px-2 py-1 font-mono text-[10px] font-medium text-ink-muted hover:text-ink"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(project.id!)}
                            aria-label={`Delete ${project.title}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink-muted transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
