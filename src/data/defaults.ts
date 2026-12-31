import { DEFAULT_THEME_SLUG } from "../config/themes";

export const PROJECT_CATEGORIES = [
  "All",
  "SaaS & Web Apps",
  "AI & Automation",
  "Developer Tools",
  "Mobile",
  "Cloud & Data",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface SiteSettingsData {
  companyName: string;
  companySubtitle: string;
  tagline: string;
  description: string;
  email: string;
  location: string;
  availability: string;
  responseSla: string;
  activeThemeSlug: string;
  allowThemeSwitch: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
  note: string;
}

export interface ArchitectureHighlight {
  index: string;
  title: string;
  description: string;
}

export interface ProjectData {
  id?: number;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  primaryCategory: Exclude<ProjectCategory, "All">;
  categories: Exclude<ProjectCategory, "All">[];
  year: string;
  timeline: string;
  client: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
  coverImage: string;
  highlightPills: [string, string];
  metrics: [ProjectMetric, ProjectMetric, ProjectMetric];
  techStack: string[];
  deliverables: string[];
  challenge: string;
  solution: string;
  architectureHighlights: ArchitectureHighlight[];
  liveUrl?: string | null;
  githubUrl?: string | null;
}

export type ServiceIconKey =
  | "layers"
  | "cpu"
  | "smartphone"
  | "cloud"
  | "compass"
  | "refresh";

export interface ServiceData {
  id?: number;
  slug: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  deliverables: string[];
  displayOrder: number;
  active: boolean;
}

export interface TestimonialData {
  id?: number;
  author: string;
  role: string;
  company: string;
  quote: string;
  outcome: string;
  displayOrder: number;
  published: boolean;
}

export type InquiryStatus = "NEW" | "REVIEWED" | "ARCHIVED";

export interface InquiryData {
  id: number;
  name: string;
  email: string;
  company: string | null;
  projectTypes: string[];
  budgetRange: string;
  brief: string;
  status: InquiryStatus;
  createdAt: string;
}

export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com", handle: "@nvs-solutions" },
  { label: "LinkedIn", href: "https://linkedin.com", handle: "NVS — Network • Visibility • Stability" },
  { label: "X / Twitter", href: "https://x.com", handle: "@nvs_solutions" },
] as const;

export const METRICS = [
  {
    value: "40+",
    label: "Products Shipped",
    detail: "Production launches since 2021",
  },
  {
    value: "99.98%",
    label: "Uptime SLA",
    detail: "Average across managed systems",
  },
  {
    value: "$180M+",
    label: "Powered Throughput",
    detail: "Annual transaction & pipeline volume",
  },
  {
    value: "3.2x",
    label: "Delivery Velocity",
    detail: "Faster idea-to-production cycles",
  },
] as const;

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discover & Architect",
    duration: "Weeks 1–2",
    description:
      "We map business goals, technical constraints, data models, and system boundaries into a pragmatic execution blueprint.",
    output: "Architecture Spec & Roadmap",
  },
  {
    index: "02",
    title: "Prototype & Validate",
    duration: "Weeks 2–4",
    description:
      "Interactive product prototypes and technical spikes validate key UX flows and performance assumptions before full build-out.",
    output: "Clickable UI & Core Proof",
  },
  {
    index: "03",
    title: "Build & Harden",
    duration: "Weeks 4–10",
    description:
      "Iterative two-week sprints pairing clean typed code, automated test coverage, security reviews, and continuous staging deploys.",
    output: "Production-Ready Software",
  },
  {
    index: "04",
    title: "Launch & Scale",
    duration: "Ongoing",
    description:
      "Instrumented rollouts with live telemetry, runbooks, team handoff, and optional embedded engineering to accelerate growth.",
    output: "SLA Telemetry & Handoff",
  },
] as const;

export const TECH_STACK = [
  {
    category: "Frontend",
    description: "Responsive interfaces & design systems",
    items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "React Native"],
  },
  {
    category: "Backend",
    description: "Resilient APIs & distributed services",
    items: ["Node.js", "Go", "Python", "MySQL / Prisma", "PostgreSQL", "gRPC"],
  },
  {
    category: "AI & Data",
    description: "Intelligence, streaming & analytics",
    items: ["OpenAI / Anthropic", "pgvector", "ClickHouse", "Kafka", "Redis", "Temporal"],
  },
  {
    category: "Cloud & Infra",
    description: "Observable, automated deployments",
    items: ["AWS", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "OpenTelemetry"],
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    title: "Dedicated Product Squad",
    fit: "Ongoing roadmap velocity",
    description:
      "A senior cross-functional pod (architect, full-stack, design) embedded directly in your Slack and Linear sprints.",
  },
  {
    title: "Fixed-Scope MVP",
    fit: "8–12 week launches",
    description:
      "End-to-end architecture, interface design, and production build for funded teams shipping version one.",
  },
  {
    title: "Architecture Advisory",
    fit: "High-leverage reviews",
    description:
      "Deep technical audits, scalability plans, and AI readiness assessments tailored to your engineering leadership.",
  },
] as const;

export const INQUIRY_PROJECT_TYPES = [
  "Web & SaaS Platform",
  "AI & Automation",
  "Mobile App",
  "Cloud & DevOps",
  "Design System",
  "Modernization",
] as const;

export const INQUIRY_BUDGETS = [
  "$15k – $30k",
  "$30k – $75k",
  "$75k – $150k",
  "$150k+",
] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  companyName: "NVS",
  companySubtitle: "Network • Visibility • Stability",
  tagline: "AI & Digital Transformation Solution",
  description:
    "Engineering resilient networks, real-time operational visibility, and rock-solid software stability — powered by modern AI and digital transformation.",
  email: "hello@nvs.studio",
  location: "San Francisco & Remote",
  availability: "Accepting Q1/Q2 Projects",
  responseSla: "Under 24 hours",
  activeThemeSlug: DEFAULT_THEME_SLUG,
  allowThemeSwitch: true,
};

export const DEFAULT_SERVICES: ServiceData[] = [
  {
    slug: "web-saas",
    title: "Web & SaaS Platforms",
    description:
      "Multi-tenant web applications engineered for speed, reliability, and intuitive daily workflows from MVP through enterprise scale.",
    icon: "layers",
    deliverables: ["Next.js & React Apps", "Multi-Tenant APIs", "Billing & Auth"],
    displayOrder: 0,
    active: true,
  },
  {
    slug: "ai-automation",
    title: "AI Agents & Automation",
    description:
      "Production-grade LLM pipelines, document intelligence workflows, and retrieval systems with deterministic evaluation and guardrails.",
    icon: "cpu",
    deliverables: ["RAG Pipelines", "Agent Orchestration", "Eval Frameworks"],
    displayOrder: 1,
    active: true,
  },
  {
    slug: "mobile-engineering",
    title: "Mobile Engineering",
    description:
      "Fluid, offline-resilient iOS and Android applications built with shared architectures, strict accessibility, and native-grade polish.",
    icon: "smartphone",
    deliverables: ["React Native / iOS", "Offline Sync", "App Store Delivery"],
    displayOrder: 2,
    active: true,
  },
  {
    slug: "cloud-devops",
    title: "Cloud Architecture & DevOps",
    description:
      "Zero-downtime infrastructure, observability stacks, and automated CI/CD pipelines engineered to sustain high-throughput traffic.",
    icon: "cloud",
    deliverables: ["Kubernetes & IaC", "Telemetry Stacks", "Cost Optimization"],
    displayOrder: 3,
    active: true,
  },
  {
    slug: "design-systems",
    title: "UI/UX & Design Systems",
    description:
      "Accessible, token-driven component libraries and product interfaces that align engineering velocity with crisp brand identity.",
    icon: "compass",
    deliverables: ["Design Tokens", "Component Libraries", "Interactive Prototypes"],
    displayOrder: 4,
    active: true,
  },
  {
    slug: "modernization",
    title: "Legacy Modernization",
    description:
      "Incremental migrations from fragile monoliths to modular, observable services without halting feature delivery or risking downtime.",
    icon: "refresh",
    deliverables: ["System Audits", "Zero-Downtime Cuts", "Performance Tuning"],
    displayOrder: 5,
    active: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialData[] = [
  {
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "PulseGrid Inc.",
    quote:
      "NVS rebuilt our telemetry ingestion pipeline and dashboard in fourteen weeks. Query latency dropped over 3x while handling a billion daily events without a single paging incident.",
    outcome: "3.4x faster queries",
    displayOrder: 0,
    published: true,
  },
  {
    author: "Marcus Chen",
    role: "Co-founder & CTO",
    company: "VelaPay",
    quote:
      "Rarely do you find a studio that understands double-entry ledger invariants as deeply as visual craft. Our treasury platform shipped ahead of our Series A milestone.",
    outcome: "$42M monthly volume",
    displayOrder: 1,
    published: true,
  },
  {
    author: "Priya Nair",
    role: "Head of Product",
    company: "CortexOps",
    quote:
      "They turned an ambiguous AI automation idea into an auditable document platform our enterprise clients trust in production every day. Crisp communication from day one.",
    outcome: "98.4% extraction accuracy",
    displayOrder: 2,
    published: true,
  },
];

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    slug: "pulsegrid",
    title: "PulseGrid",
    tagline: "Real-time distributed telemetry and observability platform.",
    summary:
      "Re-engineered ingestion pipeline and live flamegraph console processing 1.2B+ daily events with sub-second trace queries.",
    primaryCategory: "Developer Tools",
    categories: ["Developer Tools", "Cloud & Data"],
    year: "2026",
    timeline: "14 Weeks",
    client: "PulseGrid Inc.",
    featured: true,
    published: true,
    displayOrder: 0,
    coverImage: "/images/projects/pulsegrid.jpg",
    highlightPills: ["14ms p99 Latency", "99.99% Availability"],
    metrics: [
      { value: "3.4x", label: "Faster Queries", note: "Median trace waterfall lookup" },
      { value: "1.2B", label: "Events / Day", note: "Zero-drop streaming ingestion" },
      { value: "99.99%", label: "Uptime SLA", note: "Multi-region Kubernetes setup" },
    ],
    techStack: ["Next.js", "TypeScript", "Go", "ClickHouse", "Kafka", "Kubernetes", "OpenTelemetry"],
    deliverables: ["Web Console", "Ingestion Engine", "Alerting Service"],
    challenge:
      "PulseGrid's legacy time-series database buckled under high-cardinality trace tags, causing 40-second query timeouts during production outages and driving cloud storage spend up 65% quarter over quarter.",
    solution:
      "We designed a streaming Go ingestion layer backed by Kafka partitioning and columnar ClickHouse storage, paired with a crisp browser-based flamegraph explorer that streams spans incrementally as engineers drill into anomalies.",
    architectureHighlights: [
      {
        index: "01",
        title: "High-Throughput Go Ingest",
        description:
          "Batched gRPC collectors compress and validate OpenTelemetry payloads in memory before writing to partitioned Kafka topics.",
      },
      {
        index: "02",
        title: "Columnar Trace Indexing",
        description:
          "Custom ClickHouse materialized views and bloom filters slash high-cardinality lookup times from seconds to milliseconds.",
      },
      {
        index: "03",
        title: "Adaptive Tail Sampling",
        description:
          "Captures 100% of error and slow traces automatically while keeping healthy traffic sampling within strict storage budgets.",
      },
    ],
    liveUrl: "https://pulsegrid.example.com",
    githubUrl: "https://github.com/nvs-studio/pulsegrid-demo",
  },
  {
    slug: "velapay",
    title: "VelaPay",
    tagline: "Global multi-currency settlement and ledger API.",
    summary:
      "Double-entry treasury workspace and automated payout orchestration engine powering $42M in monthly B2B volume.",
    primaryCategory: "SaaS & Web Apps",
    categories: ["SaaS & Web Apps", "Cloud & Data"],
    year: "2026",
    timeline: "12 Weeks",
    client: "VelaPay Financial",
    featured: true,
    published: true,
    displayOrder: 1,
    coverImage: "/images/projects/velapay.jpg",
    highlightPills: ["$1.4B Processed", "0.02% Error Rate"],
    metrics: [
      { value: "$42M", label: "Monthly Volume", note: "Automated cross-border payouts" },
      { value: "18", label: "Currencies Live", note: "Real-time FX reconciliation" },
      { value: "0.02%", label: "Exception Rate", note: "Idempotent ledger verification" },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Temporal", "Stripe API"],
    deliverables: ["Treasury Dashboard", "Ledger Core API", "Webhook Engine"],
    challenge:
      "Finance teams relied on fragile spreadsheets and manual bank CSV uploads across four regions, creating multi-day reconciliation delays and costly duplicate payout risks.",
    solution:
      "NVS architected an immutable double-entry ledger backed by PostgreSQL serializable transactions and Temporal workflows, surfaced through a calm, auditable web workspace with granular approval rules.",
    architectureHighlights: [
      {
        index: "01",
        title: "Immutable Double-Entry Core",
        description:
          "Every movement writes balanced debit and credit journal entries with strict idempotency keys to guarantee zero drift.",
      },
      {
        index: "02",
        title: "Durable Payout Orchestration",
        description:
          "Temporal state machines safely coordinate bank rail retries, FX lock windows, and compliance holds across time zones.",
      },
      {
        index: "03",
        title: "Instant Audit Exports",
        description:
          "Real-time reconciliation snapshots sync directly into ERP accounting systems with cryptographic checksums.",
      },
    ],
    liveUrl: "https://velapay.example.com",
    githubUrl: null,
  },
  {
    slug: "cortexops",
    title: "CortexOps",
    tagline: "Enterprise AI workflow and document intelligence suite.",
    summary:
      "Visual agent pipeline builder that parses contracts, invoices, and compliance policies with verified citation trails.",
    primaryCategory: "AI & Automation",
    categories: ["AI & Automation", "SaaS & Web Apps"],
    year: "2026",
    timeline: "10 Weeks",
    client: "CortexOps Labs",
    featured: true,
    published: true,
    displayOrder: 2,
    coverImage: "/images/projects/cortexops.jpg",
    highlightPills: ["98.4% Accuracy", "420ms Retrieval"],
    metrics: [
      { value: "98.4%", label: "Extraction Accuracy", note: "Benchmarked across 120k docs" },
      { value: "74%", label: "Manual Work Cut", note: "Automated policy triage" },
      { value: "420ms", label: "Median Retrieval", note: "Hybrid semantic + BM25 search" },
    ],
    techStack: ["React", "TypeScript", "Python", "pgvector", "FastAPI", "OpenAI API", "Docker"],
    deliverables: ["Workflow Studio", "RAG Pipeline", "Eval Dashboard"],
    challenge:
      "Legal and operations teams needed to automate high-stakes document reviews without risking hallucinated summaries or losing source-page traceability required for enterprise audits.",
    solution:
      "We built a visual node-based orchestration canvas where analysts compose ingestion, chunking, retrieval, and verification steps—complete with inline page citations and automated regression evaluations.",
    architectureHighlights: [
      {
        index: "01",
        title: "Hybrid Vector + Keyword Search",
        description:
          "Combines dense pgvector embeddings with lexical ranking to capture both exact clause numbers and semantic intent.",
      },
      {
        index: "02",
        title: "Citation-Locked Outputs",
        description:
          "Structured JSON schemas enforce bounding-box source references on every extracted field before reaching reviewers.",
      },
      {
        index: "03",
        title: "Continuous Prompt Evals",
        description:
          "Golden dataset runs execute automatically on every workflow change, preventing silent accuracy regressions.",
      },
    ],
    liveUrl: "https://cortexops.example.com",
    githubUrl: "https://github.com/nvs-studio/cortexops-sdk",
  },
  {
    slug: "stratahealth",
    title: "StrataHealth",
    tagline: "Cross-platform telemedicine and patient care mobile app.",
    summary:
      "HIPAA-ready iOS and Android experience uniting video visits, vitals tracking, and asynchronous clinician messaging.",
    primaryCategory: "Mobile",
    categories: ["Mobile", "SaaS & Web Apps"],
    year: "2025",
    timeline: "16 Weeks",
    client: "StrataHealth Care",
    featured: true,
    published: true,
    displayOrder: 3,
    coverImage: "/images/projects/stratahealth.jpg",
    highlightPills: ["4.9★ App Rating", "62k Active Patients"],
    metrics: [
      { value: "62k", label: "Active Patients", note: "Onboarded within 6 months" },
      { value: "4.9★", label: "Store Rating", note: "Across iOS and Android" },
      { value: "38%", label: "Fewer No-Shows", note: "Smart reminders & instant joins" },
    ],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "WebRTC", "AWS"],
    deliverables: ["iOS & Android Apps", "Clinician Web Portal", "HIPAA Infra"],
    challenge:
      "Patients abandoned appointments due to clunky browser links, fragmented medication histories, and poor connectivity on mobile networks during follow-up consultations.",
    solution:
      "We crafted an approachable, offline-first mobile experience featuring one-tap WebRTC video visits, encrypted vitals syncing, and clear care checklists co-designed with practicing clinicians.",
    architectureHighlights: [
      {
        index: "01",
        title: "Offline-First Care Timeline",
        description:
          "Local encrypted caching keeps appointment details, care plans, and prescriptions accessible even on low-bandwidth connections.",
      },
      {
        index: "02",
        title: "Adaptive Video Engine",
        description:
          "Automatic bitrate fallback seamlessly transitions shaky video calls to crisp audio without dropping active consultations.",
      },
      {
        index: "03",
        title: "End-to-End Encrypted Messaging",
        description:
          "Strict RBAC, audit logging, and KMS-managed keys safeguard sensitive patient-to-clinician communications.",
      },
    ],
    liveUrl: "https://stratahealth.example.com",
    githubUrl: null,
  },
  {
    slug: "forgedb-studio",
    title: "ForgeDB Studio",
    tagline: "Browser-native visual schema and SQL migration IDE.",
    summary:
      "Collaborative database workspace letting engineering teams diagram ER schemas, preview SQL diffs, and ship safe migrations.",
    primaryCategory: "Developer Tools",
    categories: ["Developer Tools", "SaaS & Web Apps"],
    year: "2025",
    timeline: "11 Weeks",
    client: "ForgeDB Systems",
    featured: true,
    published: true,
    displayOrder: 4,
    coverImage: "/images/projects/forgedb-studio.jpg",
    highlightPills: ["28k Dev Users", "0 Failed Rollbacks"],
    metrics: [
      { value: "28k", label: "Monthly Devs", note: "Organic developer adoption" },
      { value: "4.6x", label: "Faster Reviews", note: "Visual PR schema diffs" },
      { value: "100%", label: "Safe Rollbacks", note: "Verified dry-run execution" },
    ],
    techStack: ["Next.js", "TypeScript", "Rust / WASM", "PostgreSQL", "Tailwind CSS", "GitHub App"],
    deliverables: ["Browser Schema IDE", "WASM SQL Parser", "GitHub Integration"],
    challenge:
      "Backend engineers struggled to spot destructive table locks and subtle foreign-key mistakes inside sprawling raw SQL pull requests across large monorepos.",
    solution:
      "NVS built a snappy canvas IDE powered by a Rust-compiled WebAssembly SQL parser that runs entirely client-side, visualizing entity relationships alongside live migration lock warnings.",
    architectureHighlights: [
      {
        index: "01",
        title: "Client-Side WASM SQL Engine",
        description:
          "Parses and diffs thousands of lines of Postgres DDL directly in the browser with sub-20ms feedback loops.",
      },
      {
        index: "02",
        title: "Lock-Risk Static Analyzer",
        description:
          "Flags blocking index builds, unsafe column renames, and missing defaults before migrations ever reach staging.",
      },
      {
        index: "03",
        title: "GitHub PR Sync",
        description:
          "Automatically posts interactive schema diagrams and down-migration previews on every database pull request.",
      },
    ],
    liveUrl: "https://forgedb.example.com",
    githubUrl: "https://github.com/nvs-studio/forgedb-studio",
  },
  {
    slug: "kinetix-logistics",
    title: "Kinetix Logistics",
    tagline: "Predictive fleet routing and warehouse analytics engine.",
    summary:
      "Geospatial dispatch console combining live GPS telemetry with demand forecasting to cut regional delivery costs.",
    primaryCategory: "Cloud & Data",
    categories: ["Cloud & Data", "AI & Automation"],
    year: "2025",
    timeline: "13 Weeks",
    client: "Kinetix Freight",
    featured: true,
    published: true,
    displayOrder: 5,
    coverImage: "/images/projects/kinetix-logistics.jpg",
    highlightPills: ["97.8% On-Time", "18% Fuel Saved"],
    metrics: [
      { value: "97.8%", label: "On-Time Rate", note: "Up from 88.4% baseline" },
      { value: "18%", label: "Fuel Reduction", note: "Dynamic route optimization" },
      { value: "240k", label: "Daily Telemetry", note: "GPS pings per active fleet" },
    ],
    techStack: ["Next.js", "TypeScript", "Go", "Python", "ClickHouse", "PostGIS", "Terraform"],
    deliverables: ["Dispatch Map Console", "Forecasting Engine", "Telemetry API"],
    challenge:
      "Regional dispatchers scheduled over 600 daily routes using static spreadsheets, leaving trucks under-loaded while weather delays caused cascading warehouse bottlenecks.",
    solution:
      "We paired a high-frequency PostGIS telemetry backend with a clean geospatial dispatch interface that recalculates optimal multi-stop routes in seconds whenever hub constraints change.",
    architectureHighlights: [
      {
        index: "01",
        title: "Streaming Geospatial Indexing",
        description:
          "Processes hundreds of GPS pings per second to compute accurate hub ETAs and dwell-time anomaly alerts.",
      },
      {
        index: "02",
        title: "Constraint-Aware Routing Solver",
        description:
          "Balances payload capacity, driver hours, and live traffic windows to reduce empty return mileage.",
      },
      {
        index: "03",
        title: "Executive Hub Telemetry",
        description:
          "Unified throughput charts compare regional fulfillment SLAs side by side with drill-down shift filters.",
      },
    ],
    liveUrl: "https://kinetix.example.com",
    githubUrl: null,
  },
];
