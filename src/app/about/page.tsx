import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutSection } from "@/components/sections/AboutSection";
import { MetricsStrip } from "@/components/sections/MetricsStrip";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { getPublishedTestimonials, getSiteBundle } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About NVS",
  description:
    "Learn about NVS — built on Network, Visibility, and Stability to deliver AI & Digital Transformation Solutions.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage() {
  const [{ settings }, testimonials] = await Promise.all([
    getSiteBundle(),
    getPublishedTestimonials(),
  ]);

  return (
    <>
      <AboutSection settings={settings} asPage />
      <MetricsStrip />
      <TestimonialsSection testimonials={testimonials} />
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Partner with an accountable engineering team.
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Tell us about your next launch, modernization effort, or AI initiative.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-cta-bg px-6 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
