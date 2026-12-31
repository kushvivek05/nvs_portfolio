"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ThemePreset } from "@/config/themes";

interface ThemeContextValue {
  activeThemeSlug: string;
  defaultThemeSlug: string;
  themes: ThemePreset[];
  allowThemeSwitch: boolean;
  setTheme: (slug: string) => void;
  previewTheme: (slug: string) => void;
  resetToDefault: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "nvs-theme";

interface ThemeProviderProps {
  children: React.ReactNode;
  themes: ThemePreset[];
  defaultThemeSlug: string;
  allowThemeSwitch: boolean;
}

export function ThemeProvider({
  children,
  themes,
  defaultThemeSlug,
  allowThemeSwitch,
}: ThemeProviderProps) {
  const [activeThemeSlug, setActiveThemeSlug] = useState<string>(defaultThemeSlug);

  useEffect(() => {
    const validSlugs = new Set(themes.map((t) => t.slug));
    if (!allowThemeSwitch) {
      document.documentElement.dataset.theme = defaultThemeSlug;
      setActiveThemeSlug(defaultThemeSlug);
      return;
    }

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && validSlugs.has(stored)) {
        document.documentElement.dataset.theme = stored;
        setActiveThemeSlug(stored);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }

    document.documentElement.dataset.theme = defaultThemeSlug;
    setActiveThemeSlug(defaultThemeSlug);
  }, [allowThemeSwitch, defaultThemeSlug, themes]);

  const setTheme = (slug: string) => {
    if (!allowThemeSwitch) return;
    if (!themes.some((t) => t.slug === slug)) return;
    setActiveThemeSlug(slug);
    document.documentElement.dataset.theme = slug;
    try {
      window.localStorage.setItem(STORAGE_KEY, slug);
    } catch {
      // Ignore storage access errors.
    }
  };

  const previewTheme = (slug: string) => {
    if (!themes.some((t) => t.slug === slug)) return;
    setActiveThemeSlug(slug);
    document.documentElement.dataset.theme = slug;
    try {
      window.localStorage.setItem(STORAGE_KEY, slug);
    } catch {
      // Ignore storage access errors.
    }
  };

  const resetToDefault = () => {
    setActiveThemeSlug(defaultThemeSlug);
    document.documentElement.dataset.theme = defaultThemeSlug;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      activeThemeSlug,
      defaultThemeSlug,
      themes,
      allowThemeSwitch,
      setTheme,
      previewTheme,
      resetToDefault,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeThemeSlug, defaultThemeSlug, themes, allowThemeSwitch]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
