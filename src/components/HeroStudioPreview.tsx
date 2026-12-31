"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Database, Globe, Layers, Server } from "lucide-react";

type PreviewTab = "architecture" | "systems" | "telemetry";

const TABS: { id: PreviewTab; label: string }[] = [
  { id: "architecture", label: "Architecture" },
  { id: "systems", label: "Systems" },
  { id: "telemetry", label: "Telemetry" },
];

const SHIPPED_SYSTEMS = [
  {
    name: "PulseGrid",
    version: "v2.4.1",
    sla: "99.99%",
    stack: "Go · ClickHouse · Kafka",
  },
  {
    name: "VelaPay",
    version: "v1.9.0",
    sla: "99.98%",
    stack: "Next.js · Node · Postgres",
  },
  {
    name: "CortexOps",
    version: "v3.1.2",
    sla: "99.95%",
    stack: "Python · pgvector · React",
  },
];

export function HeroStudioPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("architecture");
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-sm">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
        <span className="font-display text-sm font-semibold text-ink">
          Interactive Studio Preview
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-subtle px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-status-dot" aria-hidden="true" />
          Live Blueprint
        </span>
      </div>

      <div
        className="flex items-center gap-1 border-b border-hairline px-4"
        role="tablist"
        aria-label="Studio capability preview"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3 py-3 text-xs font-medium transition-colors ${
                isActive ? "text-ink" : "text-ink-muted hover:text-ink-secondary"
              }`}
            >
              {tab.label}
              {isActive &&
                (prefersReducedMotion ? (
                  <span className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-accent" />
                ) : (
                  <motion.span
                    layoutId="hero-preview-tab-indicator"
                    className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ))}
            </button>
          );
        })}
      </div>

      <div className="min-h-[250px] p-5">
        {activeTab === "architecture" && (
          <div className="flex flex-col gap-5">
            <div className="relative rounded-xl border border-hairline bg-canvas p-4 sm:p-5">
              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
                <div className="flex flex-col items-center gap-2">
                  <div className="flex w-full items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2.5 shadow-2xs">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-medium text-ink">
                      Edge Gateway
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-1 sm:gap-3">
                  <div className="flex items-center gap-2 rounded-lg border border-accent-border bg-accent-soft px-3 py-2.5">
                    <Server className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-medium text-ink">
                      Core API
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2.5 shadow-2xs">
                    <Database className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-medium text-ink">
                      Data Store
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex w-full items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2.5 shadow-2xs">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-medium text-ink">
                      Event Mesh
                    </span>
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 360 28"
                className="mt-4 h-7 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 14 H348"
                  stroke="var(--theme-border)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M12 14 C80 14, 110 5, 180 14 C250 23, 280 14, 348 14"
                  stroke="var(--theme-accent)"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                <circle cx="96" cy="10" r="3.5" fill="var(--theme-accent)" />
                <circle cx="180" cy="14" r="3.5" fill="var(--theme-accent)" />
                <circle cx="264" cy="18" r="3.5" fill="var(--theme-status-dot)" />
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <span className="text-ink-muted">LATENCY //</span>
                <span className="font-semibold text-ink">14.2ms avg</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-ink-muted">THROUGHPUT //</span>
                <span className="font-semibold text-accent">42.8k req/sec</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "systems" && (
          <div className="space-y-3">
            {SHIPPED_SYSTEMS.map((sys) => (
              <div
                key={sys.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-status-dot" aria-hidden="true" />
                    <span className="font-display text-sm font-semibold text-ink">{sys.name}</span>
                    <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                      {sys.version}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[11px] text-ink-secondary">
                    {sys.stack}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                  {sys.sla}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "telemetry" && (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-hairline bg-canvas p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-secondary">
                  <Activity className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Cluster Throughput (24h)
                </span>
                <span className="font-mono text-[11px] font-semibold text-accent">+18.4%</span>
              </div>
              <svg
                viewBox="0 0 320 96"
                className="h-24 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 80 H320 M0 52 H320 M0 24 H320"
                  stroke="var(--theme-border)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <path
                  d="M0 74 C36 68, 52 54, 88 58 C124 62, 144 34, 180 38 C216 42, 236 22, 272 26 C294 28, 308 16, 320 12 L320 96 L0 96 Z"
                  fill="var(--theme-accent-soft)"
                />
                <path
                  d="M0 74 C36 68, 52 54, 88 58 C124 62, 144 34, 180 38 C216 42, 236 22, 272 26 C294 28, 308 16, 320 12"
                  stroke="var(--theme-accent)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="min-w-0 rounded-lg border border-hairline bg-canvas px-3 py-2.5">
                <div className="font-mono text-xs font-semibold text-ink">99.98%</div>
                <div className="mt-0.5 text-[10px] text-ink-muted">Uptime SLA</div>
              </div>
              <div className="min-w-0 rounded-lg border border-hairline bg-canvas px-3 py-2.5">
                <div className="font-mono text-xs font-semibold text-ink">0.02%</div>
                <div className="mt-0.5 text-[10px] text-ink-muted">Error Rate</div>
              </div>
              <div className="min-w-0 rounded-lg border border-hairline bg-canvas px-3 py-2.5">
                <div className="font-mono text-xs font-semibold text-accent">14.2ms</div>
                <div className="mt-0.5 text-[10px] text-ink-muted">p99 Latency</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
