---
phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
plan: 02
subsystem: ui
tags: [nextjs, app-router, tailwind-v4, home-overview, vitest, static-export]

requires:
  - phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
    provides: Shared App Shell landmarks (SiteHeader, main#main-content, SiteFooter) mounted in src/app/layout.tsx
provides:
  - Shared CERT_DOMAIN_LABELS domain label map in src/lib/labels.ts
  - Refactored 6-band 30-second recruiter overview on / (src/app/page.tsx) backed by src/lib/content.ts
  - Unit and DOM tests verifying HOME-01..HOME-05, basePath-safe Resume links, zero duplicate landmarks, and UI-SPEC 4-size typography ceiling
affects:
  - 02-03-sub-routes
  - 03-projects-filtering-and-case-studies
  - 04-certificates-and-leadership

commits: 2
plan_head_before: 030fe4d3df5f5d0ee6930e9d247faf89097f1d5d
plan_head_after: c99fcf41bd8572d5d0e0aed96e6124bfe36d1802
actuals:
  tokens: 6764
  tasks: 2
  commits: 2

tech-stack:
  added: []
  patterns:
    - Pure Server Component HomePage fragment (<>...</>) delegating outer landmarks to RootLayout
    - Shared typed domain label dictionary (CERT_DOMAIN_LABELS) in src/lib/labels.ts for / and /certificates

key-files:
  created:
    - src/lib/labels.ts
    - tests/unit/home-overview.test.tsx
  modified:
    - src/app/page.tsx

key-decisions:
  - "Moved CERT_DOMAIN_LABELS out of src/app/page.tsx into src/lib/labels.ts so / and /certificates share one typed Record<CertDomain, string>"
  - "Replaced duplicate outer shell (<div id=\"top\">, skip link, <header>, <main>, <footer>) in HomePage with a React fragment and strictly enforced 4-size editorial typography"

patterns-established:
  - "Home 30-second scan rhythm: 6 editorial bands (Hero/Quick-Facts, Featured Projects, Tech Stack, Work Experience, 2-item Certifications/Leadership teasers, Contact CTA)"
  - "Teaser count labels derive dynamically from src/lib/content.ts collection lengths with Lucide ArrowRight icons and next/link routes"

requirements-completed:
  - HOME-01
  - HOME-02
  - HOME-03
  - HOME-04
  - HOME-05

coverage:
  - id: D1
    description: "Hero identity, multi-role headline, availability window, 4-column USM Quick-Facts strip, and zero duplicate header/main/footer landmarks on /"
    requirement: HOME-01
    verification:
      - kind: unit
        ref: "tests/unit/home-overview.test.tsx#renders candidate identity, Quick-Facts strip, and zero duplicate landmarks (HOME-01)"
        status: pass
    human_judgment: false
  - id: D2
    description: "Hero 4-CTA cluster and bottom Contact CTA card with basePath-safe Download Resume (PDF), CopyEmailButton, mailto: Email directly, GitHub, and secure LinkedIn links"
    requirement: HOME-02
    verification:
      - kind: unit
        ref: "tests/unit/home-overview.test.tsx#renders basePath-safe Resume CTAs, Copy email buttons, mailto:, and secure external links (HOME-02, HOME-03)"
        status: pass
    human_judgment: false
  - id: D3
    description: "Categorized 3-group Tech Stack (Development, QA & Testing, UI/UX & Tooling) rendered as clean tool pills with zero percentage progressbars"
    requirement: HOME-04
    verification:
      - kind: unit
        ref: "tests/unit/home-overview.test.tsx#renders 3 categorized Tech Stack groups as tool pills with zero progressbar elements (HOME-04)"
        status: pass
    human_judgment: false
  - id: D4
    description: "Featured projects (getFeaturedProjects), compact Sri Ranting Classic's Restaurant Work Experience card, and 2-item Certifications/Leadership teasers linking to /projects, /certificates, and /leadership"
    requirement: HOME-05
    verification:
      - kind: unit
        ref: "tests/unit/home-overview.test.tsx#renders featured projects, Work Experience, and 2-item Certifications and Leadership teasers (HOME-05)"
        status: pass
    human_judgment: false
  - id: D5
    description: "Strict 4-size editorial typography ceiling, zero raw Unicode arrow glyphs, and bundle hygiene in src/app/page.tsx"
    requirement: HOME-01
    verification:
      - kind: unit
        ref: "tests/unit/home-overview.test.tsx#enforces UI-SPEC 4-size typography ceiling, craft floor bans, and bundle hygiene in src/app/page.tsx"
        status: pass
    human_judgment: false
  - id: D6
    description: "Visual 375px-1440px responsive layout and Light/Dark WCAG AA contrast of the refactored 6-band Home overview"
    verification: []
    human_judgment: true
    rationale: "Visual overflow, above-the-fold framing, and theme contrast across real viewports require browser/static-export inspection at phase verification."

duration: 4 min
completed: 2026-12-15T09:35:41Z
status: complete
---

# Phase 02 Plan 02: 30-Second Home Overview Summary

**Refactored `/` (`src/app/page.tsx`) into a 6-band `<30s` recruiter overview backed by `src/lib/content.ts` and shared `CERT_DOMAIN_LABELS` (`src/lib/labels.ts`) with strict 4-size editorial typography and zero duplicate App Shell landmarks**

## Performance

- **Duration:** 4 min
- **Started:** 2026-12-15T09:32:23Z
- **Completed:** 2026-12-15T09:35:41Z
- **Tasks:** 2
- **Files modified:** 3

## Accomplishments

- Extracted `CERT_DOMAIN_LABELS` into `src/lib/labels.ts` typed against `CertDomain` for reuse across `/` and `/certificates`.
- Refactored `src/app/page.tsx` into a pure Server Component fragment (`<>...</>`) with 6 bands: Hero & 4-column Quick-Facts strip (with `4` grouped CTAs), Featured Projects (`getFeaturedProjects()` + `/projects` link), 3-group Technical Stack tool pills (zero progress bars), compact `Sri Ranting Classic's Restaurant` Work Experience card (conditional on `profile.experience?.length`), 2-item Certifications & USM Leadership teasers linking to `/certificates` and `/leadership`, and bottom Contact CTA card.
- Enforced `02-UI-SPEC.md` 4-size typography (`text-sm`, `text-base`, `text-2xl`, Display `h1`), `max-w-[70ch]` prose constraint, `text-balance` headings, `break-words` raw email, and Lucide arrow icons (`ArrowRight`, `ArrowUpRight`).
- Added `tests/unit/home-overview.test.tsx` (5 tests) covering `HOME-01`–`HOME-05`, subpath `withBasePath` resolution, zero duplicate landmarks, and UI-SPEC craft floor checks.

## Task Commits

Each task was committed atomically:

1. **Task 1: Extract `CERT_DOMAIN_LABELS` and refactor `src/app/page.tsx` into the 6-band 30-second Home overview** - `a27f72e` (feat)
2. **Task 2: Add `tests/unit/home-overview.test.tsx` verifying `HOME-01`–`HOME-05`, landmarks, and UI-SPEC constraints** - `c99fcf4` (test)

## Files Created/Modified

- `src/lib/labels.ts` - Shared `CERT_DOMAIN_LABELS: Record<CertDomain, string>` dictionary.
- `src/app/page.tsx` - Compact 6-band 30-second Home overview Server Component without duplicate header/main/footer landmarks.
- `tests/unit/home-overview.test.tsx` - Vitest + RTL tests covering `HOME-01`–`HOME-05`, subpath resume resolution, zero progressbars, and UI-SPEC typography/hygiene guards.

## Decisions Made

- Kept `ProjectShowcase.tsx` and `CopyEmailButton.tsx` untouched and passed `getFeaturedProjects()` directly to `<ProjectShowcase />`.
- Extracted `SECTION_LINK_CLASS` inside `src/app/page.tsx` so all section `next/link` anchors share consistent `44px` (`min-h-11`) hit targets and `:focus-visible` styling without adding wrapper components.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- `/` 30-second overview is complete and wired to `/projects`, `/certificates`, and `/leadership`.
- Plan `02-03` can now implement the lightweight `/projects`, `/certificates`, and `/leadership` App Router sub-pages reusing `CERT_DOMAIN_LABELS` and `ProjectShowcase`.
- `STATE.md` and `ROADMAP.md` were left untouched per sequential execution dispatch instructions.

## Self-Check: PASSED

- Verified `src/lib/labels.ts`, `src/app/page.tsx`, and `tests/unit/home-overview.test.tsx` exist on disk.
- Verified task commits `a27f72e` and `c99fcf4` are ancestors of `HEAD`.
- Verified `npx vitest run tests/unit/home-overview.test.tsx` (5/5), `npm run type-check`, `npm run format:check`, `npm run lint`, and `npm test` (35/35 across 6 files) all exit 0 after final edits.

---
*Phase: 02-app-shell-zero-friction-conversion-30-second-home-overview*
*Completed: 2026-12-15*
