---
phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
plan: 01
subsystem: ui
tags: [nextjs, app-router, tailwind-v4, navigation, accessibility, static-export]

requires:
  - phase: 01-static-export-foundation-editorial-theme-typed-content-layer
    provides: Editorial tokens in globals.css, ThemeProvider, ThemeToggle, CopyEmailButton, withBasePath helper, and typed getProfile selector
provides:
  - Shared App Shell in RootLayout with skip-to-main-content link, sticky opaque SiteHeader, flex-1 main#main-content, and global SiteFooter
  - Trailing-slash-normalized client SiteNav component (normalizePathname, isNavHrefActive, PRIMARY_NAV_LINKS) for desktop and mobile viewports
  - Global conversion controls across all routes (Resume PDF download via withBasePath, CopyEmailButton, mailto:, GitHub, LinkedIn)
affects:
  - 02-02-home-overview-and-routes
  - 03-projects-filtering-and-case-studies
  - 04-certificates-and-leadership

commits: 2
plan_head_before: 7bbefdfa1e8f21ae4cc1b760034fe331361b7148
plan_head_after: fd571036e0550663b838546ec2fd4e614df9b9e5
actuals:
  tokens: 4339
  tasks: 2
  commits: 2

tech-stack:
  added: []
  patterns:
    - Isolated 'use client' SiteNav leaf using usePathname() with trailing-slash normalization inside Server Component SiteHeader
    - BasePath-safe static PDF downloads via withBasePath(profile.resumePath) and internal App Router navigation via next/link

key-files:
  created:
    - src/components/layout/SiteNav.tsx
    - src/components/layout/SiteHeader.tsx
    - src/components/layout/SiteFooter.tsx
    - tests/unit/app-shell.test.tsx
  modified:
    - src/app/layout.tsx

key-decisions:
  - "Isolated 'use client' solely in SiteNav while keeping SiteHeader, SiteFooter, and RootLayout as Server Components"
  - "Normalized trailing slashes in normalizePathname() so active-route matching works identically in dev and static trailingSlash: true builds"

patterns-established:
  - "App Shell landmarks: single skip link (#main-content), single <header>, single <main id=\"main-content\">, and single <footer> inside .root"
  - "External links in layout shell pair target=\"_blank\" with rel=\"noopener noreferrer\" and Lucide ArrowUpRight"

requirements-completed:
  - HOME-02
  - HOME-03

coverage:
  - id: D1
    description: "Trailing-slash-normalized SiteNav highlighting /, /projects, /certificates, and /leadership with aria-current='page' across desktop and mobile bars"
    requirement: HOME-02
    verification:
      - kind: unit
        ref: "tests/unit/app-shell.test.tsx#normalizePathname, isNavHrefActive, SiteHeader"
        status: pass
    human_judgment: false
  - id: D2
    description: "Global Resume PDF download CTA in SiteHeader and SiteFooter resolving withBasePath(profile.resumePath) under root and subpath builds"
    requirement: HOME-02
    verification:
      - kind: unit
        ref: "tests/unit/app-shell.test.tsx#SiteHeader, SiteFooter"
        status: pass
    human_judgment: false
  - id: D3
    description: "Global SiteFooter conversion bar with CopyEmailButton, mailto: fallback, secure GitHub/LinkedIn links, and editorial colophon"
    requirement: HOME-03
    verification:
      - kind: unit
        ref: "tests/unit/app-shell.test.tsx#SiteFooter"
        status: pass
    human_judgment: false
  - id: D4
    description: "Visual responsive alignment at 375px-1440px and Light/Dark WCAG AA contrast across rendered App Shell routes"
    verification: []
    human_judgment: true
    rationale: "Visual layout wrapping, sticky header opacity, and theme contrast across real viewports require browser/static-export inspection at phase verification."

duration: 4 min
completed: 2026-12-15T09:30:42Z
status: complete
---

# Phase 02 Plan 01: Shared App Shell & Global Conversion Bar Summary

**Shared Next.js App Shell (`SiteNav`, sticky opaque `SiteHeader`, `SiteFooter`) mounted in `src/app/layout.tsx` with trailing-slash-normalized active route highlighting and global resume/contact conversion controls**

## Performance

- **Duration:** 4 min
- **Started:** 2026-12-15T09:26:19Z
- **Completed:** 2026-12-15T09:30:42Z
- **Tasks:** 2
- **Files modified:** 5

## Accomplishments

- Built `SiteNav` (`src/components/layout/SiteNav.tsx`) with `PRIMARY_NAV_LINKS`, pure `normalizePathname()` and `isNavHrefActive()` helpers for `trailingSlash: true` static exports, `44px` (`min-h-11`) desktop and mobile nav bars, and single `aria-current="page"` state.
- Built sticky opaque `SiteHeader` (`src/components/layout/SiteHeader.tsx`) with the `HZ` monogram Home `Link`, desktop/mobile `SiteNav`, basePath-safe `Resume` PDF download anchor, and hydration-safe `ThemeToggle`.
- Built global `SiteFooter` conversion bar (`src/components/layout/SiteFooter.tsx`) with `Download Resume (PDF)`, `CopyEmailButton`, `Email directly` (`mailto:`), `GitHub` and `LinkedIn` (`target="_blank" rel="noopener noreferrer"`), and editorial colophon.
- Mounted the skip-to-content link, `SiteHeader`, `flex-1 main#main-content`, and `SiteFooter` inside `.root` in `src/app/layout.tsx`.

## Task Commits

Each task was committed atomically:

1. **Task 1: Build `SiteNav` and sticky `SiteHeader`, mount header landmark in `layout.tsx`, and verify active-route navigation** - `de84318` (feat)
2. **Task 2: Build global `SiteFooter` conversion bar, mount in `layout.tsx`, and verify full App Shell tests** - `fd57103` (feat)

## Files Created/Modified

- `src/components/layout/SiteNav.tsx` - Client-side route link bar and trailing-slash-normalized active-route helpers (`PRIMARY_NAV_LINKS`, `normalizePathname`, `isNavHrefActive`, `SiteNav`).
- `src/components/layout/SiteHeader.tsx` - Server-rendered sticky header with `HZ` monogram, desktop/mobile `SiteNav`, basePath-safe Resume download CTA, and `ThemeToggle`.
- `src/components/layout/SiteFooter.tsx` - Server-rendered global conversion bar and editorial colophon with `CopyEmailButton`, `mailto:`, and `rel="noopener noreferrer"` external links.
- `src/app/layout.tsx` - Root App Shell wrapping skip link (`#main-content`), `SiteHeader`, `main#main-content`, and `SiteFooter`.
- `tests/unit/app-shell.test.tsx` - Unit and RTL DOM tests covering `normalizePathname`, `isNavHrefActive`, `SiteHeader`, and `SiteFooter` (6 tests passing).

## Decisions Made

- Kept `'use client'` isolated exclusively in `SiteNav.tsx` (alongside existing `ThemeToggle` and `CopyEmailButton` leaves) so `SiteHeader`, `SiteFooter`, and `RootLayout` stay Server Components.
- Extracted shared tertiary link classes into `TERTIARY_LINK_CLASS` inside `SiteFooter.tsx` instead of adding wrapper abstractions.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- Running `eslint .` concurrently with `vitest` and `next typegen` hit the 60s tool timeout on the first Task 1 check; re-running `npm run lint` standalone completed cleanly in 26s (and 11s on Task 2).
- `SiteFooter.tsx` triggered a Prettier Tailwind class-ordering warning on initial `npm run format:check`; formatted with `npx prettier --write src/components/layout/SiteFooter.tsx` and re-verified all checks (`vitest`, `type-check`, `format:check`, `lint`, and full `npm test` 30/30) after the final edit.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Shared App Shell (`SiteHeader`, `SiteNav`, `SiteFooter`, `#main-content`) is ready in `src/app/layout.tsx` for Plan `02-02` to slim `src/app/page.tsx` and add `/projects`, `/certificates`, and `/leadership`.
- `STATE.md` and `ROADMAP.md` were left untouched per sequential execution dispatch instructions.

## Self-Check: PASSED

- Verified `src/components/layout/SiteNav.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/app/layout.tsx`, and `tests/unit/app-shell.test.tsx` exist on disk.
- Verified task commits `de84318` and `fd57103` are ancestors of `HEAD`.
- Verified `npx vitest run tests/unit/app-shell.test.tsx` (6/6), `npm run type-check`, `npm run lint`, `npm run format:check`, and `npm test` (30/30 across 5 files) all exit 0 after final edits.

---
*Phase: 02-app-shell-zero-friction-conversion-30-second-home-overview*
*Completed: 2026-12-15*
