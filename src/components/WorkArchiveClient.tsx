"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectData,
} from "@/data/defaults";

interface WorkArchiveClientProps {
  projects: ProjectData[];
}

export function WorkArchiveClient({ projects }: WorkArchiveClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        category === "All" ||
        project.primaryCategory === category ||
        project.categories.includes(category);
      if (!matchesCategory) return false;
      if (!q) return true;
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
      return haystack.includes(q);
    });
  }, [projects, category, query]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, client, or stack (e.g. ClickHouse, AI)..."
            aria-label="Search showcase projects"
            className="w-full rounded-lg border border-hairline bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
          />
        </div>

        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-cta-bg text-cta-text"
                    : "border border-hairline bg-canvas text-ink-secondary hover:border-hairline-hover hover:text-ink"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-xs text-ink-muted">
        <span className="font-mono">
          Showing {filtered.length} of {projects.length} projects
        </span>
        {(query || category !== "All") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-accent transition-opacity hover:opacity-80"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-hairline bg-surface p-12 text-center">
          <h2 className="font-display text-lg font-bold text-ink">No matching projects</h2>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Try clearing your search term or switching to another category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-cta-bg px-5 text-sm font-medium text-cta-text hover:bg-cta-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}
