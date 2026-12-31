import { Cloud, Compass, Cpu, Layers, RefreshCw, Smartphone } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import type { ServiceData, ServiceIconKey } from "@/data/defaults";

interface ServicesSectionProps {
  services: ServiceData[];
  asPage?: boolean;
}

function ServiceIcon({ name }: { name: ServiceIconKey }) {
  const className = "h-5 w-5 text-accent";
  switch (name) {
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className={className} aria-hidden="true" />;
  }
}

export function ServicesSection({ services, asPage = false }: ServicesSectionProps) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="services" className="scroll-mt-20 border-b border-hairline bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Services & Capabilities
          </span>
          <Heading
            className={`mt-2 font-display font-bold tracking-tight text-ink ${
              asPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
            }`}
          >
            Full-cycle engineering from architecture to launch.
          </Heading>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Senior product engineers, systems architects, and designers partnering directly with
            your team to ship durable software.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-hairline bg-canvas p-6 transition-colors hover:border-hairline-hover">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                  {service.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
