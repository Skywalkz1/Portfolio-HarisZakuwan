# Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview - Context

**Gathered:** 2026-12-15
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the shared Next.js App Shell (`SiteHeader` and `SiteFooter`), global recruiter conversion controls (one-click PDF resume download, one-click email copy with `aria-live`, `mailto:` fallback, GitHub/LinkedIn), and a crisp <30-second Home overview on `/` (`HOME-01`–`HOME-05`) with working multi-page route navigation to `/projects`, `/certificates`, and `/leadership`. Full project filtering/case studies (`/projects/[slug]`) remain Phase 3 (`PROJ-01`–`PROJ-04`), and full certificate filtering/PDF credential proof & expanded leadership views remain Phase 4 (`CERT-01`, `CERT-02`, `LEAD-01`).

</domain>

<decisions>
## Implementation Decisions

### Site Navigation & Shared App Shell
- **D-01:** Extract the sticky header and site footer out of `src/app/page.tsx` into shared App Shell components (`SiteHeader` and `SiteFooter`) mounted in `src/app/layout.tsx` so `/`, `/projects`, `/certificates`, and `/leadership` share consistent navigation, global Resume download CTA, `ThemeToggle`, and skip-to-content link.
- **D-02:** Point primary top navigation links to the multi-page App Router routes (`/` Home, `/projects` Projects, `/certificates` Certificates, `/leadership` Leadership) using `next/link` so `basePath` and `trailingSlash` work cleanly under static export.
- **D-03:** Ship lightweight, statically pre-rendered pages for `/projects`, `/certificates`, and `/leadership` during Phase 2 backed by `src/lib/content.ts` so every navbar link and Home teaser link returns HTTP 200 in `out/` immediately before Phases 3 and 4 expand those routes.
- **D-04:** Highlight the active navigation item using a subtle `bg-surface-muted` pill with `text-ink` and `aria-current="page"` via `usePathname()` (normalizing trailing slashes for `trailingSlash: true`).

### Home Page (`/`) Density & Teaser Split
- **D-05:** Keep `/` focused as a compact <30-second recruiter overview: Hero + 4-column Recruiter Quick-Facts strip + 4 Featured Projects + Categorized Technical Stack (`Development`, `QA & Testing`, `UI/UX & Tooling`) + compact Work Experience (`Sri Ranting Classic's Restaurant`) + compact 2-item teaser previews for Certifications (`View all 6 certifications →` linking to `/certificates`) and USM Leadership (`View all 4 leadership roles →` linking to `/leadership`).
- **D-06:** Display the `Sri Ranting Classic's Restaurant` Accounting Manager & POS interface redesign work experience on both `/` (compact card) and `/leadership` (full details) so recruiters scanning `/` immediately see real-world work history.
- **D-07:** Reuse the existing `ProjectShowcase` component (role filter + `@base-ui/react/dialog` Quick View Evidence) on `/` and add a `View all projects →` link to `/projects` (zero rework of working UI; `/projects` can reuse `ProjectShowcase` cleanly in Phase 2 until Phase 3 adds tech-stack filtering, `?role=` sync, and `/projects/[slug]` deep-dive links).

### Hero, Mobile Header & Global CTA Placement
- **D-08:** Keep mobile (`< 768px`) navigation as a compact inline horizontal nav strip below the header row (`Home`, `Projects`, `Certificates`, `Leadership`) with `min-h-11` (`44px`) hit targets and zero hamburger/drawer JS state bloat.
- **D-09:** Keep the Hero primary CTA cluster at 4 grouped actions (`Download Resume (PDF)`, `Copy email`, `GitHub`, `LinkedIn`) per `01-UI-SPEC.md`, with `mailto:` available in the Contact CTA block on `/` and in the global `SiteFooter`.
- **D-10:** Render `SiteFooter` as a compact global conversion bar across all routes (`Download Resume (PDF)`, `Copy email`, `mailto:` link, `GitHub`, `LinkedIn`, plus editorial colophon), while keeping the prominent recruiter Contact CTA card at the bottom of `/`.

### Agent Discretion
- Exact component file paths under `src/components/layout/` and `src/components/home/` (following existing `ThemeProvider.tsx`, `ThemeToggle.tsx`, `CopyEmailButton.tsx`, `ProjectShowcase.tsx` conventions).
- Exact copy and compact layout rhythm for the 2-item Certifications and Leadership teasers on `/` and the lightweight Phase 2 `/projects`, `/certificates`, and `/leadership` pages (adhering strictly to `01-UI-SPEC.md` tokens, zero eyebrows, zero backdrop-blur, `font-mono` regular 400, `max-w-[70ch]`, `min-h-11` targets).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Scope & Design Contract
- `.planning/ROADMAP.md` — Phase 2 goal, `HOME-01`–`HOME-05` success criteria, and downstream Phase 3–4 route boundaries
- `.planning/REQUIREMENTS.md` — `HOME-01` through `HOME-05` requirements and Out of Scope guardrails (no percentage skill bars, no contact forms, no heavy loaders)
- `.planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-UI-SPEC.md` — Locked editorial typography (`Archivo` 600, `Public_Sans` 400/600, `JetBrains_Mono` 400), Light/Dark color tokens, spacing, craft-floor bans (no section-number eyebrows, no backdrop-blur), and `44px` (`min-h-11`) hit targets

### Implemented Phase 1 Foundation
- `src/app/layout.tsx` — Root layout loading Google Fonts, `ThemeProvider`, and `.root` wrapper (target mount point for `SiteHeader` and `SiteFooter`)
- `src/app/page.tsx` — Current full landing UI containing the working Header, Hero, Quick-Facts, Capabilities, Credentials, Experience/Leadership, and Contact CTA sections to split cleanly into App Shell + `/` + sub-routes
- `src/components/landing/CopyEmailButton.tsx` — Existing accessible clipboard copy button (`Copy email` / `Email copied` / `Copy failed` + `aria-live="polite"`)
- `src/components/landing/ProjectShowcase.tsx` — Existing role-filterable project showcase and `@base-ui/react/dialog` Quick View Evidence modal
- `src/components/ui/ThemeToggle.tsx` — Existing hydration-safe `44x44` theme toggle
- `src/lib/assets.ts` — `withBasePath()` helper required for all raw `<a href>` links to `public/` assets (`profile.resumePath` -> `/resume/resume-haris-zakuwan.pdf`, `download="Resume_HarisZakuwan.pdf"`)
- `src/lib/content.ts` — Pure defensive-copy selectors (`getProfile`, `getAllProjects`, `getFeaturedProjects`, `getAllCertificates`, `getAllLeadership`) — must stay free of `zod` and `node:fs`

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/landing/CopyEmailButton.tsx`: Reuse directly in Hero, `/` Contact CTA, and global `SiteFooter`.
- `src/components/landing/ProjectShowcase.tsx`: Reuse directly on `/` and lightweight `/projects` page without re-implementing role filtering or Quick View modal.
- `src/components/ui/ThemeToggle.tsx`: Mount inside shared `SiteHeader` in `src/app/layout.tsx`.
- `src/lib/assets.ts` (`withBasePath`) and `src/lib/cn.ts` (`cn`): Already tested; use `withBasePath(profile.resumePath)` for all Resume download anchors and `next/link` for internal App Router routes.

### Established Patterns
- Static export (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`): `usePathname()` returns trailing-slash-normalized paths (`/` vs `/projects/`), so active-nav comparison must strip trailing slashes (except root `/`).
- Client boundaries stay minimal: `SiteHeader` (or a small `NavLinks` child) needs `'use client'` only for `usePathname()`, while `SiteFooter`, `layout.tsx`, and page Server Components remain server-rendered and pass serializable props from `src/lib/content.ts`.
- `/ponytail full` active for this session: prefer extracting and refining existing working markup over creating speculative abstractions or redundant wrapper components.

### Integration Points
- `src/app/layout.tsx` wraps `{children}` with skip link + `<SiteHeader />` + `<main id="main-content">` + `<SiteFooter />` (removing duplicate `<header>`, skip link, and `<footer>` from `src/app/page.tsx`).
- New lightweight App Router pages: `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`.

</code_context>

<specifics>
## Specific Ideas

- Keep `/ponytail` lean discipline: reuse the working Phase 1 landing UI and components cleanly without over-engineering or breaking existing tests (`24/24` passing).
- Resume asset stays at `public/resume/resume-haris-zakuwan.pdf` with `download="Resume_HarisZakuwan.pdf"`.

</specifics>

<deferred>
## Deferred Ideas

- **Phase 4 (`CERT-02`) — Local PDF Certificate Proof:** User wants clickable certificate credentials; store local certificate files as PDFs under `public/certificates/<id>.pdf` (opening in a new tab via `withBasePath(...)`) so Google/IBM/Coursera vector text & signatures stay crisp without needing a custom image lightbox. Support external Coursera/Credly `https://` `verifyUrl` first with local PDF fallback (and optional WebP/PNG thumbnails only if visual card previews are requested later).

</deferred>

---

*Phase: 02-app-shell-zero-friction-conversion-30-second-home-overview*
*Context gathered: 2026-12-15*
