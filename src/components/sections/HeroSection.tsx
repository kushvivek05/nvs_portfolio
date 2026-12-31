import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroStudioPreview } from "@/components/HeroStudioPreview";
import { FadeIn } from "@/components/MotionPrimitives";
import type { SiteSettingsData } from "@/data/defaults";

interface HeroSectionProps {
  settings: SiteSettingsData;
}

export function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-canvas">
      <div
        className="bg-editorial-grid hero-grid-mask pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent-soft opacity-60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-24">
        <FadeIn className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-2xs">
            <span
              className="h-2 w-2 rounded-full bg-status-dot"
              aria-hidden="true"
            />
            {settings.availability}
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
            {settings.tagline}
          </h1>

          <div className="mt-4 inline-flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent sm:text-[13px]">
            {settings.companySubtitle
              .split("•")
              .map((part) => part.trim())
              .filter(Boolean)
              .map((pillar, idx, arr) => (
                <span key={pillar} className="inline-flex items-center gap-2">
                  <span>{pillar}</span>
                  {idx < arr.length - 1 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
                  )}
                </span>
              ))}
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {settings.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-cta-bg px-6 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
            >
              Explore Showcase
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-hairline bg-surface px-6 text-sm font-medium text-ink transition-colors hover:border-hairline-hover hover:bg-surface-subtle"
            >
              Start a Project
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-6 lg:pl-4">
          <HeroStudioPreview />
        </FadeIn>
      </div>
    </section>
  );
}
