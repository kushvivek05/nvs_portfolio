# NVS — Network • Visibility • Stability

Official company website and interactive software showcase for **NVS** (**AI & Digital Transformation Solution**).

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, a **config-based theme system**, and **Prisma ORM + MySQL 8.4** with versioned SQL migrations.

## Features

- **Config-Based Theme System:** CSS-variable-driven themes (`editorial-light` default, `dark-precision`, `emerald-light`, `midnight-indigo`) stored in `src/config/themes.ts` and persisted in MySQL (`theme_configs` & `site_settings`) with a zero-FOUC loader and optional navbar theme switcher.
- **Interactive Software Showcase:** Filterable Featured Work grid on `/`, full searchable archive on `/work`, and deep-dive case study pages on `/work/[slug]` with metrics, architecture highlights, and safe external links.
- **Lead Capture with Spam Protection:** Validated project inquiry form persisted in MySQL (`inquiries`) with honeypot filtering and per-IP rate limiting.
- **Production SEO & Security:** Dynamic `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, JSON-LD `Organization` schema, security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), custom error/loading boundaries, and `/api/health` endpoint.
- **Private Management Console:** Env-password-protected management console (unlinked from public pages and excluded from indexing and sitemaps) for theme configuration, inquiry triage, and project management.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```
Variables:
- `NEXT_PUBLIC_SITE_URL` — Public canonical origin (used for `sitemap.xml`, `robots.txt`, OpenGraph, and JSON-LD).
- `DATABASE_URL` — MySQL 8 connection string.
- `ADMIN_PASSWORD` — Strong password for the private management console.
- `ADMIN_SESSION_SECRET` — Long random secret used to HMAC-sign session cookies.

### 3. Database Setup (MySQL + Prisma)
Use an existing local MySQL 8 instance **or** start the included Docker Compose database:
```bash
docker compose up -d
```

Create the `nvs_portfolio` database (`utf8mb4_unicode_ci`), apply all versioned migrations, and seed default themes, settings, showcase projects, services, and testimonials in one command:
```bash
npm run db:setup
```
Or run each step individually:
```bash
npm run db:create          # runs CREATE DATABASE IF NOT EXISTS ... utf8mb4_unicode_ci
npx prisma migrate deploy  # applies prisma/migrations/*
npm run db:seed            # seeds default content idempotently
```
For local schema changes, run:
```bash
npm run db:migrate
```

### 4. Run Locally
```bash
npm run dev
```

### 5. Production Build & Start
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

> **Tip:** Avoid running `npm run build` while `npm run dev` is active, as both share the `.next/` directory.

## Adding or Customizing Themes

Define a new preset inside `src/config/themes.ts` (or insert a row into `theme_configs` in MySQL), then run `npm run db:seed`. Every UI surface reads semantic CSS tokens (`--theme-canvas`, `--theme-surface`, `--theme-ink`, `--theme-accent`, etc.) automatically.

## Key Endpoints

- `/` — Flagship landing page
- `/work` — Searchable & category-filterable showcase archive
- `/work/[slug]` — Individual case studies
- `/sitemap.xml` — Dynamic XML sitemap (public pages only)
- `/robots.txt` — Search crawler rules
- `/manifest.webmanifest` — Web app manifest
- `/api/health` — Database & app health check
- `/api/projects` — Public showcase API
- `/api/themes` — Public theme configuration API
- `/api/inquiries` — Public inquiry submission endpoint
