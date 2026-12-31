"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { NAV_LINKS } from "@/data/defaults";

interface NavbarProps {
  companyName: string;
  companySubtitle: string;
  tagline: string;
}

export function Navbar({ companyName, companySubtitle, tagline }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const element = document.getElementById(targetId);
      if (element) {
        event.preventDefault();
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }
  };

  return (
    <header className="bg-surface-glass sticky top-0 z-40 border-b border-hairline backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
        <div onClick={() => setMobileOpen(false)} className="shrink-0">
          <BrandMark
            name={companyName}
            subtitle={companySubtitle}
            tagline={tagline}
            variant="navbar"
          />
        </div>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/work" ? pathname.startsWith("/work") : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeSwitcher />
          <Link
            href="/#contact"
            onClick={(event) => handleNavClick(event, "/#contact")}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-cta-bg px-4 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
          >
            Start a Project
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:bg-surface-subtle"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-hairline bg-surface px-4 py-4 shadow-sm sm:px-8 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(event) => handleNavClick(event, "/#contact")}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-cta-bg px-4 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
