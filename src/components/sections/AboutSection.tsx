import { CheckCircle2, Eye, MapPin, Network, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import type { SiteSettingsData } from "@/data/defaults";

interface AboutSectionProps {
  settings: SiteSettingsData;
  asPage?: boolean;
}

const PILLARS = [
  {
    index: "01",
    title: "Network",
    icon: Network,
    description:
      "Resilient distributed architectures, scalable APIs, and seamless cloud connectivity engineered for mission-critical workloads.",
    points: ["Multi-region cloud topology", "Event-driven & API ecosystems", "Zero-trust integration"],
  },
  {
    index: "02",
    title: "Visibility",
    icon: Eye,
    description:
      "Real-time telemetry, transparent milestone delivery, and actionable operational insight across every service and data pipeline.",
    points: ["OpenTelemetry & live metrics", "Audit-ready AI pipelines", "Weekly sprint transparency"],
  },
  {
    index: "03",
    title: "Stability",
    icon: ShieldCheck,
    description:
      "Hardened production systems, automated testing, zero-downtime migrations, and dependable uptime SLAs built to endure growth.",
    points: ["Automated CI/CD & QA gates", "Zero-downtime rollouts", "99.98% managed uptime SLA"],
  },
] as const;

const PRINCIPLES = [
  "Senior-led engineering pods with direct partner access",
  "Clear architecture ownership from blueprint to launch",
  "Security, observability, and maintainability built in",
  "Clean documentation and smooth internal team handoff",
] as const;

export function AboutSection({ settings, asPage = false }: AboutSectionProps) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-hairline bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-7">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              About {settings.companyName}
            </span>
            <Heading
              className={`mt-2 font-display font-bold tracking-tight text-ink ${
                asPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Built on Network, Visibility, and Stability.
            </Heading>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {settings.companyName} is an{" "}
              <span className="font-semibold text-ink">{settings.tagline}</span> partner dedicated
              to turning complex operational challenges into crisp, reliable software. We pair
              pragmatic systems architecture with high-craft product engineering so every platform
              we ship scales cleanly with your business.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              Whether launching a flagship SaaS platform, embedding production AI workflows, or
              modernizing legacy infrastructure, we work alongside your leadership as accountable
              long-term builders.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl border border-hairline bg-canvas p-6">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                How We Operate
              </h3>
              <ul className="mt-4 space-y-3">
                {PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-ink-secondary">{principle}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {settings.location}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <span className="h-2 w-2 rounded-full bg-status-dot" aria-hidden="true" />
                  {settings.availability}
                </span>
              </div>
            </div>
          </FadeIn>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-hairline bg-canvas p-6 transition-colors hover:border-hairline-hover">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft">
                      <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 font-mono text-[11px] text-ink-muted"
                      >
                        <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
