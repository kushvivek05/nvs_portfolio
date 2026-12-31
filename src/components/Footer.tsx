import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { NAV_LINKS, SOCIAL_LINKS, type SiteSettingsData } from "@/data/defaults";

interface FooterProps {
  settings: SiteSettingsData;
}

const CAPABILITY_LINKS = [
  "Web & SaaS Platforms",
  "AI Agents & Automation",
  "Mobile Engineering",
  "Cloud Architecture",
  "UI/UX & Design Systems",
];

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandMark
              name={settings.companyName}
              subtitle={settings.companySubtitle}
              tagline={settings.tagline}
              variant="full"
            />
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
              {settings.description}
            </p>
            <div className="space-y-2 pt-1 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${settings.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span>{settings.location}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#contact"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item}>
                  <Link
                    href="/#services"
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-hairline bg-canvas p-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-status-dot" aria-hidden="true" />
                {settings.availability}
              </div>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                Response SLA: {settings.responseSla}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.companyName} — {settings.companySubtitle}. All
            rights reserved.
          </p>
          <p className="text-[11px] text-ink-muted">{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
