"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Moon, Palette, RotateCcw, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeSwitcher() {
  const { activeThemeSlug, defaultThemeSlug, themes, allowThemeSwitch, setTheme, resetToDefault } =
    useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!allowThemeSwitch || themes.length < 2) {
    return null;
  }

  const activeTheme = themes.find((t) => t.slug === activeThemeSlug) ?? themes[0];
  const isOverridden = activeThemeSlug !== defaultThemeSlug;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Switch site theme"
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-hairline-hover hover:bg-surface-subtle"
      >
        <span
          className="h-3 w-3 rounded-full border border-hairline"
          style={{ backgroundColor: activeTheme.tokens.accent }}
          aria-hidden="true"
        />
        <Palette className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        <span className="hidden xl:inline">{activeTheme.name.split(" ")[0]}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Configured studio themes"
          className="absolute right-0 top-11 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-hairline bg-surface p-2 shadow-lg"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
              Configured Themes
            </span>
            <span className="font-mono text-[10px] text-ink-muted">{themes.length} presets</span>
          </div>

          <div className="mt-1 space-y-1">
            {themes.map((theme) => {
              const selected = theme.slug === activeThemeSlug;
              return (
                <button
                  key={theme.slug}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    setTheme(theme.slug);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${
                    selected
                      ? "bg-accent-soft text-ink"
                      : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-1">
                      <span
                        className="h-4 w-4 rounded-full border border-hairline"
                        style={{ backgroundColor: theme.tokens.canvas }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-hairline"
                        style={{ backgroundColor: theme.tokens.surface }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-hairline"
                        style={{ backgroundColor: theme.tokens.accent }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-ink">{theme.name}</span>
                        {theme.slug === defaultThemeSlug && (
                          <span className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-[9px] uppercase text-ink-muted">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-ink-muted">
                        {theme.mode === "light" ? (
                          <Sun className="h-2.5 w-2.5" aria-hidden="true" />
                        ) : (
                          <Moon className="h-2.5 w-2.5" aria-hidden="true" />
                        )}
                        <span className="capitalize">{theme.mode} mode</span>
                      </div>
                    </div>
                  </div>
                  {selected && <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {isOverridden && (
            <div className="mt-2 border-t border-hairline pt-2">
              <button
                type="button"
                onClick={() => {
                  resetToDefault();
                  setOpen(false);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Use studio default
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
