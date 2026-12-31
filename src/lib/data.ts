import {
  DEFAULT_THEMES,
  isValidThemeTokens,
  type ThemePreset,
} from "@/config/themes";
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  type ArchitectureHighlight,
  type ProjectCategory,
  type ProjectData,
  type ProjectMetric,
  type ServiceData,
  type ServiceIconKey,
  type SiteSettingsData,
  type TestimonialData,
} from "@/data/defaults";
import { prisma } from "@/lib/prisma";

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function toProjectCategory(value: string): Exclude<ProjectCategory, "All"> {
  const allowed: Exclude<ProjectCategory, "All">[] = [
    "SaaS & Web Apps",
    "AI & Automation",
    "Developer Tools",
    "Mobile",
    "Cloud & Data",
  ];
  return allowed.includes(value as Exclude<ProjectCategory, "All">)
    ? (value as Exclude<ProjectCategory, "All">)
    : "SaaS & Web Apps";
}

function toHighlightPills(value: unknown): [string, string] {
  const arr = toStringArray(value);
  return [arr[0] ?? "Production Ready", arr[1] ?? "99.9% Uptime"];
}

function toMetrics(value: unknown): [ProjectMetric, ProjectMetric, ProjectMetric] {
  const fallback: ProjectMetric = { value: "99.9%", label: "Reliability", note: "Production SLA" };
  if (!Array.isArray(value)) return [fallback, fallback, fallback];
  const parsed = value
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item) => ({
      value: String(item.value ?? "—"),
      label: String(item.label ?? "Outcome"),
      note: String(item.note ?? ""),
    }));
  return [parsed[0] ?? fallback, parsed[1] ?? fallback, parsed[2] ?? fallback];
}

function toHighlights(value: unknown): ArchitectureHighlight[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item, idx) => ({
      index: String(item.index ?? String(idx + 1).padStart(2, "0")),
      title: String(item.title ?? ""),
      description: String(item.description ?? ""),
    }));
}

function toServiceIcon(value: string): ServiceIconKey {
  const allowed: ServiceIconKey[] = [
    "layers",
    "cpu",
    "smartphone",
    "cloud",
    "compass",
    "refresh",
  ];
  return allowed.includes(value as ServiceIconKey) ? (value as ServiceIconKey) : "layers";
}

export function mapPrismaProject(row: {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  primaryCategory: string;
  categories: unknown;
  year: string;
  timeline: string;
  client: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
  coverImage: string;
  highlightPills: unknown;
  metrics: unknown;
  techStack: unknown;
  deliverables: unknown;
  challenge: string;
  solution: string;
  architectureHighlights: unknown;
  liveUrl: string | null;
  githubUrl: string | null;
}): ProjectData {
  const cats = toStringArray(row.categories).map(toProjectCategory);
  const primaryCategory = toProjectCategory(row.primaryCategory);
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    summary: row.summary,
    primaryCategory,
    categories: cats.length > 0 ? cats : [primaryCategory],
    year: row.year,
    timeline: row.timeline,
    client: row.client,
    featured: row.featured,
    published: row.published,
    displayOrder: row.displayOrder,
    coverImage: row.coverImage,
    highlightPills: toHighlightPills(row.highlightPills),
    metrics: toMetrics(row.metrics),
    techStack: toStringArray(row.techStack),
    deliverables: toStringArray(row.deliverables),
    challenge: row.challenge,
    solution: row.solution,
    architectureHighlights: toHighlights(row.architectureHighlights),
    liveUrl: row.liveUrl,
    githubUrl: row.githubUrl,
  };
}

export async function getSiteBundle(): Promise<{
  settings: SiteSettingsData;
  themes: ThemePreset[];
  dbConnected: boolean;
}> {
  try {
    const [settingsRow, themeRows] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: 1 } }),
      prisma.themeConfig.findMany({
        where: { enabled: true },
        orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
      }),
    ]);

    const themes: ThemePreset[] = themeRows
      .filter((row) => isValidThemeTokens(row.tokens))
      .map((row) => ({
        slug: row.slug,
        name: row.name,
        description: row.description,
        mode: row.mode,
        tokens: row.tokens as unknown as ThemePreset["tokens"],
        isDefault: row.isDefault,
        enabled: row.enabled,
        displayOrder: row.displayOrder,
      }));

    const resolvedThemes = themes.length > 0 ? themes : DEFAULT_THEMES;
    const settings: SiteSettingsData = settingsRow
      ? {
          companyName: settingsRow.companyName,
          companySubtitle: settingsRow.companySubtitle,
          tagline: settingsRow.tagline,
          description: settingsRow.description,
          email: settingsRow.email,
          location: settingsRow.location,
          availability: settingsRow.availability,
          responseSla: settingsRow.responseSla,
          activeThemeSlug: resolvedThemes.some((t) => t.slug === settingsRow.activeThemeSlug)
            ? settingsRow.activeThemeSlug
            : resolvedThemes[0].slug,
          allowThemeSwitch: settingsRow.allowThemeSwitch,
        }
      : DEFAULT_SITE_SETTINGS;

    return { settings, themes: resolvedThemes, dbConnected: true };
  } catch (error) {
    console.warn("MySQL unavailable for getSiteBundle, using defaults:", error);
    return {
      settings: DEFAULT_SITE_SETTINGS,
      themes: DEFAULT_THEMES,
      dbConnected: false,
    };
  }
}

export async function getPublishedProjects(options?: {
  category?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<ProjectData[]> {
  let list: ProjectData[];
  try {
    const rows = await prisma.project.findMany({
      where: {
        published: true,
        ...(options?.featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    list = rows.map(mapPrismaProject);
  } catch (error) {
    console.warn("MySQL unavailable for getPublishedProjects, using defaults:", error);
    list = DEFAULT_PROJECTS.filter((p) =>
      options?.featuredOnly ? p.published && p.featured : p.published
    );
  }

  const category = options?.category?.trim();
  if (category && category !== "All") {
    list = list.filter(
      (project) =>
        project.primaryCategory === category ||
        project.categories.includes(category as Exclude<ProjectCategory, "All">)
    );
  }

  const query = options?.query?.trim().toLowerCase();
  if (query) {
    list = list.filter((project) => {
      const haystack = [
        project.title,
        project.tagline,
        project.summary,
        project.client,
        project.primaryCategory,
        ...project.categories,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  return list;
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  try {
    const row = await prisma.project.findUnique({ where: { slug } });
    if (!row || !row.published) return null;
    return mapPrismaProject(row);
  } catch (error) {
    console.warn("MySQL unavailable for getProjectBySlug, using defaults:", error);
    return DEFAULT_PROJECTS.find((p) => p.slug === slug && p.published) ?? null;
  }
}

export async function getRelatedProjects(slug: string, limit = 2): Promise<ProjectData[]> {
  const all = await getPublishedProjects();
  const current = all.find((p) => p.slug === slug);
  const others = all.filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, limit);
  return others
    .sort((a, b) => {
      const aOverlap = a.categories.filter((c) => current.categories.includes(c)).length;
      const bOverlap = b.categories.filter((c) => current.categories.includes(c)).length;
      return bOverlap - aOverlap;
    })
    .slice(0, limit);
}

export async function getActiveServices(): Promise<ServiceData[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { active: true },
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    });
    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      description: row.description,
      icon: toServiceIcon(row.icon),
      deliverables: toStringArray(row.deliverables),
      displayOrder: row.displayOrder,
      active: row.active,
    }));
  } catch (error) {
    console.warn("MySQL unavailable for getActiveServices, using defaults:", error);
    return DEFAULT_SERVICES;
  }
}

export async function getPublishedTestimonials(): Promise<TestimonialData[]> {
  try {
    const rows = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    });
    return rows.map((row) => ({
      id: row.id,
      author: row.author,
      role: row.role,
      company: row.company,
      quote: row.quote,
      outcome: row.outcome,
      displayOrder: row.displayOrder,
      published: row.published,
    }));
  } catch (error) {
    console.warn("MySQL unavailable for getPublishedTestimonials, using defaults:", error);
    return DEFAULT_TESTIMONIALS;
  }
}
