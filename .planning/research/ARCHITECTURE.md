# Architecture Research

**Domain:** Static-export Next.js App Router portfolio (multi-role SWE / QA / UI-UX internship portfolio)
**Researched:** 2026-12-14
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                     Static Build & Deployment Target (`out/`)                │
│         Pre-rendered HTML/CSS/JS served by Vercel Static or GitHub Pages     │
└───────────────────────────────────────▲──────────────────────────────────────┘
                                        │ next build (output: 'export')
┌───────────────────────────────────────┴──────────────────────────────────────┐
│                        App Router Static Routes (RSC)                        │
│  ┌───────────┐  ┌──────────────┐  ┌───────────────────┐  ┌────────────────┐  │
│  │  / (Home) │  │  /projects   │  │ /projects/[slug]  │  │ /certificates  │  │
│  │  Overview │  │  Catalog     │  │ (generateStatic-  │  │ & /leadership  │  │
│  └─────┬─────┘  └──────┬───────┘  │  Params + false)  │  └───────┬────────┘  │
│        │               │          └─────────┬─────────┘          │           │
├────────┴───────────────┴────────────────────┴────────────────────┴───────────┤
│                  Interactive Client Islands ('use client')                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐  ┌─────────┐  │
│  │ Role & Tech      │  │ Quick-View       │  │ ThemeProvider │  │ Contact │  │
│  │ Filter Controller│  │ Modal / Drawer   │  │ & Toggle      │  │ & Copy  │  │
│  └────────┬─────────┘  └────────┬─────────┘  └───────────────┘  └─────────┘  │
│           │                     │                                            │
├───────────┴─────────────────────┴────────────────────────────────────────────┤
│                  Shared Presentational Domain Components                     │
│  ┌───────────────────┐  ┌────────────────────┐  ┌─────────────────────────┐  │
│  │ ProjectCaseStudy  │  │ CertificateCard &  │  │ LeadershipCard &        │  │
│  │ (Page & Modal UI) │  │ VerificationBadge  │  │ ImpactMetrics           │  │
│  └─────────▲─────────┘  └─────────▲──────────┘  └────────────▲────────────┘  │
├────────────┼──────────────────────┼──────────────────────────┼───────────────┤
│            └──────────────────────┴──────────────────────────┘               │
│                  Typed Content Selectors & Validators (`src/lib/content`)    │
├──────────────────────────────────────────────────────────────────────────────┤
│                  Structured Content Layer (`src/data/*.ts` + `src/types/`)   │
│  ┌───────────┐  ┌──────────────┐  ┌──────────────┐  ┌─────────────────────┐  │
│  │ profile   │  │ projects     │  │ certificates │  │ leadership          │  │
│  └───────────┘  └──────────────┘  └──────────────┘  └─────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| **Typed Content Data (`src/data/`)** | Single source of truth for USM profile, projects (Dev/QA/UI-UX evidence), verified certs, leadership roles, and resume asset metadata | Plain TypeScript modules (`as const` / `satisfies`) or validated JSON imported at build time |
| **Content Selectors (`src/lib/content.ts`)** | Pure query/filter helpers (`getFeaturedProjects`, `getProjectBySlug`, `getAllProjectSlugs`, `filterByRoleAndTech`) | Pure TS functions with zero runtime/server I/O; usable in both RSCs and client islands |
| **App Shell & Theme (`src/components/layout/`)** | Global navigation, persistent theme toggle, footer, skip-to-content link, zero-flash theme script | `next-themes` (`ThemeProvider` with `attribute="class"`) + `suppressHydrationWarning` on `<html>` |
| **Client Filter Islands (`src/components/filters/`)** | Instant `All` / `Software Dev` / `QA & Testing` / `UI/UX` role tabs and tech-stack pill filtering without network requests | `'use client'` wrapper receiving pre-fetched array props from RSC page |
| **Quick-View Modal / Drawer (`src/components/ui/ModalDrawer.tsx`)** | Accessible overlay on `/` and `/projects` for <30s scanning without losing scroll/filter context | Native `<dialog>` or Radix/Headless-style focus-trapped dialog with Escape, backdrop click, focus return, and deep-link CTA to `/projects/[slug]` |
| **Shared Domain Views (`src/components/domain/`)** | Consistent rendering of project engineering summaries, QA evidence, UI/UX artifacts, cert verification badges, and leadership metrics | Pure presentational components accepting `variant?: 'modal' \| 'page'` so `/` modals and `/projects/[slug]` never drift |
| **Static Route Pages (`src/app/`)** | SEO metadata, semantic page landmarks, and build-time HTML generation for every route | Next.js App Router Server Components (`generateStaticParams` + `dynamicParams = false` on `[slug]`) |
| **Zero-Friction CTA Bar (`src/components/cta/`)** | Instant resume PDF download, one-click email copy with toast/status feedback, `mailto:`, GitHub/LinkedIn links | Client button using `navigator.clipboard.writeText` with `aria-live="polite"` confirmation + standard `<a download>` for `/resume.pdf` |

## Recommended Project Structure

```
portfolio/
├── public/
│   ├── resume/
│   │   └── usm-swe-intern-resume.pdf   # Static downloadable resume PDF
│   └── images/
│       ├── projects/                   # Static screenshots, wireframes, QA reports
│       └── og-card.png                 # Social preview image
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout, fonts, ThemeProvider, Navbar, Footer
│   │   ├── globals.css                 # Tailwind CSS + editorial design tokens
│   │   ├── page.tsx                    # / (30-second recruiter overview + interactive island)
│   │   ├── not-found.tsx               # Custom 404 static page
│   │   ├── projects/
│   │   │   ├── page.tsx                # /projects (full filterable catalog + quick-view)
│   │   │   └── [slug]/
│   │   │       └── page.tsx            # /projects/[slug] (full case study + evidence)
│   │   ├── certificates/
│   │   │   └── page.tsx                # /certificates (filterable credentials + verify URLs)
│   │   └── leadership/
│   │       └── page.tsx                # /leadership (USM societies, events, impact metrics)
│   ├── data/
│   │   ├── profile.ts                  # Candidate info, USM degree/CGPA slot, contact links
│   │   ├── projects.ts                 # Projects with engineering, QA, and UI/UX evidence
│   │   ├── certificates.ts             # Verified certifications with IDs & verification URLs
│   │   └── leadership.ts               # USM leadership & extracurricular impact records
│   ├── types/
│   │   └── portfolio.ts                # Shared strict TypeScript interfaces & role enums
│   ├── lib/
│   │   ├── content.ts                  # Pure selectors, slug lookup, role/tag filtering
│   │   ├── assets.ts                   # basePath-safe asset URL helper for GH Pages/Vercel
│   │   └── cn.ts                       # Classname merge helper
│   ├── components/
│   │   ├── ui/                         # Primitives: ModalDrawer, Badge, Button, ThemeToggle
│   │   ├── layout/                     # Navbar, MobileNav, Footer, ThemeProvider, SectionHeader
│   │   ├── cta/                        # RecruiterCtaBar, CopyEmailButton, ResumeDownloadLink
│   │   └── domain/                     # ProjectCard, ProjectCaseStudy, ProjectExplorer,
│   │                                   # CertificateCard, CertificateExplorer, LeadershipCard
├── tests/
│   ├── unit/                           # Vitest + RTL component & data-integrity tests
│   └── e2e/                            # Playwright specs run against static `out/` build
├── next.config.ts                      # output: 'export', images: { unoptimized: true }
├── vitest.config.ts
└── playwright.config.ts
```

### Structure Rationale

- **`src/data/` + `src/types/`:** Isolates all portfolio content from UI rendering. Replacing placeholder USM data with real projects, certificates, and leadership entries requires editing only `src/data/*.ts`, enforced by TypeScript at build time.
- **`src/components/domain/`:** Separates domain-specific presentation (`ProjectCaseStudy`, `CertificateCard`, `LeadershipCard`) from route files (`src/app/**/page.tsx`) so `/` quick-view modals and `/projects/[slug]` detail pages share one canonical UI implementation.
- **`src/components/ui/` vs `src/components/domain/`:** Keeps generic accessibility primitives (focus-trapped `ModalDrawer`, `ThemeToggle`, `Badge`) decoupled from portfolio business fields, making unit testing and UI refinement straightforward.
- **`tests/unit/` vs `tests/e2e/`:** Separates fast `jsdom` component/schema verification (Vitest + RTL) from real-browser static-bundle verification (Playwright serving `out/`).

## Architectural Patterns

### Pattern 1: Strongly Typed Content Schema with Evidence Blocks

**What:** Model every portfolio entity in `src/types/portfolio.ts` with explicit role tracks (`'software-dev' | 'qa-testing' | 'ui-ux'`) and structured evidence blocks rather than unstructured markdown blobs. Export `src/data/*.ts` typed with `satisfies` so TypeScript validates every record at compile time with zero runtime parsing overhead.
**When to use:** Always for static-export portfolios where content lives in Git and feeds multi-role filtering + structured detail views.
**Trade-offs:** Slightly more upfront schema design than Markdown/MDX files, but eliminates broken frontmatter, guarantees every project has Dev/QA/UI-UX fields cleanly rendered in both modals and full pages, and enables type-safe client filtering.

**Example:**
```typescript
// src/types/portfolio.ts
export type RoleTrack = 'software-dev' | 'qa-testing' | 'ui-ux';

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  featured: boolean;
  timeframe: string;
  roles: RoleTrack[];
  techStack: string[];
  links: { repo?: string; live?: string; figma?: string };
  engineering: {
    architecture: string;
    highlights: string[];
  };
  qaEvidence: {
    strategy: string;
    coverageOrMetrics: string[];
    pipelineOrBugNotes?: string;
  };
  uiuxArtifacts: {
    designGoal: string;
    accessibilityNotes: string[];
    artifactSummary: string;
  };
}
```

### Pattern 2: Shared Presentational Core + Client Quick-View Modal (No Intercepting Routes)

**What:** Do **not** use Next.js App Router Parallel/Intercepting Routes (`@modal/(.)projects/[slug]`) for the Home quick-view modal. Instead, render `/` and `/projects` with a lightweight `'use client'` explorer island that holds `selectedSlug` in React state (optionally reading/syncing `?preview=<slug>` via `window.history.replaceState`), opens an accessible `ModalDrawer`, and renders `<ProjectCaseStudy project={selected} variant="modal" />` alongside an explicit `<Link href={`/projects/${selected.slug}`}>Open full case study</Link>`. The dedicated `/projects/[slug]/page.tsx` route statically pre-renders `<ProjectCaseStudy project={project} variant="page" />`.
**When to use:** Mandatory whenever `output: 'export'` is enabled (GitHub Pages, S3, static CDNs) and both quick-view overlays and deep-linkable URLs are required.
**Trade-offs:** Clicking a project on `/` opens an instant zero-latency modal while keeping the `/` URL intact (or `?preview=`), whereas navigating directly to `/projects/[slug]` loads the full pre-rendered static HTML page. Avoids the fatal static-export failure where direct page refreshes on intercepted routes return 404 or broken modal-only layouts.

**Example:**
```tsx
// src/components/domain/ProjectExplorer.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ProjectItem, RoleTrack } from '@/types/portfolio';
import { filterProjects } from '@/lib/content';
import { ModalDrawer } from '@/components/ui/ModalDrawer';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export function ProjectExplorer({ projects }: { projects: ProjectItem[] }) {
  const [role, setRole] = useState<RoleTrack | 'all'>('all');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const visible = filterProjects(projects, { role });
  const selected = projects.find((p) => p.slug === activeSlug) ?? null;

  return (
    <>
      {/* Role filter tabs + project card grid */}
      <ModalDrawer
        open={Boolean(selected)}
        onClose={() => setActiveSlug(null)}
        title={selected?.title ?? ''}
      >
        {selected && (
          <>
            <ProjectCaseStudy project={selected} variant="modal" />
            <Link href={`/projects/${selected.slug}`}>
              Open full case study →
            </Link>
          </>
        )}
      </ModalDrawer>
    </>
  );
}
```

### Pattern 3: Zero-Flash Persistent Theme in Static Export

**What:** Use `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`) with `suppressHydrationWarning` on `<html>`, Tailwind CSS v4 `@custom-variant dark (&:where(.dark, .dark *));` (or v3 `darkMode: 'class'`), and a `mounted` guard inside `ThemeToggle`.
**When to use:** All statically exported Next.js sites with light/dark persistence.
**Trade-offs:** Adds a tiny ~1.5 KB dependency (`next-themes`), in exchange for automatic inline pre-paint script injection that prevents dark-mode flash (FOUC) and avoids React hydration mismatch errors on static HTML.

### Pattern 4: Static-Export Route & Asset Portability

**What:** Configure `next.config.ts` with `output: 'export'`, `images: { unoptimized: true }`, and optional env-driven `basePath` (`NEXT_PUBLIC_BASE_PATH`) for GitHub Pages subpath deployments (`https://<user>.github.io/<repo>/`) vs root Vercel deployments. Every dynamic route (`/projects/[slug]/page.tsx`) must export `export const dynamicParams = false;` and `generateStaticParams()`.
**When to use:** Always when targeting dual Vercel / GitHub Pages static portability.
**Trade-offs:** Requires unoptimized `<img>` or statically imported assets (no runtime `/_next/image` optimization server), so images in `public/images/` should be pre-sized/compressed WebP/PNG files.

## Data Flow

### Build-Time Static Generation Flow

```
src/data/{profile,projects,certificates,leadership}.ts
    ↓ (imported at build time)
src/lib/content.ts (pure selectors + slug enumeration)
    ↓
src/app/**/page.tsx (RSC) + generateStaticParams()
    ↓ (next build with output: 'export')
out/
├── index.html
├── projects/index.html
├── projects/<slug>/index.html
├── certificates/index.html
└── leadership/index.html
```

### Client Interaction & Recruiter Conversion Flow

```
Recruiter loads / (pre-rendered HTML + hydrated islands)
    ├── Clicks Role Filter ("QA & Testing") ──▶ Client state filters passed project array (0ms)
    ├── Clicks Project Card ("Quick View")   ──▶ ModalDrawer opens with ProjectCaseStudy (variant="modal")
    │       └── Clicks "Open full case study"──▶ Client navigation to /projects/[slug]/
    ├── Clicks "Download Resume"             ──▶ Direct browser download of /resume/usm-swe-intern-resume.pdf
    ├── Clicks "Copy Email"                  ──▶ navigator.clipboard.writeText + aria-live status
    └── Clicks Theme Toggle                  ──▶ next-themes updates localStorage + html.classList
```

### Key Data Flows

1. **Multi-Role Project Discovery:** `app/page.tsx` and `app/projects/page.tsx` import `projects` at build time and pass the typed array into `<ProjectExplorer />`. Filtering by `RoleTrack` or `techStack` happens purely in memory on the client without network calls or route reloads.
2. **Modal-to-Deep-Route Continuity:** Clicking a project card on `/` opens `<ModalDrawer />` rendering `<ProjectCaseStudy variant="modal" />` (highlighting summary, engineering highlights, QA metrics, and UI/UX artifacts). Clicking "Open full case study" navigates to `/projects/[slug]`, which was statically generated from the exact same `ProjectItem` record.
3. **Credential Verification:** `/certificates/page.tsx` passes `certificates` to `<CertificateExplorer />` for issuer/skill filtering; every card renders an external verification link (`rel="noopener noreferrer" target="_blank"`) pointing directly to the issuer's verification URL alongside credential ID and issue date.

## Testing & Verification Architecture

To keep quality reliable across static export, unit behavior, and accessibility without over-engineering:

| Layer | Tooling | What It Verifies |
|-------|---------|------------------|
| **1. Schema & Content Integrity** | TypeScript (`tsc --noEmit`) + Vitest data suite | Unique project slugs, valid `RoleTrack` tags, non-empty QA/UI-UX evidence fields, valid `verifyUrl` formats, and existence of referenced `/public` files (e.g. `resume.pdf`) |
| **2. Component & A11y Behavior** | Vitest + React Testing Library (`jsdom`) | Role/tech filtering accuracy, `ModalDrawer` open/close via click & `Escape` & focus return, `CopyEmailButton` clipboard + `aria-live` feedback, `ThemeToggle` mounted guard |
| **3. Static Export E2E Verification** | Playwright against `npm run build && npx serve out` | All static routes (`/`, `/projects`, `/projects/[slug]`, `/certificates`, `/leadership`) return HTTP 200; direct browser reload on `/projects/[slug]` succeeds; no broken images/assets; theme persists across reload |

## Suggested Build Order (Dependencies)

1. **Foundation & Data Contracts:** Next.js `output: 'export'` config, Tailwind CSS v4 + editorial tokens, `src/types/portfolio.ts`, realistic USM placeholder datasets in `src/data/`, and pure selectors in `src/lib/content.ts` (+ Vitest data validation test).
2. **App Shell, Theme & Conversion Primitives:** `ThemeProvider`, `ThemeToggle`, `Navbar`/`Footer`, `RecruiterCtaBar` (`CopyEmailButton`, `ResumeDownloadLink`, GitHub/LinkedIn links), and `ModalDrawer` accessible primitive.
3. **Shared Domain Views & Home Overview (`/`):** `ProjectCaseStudy`, `ProjectCard`, `ProjectExplorer`, `CertificateCard`, `LeadershipCard`, and the 30-second `/` landing page assembling hero, USM academic context, featured work with quick-view modal, credentials preview, and leadership highlights.
4. **Dedicated Multi-Page Routes:** `/projects` (full catalog + role/tech filters), `/projects/[slug]` (`generateStaticParams` + `dynamicParams = false` + full evidence layout), `/certificates` (filterable credentials + verification badges), and `/leadership` (USM leadership & measurable impact).
5. **Static Export Hardening & Test Suite:** Production `next build` verification (`out/`), Playwright E2E suite against served `out/`, keyboard/contrast accessibility pass, and GitHub Pages/Vercel deployment config.

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 1 recruiter–10k views/mo (typical student portfolio) | Pure static export (`out/`) on Vercel or GitHub Pages CDN handles traffic at zero cost with sub-second TTFB. |
| 10–30+ projects / certs | Current in-memory client filtering over typed TS arrays remains instantaneous (<1ms); consider splitting large case-study screenshots via lazy `loading="lazy"` images. |
| Future migration to MDX/CMS | Keep `src/lib/content.ts` as the sole data boundary; swap `src/data/*.ts` imports inside `content.ts` without changing UI components or route contracts. |

### Scaling Priorities

1. **First bottleneck:** Uncompressed project screenshots/wireframes inflating page weight — mitigate with pre-compressed WebP assets and `loading="lazy"` on below-the-fold images.
2. **Second bottleneck:** Subpath asset breaks (`404` on `/resume.pdf` or images) when deploying to GitHub Pages `username.github.io/repo` — mitigate with a single `assetPath()` helper in `src/lib/assets.ts` reading `NEXT_PUBLIC_BASE_PATH`.

## Anti-Patterns

### Anti-Pattern 1: Using App Router Intercepting Routes (`(.)projects/[slug]`) with `output: 'export'`

**What people do:** Implement Home modals using Next.js parallel routes (`@modal`) + intercepting routes (`(.)projects/[slug]`) alongside `output: 'export'`.
**Why it's wrong:** Intercepting routes require a server runtime to distinguish soft client transitions from hard URL loads. Under static export, direct refreshes or shared links to `/projects/[slug]` break with 404s or render malformed modal-only HTML.
**Do this instead:** Keep `/projects/[slug]` as a standard static route (`generateStaticParams` + `dynamicParams = false`) and render the `/` quick-view modal via a `'use client'` dialog sharing `<ProjectCaseStudy />`.

### Anti-Pattern 2: Importing Server-Only APIs (`fs`, `headers()`, `cookies()`, Route Handlers)

**What people do:** Read JSON files via Node `fs` inside client-reachable modules or add `/api/contact` route handlers in a static portfolio.
**Why it's wrong:** `next build` with `output: 'export'` fails or strips dynamic server APIs, and `/api/*` routes do not exist on static hosts like GitHub Pages.
**Do this instead:** Import `src/data/*.ts` directly as ES modules at build time, and use static `mailto:`, one-click clipboard copy, and static PDF assets in `public/`.

### Anti-Pattern 3: Duplicating Project Markup Between Modal and `[slug]` Page

**What people do:** Build one JSX layout for the Home quick-view modal and a separate JSX layout on `/projects/[slug]/page.tsx`.
**Why it's wrong:** QA evidence, UI/UX artifacts, and engineering summaries drift out of sync whenever content or styling changes.
**Do this instead:** Extract `<ProjectCaseStudy project={...} variant="modal" | "page" />` in `src/components/domain/` and render it in both contexts.

### Anti-Pattern 4: Testing Only Against `next dev`

**What people do:** Run E2E tests exclusively against `next dev` without verifying the exported `out/` directory.
**Why it's wrong:** `next dev` hides static-export errors such as missing `generateStaticParams`, unconfigured `images: { unoptimized: true }`, trailing-slash mismatches, and broken `basePath` asset links.
**Do this instead:** Configure Playwright's `webServer` to run `npm run build && npx serve out` so E2E tests validate the exact static artifacts deployed to production.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| **Vercel / GitHub Pages** | Static artifact deployment (`out/` directory) | GitHub Pages under a project repo requires `basePath` + `assetPrefix` via `NEXT_PUBLIC_BASE_PATH`; custom domain or Vercel uses root `""` |
| **Credential Issuers (Coursera, AWS, Google, USM, etc.)** | Outbound `<a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">` | Validate URLs in unit tests; zero runtime API calls |
| **Browser Clipboard & Mail Client** | `navigator.clipboard.writeText(email)` + `mailto:` fallback | Guard clipboard call in `try/catch` for restricted browser contexts |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| `src/data/*` ↔ `src/lib/content.ts` | Direct ES module imports | Only `content.ts` transforms/filters raw datasets |
| `src/app/**/page.tsx` (RSC) ↔ `src/components/domain/*` (`'use client'`) | Serialized plain JSON/TS props | All props passed across the RSC boundary must be plain serializable objects (no functions/Date instances) |
| `ModalDrawer` ↔ `ProjectCaseStudy` | React children + `variant="modal"` prop | `ModalDrawer` owns focus trap, Escape handling, and scroll lock; `ProjectCaseStudy` owns domain layout |

## Sources

- [Next.js Static Exports Official Documentation (`output: 'export'`, `generateStaticParams`, `images.unoptimized`, unsupported features)](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Next.js App Router Testing with Vitest & Playwright](https://nextjs.org/docs/app/building-your-application/testing/vitest)
- [next-themes App Router & Static Export Integration](https://github.com/pacocoursey/next-themes)
- [USM Software Engineering Portfolio Requirements & Decisions](file:///D:/PortfolioInternship/.planning/PROJECT.md)

---
*Architecture research for: Static-export Next.js App Router portfolio*
*Researched: 2026-12-14*
