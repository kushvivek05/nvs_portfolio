import Link from "next/link";

interface BrandMarkProps {
  name?: string;
  subtitle?: string;
  tagline?: string;
  variant?: "navbar" | "full";
  href?: string;
}

function NvsVectorWordmark({
  className,
  idPrefix,
}: {
  className?: string;
  idPrefix: string;
}) {
  const blueMainId = `${idPrefix}-blue-main`;
  const blueFoldId = `${idPrefix}-blue-fold`;
  const blueLightId = `${idPrefix}-blue-light`;
  const orangeArcId = `${idPrefix}-orange-arc`;

  return (
    <svg
      viewBox="0 0 218 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={blueMainId} x1="0" y1="16" x2="178" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D75F2" />
          <stop offset="48%" stopColor="#0F52BA" />
          <stop offset="100%" stopColor="#0A3685" />
        </linearGradient>
        <linearGradient id={blueFoldId} x1="6" y1="22" x2="64" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0A2E72" />
        </linearGradient>
        <linearGradient id={blueLightId} x1="88" y1="20" x2="132" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2E93F9" />
          <stop offset="100%" stopColor="#0B3B8E" />
        </linearGradient>
        <linearGradient id={orangeArcId} x1="84" y1="34" x2="180" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="55%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>

      {/* Orange-to-Amber Dynamic Swoosh Arc rising from V across S */}
      <path
        d="M90 41 C106 16, 146 6, 180 12 C149 12, 117 24, 96 44 Z"
        fill={`url(#${orangeArcId})`}
      />

      {/* Digital Pixel Squares radiating from top-right of S */}
      <rect x="176" y="13" width="6.5" height="6.5" rx="1" fill="#1D75F2" opacity="0.92" />
      <rect x="186" y="9" width="7" height="7" rx="1" fill="#38BDF8" opacity="0.95" />
      <rect x="197" y="12" width="7.5" height="7.5" rx="1" fill="#F97316" />
      <rect x="184" y="19.5" width="7" height="7" rx="1" fill="#0F52BA" />
      <rect x="195" y="22.5" width="6.5" height="6.5" rx="1" fill="#2563EB" opacity="0.88" />
      <rect x="205.5" y="17.5" width="5.5" height="5.5" rx="1" fill="#FBBF24" opacity="0.92" />
      <rect x="175" y="24" width="5" height="5" rx="0.8" fill="#60A5FA" opacity="0.8" />
      <rect x="190" y="29.5" width="5.5" height="5.5" rx="0.8" fill="#38BDF8" opacity="0.72" />

      {/* Geometric Ribbon "N" */}
      <path
        d="M6 61 V23 C6 20.5 8 19 10.5 19 H22 L51 47 V61 H40 L18 39 V61 H6Z"
        fill={`url(#${blueMainId})`}
      />
      <path
        d="M6 23 C6 20.5 8 19 10.5 19 H22 L40 48 L18 39 L6 61 V23Z"
        fill={`url(#${blueFoldId})`}
        opacity="0.45"
      />
      <path d="M51 19 H63 V61 H51 V19Z" fill={`url(#${blueMainId})`} />

      {/* Geometric Ribbon "V" */}
      <path d="M68 19 H82 L94 49 L86 61 L68 19Z" fill={`url(#${blueMainId})`} />
      <path
        d="M86 61 L94 49 L115 22 L127 22 L99 61 H86Z"
        fill={`url(#${blueLightId})`}
      />

      {/* Sleek Geometric "S" */}
      <path
        d="M172 20 H141 C130 20 123 25 123 32.5 C123 39.5 129.5 44 140.5 44 H158 C162.5 44 165 45.8 165 48.2 C165 50.8 162 52.5 157 52.5 H127 L122 61 H159 C170.5 61 178 55.8 178 47.8 C178 40 171 35.5 159.5 35.5 H142.5 C138.2 35.5 135.8 34 135.8 31.8 C135.8 29.6 138.4 28.2 143 28.2 H167 L172 20Z"
        fill={`url(#${blueMainId})`}
      />
      {/* Subtle bevel highlight along upper edge of S */}
      <path
        d="M141 20 H172 L169.5 24 H141.5 C135 24 130.5 26 128 29 C128 23.5 133.2 20 141 20Z"
        fill="#60A5FA"
        opacity="0.32"
      />
    </svg>
  );
}

function PillarLine({ subtitle, compact = false }: { subtitle: string; compact?: boolean }) {
  const parts = subtitle
    .split("•")
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return (
      <span
        className={`font-display font-semibold tracking-tight text-ink ${
          compact ? "text-[11px]" : "text-xs sm:text-sm"
        }`}
      >
        {subtitle}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-display font-semibold tracking-tight text-ink ${
        compact ? "text-[10.5px] leading-none" : "text-xs sm:text-[13px]"
      }`}
    >
      {parts.map((part, idx) => (
        <span key={part} className="inline-flex items-center gap-1.5">
          <span>{part}</span>
          {idx < parts.length - 1 && (
            <span
              className={`inline-block rounded-full bg-amber-500 ${
                compact ? "h-1 w-1" : "h-1.5 w-1.5"
              }`}
              aria-hidden="true"
            />
          )}
        </span>
      ))}
    </span>
  );
}

export function BrandMark({
  name = "NVS",
  subtitle = "Network • Visibility • Stability",
  tagline = "AI & Digital Transformation Solution",
  variant = "navbar",
  href = "/",
}: BrandMarkProps) {
  if (variant === "full") {
    return (
      <Link
        href={href}
        className="group inline-flex flex-col items-start transition-opacity hover:opacity-90"
        aria-label={`${name} — ${subtitle} — ${tagline}`}
      >
        <NvsVectorWordmark className="h-12 w-auto" idPrefix="nvs-full" />
        <div className="mt-1">
          <PillarLine subtitle={subtitle} />
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <span
            className="h-px w-5 rounded-full bg-gradient-to-r from-transparent to-sky-500/80"
            aria-hidden="true"
          />
          <span className="font-sans text-[11px] font-medium tracking-wide text-ink-secondary">
            {tagline}
          </span>
          <span
            className="h-px w-5 rounded-full bg-gradient-to-l from-transparent to-amber-500/80"
            aria-hidden="true"
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
      aria-label={`${name} — ${subtitle} Home`}
    >
      <NvsVectorWordmark className="h-9 w-auto shrink-0 sm:h-10" idPrefix="nvs-nav" />
      <div className="hidden flex-col justify-center border-l border-hairline pl-2.5 lg:flex">
        <PillarLine subtitle={subtitle} compact />
        <span className="mt-1 text-[9.5px] font-medium leading-none tracking-wide text-ink-muted">
          {tagline}
        </span>
      </div>
    </Link>
  );
}
