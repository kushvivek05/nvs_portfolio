import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PROCESS_STEPS, TECH_STACK } from "@/data/defaults";

export function ProcessAndStackSection({ asPage = false }: { asPage?: boolean } = {}) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="process" className="scroll-mt-20 border-b border-hairline bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            How We Build
          </span>
          <Heading
            className={`mt-2 font-display font-bold tracking-tight text-ink ${
              asPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
            }`}
          >
            Predictable delivery engineered around clear milestones.
          </Heading>
        </FadeIn>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <StaggerItem key={step.index} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-accent">
                    {step.index}
                  </span>
                  <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
                <div className="mt-5 border-t border-hairline pt-3.5 font-mono text-[11px] text-ink-muted">
                  Output: <span className="text-ink">{step.output}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div id="stack" className="mt-20 scroll-mt-20 border-t border-hairline pt-16">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                Technology & Craft
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Modern stack chosen for long-term maintainability.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-secondary">
              Boring where it protects reliability, modern where it multiplies product velocity.
            </p>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-hairline bg-surface p-5"
              >
                <h3 className="font-display text-base font-bold text-ink">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
