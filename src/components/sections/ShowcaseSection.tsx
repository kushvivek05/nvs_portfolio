"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { FadeIn } from "@/components/MotionPrimitives";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectData,
} from "@/data/defaults";

interface ShowcaseSectionProps {
  projects: ProjectData[];
}

export function ShowcaseSection({ projects }: ShowcaseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter(
      (project) =>
        project.primaryCategory === selectedCategory ||
        project.categories.includes(selectedCategory)
    );
  }, [projects, selectedCategory]);

  return (
    <section id="work" className="scroll-mt-20 border-b border-hairline bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Selected Case Studies
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Featured Work
            </h2>
          </div>

          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-cta-bg text-cta-text"
                      : "border border-hairline bg-surface text-ink-secondary hover:border-hairline-hover hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-hairline bg-surface p-10 text-center">
            <p className="text-sm text-ink-secondary">
              No showcase projects match the selected category yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="mt-4 inline-flex h-9 items-center rounded-lg border border-hairline bg-canvas px-4 text-xs font-medium text-ink hover:bg-surface-subtle"
            >
              Show All Projects
            </button>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            href="/work"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-hairline bg-surface px-6 text-sm font-medium text-ink transition-colors hover:border-hairline-hover hover:bg-surface-subtle"
          >
            Explore All {String(projects.length).padStart(2, "0")} Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
