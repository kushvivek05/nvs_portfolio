import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { getActiveServices } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Full-cycle software engineering services including Web & SaaS platforms, AI & automation, mobile apps, cloud architecture, design systems, and modernization.",
  alternates: {
    canonical: "/services",
  },
};

export default async function ServicesPage() {
  const services = await getActiveServices();

  return (
    <>
      <ServicesSection services={services} asPage />
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Ready to turn your roadmap into shipped software?
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Browse recent launches or share your scope for a direct engineering estimate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-cta-bg px-6 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-hairline bg-surface px-6 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
            >
              View Showcase
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
