import { METRICS } from "@/data/defaults";

export function MetricsStrip() {
  return (
    <section
      aria-label="Key studio metrics"
      className="border-b border-hairline bg-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-hairline sm:grid-cols-4">
        {METRICS.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col items-center justify-center bg-surface px-4 py-7 text-center sm:px-5 sm:py-10"
          >
            <div className="font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {metric.value}
            </div>
            <div className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
              {metric.label}
            </div>
            <div className="mt-1 hidden text-xs text-ink-muted sm:block">
              {metric.detail}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
