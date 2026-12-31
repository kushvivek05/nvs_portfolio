import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjectBySlug, getRelatedProjects } from "@/lib/data";
import { sanitizeExternalUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const title = `${project.title} — Case Study`;
  return {
    title,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.coverImage,
          alt: `${project.title} — ${project.tagline}`,
        },
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "NVS — Network • Visibility • Stability | AI & Digital Transformation Solution",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = await getRelatedProjects(slug, 2);
  const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);
  const safeGithubUrl = sanitizeExternalUrl(project.githubUrl);

  return (
    <article className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Showcase
        </Link>

        <header className="mt-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
            <span>{project.primaryCategory}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-secondary">{project.tagline}</p>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl border border-hairline bg-surface p-3 shadow-xs sm:p-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline bg-surface-subtle">
            <Image
              src={project.coverImage}
              alt={`${project.title} interface showcase`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-4">
          <div className="bg-surface p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Client
            </div>
            <div className="mt-1.5 text-sm font-semibold text-ink">{project.client}</div>
          </div>
          <div className="bg-surface p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Timeline
            </div>
            <div className="mt-1.5 text-sm font-semibold text-ink">{project.timeline}</div>
          </div>
          <div className="bg-surface p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Category
            </div>
            <div className="mt-1.5 text-sm font-semibold text-ink">{project.primaryCategory}</div>
          </div>
          <div className="bg-surface p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Deliverables
            </div>
            <div className="mt-1.5 text-sm font-semibold text-ink">
              {project.deliverables.join(", ")}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-hairline bg-surface p-6"
            >
              <div className="font-mono text-3xl font-semibold tracking-tight text-accent">
                {metric.value}
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-ink">{metric.label}</div>
              <div className="mt-0.5 text-xs text-ink-muted">{metric.note}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                The Challenge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {project.challenge}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Our Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {project.solution}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Architecture & Engineering Highlights
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.architectureHighlights.map((highlight) => (
                  <div
                    key={highlight.index}
                    className="rounded-2xl border border-hairline bg-surface p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-accent">
                      {highlight.index} /
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-ink">
                      {highlight.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5 rounded-2xl border border-hairline bg-surface p-6">
              <div>
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                  Tech Stack
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(safeLiveUrl || safeGithubUrl) && (
                <div className="flex flex-col gap-2 border-t border-hairline pt-5">
                  {safeLiveUrl && (
                    <a
                      href={safeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Visit Live Preview
                    </a>
                  )}
                  {safeGithubUrl && (
                    <a
                      href={safeGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      View Source Repo
                    </a>
                  )}
                </div>
              )}

              <div className="border-t border-hairline pt-5">
                <h3 className="font-display text-base font-bold text-ink">
                  Have a similar project in mind?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  Let’s discuss architecture, timeline, and engineering scope for your product.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cta-bg px-4 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
                >
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-hairline pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                  Keep Exploring
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  More Projects
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                All work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
