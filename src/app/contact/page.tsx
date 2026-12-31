import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { getSiteBundle } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Start a conversation with NVS about your software platform, AI workflow, mobile app, or modernization project.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const { settings } = await getSiteBundle();
  return <ContactSection settings={settings} asPage />;
}
