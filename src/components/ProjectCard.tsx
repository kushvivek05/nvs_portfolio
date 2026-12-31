import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectData } from "@/data/defaults";

interface ProjectCardProps {
  project: ProjectData;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-hairline-hover hover:shadow-md"
    >
      <div className="p-3 pb-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-hairline bg-surface-subtle">
          <Image
            src={project.coverImage}
            alt={`${project.title} — ${project.tagline}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
          <span>{project.primaryCategory}</span>
          <span>{project.year}</span>
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">
            {project.title}
          </h3>
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink-muted transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.highlightPills.map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-1.5 border-t border-hairline pt-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-ink-muted"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="font-mono text-[10px] text-ink-muted">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
