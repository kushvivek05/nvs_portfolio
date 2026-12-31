import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-canvas px-5 py-20">
      <div className="max-w-md rounded-2xl border border-hairline bg-surface p-10 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          Error 404
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          The page or case study you’re looking for doesn’t exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cta-bg px-5 text-sm font-medium text-cta-text hover:bg-cta-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/work"
            className="inline-flex h-10 items-center rounded-lg border border-hairline bg-canvas px-5 text-sm font-medium text-ink hover:bg-surface-subtle"
          >
            Browse Showcase
          </Link>
        </div>
      </div>
    </section>
  );
}
