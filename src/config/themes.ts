export type ThemeMode = "light" | "dark";

export interface ThemeTokens {
  canvas: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  borderHover: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentForeground: string;
  ctaBg: string;
  ctaHover: string;
  ctaText: string;
  gridDot: string;
  statusDot: string;
}

export interface ThemePreset {
  slug: string;
  name: string;
  description: string;
  mode: ThemeMode;
  tokens: ThemeTokens;
  isDefault: boolean;
  enabled?: boolean;
  displayOrder: number;
}

export const DEFAULT_THEME_SLUG = "editorial-light";

export const DEFAULT_THEMES: ThemePreset[] = [
  {
    slug: "editorial-light",
    name: "Editorial Light Studio",
    description: "Warm Swiss off-white canvas with crisp white cards and Cobalt Blue accents.",
    mode: "light",
    isDefault: true,
    enabled: true,
    displayOrder: 0,
    tokens: {
      canvas: "#FAFAFA",
      surface: "#FFFFFF",
      surfaceSubtle: "#F4F4F5",
      border: "#E4E4E7",
      borderHover: "#D4D4D8",
      ink: "#0A0A0A",
      inkSecondary: "#52525B",
      inkMuted: "#71717A",
      accent: "#2563EB",
      accentSoft: "#EFF6FF",
      accentBorder: "#BFDBFE",
      accentForeground: "#FFFFFF",
      ctaBg: "#0A0A0A",
      ctaHover: "#27272A",
      ctaText: "#FFFFFF",
      gridDot: "#D4D4D8",
      statusDot: "#10B981",
    },
  },
  {
    slug: "dark-precision",
    name: "Dark Precision Studio",
    description: "Deep obsidian canvas with elevated charcoal panels and Electric Sky accents.",
    mode: "dark",
    isDefault: false,
    enabled: true,
    displayOrder: 1,
    tokens: {
      canvas: "#09090B",
      surface: "#111114",
      surfaceSubtle: "#18181B",
      border: "#27272A",
      borderHover: "#3F3F46",
      ink: "#FAFAFA",
      inkSecondary: "#A1A1AA",
      inkMuted: "#71717A",
      accent: "#38BDF8",
      accentSoft: "#082F49",
      accentBorder: "#0369A1",
      accentForeground: "#09090B",
      ctaBg: "#FAFAFA",
      ctaHover: "#E4E4E7",
      ctaText: "#09090B",
      gridDot: "#27272A",
      statusDot: "#10B981",
    },
  },
  {
    slug: "emerald-light",
    name: "Emerald Light",
    description: "Airy neutral studio palette paired with crisp forest Emerald engineering accents.",
    mode: "light",
    isDefault: false,
    enabled: true,
    displayOrder: 2,
    tokens: {
      canvas: "#F9FAF9",
      surface: "#FFFFFF",
      surfaceSubtle: "#F1F5F3",
      border: "#E2E8E5",
      borderHover: "#CBD5D0",
      ink: "#09110E",
      inkSecondary: "#43534C",
      inkMuted: "#687871",
      accent: "#059669",
      accentSoft: "#ECFDF5",
      accentBorder: "#A7F3D0",
      accentForeground: "#FFFFFF",
      ctaBg: "#09110E",
      ctaHover: "#1C2924",
      ctaText: "#FFFFFF",
      gridDot: "#CBD5D0",
      statusDot: "#10B981",
    },
  },
  {
    slug: "midnight-indigo",
    name: "Midnight Indigo",
    description: "Deep slate navy surfaces illuminated by refined Indigo highlights.",
    mode: "dark",
    isDefault: false,
    enabled: true,
    displayOrder: 3,
    tokens: {
      canvas: "#0B1120",
      surface: "#111827",
      surfaceSubtle: "#1E293B",
      border: "#1E293B",
      borderHover: "#334155",
      ink: "#F8FAFC",
      inkSecondary: "#CBD5E1",
      inkMuted: "#94A3B8",
      accent: "#818CF8",
      accentSoft: "#1E1B4B",
      accentBorder: "#3730A3",
      accentForeground: "#0B1120",
      ctaBg: "#6366F1",
      ctaHover: "#4F46E5",
      ctaText: "#FFFFFF",
      gridDot: "#1E293B",
      statusDot: "#34D399",
    },
  },
];

const TOKEN_KEYS: (keyof ThemeTokens)[] = [
  "canvas",
  "surface",
  "surfaceSubtle",
  "border",
  "borderHover",
  "ink",
  "inkSecondary",
  "inkMuted",
  "accent",
  "accentSoft",
  "accentBorder",
  "accentForeground",
  "ctaBg",
  "ctaHover",
  "ctaText",
  "gridDot",
  "statusDot",
];

export function isValidThemeTokens(value: unknown): value is ThemeTokens {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return TOKEN_KEYS.every((key) => typeof record[key] === "string" && record[key].trim().length > 0);
}

function serializeThemeBlock(mode: ThemeMode, tokens: ThemeTokens): string {
  return [
    `color-scheme: ${mode};`,
    `--theme-canvas: ${tokens.canvas};`,
    `--theme-surface: ${tokens.surface};`,
    `--theme-surface-subtle: ${tokens.surfaceSubtle};`,
    `--theme-border: ${tokens.border};`,
    `--theme-border-hover: ${tokens.borderHover};`,
    `--theme-ink: ${tokens.ink};`,
    `--theme-ink-secondary: ${tokens.inkSecondary};`,
    `--theme-ink-muted: ${tokens.inkMuted};`,
    `--theme-accent: ${tokens.accent};`,
    `--theme-accent-soft: ${tokens.accentSoft};`,
    `--theme-accent-border: ${tokens.accentBorder};`,
    `--theme-accent-fg: ${tokens.accentForeground};`,
    `--theme-cta-bg: ${tokens.ctaBg};`,
    `--theme-cta-hover: ${tokens.ctaHover};`,
    `--theme-cta-text: ${tokens.ctaText};`,
    `--theme-grid-dot: ${tokens.gridDot};`,
    `--theme-status-dot: ${tokens.statusDot};`,
  ].join("\n  ");
}

function sanitizeSlug(slug: string): string {
  return slug.replace(/[^a-zA-Z0-9_-]/g, "");
}

export function buildThemesCss(themes: ThemePreset[], activeThemeSlug: string): string {
  const safeThemes = themes.length > 0 ? themes : DEFAULT_THEMES;
  const defaultTheme =
    safeThemes.find((theme) => theme.slug === activeThemeSlug) ??
    safeThemes.find((theme) => theme.isDefault) ??
    safeThemes[0];

  const blocks: string[] = [
    `:root {\n  ${serializeThemeBlock(defaultTheme.mode, defaultTheme.tokens)}\n}`,
  ];

  for (const theme of safeThemes) {
    const slug = sanitizeSlug(theme.slug);
    if (!slug) continue;
    blocks.push(
      `html[data-theme="${slug}"] {\n  ${serializeThemeBlock(theme.mode, theme.tokens)}\n}`
    );
  }

  return blocks.join("\n\n");
}
