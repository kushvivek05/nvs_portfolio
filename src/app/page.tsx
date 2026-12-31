import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsStrip } from "@/components/sections/MetricsStrip";
import { ProcessAndStackSection } from "@/components/sections/ProcessAndStackSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import {
  getActiveServices,
  getPublishedProjects,
  getPublishedTestimonials,
  getSiteBundle,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ settings }, projects, services, testimonials] = await Promise.all([
    getSiteBundle(),
    getPublishedProjects({ featuredOnly: true }),
    getActiveServices(),
    getPublishedTestimonials(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <MetricsStrip />
      <ShowcaseSection projects={projects} />
      <ServicesSection services={services} />
      <ProcessAndStackSection />
      <AboutSection settings={settings} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection settings={settings} />
    </>
  );
}
