# Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview - Research

**Researched:** 2026-12-15
**Domain:** Next.js 16.5.1 App Router Static Export (`output: 'export'`), Shared Layout Shell, Multi-Page Navigation, Zero-Friction Recruiter Conversion
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Extract the sticky header and site footer out of `src/app/page.tsx` into shared App Shell components (`SiteHeader` and `SiteFooter`) mounted in `src/app/layout.tsx` so `/`, `/projects`, `/certificates`, and `/leadership` share consistent navigation, global Resume download CTA, `ThemeToggle`, and skip-to-content link.
- **D-02:** Point primary top navigation links to the multi-page App Router routes (`/` Home, `/projects` Projects, `/certificates` Certificates, `/leadership` Leadership) using `next/link` so `basePath` and `trailingSlash` work cleanly under static export.
- **D-03:** Ship lightweight, statically pre-rendered pages for `/projects`, `/certificates`, and `/leadership` during Phase 2 backed by `src/lib/content.ts` so every navbar link and Home teaser link returns HTTP 200 in `out/` immediately before Phases 3 and 4 expand those routes.
- **D-04:** Highlight the active navigation item using a subtle `bg-surface-muted` pill with `text-ink` and `aria-current="page"` via `usePathname()` (normalizing trailing slashes for `trailingSlash: true`).
- **D-05:** Keep `/` focused as a compact <30-second recruiter overview: Hero + 4-column Recruiter Quick-Facts strip + 4 Featured Projects + Categorized Technical Stack (`Development`, `QA & Testing`, `UI/UX & Tooling`) + compact Work Experience (`Sri Ranting Classic's Restaurant`) + compact 2-item teaser previews for Certifications (`View all 6 certifications →` linking to `/certificates`) and USM Leadership (`View all 4 leadership roles →` linking to `/leadership`).
- **D-06:** Display the `Sri Ranting Classic's Restaurant` Accounting Manager & POS interface redesign work experience on both `/` (compact card) and `/leadership` (full details) so recruiters scanning `/` immediately see real-world work history.
- **D-07:** Reuse the existing `ProjectShowcase` component (role filter + `@base-ui/react/dialog` Quick View Evidence) on `/` and add a `View all projects →` link to `/projects` (zero rework of working UI; `/projects` can reuse `ProjectShowcase` cleanly in Phase 2 until Phase 3 adds tech-stack filtering, `?role=` sync, and `/projects/[slug]` deep-dive links).
- **D-08:** Keep mobile (`< 768px`) navigation as a compact inline horizontal nav strip below the header row (`Home`, `Projects`, `Certificates`, `Leadership`) with `min-h-11` (`44px`) hit targets and zero hamburger/drawer JS state bloat.
- **D-09:** Keep the Hero primary CTA cluster at 4 grouped actions (`Download Resume (PDF)`, `Copy email`, `GitHub`, `LinkedIn`) per `01-UI-SPEC.md`, with `mailto:` available in the Contact CTA block on `/` and in the global `SiteFooter`.
- **D-10:** Render `SiteFooter` as a compact global conversion bar across all routes (`Download Resume (PDF)`, `Copy email`, `mailto:` link, `GitHub`, `LinkedIn`, plus editorial colophon), while keeping the prominent recruiter Contact CTA card at the bottom of `/`.

### the agent's Discretion
- Exact component file paths under `src/components/layout/` and `src/components/home/` (following existing `ThemeProvider.tsx`, `ThemeToggle.tsx`, `CopyEmailButton.tsx`, `ProjectShowcase.tsx` conventions).
- Exact copy and compact layout rhythm for the 2-item Certifications and Leadership teasers on `/` and the lightweight Phase 2 `/projects`, `/certificates`, and `/leadership` pages (adhering strictly to `01-UI-SPEC.md` tokens, zero eyebrows, zero backdrop-blur, `font-mono` regular 400, `max-w-[70ch]`, `min-h-11` targets).

### Deferred Ideas (OUT OF SCOPE)
- **Phase 4 (`CERT-02`) — Local PDF Certificate Proof:** User wants clickable certificate credentials; store local certificate files as PDFs under `public/certificates/<id>.pdf` (opening in a new tab via `withBasePath(...)`) so Google/IBM/Coursera vector text & signatures stay crisp without needing a custom image lightbox. Support external Coursera/Credly `https://` `verifyUrl` first with local PDF fallback (and optional WebP/PNG thumbnails only if visual card previews are requested later).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HOME-01 | Recruiter sees candidate name, target SWE internship positioning (Software Development, QA & Testing, UI/UX), and USM School of Computer Sciences academic snapshot (degree, expected graduation, CGPA slot, availability window) immediately above the fold | Hero & 4-column `<dl aria-label="Recruiter quick facts">` in `src/app/page.tsx` backed by `getProfile()` (`name`, `headline`, `tagline`, `university`, `school`, `degree`, `expectedGraduation`, `cgpa`, `availability`, `location`), tightened to `02-UI-SPEC.md` 4-size typographic scale |
| HOME-02 | Recruiter can download the PDF resume in one click from the hero CTA bar and site navigation/footer | Every resume `<a>` passes `profile.resumePath` through `withBasePath()` (`src/lib/assets.ts`) with `download={profile.resumeDownloadFilename}` (`Resume_HarisZakuwan.pdf`), mounted in `SiteHeader`, `/` Hero CTA bar, `/` Contact CTA card, and `SiteFooter` |
| HOME-03 | Recruiter can copy the candidate's email address in one click (with accessible `aria-live` confirmation), trigger a `mailto:` fallback, or open GitHub and LinkedIn profiles | Reuse `CopyEmailButton` (`src/components/landing/CopyEmailButton.tsx`) in `/` Hero, `/` Contact CTA card, and `SiteFooter`; expose `mailto:${profile.email}` in `/` Contact CTA + `SiteFooter`; render `GitHub` and `LinkedIn` links with `ArrowUpRight` and `target="_blank" rel="noopener noreferrer"` |
| HOME-04 | Recruiter can scan a categorized Tech Stack section grouped by `Development`, `QA & Testing`, and `UI/UX & Tooling` without self-assessed percentage skill bars | Render `profile.techStack` (`Development`, `QA & Testing`, `UI/UX & Tooling`) as 3 flat surface cards containing `font-mono text-sm` tool pills on `bg-surface-muted` with zero percentage bars |
| HOME-05 | Recruiter can browse a curated Featured Projects section (3–4 flagship projects) plus compact summary teasers linking to `/projects`, `/certificates`, and `/leadership` | `/` calls `getFeaturedProjects()` passed to existing `ProjectShowcase` alongside a `View all projects` `next/link` to `/projects`, compact Work Experience (`Sri Ranting Classic's Restaurant`), and 2-item teaser panels linking to `/certificates` and `/leadership`; lightweight static routes `/projects`, `/certificates`, and `/leadership` ship in Phase 2 |
</phase_requirements>

## Summary

Phase 2 transforms the single-file Phase 1 landing prototype (`src/app/page.tsx`) into a multi-route App Router static site (`output: 'export'`, `trailingSlash: true`) without adding a single new npm dependency. Every building block already exists and passes CI (`vitest run`: 24/24 tests passing; `eslint .`, `next typegen && tsc --noEmit`, `prettier --check` all green): `ThemeProvider`, `ThemeToggle`, `CopyEmailButton`, `ProjectShowcase`, `withBasePath()`, typed `src/data/*.ts`, and pure selectors in `src/lib/content.ts`.

The primary implementation work is cleanly splitting `src/app/page.tsx` along three boundaries:
1. **Shared App Shell (`SiteHeader`, `SiteNav`, `SiteFooter` in `src/components/layout/` mounted in `src/app/layout.tsx`):** Move the skip-to-content link, sticky header, `ThemeToggle`, global Resume CTA, and global conversion footer into `RootLayout` so `/`, `/projects`, `/certificates`, and `/leadership` render one consistent `<header>`, `<main id="main-content">`, and `<footer>`.
2. **Tightened 30-Second `/` Overview (`src/app/page.tsx`):** Trim the full 6-certificate grid and 4-role leadership stack out of `/` into 2-item hairline-divided teaser panels linking to `/certificates` and `/leadership`, switch projects to `getFeaturedProjects()` with a `View all projects` link to `/projects`, keep compact `Sri Ranting Classic's Restaurant` work experience on `/`, and bring `src/app/page.tsx` into strict alignment with the approved `02-UI-SPEC.md` (4-size typography ceiling: `text-sm`, `text-base`, `text-2xl`, Display `h1`; zero uppercase kickers; zero nested bordered boxes inside teasers/work highlights).
3. **Lightweight Static Sub-Routes (`src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`):** Server Components backed strictly by `src/lib/content.ts` (zero `zod` or `node:fs` imports) that compile cleanly into `out/*/index.html` under both root (`/`) and subpath (`NEXT_PUBLIC_BASE_PATH=/PortfolioInternship`) builds.

**Primary recommendation:** Keep `SiteHeader` and `SiteFooter` as pure Server Components receiving `profile` from `RootLayout`, isolate `'use client'` solely inside a lean `SiteNav` child (`usePathname()` + trailing-slash normalization) and existing `ThemeToggle` / `CopyEmailButton` / `ProjectShowcase`, and leave `ProjectShowcase.tsx` untouched to avoid unnecessary churn.

## Project Constraints (from GEMINI.md & AGENTS.md)

Extracted directives from `GEMINI.md` and `AGENTS.md`:
- **Static-export compatibility (`GEMINI.md`):** Configure/maintain Next.js App Router compatibility with `output: 'export'` for zero-server deployment on Vercel or GitHub Pages; no server-only runtime APIs (`cookies()`, `headers()`, Server Actions, Middleware, ISR, or default `next/image` optimization).
- **Bundle & data layer rules (`GEMINI.md` / `tests/unit/content.test.ts`):** Keep Zod schemas strictly out of runtime pages/components and `src/lib/content.ts`; keep `withBasePath()` on all raw `public/` asset anchors; use `next/link` for internal App Router navigation.
- **Visual & accessibility rules (`GEMINI.md`, `01-UI-SPEC.md`, `02-UI-SPEC.md`):** Crisp minimal editorial aesthetic, light/dark mode toggle, `44px` (`min-h-11`) hit targets, semantic HTML landmarks, strong contrast (`>= 4.5:1`), `max-w-[70ch]` prose width, zero percentage skill bars, zero contact forms, zero backdrop-blur, zero `font-bold` (`700`), and zero `font-semibold` on `font-mono`.
- **Next.js 16 local docs (`AGENTS.md`):** Consult `node_modules/next/dist/docs/` before writing Next.js App Router code (`link.md`, `use-pathname.md`, `static-exports.md`, `basePath.md`, `trailingSlash.md` verified in this session).
- **Ponytail lean discipline (`user_rules`):** Reuse existing working Phase 1 files (`CopyEmailButton.tsx`, `ProjectShowcase.tsx`, `ThemeToggle.tsx`, `withBasePath`, `content.ts`) with minimal diffs and zero speculative wrapper abstractions.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Global Shell, Skip Link, Fonts & Theme Wrapping | Frontend Server (Build-Time RSC in `src/app/layout.tsx`) | Browser / Client (`ThemeProvider`, `ThemeToggle`) | Root layout renders static HTML landmarks (`<header>`, `<main>`, `<footer>`) and font CSS variables once across all routes while `next-themes` injects the pre-paint theme script |
| Active Route Highlighting (`SiteNav`) | Browser / Client (`'use client'` in `src/components/layout/SiteNav.tsx`) | Frontend Server (Static HTML default) | `usePathname()` requires a Client Component hook (`[VERIFIED: node_modules/next/dist/docs/app/api-reference/functions/use-pathname.md:6-30]`); isolating it inside `SiteNav` keeps `SiteHeader` and `SiteFooter` server-rendered |
| Global Resume Download, `mailto:`, GitHub/LinkedIn | Frontend Server (`SiteHeader`, `SiteFooter`, `/` JSX) | CDN / Static (`public/resume/resume-haris-zakuwan.pdf`) | Plain `<a download>` links resolved with `withBasePath()` require zero client JS and work even when JS is slow or disabled |
| One-Click Email Copy (`CopyEmailButton`) | Browser / Client (`src/components/landing/CopyEmailButton.tsx`) | — | Requires `navigator.clipboard.writeText` and `aria-live="polite"` confirmation/fallback state |
| Role Filtering & Quick-View Dialog (`ProjectShowcase`) | Browser / Client (`src/components/landing/ProjectShowcase.tsx`) | Frontend Server (`getFeaturedProjects()` / `getAllProjects()` props) | Server pages serialize typed arrays at build time; client island filters in memory and drives `@base-ui/react/dialog` |
| Static Sub-Routes (`/projects`, `/certificates`, `/leadership`) | Frontend Server (Build-Time RSC `page.tsx`) | CDN / Static (`out/*/index.html`) | Pure build-time Server Components emit pre-rendered static HTML files (`trailingSlash: true`) with HTTP 200 on direct hits |

## Standard Stack

Phase 2 uses the exact Phase 1 stack already installed in `package.json` — **zero new packages are required**.

### Core (Already Installed)
| Library | Installed Spec | Purpose in Phase 2 | Source |
|---------|----------------|--------------------|--------|
| `next` | `^16.5.1` | App Router static export (`output: 'export'`, `trailingSlash: true`, `basePath`), `next/link`, `usePathname`, `Metadata` | `[VERIFIED: package.json:16]` |
| `react` / `react-dom` | `^19.3.1` | Server & Client Component runtime | `[VERIFIED: package.json:18-19]` |
| `next-themes` | `^0.4.6` | Theme context & flash-free `.dark` class toggling | `[VERIFIED: package.json:17]` |
| `@base-ui/react` | `^1.9.0` | Accessible Quick-View Dialog inside existing `ProjectShowcase` | `[VERIFIED: package.json:13]` |
| `lucide-react` | `^1.91.0` | Crisp `1.75px`/`2px` SVG icons (`Download`, `ArrowRight`, `ArrowUpRight`, `Mail`, `FolderGit2`, `Briefcase`, `CheckCircle2`, `Award`, `Users`) | `[VERIFIED: package.json:15]` |
| `clsx` + `tailwind-merge` | `^2.1.1` / `^3.7.3` | Conditional class merging via `cn()` in `src/lib/cn.ts` | `[VERIFIED: package.json:14,20]` |

### Dev & Verification (Already Installed)
| Tool | Installed Spec | Purpose in Phase 2 | Source |
|------|----------------|--------------------|--------|
| `typescript` | `^6.0.2` | Static type checking (`next typegen && tsc --noEmit`) | `[VERIFIED: package.json:38]` |
| `vitest` + `@testing-library/react` | `^5.1.2` / `^16.3.3` | Component & helper unit tests in `jsdom` | `[VERIFIED: package.json:25,40]` |
| `eslint` + `eslint-config-next` | `^10.17.0` / `^16.5.1` | Flat-config lint checks (`eslint .`) | `[VERIFIED: package.json:31-32]` |
| `prettier` + `prettier-plugin-tailwindcss` | `^3.10.3` / `^0.8.1` | Formatting & Tailwind class ordering check | `[VERIFIED: package.json:34-35]` |
| `serve` | `^14.2.8` | Local static HTTP verification against `out/` | `[VERIFIED: package.json:36]` |

**Installation:**
None required (`npm ci` / existing `node_modules` already contains all dependencies).

## Package Legitimacy Audit

> Phase 2 installs **0** external packages. All libraries listed above are pre-existing dependencies in `package.json:12-42` verified in Phase 1. No `package-legitimacy check` or `npm install` action is needed in Phase 2.

## Existing Codebase Inventory (Verified Contracts)

Grounded facts from reading all files in `src/`, `tests/`, and root config:

1. **Static Export & BasePath Config (`next.config.ts`):**
   - Verbatim `[VERIFIED: next.config.ts:3-15]`:
     `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, `basePath`, `assetPrefix: basePath || undefined`, driven by `process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/^\/+|\/+$/g, '') ?? ''`.
2. **Asset Path Helper (`src/lib/assets.ts`):**
   - Verbatim `[VERIFIED: src/lib/assets.ts:1-23]`: exports `normalizeBasePath(raw?: string): string` and `withBasePath(assetPath: string): string` (passes `https:`, `http:`, `mailto:`, `tel:`, `data:` through untouched; prepends normalized `NEXT_PUBLIC_BASE_PATH` to internal paths without double-prefixing).
3. **Pure Content Selectors (`src/lib/content.ts`):**
   - Verbatim `[VERIFIED: src/lib/content.ts:14-104]`: exports `getProfile()`, `getAllProjects()`, `getFeaturedProjects()`, `getProjectBySlug(slug)`, `getAllProjectSlugs()`, `filterProjects(options?)`, `getAllCertificates()`, `filterCertificates(domain?)`, `getAllLeadership()`.
   - Currently `src/app/page.tsx:73` calls `getAllProjects()`. In Phase 2, `/` must switch featured cards to `getFeaturedProjects()` (`[VERIFIED: src/lib/content.ts:49-51]`) while using `getAllProjects().length` for total project count in Quick-Facts, and `/projects` calls `getAllProjects()`.
4. **Profile & Experience Data (`src/data/profile.ts` & `src/types/portfolio.ts`):**
   - Verbatim `[VERIFIED: src/data/profile.ts:3-19,61-74]`:
     - `name: 'Haris Zakuwan Bin Sa-udi'`
     - `resumePath: '/resume/resume-haris-zakuwan.pdf'`
     - `resumeDownloadFilename: 'Resume_HarisZakuwan.pdf'`
     - `email: 'hzhariszakuwan@gmail.com'`
     - `githubUrl: 'https://github.com/Skywalkz1'`
     - `linkedinUrl: 'https://www.linkedin.com/in/hrszkwnn/'`
     - `cgpa: 'CGPA 3.31 (USM) · 4.00 (PMC)'` (optional `cgpa?: string` in `src/types/portfolio.ts:29`)
     - `experience` contains 1 entry: `role: 'Accounting Manager & POS Interface Redesign'`, `organization: "Sri Ranting Classic's Restaurant"`, `timeframe: 'Mar 2023 – Jun 2024'`, `highlights` (3 bullets).
   - `src/data/projects.ts` has 4 projects (all `featured: true`), `src/data/certificates.ts` has 6 certificates (`issuedDate`, `credentialId`, `verifyUrl` are optional and currently omitted on all 6 entries), `src/data/leadership.ts` has 4 leadership entries (each with `role`, `organization`, `timeframe`, `summary`, `responsibilities`, `impactMetrics`).
5. **Existing Reusable Components:**
   - `src/components/ui/ThemeToggle.tsx:9-47`: hydration-safe `React.useSyncExternalStore` mounted guard rendering `min-h-11 min-w-11` button (`aria-label="Toggle color theme"` pre-mount, `"Switch to dark mode"` / `"Switch to light mode"` post-mount).
   - `src/components/landing/CopyEmailButton.tsx:12-83`: accepts `{ email: string; className?: string }`, manages `'idle' | 'copied' | 'failed'` state with `aria-live="polite"` span (`"Email address copied to clipboard"` / `` `Could not copy automatically — use mailto: or copy ${email}` ``).
   - `src/components/landing/ProjectShowcase.tsx:34-479`: accepts `{ projects: ProjectItem[] }`, renders role filter buttons (`All Projects`, `Software Dev`, `QA & Testing`, `UI/UX`), empty state (`No matching projects found for this role filter.` + `Reset filters`), 2-column project grid, and `@base-ui/react/dialog` Quick View Evidence modal.
6. **Root Layout (`src/app/layout.tsx`):**
   - Currently `[VERIFIED: src/app/layout.tsx:51]`: `<div className="root">{children}</div>` wrapped in `<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>`. Fonts (`Archivo` 600, `Public_Sans` 400/600, `JetBrains_Mono` 400) are attached to `<html>` via CSS variables.
7. **Bundle Hygiene Test Constraint (`tests/unit/content.test.ts`):**
   - Verbatim `[VERIFIED: tests/unit/content.test.ts:206-219]`: reads `src/lib/content.ts` and `src/app/page.tsx` and asserts neither imports `zod` or `node:fs`. All new routes and layout components must preserve this boundary.

## Architecture Patterns

### Recommended Project Structure (Minimal Phase 2 Additions)

Keep existing `src/components/landing/` paths untouched so `tests/unit/landing.test.tsx` and Phase 1 tests need zero path churn:

```
src/
├── app/
│   ├── layout.tsx              # Updated: skip link, SiteHeader, <main id="main-content">, SiteFooter
│   ├── page.tsx                # Refined: 6-band <30s overview (no duplicate header/main/footer)
│   ├── projects/
│   │   └── page.tsx            # New: lightweight static /projects route reusing ProjectShowcase
│   ├── certificates/
│   │   └── page.tsx            # New: lightweight static /certificates route (6 certs)
│   └── leadership/
│       └── page.tsx            # New: lightweight static /leadership route (Work Exp + 4 USM roles)
├── components/
│   ├── layout/
│   │   ├── ThemeProvider.tsx   # Existing
│   │   ├── SiteHeader.tsx      # New: Server Component sticky header + Brand + SiteNav + Resume + ThemeToggle
│   │   ├── SiteNav.tsx         # New: 'use client' nav links + normalizePathname / isNavHrefActive
│   │   └── SiteFooter.tsx      # New: Server Component global conversion bar + colophon
│   ├── landing/                # Existing: CopyEmailButton.tsx, ProjectShowcase.tsx (reused as-is)
│   └── ui/                     # Existing: ThemeToggle.tsx (reused as-is)
```

*Note on `NAV_LINKS` and `CERT_DOMAIN_LABELS`:* `CERT_DOMAIN_LABELS` (`'software-dev': 'Software Dev'`, `'qa-testing': 'QA & Testing'`, `'ui-ux-cloud': 'UI/UX & Cloud'`) is needed on both `/` (2-item Certifications teaser) and `/certificates` (`src/app/certificates/page.tsx`). Place a tiny shared `CERT_DOMAIN_LABELS` constant (or `ROLE_LABELS`) in `src/lib/labels.ts` or export from `src/lib/content.ts` if reused across two files — avoiding duplicate maps without creating speculative abstraction layers. Similarly, `WorkExperienceCard` (used in compact form on `/` and full form on `/leadership` per `D-06`) only differs by 1 list style or can share a tiny helper/component if identical, or keep inline if concise. Wait: on `/` (`02-UI-SPEC.md:177`) and `/leadership` (`02-UI-SPEC.md:232`), both render `Sri Ranting Classic's Restaurant` with highlights (`D-06` distinguishes compact card vs full details, or if `profile.experience` has 3 bullets, `/` can show `highlights.slice(0, 2)` or all 3 cleanly in a flat `divide-y` list — sharing one tiny `<WorkExperienceList>` or mapping `experience` directly avoids duplicate JSX!).

### Pattern 1: Isolated `'use client'` Active Navigation with `usePathname()` Normalization
**What:** Keep `SiteHeader` as a Server Component and isolate `usePathname()` inside `SiteNav.tsx` (`'use client'`). Normalize trailing slashes before comparing against `NAV_LINKS` `href` values.
**Why it works with `basePath` + `trailingSlash: true`:**
- In Next.js 16.5.1 `AppRouter` (`[VERIFIED: node_modules/next/dist/client/components/app-router.js:160-166]`), `pathname` passed to `PathnameContext.Provider` is computed via `(0, _hasbasepath.hasBasePath)(url.pathname) ? (0, _removebasepath.removeBasePath)(url.pathname) : url.pathname`. Thus `usePathname()` already strips `NEXT_PUBLIC_BASE_PATH` automatically!
- However, with `trailingSlash: true` in `next.config.ts:9`, sub-route URLs retain a trailing slash (e.g., `'/projects/'`), while `NAV_LINKS` use canonical `href` values (`'/'`, `'/projects'`, `'/certificates'`, `'/leadership'`).
- Using `next/link` automatically prepends `basePath` (`[VERIFIED: node_modules/next/dist/docs/app/api-reference/config/next-config-js/basePath.md:22-40]`) and appends the trailing slash in static HTML.
- Note on `Cache Components` (`use-pathname.md:74`): since `cacheComponents` is not enabled in `next.config.ts` and all Phase 2 routes are static routes, `usePathname()` resolves during prerendering without requiring `<Suspense>`.

**Example:**
```typescript
// Source: 02-UI-SPEC.md:139-142 + Next.js App Router usePathname
export const PRIMARY_NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/leadership', label: 'Leadership' },
] as const;

export function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const stripped = pathname.replace(/\/+$/, '');
  return stripped || '/';
}

export function isNavHrefActive(
  pathname: string | null | undefined,
  href: string,
): boolean {
  const normalized = normalizePathname(pathname);
  if (href === '/') {
    return normalized === '/';
  }
  return normalized === href || normalized.startsWith(`${href}/`);
}
```

### Pattern 2: Global Conversion Controls in `SiteHeader` and `SiteFooter`
**What:** Mount `SiteHeader` and `SiteFooter` in `src/app/layout.tsx` outside `<main id="main-content">`, passing serializable `profile = getProfile()` props.
**Critical styling & conversion rules (`02-UI-SPEC.md:102-105,123-137,200-215`):**
- `SiteHeader` Resume link uses Secondary styling (`bg-surface border-border text-ink`) with `aria-label="Download Resume (PDF)"` and visible text `Resume`, so it never competes with the single solid `bg-accent-fill` Primary CTA inside the `/` Hero or `/` Contact CTA viewport.
- `SiteFooter` Resume link also uses Secondary styling (`bg-surface border-border text-ink`) with visible text `Download Resume (PDF)`.
- Every Resume `<a>` uses `href={withBasePath(profile.resumePath)}` and `download={profile.resumeDownloadFilename}`.
- `SiteFooter` pairs `<CopyEmailButton email={profile.email} />` directly adjacent to `Email directly` (`mailto:${profile.email}`), `GitHub`, and `LinkedIn` (`target="_blank" rel="noopener noreferrer"` + `ArrowUpRight`).

### Pattern 3: Typography Consolidation & Craft-Floor Alignment in `src/app/page.tsx`
**What:** When refactoring `src/app/page.tsx` from Phase 1's single-page landing into Phase 2's 6-band `<30s` overview, resolve the specific Phase 1 vs `02-UI-SPEC.md` deltas:
- **Phase 1 `src/app/page.tsx` currently has** `text-xs` (20+ places), `text-lg`/`text-xl` (6 places), `sm:text-3xl` (5 `h2`s), uppercase tracked `<dt>` labels (`tracking-wider uppercase`), nested bordered highlight boxes (`rounded-md border border-border bg-surface-muted px-3 py-2` in Work Experience & Leadership), and lacks `ArrowUpRight` on Hero/Contact `GitHub`/`LinkedIn` links.
- **`02-UI-SPEC.md` locks:**
  - Strictly **4 font sizes**: `text-sm` (`14px`), `text-base` (`16px`), `text-2xl` (`24px`), and Display `h1` (`clamp(2rem, 1.5rem + 2.5vw, 2.75rem)`).
  - Zero `text-xs`, `text-lg`, `text-xl`, `sm:text-3xl`, zero uppercase tracked `<dt>` kickers, zero raw Unicode arrows (`→`, `↗`), zero nested bordered boxes inside Home teasers or compact Work Experience (use `divide-y divide-border` rows inside a single flat `bg-surface` container).
  - `ProjectShowcase.tsx` is explicitly exempted from visual rework in Phase 2 (`02-CONTEXT.md` D-07) so working role filtering and modal evidence remain untouched and all 6 `ProjectShowcase` unit tests remain green.

### Pattern 4: Optional Metadata Omission on Static Routes (`/certificates` and `/`)
**What:** `src/data/certificates.ts:3-52` currently has no `issuedDate`, `credentialId`, or `verifyUrl` on any of the 6 certificates (`[VERIFIED: src/data/certificates.ts:3-52]`), whereas `src/types/portfolio.ts:74-84` types those fields as optional.
**How to handle cleanly:**
- Conditionally render `issuedDate` (`Issued {cert.issuedDate}`), `credentialId` (`ID: ...`), and `verifyUrl` (`Verify Credential` + `ArrowUpRight`, or honest fallback text `Listed on PDF resume` when `verifyUrl` is absent) without emitting orphan labels, empty borders, or `href="#"` placeholders.
- Same for `profile.cgpa` (`profile.cgpa ?? 'Expected ' + profile.expectedGraduation` or clean fallback when omitted) and `profile.experience?.length`.

### Anti-Patterns to Avoid
- **Duplicating `<header>`, `<main>`, or `<footer>` in `src/app/page.tsx`:** Causes nested/duplicate landmarks (`a11y` violation) once `SiteHeader` and `SiteFooter` move into `src/app/layout.tsx`.
- **Using `<a href="/projects">` instead of `next/link`:** Breaks `basePath` prefixing under `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` and bypasses client-side App Router prefetching/transitions.
- **Using `next/link` for `/resume/resume-haris-zakuwan.pdf`:** A downloadable PDF in `public/` is a static file, not an App Router page; use a standard `<a href={withBasePath(profile.resumePath)} download={profile.resumeDownloadFilename}>`.
- **Applying `font-semibold` to `font-mono` or `font-bold` (`700`) anywhere:** `JetBrains Mono` only loads weight `400` (`[VERIFIED: src/app/layout.tsx:20-25]`) and `Public Sans` loads `400, 600` (`[VERIFIED: src/app/layout.tsx:13-18]`); heavier weights cause browser faux-bold synthesis.
- **Importing `zod` or `node:fs` in `src/app/**/page.tsx` or `src/components/**`:** Violates static bundle hygiene (`tests/unit/content.test.ts:206-219`) and inflates client/RSC bundles.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Internal route `basePath` & `trailingSlash` URLs | Custom string concatenation on route links | `next/link` (`Link`) | Automatically prepends `basePath` and respects `trailingSlash: true` (`[VERIFIED: node_modules/next/dist/docs/app/api-reference/config/next-config-js/basePath.md:22-40]`) |
| `public/` PDF path prefixing | Inline `process.env.NEXT_PUBLIC_BASE_PATH` checks in JSX | `withBasePath(profile.resumePath)` (`src/lib/assets.ts`) | Handles trimming, missing leading slashes, no double-prefixing, and external URL passthrough (already unit tested) |
| Active route detection on `SiteHeader` | Manual `window.location.pathname` in `useEffect` | `usePathname()` (`next/navigation`) + `normalizePathname()` | Avoids hydration flicker, strips `basePath` automatically (`[VERIFIED: node_modules/next/dist/client/components/app-router.js:165]`), and updates on SPA transitions |
| Clipboard email copy & `aria-live` status | New copy button logic in `SiteHeader`/`SiteFooter` | Existing `CopyEmailButton` (`src/components/landing/CopyEmailButton.tsx`) | Already handles `try/catch`, timeout cleanup, and WCAG `aria-live="polite"` feedback |
| Role filtering & Quick-View Evidence dialog | New modal or filter state on `/projects` | Existing `ProjectShowcase` (`src/components/landing/ProjectShowcase.tsx`) | Phase 2 decision `D-07` explicitly defers `?role=` URL sync, tech-stack chips, and `/projects/[slug]` to Phase 3 |
| Mobile navigation drawer | Hamburger toggle button + focus-trapped mobile drawer state | Inline responsive mobile `<nav>` strip (`md:hidden`) (`D-08`) | Zero JS state, zero focus-trap bugs, 44px hit targets across 4 short labels (`Home`, `Projects`, `Certificates`, `Leadership`) |

## Common Pitfalls

### Pitfall 1: Trailing-Slash Mismatch Breaking Active Nav Highlight in `out/`
**What goes wrong:** `next.config.ts` sets `trailingSlash: true` (`[VERIFIED: next.config.ts:9]`). In production static export, navigating to `/projects/` makes `usePathname()` return `'/projects/'`, whereas `<Link href="/projects">` uses `'/projects'`. A strict `pathname === link.href` check silently fails to highlight the active nav link on `/projects/`, `/certificates/`, and `/leadership/`.
**How to avoid:** Normalize `pathname` via `pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') || '/' : '/'` before checking `normalized === href || normalized.startsWith(`${href}/`)` (for non-root routes).
**Warning signs:** Active `bg-surface-muted` pill and `aria-current="page"` work on `/` but disappear on `/projects/` in `npx serve out`.

### Pitfall 2: Next.js Typed Routes Failing `tsc` Before `next typegen`
**What goes wrong:** `tsconfig.json` includes `.next/types/**/*.ts` (`[VERIFIED: tsconfig.json:30]`), which is generated by `next typegen`. Adding new routes (`/projects`, `/certificates`, `/leadership`) and running bare `tsc --noEmit` before `next typegen` can report stale route types.
**How to avoid:** Always run `npm run type-check` (`next typegen && tsc --noEmit`, `[VERIFIED: package.json:8]`) after adding App Router `page.tsx` files.

### Pitfall 3: Subpath `NEXT_PUBLIC_BASE_PATH` Missing on Raw Anchors or `SiteHeader` / `SiteFooter` Resume Links
**What goes wrong:** `<Link href="/projects">` gets `/PortfolioInternship/projects/` automatically from Next.js, while `<a href={profile.resumePath}>` without `withBasePath()` emits `href="/resume/resume-haris-zakuwan.pdf"`, returning 404 on GitHub Pages subpath hosting.
**How to avoid:** Wrap every `profile.resumePath` `<a href>` in `withBasePath(profile.resumePath)` (`SiteHeader`, Hero CTA, Contact CTA, `SiteFooter`) and verify the built `out/index.html` and `out/projects/index.html` under `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship`.

### Pitfall 4: Duplicate Landmarks or Missing `<main id="main-content">` Flex Growth
**What goes wrong:** Leaving `<header>`, `<main>`, or `<footer>` inside `src/app/page.tsx` after adding `SiteHeader`, `<main>`, and `SiteFooter` to `src/app/layout.tsx` creates duplicate landmarks. Additionally, without `flex min-h-screen flex-col` on `.root` and `flex-1` on `<main>`, shorter pages like `/projects` or `/certificates` float the footer mid-screen.
**How to avoid:** Follow `02-UI-SPEC.md:113-119` (`div.root` flex-col `min-h-screen`, skip link -> `<SiteHeader />` -> `<main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16">` -> `<SiteFooter />`) and remove outer wrapper/header/main/footer from `src/app/page.tsx`.

### Pitfall 5: `font-mono` Semibold / Typographic Size Drift
**What goes wrong:** Carrying Phase 1 `text-xs`, `text-lg`, `text-xl`, `sm:text-3xl`, or uppercase tracked `<dt>` labels into new Phase 2 files violates the approved `02-UI-SPEC.md` 4-size ceiling (`text-sm`, `text-base`, `text-2xl`, Display `h1`).
**How to avoid:** Audit all Phase 2 files (`SiteHeader.tsx`, `SiteNav.tsx`, `SiteFooter.tsx`, `src/app/page.tsx`, `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`) to ensure zero `text-xs`, `text-lg`, `text-xl`, `text-3xl`, `font-bold`, or `font-mono ... font-semibold` classes.

### Pitfall 6: Mobile Header Overflow at `375px`
**What goes wrong:** On `375px` viewports, long nav labels or rigid `px-4` padding inside the mobile nav strip (`SiteNav` `md:hidden`) can overflow horizontally or shrink below `44px` height.
**How to avoid:** Keep top bar brand name `hidden sm:inline` (`HZ` monogram always visible), keep mobile nav items concise (`Home`, `Projects`, `Certificates`, `Leadership`), use `flex flex-wrap items-center justify-between gap-1` with `min-h-11 px-2 text-sm font-semibold`, and keep `flex-wrap` with `gap-2` on CTA bars.

## Code Examples

### 1. Root App Shell (`src/app/layout.tsx` pattern)
```tsx
// Source: src/app/layout.tsx + 02-UI-SPEC.md:111-120
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { getProfile } from '@/lib/content';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = getProfile();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="root flex min-h-screen flex-col bg-canvas text-ink">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-accent-fill focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <SiteHeader profile={profile} />
            <main
              id="main-content"
              className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16"
            >
              {children}
            </main>
            <SiteFooter profile={profile} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### 2. Static Sub-Route Server Component (`src/app/projects/page.tsx` pattern)
```tsx
// Source: 02-UI-SPEC.md:218-224 + src/lib/content.ts
import type { Metadata } from 'next';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { getAllProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects | Haris Zakuwan',
  description:
    'Engineering, QA & testing, and UI/UX projects by Haris Zakuwan, Software Engineering undergraduate at USM.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section
      aria-labelledby="projects-page-heading"
      className="pt-12 pb-8 sm:pt-16"
    >
      <div className="border-b border-border pb-8">
        <h1
          id="projects-page-heading"
          className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
        >
          Projects
        </h1>
        <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
          Selected engineering, QA &amp; testing, and UI/UX projects. Filter by
          internship track and open any card to inspect architecture, test
          proof, and accessibility notes.
        </p>
      </div>

      <div className="mt-8">
        <ProjectShowcase projects={projects} />
      </div>
    </section>
  );
}
```

## State of the Art

| Old Approach (Phase 1) | Current Approach (Phase 2) | Impact |
|------------------------|----------------------------|--------|
| Monolithic `src/app/page.tsx` with anchor `#` header/footer and full 6-cert + 4-leadership lists | Shared `SiteHeader` (`SiteNav`) + `SiteFooter` in `src/app/layout.tsx`, `<30s` Home overview on `/`, dedicated `/projects`, `/certificates`, `/leadership` static routes | Satisfies `HOME-01`–`HOME-05`, prevents `<30s` recruiter cognitive overload, and makes global Resume/Email/Theme controls persistent across every route |
| 5 font sizes (`text-xs` through `text-3xl`) in `src/app/page.tsx` | 4 strict sizes (`text-sm`, `text-base`, `text-2xl`, Display `h1`) per `02-UI-SPEC.md` | Stronger editorial rhythm, zero sub-14px metadata text, zero faux-bolding |

## Environment Availability

Probed in this session:

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 16 build, `vitest`, `eslint`, `tsc` | ✓ | `v24.12.0` | — |
| npm | Script runner | ✓ | `11.21.3` | — |
| Vitest | Unit & component test suite (`npm test`) | ✓ | `5.1.2` (via project `node_modules`) | — |
| `serve` | Local HTTP serving of `out/` static bundle | ✓ | `14.2.8` (in `package.json:36` `devDependencies`) | — |
| Playwright (`@playwright/test`) | Full browser E2E & `@axe-core/playwright` | ✗ (deferred to Phase 5 `QUAL-02`) | — | Vitest + RTL (`jsdom`) + `next build` + `out/` HTML/route verification |

**Missing dependencies with no fallback:** None blocking Phase 2.
**Missing dependencies with fallback:** Playwright browser E2E is intentionally scoped to Phase 5 (`QUAL-02`); Phase 2 uses Vitest + React Testing Library (`jsdom`) plus real `npm run build` (`out/` output verification) for both root and subpath builds.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest `5.1.2` + `@testing-library/react` `16.3.3` + `jsdom` `31.3.0` (`[VERIFIED: package.json:25,33,40]`) |
| Config file | `vitest.config.mts` (`include: ['tests/unit/**/*.test.{ts,tsx}']`, `setupFiles: ['./tests/setup.ts']`) (`[VERIFIED: vitest.config.mts:5-11]`) |
| Quick run command | `npx vitest run tests/unit/<file>.test.tsx` |
| Full suite command | `npm test` (`vitest run`) |

### Existing Baseline (Verified Passing: 4 Files, 24 Tests)
| File | Existing Coverage | Keep / Extend |
|------|-------------------|---------------|
| `tests/unit/assets.test.ts` | 5 tests covering `normalizeBasePath` and `withBasePath` (root, subpath, external protocols, double-prefix guard) | Keep unchanged |
| `tests/unit/content.test.ts` | 9 tests covering Zod bundle schema, PII guards, `public/resume/resume-haris-zakuwan.pdf` PDF 1.x check, pure selectors, `CONTENT_GUIDE.md`, and `zod`/`node:fs` absence in `content.ts` & `page.tsx` | Extend bundle hygiene check to cover `src/app/layout.tsx`, `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`, and `src/components/layout/*.tsx` |
| `tests/unit/theme-toggle.test.tsx` | 4 tests covering `ThemeToggle` SSR placeholder, hydration Moon/Sun toggling, and `globals.css` tokens | Keep unchanged |
| `tests/unit/landing.test.tsx` | 6 tests covering `ProjectShowcase` filtering/dialog/empty-state/links and `CopyEmailButton` clipboard/fallback | Keep unchanged |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| HOME-01 | Hero renders candidate name, USM School of Computer Sciences context, degree, graduation, CGPA, availability, and 4 Quick-Facts on `/` | component (`jsdom`) | `npx vitest run tests/unit/home-overview.test.tsx` | ❌ Wave 0 (new `home-overview.test.tsx`) |
| HOME-02 | Resume PDF links in `SiteHeader`, `/` Hero, `/` Contact CTA, and `SiteFooter` resolve via `withBasePath(profile.resumePath)` (root + `NEXT_PUBLIC_BASE_PATH`) with `download="Resume_HarisZakuwan.pdf"` | component (`jsdom`) | `npx vitest run tests/unit/app-shell.test.tsx tests/unit/home-overview.test.tsx` | ❌ Wave 0 (new `app-shell.test.tsx`, `home-overview.test.tsx`) |
| HOME-03 | `CopyEmailButton` copies with `aria-live` confirmation; `mailto:` fallback + GitHub/LinkedIn (`target="_blank" rel="noopener noreferrer"`) render in Contact CTA & `SiteFooter` | component (`jsdom`) | `npx vitest run tests/unit/landing.test.tsx tests/unit/app-shell.test.tsx tests/unit/home-overview.test.tsx` | ✅ partial (`landing.test.tsx`) + ❌ Wave 0 (`app-shell.test.tsx`) |
| HOME-04 | Categorized Tech Stack (`Development`, `QA & Testing`, `UI/UX & Tooling`) renders tool pills on `/` with zero percentage skill bars / `role="progressbar"` | component (`jsdom`) | `npx vitest run tests/unit/home-overview.test.tsx` | ❌ Wave 0 |
| HOME-05 | `/` renders 4 featured projects (`getFeaturedProjects()`), `Sri Ranting Classic's Restaurant` work experience, and 2-item Certifications & Leadership teasers linking to `/projects`, `/certificates`, `/leadership`; sub-routes render full collections | component (`jsdom`) | `npx vitest run tests/unit/home-overview.test.tsx tests/unit/sub-routes.test.tsx` | ❌ Wave 0 (`home-overview.test.tsx`, `sub-routes.test.tsx`) |
| D-01..D-04, D-08 | `normalizePathname` / `isNavHrefActive` handles `/`, `/projects/`, `/projects/bijak-ppdk/`, `/certificates/`, `/leadership/`, `null`; `SiteHeader` marks exactly 1 active link with `aria-current="page"` and renders both desktop & mobile navs | unit + component | `npx vitest run tests/unit/app-shell.test.tsx` | ❌ Wave 0 |
| FOUND-01 / D-03 | `out/` static export generates `index.html`, `projects/index.html`, `certificates/index.html`, `leadership/index.html`, `.nojekyll`, `resume/resume-haris-zakuwan.pdf` under both root and `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` | static-build smoke | `npm run build` + subpath build check (PowerShell below) | ✅ pipeline exists, verify Phase 2 routes |

### Static-Export `out/` Verification Commands (PowerShell)
```powershell
# 1. Code quality & unit suite
npm run lint
npm run type-check
npm run format:check
npm test

# 2. Root static export build & route artifact assertions
npm run build
@(
  'out/index.html',
  'out/projects/index.html',
  'out/certificates/index.html',
  'out/leadership/index.html',
  'out/.nojekyll',
  'out/resume/resume-haris-zakuwan.pdf'
) | ForEach-Object { if (-not (Test-Path $_)) { throw "Missing static export artifact: $_" } }

# 3. Subpath static export build & basePath link parity
$env:NEXT_PUBLIC_BASE_PATH = '/PortfolioInternship'
npm run build
$code = $LASTEXITCODE
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
if ($code -ne 0) { throw "Subpath build failed" }
Select-String -Path 'out/index.html', 'out/projects/index.html' -Pattern '/PortfolioInternship/resume/resume-haris-zakuwan.pdf' -Quiet
```

### Sampling Rate
- **Per task commit:** `npx vitest run tests/unit/<relevant>.test.tsx` + `npm run type-check`
- **Per wave merge:** `npm run lint; npm run type-check; npm run format:check; npm test`
- **Phase gate:** Full check suite + root & `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` `npm run build` verifying all 4 route HTML files and `resume-haris-zakuwan.pdf` references in `out/`.

### Wave 0 Gaps
- [ ] `tests/unit/app-shell.test.tsx` — covers `normalizePathname`, `isNavHrefActive`, `SiteHeader` (desktop + mobile nav landmarks, single `aria-current="page"`, `withBasePath` Resume CTA, `ThemeToggle`), and `SiteFooter` (`withBasePath` Resume CTA, `CopyEmailButton`, `mailto:`, GitHub/LinkedIn `rel="noopener noreferrer"`, colophon).
- [ ] `tests/unit/home-overview.test.tsx` — covers `HomePage` (`/`): above-the-fold identity & USM Quick-Facts, 4-action Hero CTA cluster, 4 featured projects + `/projects` link, 3-category Tech Stack without percentage bars, `Sri Ranting Classic's Restaurant` work experience, 2-item Certifications & Leadership teasers linking to `/certificates` and `/leadership`, Contact CTA card, and zero duplicate `<header>`/`<main>`/`<footer>` landmarks.
- [ ] `tests/unit/sub-routes.test.tsx` — covers `ProjectsPage` (`/projects` all projects), `CertificatesPage` (`/certificates` all 6 items + optional `verifyUrl` fallback), and `LeadershipPage` (`/leadership` Work Experience + all 4 USM roles with responsibilities and impactMetrics).
- [ ] `tests/unit/content.test.ts` extension — verify `zod` and `node:fs` remain absent from `src/app/layout.tsx`, `src/app/**/page.tsx`, and `src/components/layout/*.tsx`.

## Security Domain

`security_enforcement` is enabled (`ASVS Level 1`, `[VERIFIED: .planning/config.json:52-54]`).

### Applicable ASVS Categories
| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Static read-only portfolio (no accounts or login) |
| V3 Session Management | no | No sessions or cookies |
| V4 Access Control | no | Public static content only |
| V5 Input Validation & Output Encoding | yes | Build/test-time Zod v4 validation (`httpsUrlSchema`, `z.email()`, `publicAssetPathSchema`) in `src/lib/schemas.ts`; React JSX escaping (zero `dangerouslySetInnerHTML`) |
| V6 Cryptography | no | No custom crypto |

### Known Threat Patterns for Static Next.js Portfolio
| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Reverse tabnabbing on external profile/credential links | Elevation / Spoofing | Pair `target="_blank"` with `rel="noopener noreferrer"` on every GitHub, LinkedIn, Figma, Live, and `Verify Credential` anchor |
| DOM XSS via malformed data-layer URL (`javascript:`, `#`) | Tampering | Already enforced in `src/lib/schemas.ts:3` (`z.url({ protocol: /^https$/ })`) and tested in `tests/unit/content.test.ts:84-105` |
| Accidental PII leak (IC/matrix number, phone, street address) | Information Disclosure | Guarded by `tests/unit/content.test.ts:107-119` (`Penang, Malaysia` only) |
| Accidental server/validation code bundled into static client output | Information Disclosure / Bloat | Verified by `tests/unit/content.test.ts:206-219` keeping `zod` and `node:fs` out of runtime modules |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `next/link` renders cleanly as `<a href="...">` inside Vitest `jsdom` without custom router mocking, and `usePathname()` from `next/navigation` can be mocked via `vi.mock('next/navigation', ...)` similarly to `tests/unit/theme-toggle.test.tsx` | Validation Architecture | Low — if `next/link` warns or needs a stub in `jsdom`, a 3-line `vi.mock('next/link', ...)` in `app-shell.test.tsx` resolves it immediately |

## Open Questions

None — all architectural, design, routing, data, and test decisions for Phase 2 are resolved in `02-CONTEXT.md`, `02-UI-SPEC.md`, and verified Phase 1 source files.

## Sources

### Primary (HIGH confidence)
- In-repo configuration & implementation files read this session: `package.json`, `next.config.ts`, `vitest.config.mts`, `eslint.config.mjs`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/landing/CopyEmailButton.tsx`, `src/components/landing/ProjectShowcase.tsx`, `src/components/layout/ThemeProvider.tsx`, `src/components/ui/ThemeToggle.tsx`, `src/lib/assets.ts`, `src/lib/cn.ts`, `src/lib/content.ts`, `src/lib/schemas.ts`, `src/types/portfolio.ts`, `src/data/*.ts`, `tests/unit/*.test.ts*`
- Bundled Next.js `16.5.1` official docs & runtime source read this session:
  - `node_modules/next/dist/docs/app/api-reference/components/link.md` (`<Link>` behavior)
  - `node_modules/next/dist/docs/app/api-reference/functions/use-pathname.md` (`usePathname` Client Component behavior & `cacheComponents`)
  - `node_modules/next/dist/docs/app/guides/static-exports.md` (`output: 'export'`, Server/Client Components)
  - `node_modules/next/dist/docs/app/api-reference/config/next-config-js/basePath.md` & `trailingSlash.md`
  - `node_modules/next/dist/client/components/app-router.js:160-169` (`usePathname()` strips `basePath` automatically via `removeBasePath`)
- Phase 2 planning & design contracts read this session: `02-CONTEXT.md`, `02-UI-SPEC.md`, `01-UI-SPEC.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `CONTENT_GUIDE.md`

### Secondary (MEDIUM confidence)
- `.planning/research/ARCHITECTURE.md` & `.planning/research/PITFALLS.md` (earlier Phase 1 domain research in repo)

### Tertiary (LOW confidence)
- `[ASSUMED]` Vitest `jsdom` `next/link` rendering behavior without router context (logged in Assumptions Log `A1`)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - 100% existing dependencies verified in `package.json` and green baseline test/lint/type-check run
- Architecture: HIGH - Verified against Next.js `16.5.1` local docs, `app-router.js` source, `02-CONTEXT.md`, and `02-UI-SPEC.md`
- Pitfalls: HIGH - Grounded directly in `next.config.ts`, `src/app/page.tsx` vs `02-UI-SPEC.md` deltas, and `tests/unit/content.test.ts` guards

**Research date:** 2026-12-15
**Valid until:** 2027-01-14 (stable Next.js 16.5.1 & locked Phase 2 UI-SPEC)
