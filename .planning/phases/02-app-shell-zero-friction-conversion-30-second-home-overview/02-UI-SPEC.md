---
phase: "2"
slug: "app-shell-zero-friction-conversion-30-second-home-overview"
status: approved
reviewed_at: "2026-12-15"
shadcn_initialized: false
preset: none
created: "2026-12-15"
---

# Phase 2 — UI Design Contract

> Visual and interaction contract for Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview (`HOME-01`–`HOME-05`). Inherits locked editorial tokens, color contrast, and craft-floor bans from Phase 1 (`01-UI-SPEC.md`), consolidates typography strictly to 4 sizes while keeping the exact same 3 font families and 2 weights, and encodes locked Phase 2 decisions (`02-CONTEXT.md` `D-01`–`D-10`).

---

## Design System

Inherited verbatim from `01-UI-SPEC.md` and implemented in `src/app/globals.css` + `src/app/layout.tsx`:

| Property | Value |
|----------|-------|
| Tool | none (custom editorial token system on Tailwind CSS v4 `@theme inline` + `@custom-variant dark (&:where(.dark, .dark *));` + `next-themes` `attribute="class"`) |
| Preset | not applicable |
| Component library | `@base-ui/react@1.9.0` (Dialog already wired inside `src/components/landing/ProjectShowcase.tsx`) |
| Icon library | `lucide-react@1.91.0` (`1.5px–1.75px` default stroke weight; `2px` allowed only on small status check icons) |
| Motion | Native CSS transitions (`150ms` hover/state feedback) + global `@media (prefers-reduced-motion: reduce)` collapse in `src/app/globals.css` |
| Font | `Archivo` (Display & Headings, `600`), `Public Sans` (Body & UI, `400`/`600`), `JetBrains Mono` (Code, Monogram, Dates & Tabular Metrics, `400`) — self-hosted via `next/font/google` |

---

## Spacing Scale

Inherited from `01-UI-SPEC.md` — every layout and component spacing value belongs strictly to this 8-point scale (`4, 8, 16, 24, 32, 48, 64` — multiples of 4 only):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon-to-label micro gaps, compact badge vertical padding (`py-1`), mobile nav strip padding (`py-1`) and row gap (`gap-1`) |
| sm | 8px | CTA bar & utility cluster gaps (`gap-2`), button icon-label gap, header vertical padding (`py-2`), pill & mobile link horizontal padding (`px-2`), teaser row spacing |
| md | 16px | Default element spacing (`gap-4`, `mt-4`, `pt-4`), button horizontal padding (`px-4`), Quick-Facts cell padding (`p-4`), skip-link focus offset (`top-4 left-4`), icon dimensions (`h-4 w-4`) |
| lg | 24px | Standard card & teaser panel padding (`p-6`), grid gutters (`gap-6`), container horizontal padding (`px-6`), section sub-block spacing (`mt-6`, `pt-6`) |
| xl | 32px | Major component group gaps (`mt-8`), monogram badge (`h-8 w-8`), desktop Contact CTA padding (`sm:p-8`), footer vertical padding (`py-8`), sub-route header bottom padding (`pb-8`) |
| 2xl | 48px | Major Home section breaks on mobile (`py-12`), hero top/bottom padding on mobile (`pt-12 pb-12`), sub-route header top padding (`pt-12`) |
| 3xl | 64px | Major Home section breaks on desktop (`sm:py-16`), main bottom breathing room (`pb-16`), page-level vertical rhythm |

Exceptions (strictly closed list):
- Touch/click ergonomics anchor (multiple of 4): `44px` minimum hit target (`min-h-11`, and `min-w-11` for icon-only buttons) on every header link, mobile nav link, `ThemeToggle`, CTA button, `CopyEmailButton`, teaser CTA link, and footer conversion link.
- Sticky-header scroll offset (multiple of 4): `80px` (`5rem`) `scroll-padding-top` on `html` (`src/app/globals.css`).
- Sub-4px stroke & text-decoration exceptions only: `1px` hairline structural borders (`border-border`, `gap-px` grid hairlines), `2px` `:focus-visible` outline + `2px` `outline-offset`, and `3px` `text-underline-offset`.

Spacing hierarchy rules:
- Container width: `max-w-5xl` (`1024px`) centered with `px-6` (`24px`) gutters across `SiteHeader`, `<main id="main-content">`, and `SiteFooter` so all vertical edges align on a single editorial grid line.
- Heading binding: strictly more vertical space above each section `h2` (`48px–64px`) than below it (`16px–24px` to section content).

---

## Typography

Phase 2 consolidates Phase 1's 5-role table into **4 distinct font sizes** (`14px`, `16px`, `24px`, `32px–44px`) while preserving the exact same 3 font families (`Archivo`, `Public Sans`, `JetBrains Mono` `400` only) and **2 weights (`400`, `600`)**:

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Label & Metadata (`text-sm`) | 14px (`0.875rem`) | 400 (`font-mono` metadata/pills/colophon) / 600 (`Public Sans` nav, buttons, badges) | 1.4 |
| Body & Card Title (`text-base`) | 16px (`1rem`) | 400 (`Public Sans` body) / 600 (`Archivo` `h3` & Hero positioning line) | 1.6 (body) / 1.3 (title) |
| Section Heading (`text-2xl`, `h2`) | 24px (`1.5rem`) | 600 (`Archivo`) | 1.2 |
| Display (`h1`) | `clamp(2rem, 1.5rem + 2.5vw, 2.75rem)` (`32px–44px`) | 600 (`Archivo`) | 1.1 |

Typographic guardrails for Phase 2:
- **Strict 4-size ceiling:** Use only `text-sm` (`14px`), `text-base` (`16px`), `text-2xl` (`24px`), and Display `h1` (`clamp(2rem, 1.5rem + 2.5vw, 2.75rem)`). Do not use `text-xs` (`12px`), `text-lg` (`18px`), or `text-xl` (`20px`) anywhere in Phase 2 components or pages.
- **Display & Headings (`font-display` / `Archivo` 600):** `-0.03em` tracking on `h1`, `-0.025em` on `h2`, `text-wrap: balance`. Differentiate `16px` card titles (`h3`) and the Hero positioning line from `16px` body prose via `font-display font-semibold leading-[1.3]` (`Archivo` 600) vs `Public Sans` 400.
- **Body & UI (`font-sans` / `Public Sans` 400 & 600):** `400` for prose descriptions/summaries, `600` for navigation items, buttons, badges, and UI labels. Never use `font-bold` (`700`). Constrain prose paragraphs to `max-w-[70ch]`.
- **Metadata & Tabular Numbers (`font-mono` / `JetBrains Mono` 400 only):** Styled at `text-sm` (`14px`) and reserved strictly for the `HZ` monogram badge, dates/timeframes, CGPA/collection counts (`tabular-nums`), credential IDs, tech-stack tool pills, footer colophon/location metadata, and raw email display in the Contact card. Never apply `font-semibold` or `font-bold` to `font-mono` elements.

---

## Color

Inherited verbatim from `01-UI-SPEC.md` and mapped in `src/app/globals.css` (`:root` / `.dark` + `@theme inline`). Every text pairing is verified `>= 4.50:1` WCAG 2.1 AA.

### Light Mode (`:root`)

| Role | Token | Value | Usage & Contrast |
|------|-------|-------|------------------|
| Dominant (60%) | `--color-canvas` | `#FAF9F6` | Page background, sticky `SiteHeader`, `SiteFooter` (`--color-ink` `#18181B` = `16.83:1`; `--color-ink-muted` `#52525B` = `7.34:1`) |
| Secondary (30%) | `--color-surface` / `--color-surface-muted` | `#FFFFFF` / `#F3F2EE` | Quick-Facts cells, cards, teaser panels, Contact CTA card (`#FFFFFF`); active nav pill, tool pills, highlight wells (`#F3F2EE`: ink `15.82:1`, muted `6.90:1`) |
| Border | `--color-border` | `#E4E2DD` | Hairline `1px` structural dividers (header/footer borders, Quick-Facts `gap-px` grid, teaser `divide-y` rules) |
| Accent (10%) | `--color-accent-fill` / `--color-accent-ink` | `#1D4ED8` / `#1D4ED8` | Primary CTA fill (`#FFFFFF` text = `6.70:1`), inline links & `:focus-visible` ring (`6.37:1` on canvas) |
| Verified Status | `--color-verified` / `--color-verified-surface` / `--color-verified-ink` | `#166534` / `#DCFCE7` / `#166534` | Availability status badge, `Email copied` check icon, verified cert count pill, CI passing badges (`6.49:1` on surface) |
| Destructive | `--color-destructive` | `#B91C1C` | Error/failed states only (`6.15:1` on canvas) |

### Dark Mode (`.dark`)

| Role | Token | Value | Usage & Contrast |
|------|-------|-------|------------------|
| Dominant (60%) | `--color-canvas` | `#0C0C0E` | Page background, sticky `SiteHeader`, `SiteFooter` (`--color-ink` `#F4F4F5` = `17.78:1`; `--color-ink-muted` `#A1A1AA` = `7.63:1`) |
| Secondary (30%) | `--color-surface` / `--color-surface-muted` | `#16161A` / `#222228` | Quick-Facts cells, cards, teaser panels, Contact CTA card (`#16161A`); active nav pill, tool pills, highlight wells (`#222228`: ink `14.39:1`, muted `6.17:1`) |
| Border | `--color-border` | `#3F3F46` | Hairline `1px` structural dividers across both `#16161A` and `#222228` |
| Accent (10%) | `--color-accent-fill` / `--color-accent-ink` | `#2563EB` / `#60A5FA` | Primary CTA fill (`#FFFFFF` text = `5.17:1`, fill-to-canvas `3.78:1`); inline links & `:focus-visible` ring (`7.69:1` on canvas) |
| Verified Status | `--color-verified` / `--color-verified-surface` / `--color-verified-ink` | `#4ADE80` / `#14532D` / `#BBF7D0` | Availability status badge, `Email copied` check icon, verified cert count pill, CI passing badges (`7.52:1` on surface) |
| Destructive | `--color-destructive` | `#F87171` | Error/failed states only (`7.07:1` on canvas) |

Accent reserved for (explicit closed list):
1. Solid `--color-accent-fill` + `#FFFFFF`: **Strictly 1 primary CTA per viewport** — Hero `Download Resume (PDF)` on `/`, Contact CTA card `Download Resume (PDF)` at the bottom of `/`, and the active role-filter button inside `ProjectShowcase`.
2. `--color-accent-ink`: Inline textual navigation links (`View all projects`, `View all 6 certifications`, `View all 4 leadership roles`, `Verify Credential`, `Full experience & leadership`), Hero role positioning line, organization subtitles, `Download` icon inside secondary header Resume button, and `:focus-visible` rings.
3. **Explicitly NOT accent-filled:** Active top-nav links use neutral `bg-surface-muted text-ink` (`D-04`), never `bg-accent-fill`. `SiteHeader` and `SiteFooter` Resume buttons use Secondary surface fill (`bg-surface border-border text-ink`) so they never compete with the single Primary solid CTA in Hero or Contact CTA viewports.

---

## Phase 2 App Shell & Page Layout Contracts

### 1. Shared Root App Shell (`src/app/layout.tsx`, `D-01`)

- Outer `.root` wrapper uses `flex min-h-screen flex-col bg-canvas text-ink` so `SiteFooter` stays anchored at the bottom of shorter sub-routes without floating gaps.
- Landmark order inside `.root`:
  1. Skip link (`<a href="#main-content">Skip to main content</a>`) — `sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-accent-fill focus:px-4 focus:text-sm focus:font-semibold focus:text-white`.
  2. `<SiteHeader />` (`<header>` landmark).
  3. `<main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16">{children}</main>`.
  4. `<SiteFooter />` (`<footer>` landmark).
- Remove duplicate skip-link, `<header>`, `<main>`, and `<footer>` from `src/app/page.tsx` so every route has exactly one `<header>`, one `<main id="main-content">`, and one `<footer>`.

### 2. `SiteHeader` & Navigation Contract (`D-01`, `D-02`, `D-04`, `D-08`)

- **Container:** Sticky `top-0 z-30 border-b border-border bg-canvas` (solid opaque surface — strictly zero `backdrop-blur` or translucent glassmorphism).
- **Top Bar Row (`mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-2`):**
  - **Left (Brand):** `next/link` to `/` (`min-h-11 inline-flex items-center gap-2`): `32px x 32px` (`h-8 w-8`) monogram badge (`HZ` in `font-mono text-sm border border-border bg-surface text-ink`) + candidate name (`hidden sm:inline text-sm font-semibold text-ink`).
  - **Center (Desktop Nav, `hidden md:flex items-center gap-1`):** `<nav aria-label="Primary navigation">` with 4 `next/link` routes:
    - `Home` (`/`)
    - `Projects` (`/projects`)
    - `Certificates` (`/certificates`)
    - `Leadership` (`/leadership`)
  - **Right (Global Utility Cluster, `flex items-center gap-2`):**
    - Secondary Resume download `<a href={withBasePath(profile.resumePath)} download={profile.resumeDownloadFilename} aria-label="Download Resume (PDF)">` (`min-h-11 inline-flex items-center gap-2 px-4 border border-border bg-surface text-sm font-semibold text-ink hover:bg-surface-muted`) with `<Download className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />` + visible text `Resume`.
    - `<ThemeToggle />` (`44px x 44px`, reused verbatim from `src/components/ui/ThemeToggle.tsx`).
- **Mobile Nav Strip (`md:hidden border-t border-border px-4 py-1`, `D-08`):**
  - `<nav aria-label="Mobile navigation">` rendering the same 4 `next/link` items in a compact horizontal `flex flex-wrap items-center justify-between gap-1` row.
  - Each mobile link enforces `min-h-11 px-2 text-sm font-semibold rounded-md` (`44px` vertical hit target) with zero hamburger menu button, zero overlay drawer JS state, and zero horizontal overflow at `375px`.
- **Active Route Indicator & Trailing-Slash Normalization (`D-04`):**
  - Isolate `'use client'` inside `SiteNav` (or `SiteHeader` nav child) using `usePathname()`.
  - Normalize trailing slashes: `const normalized = pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';`.
  - Match rule: `/` matches only `normalized === '/'`; sub-routes (`/projects`, `/certificates`, `/leadership`) match `normalized === href || normalized.startsWith(`${href}/`)` (future-proofing `/projects/[slug]` in Phase 3).
  - Active item classes: `bg-surface-muted text-ink` + `aria-current="page"`.
  - Inactive item classes: `text-ink-muted hover:bg-surface-muted hover:text-ink`.

### 3. Compact 30-Second Home Overview (`src/app/page.tsx`, `HOME-01`–`HOME-05`, `D-05`–`D-10`)

Primary focal point above the fold: **Candidate identity (`Archivo` Display `h1`) + USM Software Engineering multi-role positioning + `Download Resume (PDF)` Primary CTA + 4-column Quick-Facts strip.**

Vertical section rhythm (strictly 6 compact editorial bands):

1. **Hero & Recruiter Quick-Facts (`pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-border`):**
   - Top status row (`flex flex-wrap items-center gap-4`): Availability pill (`bg-verified-surface text-verified-ink text-sm font-semibold px-2 py-1`, `Available for Internship · {profile.availability}`) + location (`MapPin` + `{profile.location}` in `font-mono text-sm text-ink-muted`). Note: status metadata only — never uppercase tracked eyebrow kickers.
   - `h1` Display (`Archivo` 600): `{profile.name}`.
   - Positioning line: `{profile.headline}` (`text-accent-ink font-display text-base font-semibold leading-[1.3]`).
   - Summary paragraph (`max-w-[70ch]`, `text-base leading-[1.6] text-ink-muted`): `{profile.tagline}`.
   - **Hero CTA Bar (strictly 4 grouped actions, `mt-8 flex flex-wrap items-center gap-2`, `D-09`):**
     1. Primary Solid (`bg-accent-fill text-white px-4 min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `Download Resume (PDF)` (`withBasePath(profile.resumePath)`, `download={profile.resumeDownloadFilename}`, `Download` icon).
     2. Secondary (`CopyEmailButton`, `bg-surface border-border text-ink px-4 min-h-11 text-sm font-semibold`): `Copy email` (`aria-live="polite"`).
     3. Secondary (`bg-surface border-border text-ink px-4 min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `GitHub` (`FolderGit2` + `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`).
     4. Tertiary (`px-4 text-ink-muted hover:bg-surface-muted hover:text-ink min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `LinkedIn` (`Briefcase` + `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`).
   - **Recruiter Quick-Facts Strip (`<dl aria-label="Recruiter quick facts">`, `mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4`):**
     - Cell 1 (`p-4 bg-surface`): Institution (`profile.university` / `profile.school`, `<dt>` in `text-sm font-semibold text-ink-muted`).
     - Cell 2 (`p-4 bg-surface`): Degree & Graduation (`profile.degree` / `Expected {profile.expectedGraduation}` in `font-mono text-sm tabular-nums`).
     - Cell 3 (`p-4 bg-surface`): Academic Standing (`profile.cgpa` in `font-mono text-sm tabular-nums`, omitted cleanly if absent / `{projects.length} projects · {certificates.length} certs · {leadership.length} roles`).
     - Cell 4 (`p-4 bg-surface`): Target Tracks (`Software Dev · QA · UI/UX` / `Full-stack, E2E automation & a11y`).

2. **Featured Projects (`py-12 sm:py-16 border-b border-border`, `HOME-05`, `D-07`):**
   - Header row (`flex flex-wrap items-end justify-between gap-4`): `h2` (`text-2xl`) `Featured Projects` + tertiary `next/link` to `/projects` (`View all projects` + `<ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`, `min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline`).
   - Reuses `<ProjectShowcase projects={getFeaturedProjects()} />` directly (4 curated featured projects, role-filter pills, `@base-ui/react/dialog` Quick View Evidence modal).

3. **Categorized Technical Stack (`py-12 sm:py-16 border-b border-border`, `HOME-04`):**
   - `h2` (`text-2xl`): `Technical Stack & Engineering Practices`.
   - 3-column grid (`mt-8 grid grid-cols-1 gap-6 md:grid-cols-3`) of flat editorial cards (`rounded-md border border-border bg-surface p-6`) for `Development`, `QA & Testing`, and `UI/UX & Tooling`.
   - Clean tool pills (`rounded-md border border-border bg-surface-muted px-2 py-1 font-mono text-sm text-ink`) — zero percentage bars, zero progress indicators.

4. **Compact Work Experience (`py-12 sm:py-16 border-b border-border`, `D-05`, `D-06`):**
   - Header row (`flex flex-wrap items-end justify-between gap-4`): `h2` (`text-2xl`) `Work Experience` + tertiary `next/link` to `/leadership` (`Full experience & leadership` + `<ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`, `min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline`).
   - Single compact card (`mt-6 rounded-md border border-border bg-surface p-6`) for `Sri Ranting Classic's Restaurant` (`Accounting Manager & POS Interface Redesign`, `Mar 2023 – Jun 2024` in `font-mono text-sm tabular-nums`) showing concise highlight bullets (`max-w-[70ch]`, `CheckCircle2` in `text-verified`) — zero nested cards inside the card (plain aligned list rows or clean hairline dividers, not boxed pills).

5. **Compact 2-Item Summary Teasers (`py-12 sm:py-16 border-b border-border`, `HOME-05`, `D-05`):**
   - Two-column editorial teaser grid (`grid grid-cols-1 gap-6 lg:grid-cols-2`), keeping `/` under a 30-second scan:
     - **Left Panel (`rounded-md border border-border bg-surface p-6 flex flex-col justify-between`):**
       - Top bar (`flex items-center justify-between gap-4`): `h2` (`text-2xl`) `Certifications` + count badge (`{certificates.length} completed`, `bg-verified-surface text-verified-ink font-mono text-sm tabular-nums px-2 py-1 rounded-md`).
       - Body: Strictly **2 items** (`certificates.slice(0, 2)`) rendered as flat hairline-divided list items (`divide-y divide-border mt-4`, NO nested cards) showing Certificate Title (`font-display text-base font-semibold leading-[1.3] text-ink`), Issuer (`text-sm text-ink-muted`), and Domain tag (`bg-surface-muted border border-border px-2 py-1 text-sm font-semibold text-ink-muted`).
       - Footer action (`mt-4 pt-4 border-t border-border`): `next/link` to `/certificates` (`min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline`) reading `View all {certificates.length} certifications` + `<ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`.
     - **Right Panel (`rounded-md border border-border bg-surface p-6 flex flex-col justify-between`):**
       - Top bar (`flex items-center justify-between gap-4`): `h2` (`text-2xl`) `USM Leadership` + count badge (`{leadership.length} roles`, `bg-surface-muted text-ink-muted border border-border font-mono text-sm tabular-nums px-2 py-1 rounded-md`).
       - Body: Strictly **2 items** (`leadership.slice(0, 2)`) rendered as flat hairline-divided list items (`divide-y divide-border mt-4`, NO nested cards) showing Role Title (`font-display text-base font-semibold leading-[1.3] text-ink`), Organization (`text-sm font-semibold text-accent-ink`), and primary quantified impact metric (`item.impactMetrics[0]` in `text-sm text-ink-muted`).
       - Footer action (`mt-4 pt-4 border-t border-border`): `next/link` to `/leadership` (`min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline`) reading `View all {leadership.length} leadership roles` + `<ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`.

6. **Prominent Recruiter Contact CTA Block (`pt-12 sm:pt-16`, `D-09`, `D-10`):**
   - Flat editorial card (`rounded-md border border-border bg-surface p-6 sm:p-8`).
   - `h2` (`text-2xl`): `Ready to contribute to your engineering, QA, or UI/UX team`.
   - Body (`max-w-[70ch] text-base leading-[1.6] text-ink-muted`): internship window (`{profile.availability}`) + inline `mailto:` link displaying `{profile.email}` in `font-mono text-sm break-words`.
   - Action row (`mt-6 flex flex-wrap items-center gap-2`):
     1. Primary Solid (`bg-accent-fill text-white px-4 min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `Download Resume (PDF)`
     2. Secondary (`CopyEmailButton`, `px-4 min-h-11 text-sm font-semibold`): `Copy email`
     3. Secondary (`bg-canvas border border-border text-ink px-4 min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `Email directly` (`mailto:{profile.email}`, `Mail` icon)
     4. Secondary (`bg-canvas border border-border text-ink px-4 min-h-11 inline-flex items-center gap-2 text-sm font-semibold`): `LinkedIn` (`Briefcase` + `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`)

### 4. Global `SiteFooter` Conversion Bar (`src/components/layout/SiteFooter.tsx`, `D-01`, `D-10`)

- Mounted in `src/app/layout.tsx` across all routes (`border-t border-border bg-canvas`).
- Inner wrapper (`mx-auto max-w-5xl px-6 py-8`):
  - **Conversion Bar Row (`flex flex-wrap items-center justify-between gap-4`):**
    - Left identity summary: `{profile.name}` (`text-sm font-semibold text-ink`) + `{profile.availability} · {profile.location}` (`font-mono text-sm text-ink-muted`).
    - Right conversion controls (`flex flex-wrap items-center gap-2`):
      - Secondary `Download Resume (PDF)` (`withBasePath(profile.resumePath)`, `download={profile.resumeDownloadFilename}`, `min-h-11 px-4 inline-flex items-center gap-2 text-sm font-semibold bg-surface border border-border text-ink`)
      - Secondary `<CopyEmailButton email={profile.email} />` (`min-h-11 px-4 text-sm font-semibold`)
      - Tertiary `Email directly` (`href="mailto:..."`, `Mail` icon, `min-h-11 px-4 inline-flex items-center gap-2 text-sm font-semibold`)
      - Tertiary `GitHub` (`FolderGit2` + `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`, `min-h-11 px-4 inline-flex items-center gap-2 text-sm font-semibold`)
      - Tertiary `LinkedIn` (`Briefcase` + `ArrowUpRight`, `target="_blank" rel="noopener noreferrer"`, `min-h-11 px-4 inline-flex items-center gap-2 text-sm font-semibold`)
  - **Colophon Row (`mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 text-sm text-ink-muted`):**
    - `{profile.university} · {profile.school}`
    - `{profile.email}` (in `font-mono text-sm`)

### 5. Lightweight Phase 2 Multi-Page Routes (`D-03`, `D-06`, `D-07`)

Every Phase 2 sub-route is a static Server Component backed by `src/lib/content.ts` (zero `zod` or `node:fs` imports), starts with a clean Display `h1` header band (`pt-12 pb-8 border-b border-border`, zero eyebrow kickers), and returns HTTP 200 under `output: 'export'` with `trailingSlash: true`:

- **`/projects` (`src/app/projects/page.tsx`):**
  - `h1`: `Projects`
  - Lead (`max-w-[70ch] text-base leading-[1.6] text-ink-muted`): `Selected engineering, QA & testing, and UI/UX projects. Filter by internship track and open any card to inspect architecture, test proof, and accessibility notes.`
  - Body (`mt-8`): Reuses `<ProjectShowcase projects={getAllProjects()} />` directly. (Phase 3 extends with tech-stack filter chips, `?role=` URL sync, and `/projects/[slug]` deep-dive links.)
- **`/certificates` (`src/app/certificates/page.tsx`):**
  - `h1`: `Certifications & Technical Training`
  - Lead (`max-w-[70ch] text-base leading-[1.6] text-ink-muted`): `Completed technical coursework and professional certifications across software development, data & QA workflows, and applied AI.`
  - Count indicator (`bg-verified-surface text-verified-ink font-mono text-sm tabular-nums px-2 py-1 rounded-md`): `{certificates.length} Completed Certifications`.
  - Body (`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2`): Renders all 6 items from `getAllCertificates()` with domain badge (`text-sm font-semibold`), optional issue date (`font-mono text-sm tabular-nums`), title (`font-display text-base font-semibold leading-[1.3]`), issuer (`text-sm text-ink-muted`), optional credential ID (`font-mono text-sm break-words`), skill pills (`font-mono text-sm px-2 py-1`), and external `Verify Credential` + `ArrowUpRight` link (or `Listed on PDF resume` when `verifyUrl` is absent). (Phase 4 adds domain filtering and local PDF credential proof.)
- **`/leadership` (`src/app/leadership/page.tsx`):**
  - `h1`: `Experience & USM Campus Leadership`
  - Lead (`max-w-[70ch] text-base leading-[1.6] text-ink-muted`): `Applied operational work experience alongside extracurricular leadership and multi-university event coordination at Universiti Sains Malaysia.`
  - Section 1 (`h2` `text-2xl`: `Work Experience`): Full `Sri Ranting Classic's Restaurant` card (`D-06`, `p-6`) with all highlights.
  - Section 2 (`h2` `text-2xl`: `USM Campus Leadership`): All 4 items from `getAllLeadership()` displaying role (`font-display text-base font-semibold leading-[1.3]`), organization (`text-sm font-semibold text-accent-ink`), timeframe (`font-mono text-sm tabular-nums`), summary (`max-w-[70ch] text-base leading-[1.6]`), responsibilities, and quantified `impactMetrics`.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Skip-to-content link | `Skip to main content` |
| Primary CTA (Hero & Contact CTA) | `Download Resume (PDF)` |
| Compact Header Resume CTA | `Resume` (with `aria-label="Download Resume (PDF)"` and `download="Resume_HarisZakuwan.pdf"`) |
| Footer Resume CTA | `Download Resume (PDF)` |
| Primary Nav Links (4 items) | `Home`, `Projects`, `Certificates`, `Leadership` |
| Email Copy CTA (default) | `Copy email` |
| Email Copy Confirmation (visual / `aria-live="polite"`) | `Email copied` / `Email address copied to clipboard` |
| Email Copy Error Fallback (visual / `aria-live="polite"`) | `Copy failed` / `Could not copy automatically — use mailto: or copy hzhariszakuwan@gmail.com` |
| Direct Mailto CTA | `Email directly` (Contact card and Footer bar) |
| External Profile Links | `GitHub`, `LinkedIn` (always paired with `lucide-react` `ArrowUpRight`, `target="_blank"`, `rel="noopener noreferrer"`) |
| Theme Toggle `aria-label` | `Switch to dark mode` (light active) / `Switch to light mode` (dark active) / `Toggle color theme` (pre-mount) |
| Home Section Links | `View all projects`, `Full experience & leadership`, `View all 6 certifications` (`View all {n} certifications`), `View all 4 leadership roles` (`View all {n} leadership roles`) — each paired with `lucide-react` `ArrowRight`, never raw Unicode `→` |
| Quick View Trigger (reused `ProjectShowcase`) | `Quick View Evidence` |
| Empty State Heading (`ProjectShowcase` filter) | `No matching projects found` |
| Empty State Body (`ProjectShowcase` filter) | `No projects match the selected role filter. Reset filters to view all items.` + `Reset filters` button |
| Error State (Clipboard Failure) | `Could not copy automatically — use mailto: or copy hzhariszakuwan@gmail.com` (announced via `aria-live="polite"`; inline `mailto:` fallback sits directly adjacent) |
| Destructive Confirmation | `Not applicable — static read-only portfolio (zero destructive user mutations in Phase 2 or v1).` |

---

## Editorial Craft Floor & Phase 2 Guardrails

Inherited strictly from `01-UI-SPEC.md`:
- **Zero eyebrows/kickers** above any `h1` or `h2` across `/`, `/projects`, `/certificates`, and `/leadership`.
- **Zero section numbers** (`01`, `02`, `03`).
- **Zero backdrop-blur / glassmorphism** on `SiteHeader`, cards, or modals.
- **Zero raw Unicode arrows or symbols** (`→`, `↗`, `←`, `✓`) standing in for UI icons — use `lucide-react` (`ArrowRight`, `ArrowUpRight`, `Download`, `Copy`, `Check`, `Mail`, `CheckCircle2`) with `aria-hidden="true"`.
- **Zero percentage skill bars**, progress rings, or radar charts (`HOME-04`).
- **Zero `font-bold` (`700`)** and **zero `font-semibold` on `font-mono`**.
- **Zero nested cards** inside Home teasers or compact work experience card — use hairline `divide-y divide-border` rows inside a single flat `--color-surface` container.
- **BasePath safety:** Every `<a href>` to `profile.resumePath` (`/resume/resume-haris-zakuwan.pdf`) MUST pass through `withBasePath()` (`src/lib/assets.ts`) with `download={profile.resumeDownloadFilename}` (`Resume_HarisZakuwan.pdf`); every internal route link MUST use `next/link`.

---

## UI Considerations

> Shape-rooted UI state coverage for Phase 2 surfaces (`SiteHeader`, `SiteFooter`, `/`, and lightweight `/projects`, `/certificates`, `/leadership`). Empty-state and error-state copy live in `## Copywriting Contract` above.

Applicable state considerations resolved (probed across E1–E5, 0 unclassified): 10 covered, 3 backstop, 0 unresolved, 1 dismissed (build-time static route loading/API errors do not exist under `output: 'export'`).

| Category | Element(s) | Status | Resolution / Reason |
|----------|------------|--------|---------------------|
| loading | `ThemeToggle` in `SiteHeader` | ✅ covered | Renders fixed `44px x 44px` `disabled` slot with `aria-label="Toggle color theme"` before mount (`CLS = 0`), then hydrates active icon and binary Light/Dark label |
| loading | `SiteHeader` active nav pill | ✅ covered | `usePathname()` resolves synchronously on static route hydration with trailing-slash normalization (`normalizePathname`), keeping link widths stable without shifting nav layout |
| empty | `ProjectShowcase` filtered list (`/` & `/projects`) | ✅ covered | Zero-match role filter renders `## Copywriting Contract` empty-state heading, body, and `Reset filters` button |
| error | `CopyEmailButton` (Hero, Contact CTA, `SiteFooter`) | ✅ covered | Clipboard rejection updates visual state (`Copy failed`), announces `## Copywriting Contract` fallback via `aria-live="polite"`, and keeps adjacent `mailto:` link reachable in Contact CTA and `SiteFooter` |
| error | Resume download CTAs (`SiteHeader`, Hero, Contact CTA, `SiteFooter`) | ✅ covered | All 4 anchors resolve `withBasePath(profile.resumePath)` with `download={profile.resumeDownloadFilename}`; existing Vitest integrity test asserts `public/resume/resume-haris-zakuwan.pdf` exists |
| populated | Home `/` 30s overview & sub-routes | ✅ covered | `/` renders 4 featured projects, 3 tech-stack categories, 1 compact work experience card, 2-item certification teaser, and 2-item leadership teaser; `/projects` (4), `/certificates` (6), `/leadership` (1 work + 4 roles) render full collections |
| partial | Optional metadata (`profile.cgpa`, `cert.issuedDate`, `cert.credentialId`, `cert.verifyUrl`, `project.links`) | ✅ covered | Optional fields conditionally omit without orphan labels, empty borders, or broken `href="#"` placeholders |
| overflow | `SiteHeader` mobile strip, Hero 4-CTA bar, `SiteFooter` conversion bar, tech-stack pills | ✅ covered | All horizontal action groups use `flex-wrap` with `gap-1` or `gap-2` (`4px` / `8px`) and `min-h-11` hit targets so `375px` viewports and 200% zoom never cause horizontal overflow or clipped buttons |
| long-text | Candidate bio, work highlights, long emails & credential IDs | ✅ covered | Prose paragraphs constrain line length to `max-w-[70ch]`, headings apply `text-wrap: balance`, and monospace email/credential ID strings apply `break-words` |
| zero-one-many | Home teaser links & `ProjectShowcase` live count | ✅ covered | Parameterized counts (`{certificates.length}`, `{leadership.length}`, singular/plural `project`/`projects`) derive dynamically from `src/lib/content.ts` |
| overflow / long-text | `SiteHeader` mobile nav strip, `/` Home bands, `SiteFooter` | 🧪 backstop | Visual responsive check across `375px`, `768px`, `1024px`, and `1440px` confirming zero horizontal overflow, clean 4-item mobile nav strip, and scannable above-the-fold Hero (`{ statement: "App Shell, mobile nav strip, Home 30s overview, and global footer render without horizontal overflow or clipped controls from 375px to 1440px", verification: backstop }`) |
| theme-contrast | `SiteHeader` active pill, Hero CTAs, Home teasers, `SiteFooter` | 🧪 backstop | Visual & contrast verification in Light (`#FAF9F6`) and Dark (`.dark` `#0C0C0E`) confirming `>= 4.5:1` text contrast, visible active `bg-surface-muted` nav pill, and `2px` `:focus-visible` outlines (`{ statement: "All Phase 2 App Shell, Home, and sub-route controls pass WCAG AA contrast and visible focus indicators in both Light and Dark themes", verification: backstop }`) |
| active-nav | `SiteHeader` desktop & mobile nav across `/`, `/projects/`, `/certificates/`, `/leadership/` | 🧪 backstop | Static export (`out/`) check confirming `aria-current="page"` highlights exactly one active nav item per route under `trailingSlash: true` and root/subpath builds (`{ statement: "Active navigation indicator highlights the current route accurately with aria-current=page across all 4 static routes under trailingSlash builds", verification: backstop }`) |
| loading / error | Static route data (`/` `/projects` `/certificates` `/leadership`) | ✅ covered (dismissed) | Dismissed: `output: 'export'` compiles all `src/data/*.ts` content at build time with zero client network fetches, so async loading spinners and API error states do not exist |

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| not applicable (`Tool: none`) | none | not required |

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS
- [x] Dimension 7 Inventory Provenance: PASS

**Approval:** approved (2026-12-15)
