import { Quote } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import type { TestimonialData } from "@/data/defaults";

interface TestimonialsSectionProps {
  testimonials: TestimonialData[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="border-b border-hairline bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Client Outcomes
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Trusted by founders and engineering leaders.
          </h2>
        </FadeIn>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={`${item.author}-${item.company}`} className="h-full">
              <blockquote className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6">
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    {item.outcome}
                  </span>
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-secondary">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-hairline pt-4">
                  <div className="font-display text-sm font-bold text-ink">
                    {item.author}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">
                    {item.role}, {item.company}
                  </div>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
