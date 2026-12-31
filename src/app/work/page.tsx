import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";
import { getPublishedProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Showcase & Case Studies",
  description:
    "Explore software platforms, AI workflows, developer tools, and mobile products engineered by NVS — AI & Digital Transformation Solution.",
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();

  return (
    <section className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Software Showcase Archive
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Selected Work
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Filter by engineering domain or search by technology stack to explore how we architect
            and ship production software.
          </p>
        </div>

        <div className="mt-10">
          <WorkArchiveClient projects={projects} />
        </div>
      </div>
    </section>
  );
}
