import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { buildThemesCss } from "@/config/themes";
import { getSiteBundle } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteBundle();
  const siteUrl = getSiteUrl();
  const title = `${settings.companyName} — ${settings.companySubtitle} | ${settings.tagline}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings.companyName}`,
    },
    description: settings.description,
    alternates: {
      canonical: "/",
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/logo.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title,
      description: settings.description,
      url: siteUrl,
      siteName: settings.companyName,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${settings.companyName} — ${settings.companySubtitle} | ${settings.tagline}`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { settings, themes } = await getSiteBundle();
  const themesCss = buildThemesCss(themes, settings.activeThemeSlug);
  const validSlugs = themes.map((t) => t.slug);

  // Synchronous pre-hydration script so configured or user-selected themes apply with zero flash.
  const themeInitScript = `
    (function() {
      try {
        var allow = ${JSON.stringify(settings.allowThemeSwitch)};
        var fallback = ${JSON.stringify(settings.activeThemeSlug)};
        var valid = ${JSON.stringify(validSlugs)};
        var saved = allow ? window.localStorage.getItem("nvs-theme") : null;
        var chosen = saved && valid.indexOf(saved) !== -1 ? saved : fallback;
        document.documentElement.setAttribute("data-theme", chosen);
      } catch (e) {}
    })();
  `;

  const siteUrl = getSiteUrl();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    description: settings.description,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/og-image.jpg`,
    email: settings.email,
    slogan: settings.tagline,
  };

  return (
    <html lang="en" data-theme={settings.activeThemeSlug} suppressHydrationWarning>
      <head>
        <style id="nvs-theme-tokens" dangerouslySetInnerHTML={{ __html: themesCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-ink">
        <ThemeProvider
          themes={themes}
          defaultThemeSlug={settings.activeThemeSlug}
          allowThemeSwitch={settings.allowThemeSwitch}
        >
          <Navbar
            companyName={settings.companyName}
            companySubtitle={settings.companySubtitle}
            tagline={settings.tagline}
          />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
        </ThemeProvider>
      </body>
    </html>
  );
}
