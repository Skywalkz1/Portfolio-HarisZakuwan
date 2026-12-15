---
phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
plan: 03
subsystem: ui
tags: [nextjs, app-router, static-export, routes, vitest, bundle-hygiene]

requires:
  - phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
    provides: Shared App Shell landmarks (SiteHeader, main#main-content, SiteFooter) and shared CERT_DOMAIN_LABELS in src/lib/labels.ts
provides:
  - Statically pre-rendered /projects route reusing ProjectShowcase with all projects
  - Statically pre-rendered /certificates route rendering all 6 certifications with domain badges and safe verifyUrl fallback
  - Statically pre-rendered /leadership route rendering Sri Ranting Classic's Restaurant work experience and all 4 USM campus leadership roles
  - DOM unit tests for all 3 sub-routes and extended bundle hygiene checks across all Phase 2 runtime files
affects:
  - 03-projects-filtering-and-case-studies
  - 04-certificates-and-leadership

commits: 2
plan_head_before: 1c3e05f09a4e5030138fe70fed4f2db73a82794e
plan_head_after: 08f55b31b09a75bd2ddb80466b9ae21c1c30ca44
actuals:
  tokens: 5150
  tasks: 2
  commits: 2

tech-stack:
  added: []
  patterns:
    - Pure Server Component sub-route pages reading src/lib/content.ts and src/lib/labels.ts without zod or node:fs
    - Conditional external verification links enforcing target="_blank" rel="noopener noreferrer" with plain "Listed on PDF resume" fallback when verifyUrl is absent

key-files:
  created:
    - src/app/projects/page.tsx
    - src/app/certificates/page.tsx
    - src/app/leadership/page.tsx
    - tests/unit/sub-routes.test.tsx
  modified:
    - tests/unit/content.test.ts

key-decisions:
  - "Reused untouched ProjectShowcase inside src/app/projects/page.tsx so /projects shares role filtering and Quick View dialog cleanly until Phase 3 expands case studies"
  - "Conditioned CertificateItem verifyUrl rendering on URL presence with rel=\"noopener noreferrer\" and honest \"Listed on PDF resume\" copy rather than emitting href=\"#\" placeholders"

patterns-established:
  - "Sub-route pages wrap content in semantic <section> elements without duplicating <header>, <main>, or <footer> landmarks owned by RootLayout"
  - "Bundle hygiene suite in tests/unit/content.test.ts guards every runtime page, layout, helper, and shell component against importing zod or node:fs"

requirements-completed:
  - HOME-05

coverage:
  - id: D1
    description: "Static /projects route rendering Display h1 Projects and all 4 projects inside ProjectShowcase"
    requirement: HOME-05
    verification:
      - kind: unit
        ref: "tests/unit/sub-routes.test.tsx#renders ProjectsPage (/projects) with Display h1, all project cards, and zero duplicate landmarks"
        status: pass
    human_judgment: false
  - id: D2
    description: "Static /certificates route rendering all 6 certifications, domain badges, conditional issuedDate/credentialId, and safe verifyUrl fallback"
    requirement: HOME-05
    verification:
      - kind: unit
        ref: "tests/unit/sub-routes.test.tsx#renders CertificatesPage (/certificates) with all 6 certs, domain badges, honest fallback, and zero href=\"#\""
        status: pass
      - kind: unit
        ref: "tests/unit/sub-routes.test.tsx#renders Verify Credential external link with rel=\"noopener noreferrer\" when verifyUrl is present"
        status: pass
    human_judgment: false
  - id: D3
    description: "Static /leadership route rendering full Sri Ranting Classic's Restaurant work experience and all 4 USM campus leadership roles with responsibilities and impactMetrics"
    requirement: HOME-05
    verification:
      - kind: unit
        ref: "tests/unit/sub-routes.test.tsx#renders LeadershipPage (/leadership) with Sri Ranting work experience and all 4 USM roles"
        status: pass
    human_judgment: false
  - id: D4
    description: "Bundle hygiene enforcement keeping zod and node:fs out of all Phase 2 runtime content, labels, layout, and route files, plus verified root and subpath static out/ builds"
    requirement: HOME-05
    verification:
      - kind: unit
        ref: "tests/unit/content.test.ts#keeps zod and node:fs out of runtime content, labels, layout, and route modules"
        status: pass
      - kind: integration
        ref: "NEXT_PUBLIC_BASE_PATH='/PortfolioInternship' npm run build + root npm run build (out/index.html, out/projects/index.html, out/certificates/index.html, out/leadership/index.html, out/.nojekyll, out/resume/resume-haris-zakuwan.pdf)"
        status: pass
    human_judgment: false
  - id: D5
    description: "Visual layout, responsive grid alignment, and Light/Dark WCAG AA contrast across /projects, /certificates, and /leadership"
    verification: []
    human_judgment: true
    rationale: "Visual presentation, mobile/desktop responsive grid spacing, and Light/Dark theme contrast across static out/ HTML routes require browser inspection at phase verification."

duration: 3 min
completed: 2026-12-15T09:40:14Z
status: complete
---

# Phase 02 Plan 03: Static Multi-Page Sub-Routes Summary

**Statically pre-rendered `/projects`, `/certificates`, and `/leadership` App Router pages verified across DOM unit tests, bundle hygiene guards, and root + subpath `out/` static exports**

## Performance

- **Duration:** 3 min
- **Started:** 2026-12-15T09:37:10Z
- **Completed:** 2026-12-15T09:40:14Z
- **Tasks:** 2
- **Files modified:** 5

## Accomplishments

- Created `src/app/projects/page.tsx` rendering all 4 projects via the existing `ProjectShowcase` client island under a clean Display `h1` header band.
- Created `src/app/certificates/page.tsx` rendering all 6 certifications with `CERT_DOMAIN_LABELS`, verified completion count badge, conditional `issuedDate` / `credentialId`, `rel="noopener noreferrer"` verification links when `verifyUrl` is present, and `"Listed on PDF resume"` fallback when absent.
- Created `src/app/leadership/page.tsx` rendering both `Sri Ranting Classic's Restaurant` Work Experience (with all highlights) and all 4 USM Campus Leadership roles (including `summary`, `responsibilities`, and quantified `impactMetrics`).
- Created `tests/unit/sub-routes.test.tsx` (4 tests) and extended `tests/unit/content.test.ts` bundle hygiene checks across all 10 Phase 2 runtime files; verified `lint`, `type-check`, `format:check`, `npm test` (39/39 across 7 files), and both subpath (`/PortfolioInternship`) and root `npm run build` outputs in `out/`.

## Task Commits

Each task was committed atomically:

1. **Task 1: Create static `/projects`, `/certificates`, and `/leadership` Server Component routes** - `54579a3` (feat)
2. **Task 2: Add `tests/unit/sub-routes.test.tsx`, extend bundle hygiene checks, and verify root & subpath `out/` exports** - `08f55b3` (test)

## Files Created/Modified

- `src/app/projects/page.tsx` - Static `/projects` Server Component page reusing `ProjectShowcase` with `getAllProjects()`.
- `src/app/certificates/page.tsx` - Static `/certificates` Server Component page displaying all 6 certifications with `CERT_DOMAIN_LABELS` and safe `verifyUrl` fallback.
- `src/app/leadership/page.tsx` - Static `/leadership` Server Component page displaying Work Experience and all 4 USM Campus Leadership roles.
- `tests/unit/sub-routes.test.tsx` - Vitest + RTL tests covering `ProjectsPage`, `CertificatesPage` (including conditional `verifyUrl`), `LeadershipPage`, and zero duplicate landmarks.
- `tests/unit/content.test.ts` - Extended bundle hygiene assertion checking `zod` and `node:fs` exclusion across all Phase 2 runtime layout, label, component, and route files.

## Decisions Made

- Reused `ProjectShowcase` directly in `src/app/projects/page.tsx` without duplicating filter/modal logic ahead of Phase 3's case-study expansion.
- Conditioned `CertificateItem` external verification rendering on `cert.verifyUrl` presence, using `target="_blank" rel="noopener noreferrer"` when defined and plain `"Listed on PDF resume"` text when absent (zero `href="#"` placeholders).

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Phase 2 implementation plans (`02-01`, `02-02`, `02-03`) are complete: App Shell (`SiteHeader`, `SiteNav`, `SiteFooter`), 6-band 30-second Home overview (`/`), and static sub-routes (`/projects`, `/certificates`, `/leadership`) all export cleanly under both root and `/PortfolioInternship` basePath configurations.
- `STATE.md` and `ROADMAP.md` were left untouched per sequential execution dispatch instructions.

## Self-Check: PASSED

- Verified `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`, `tests/unit/sub-routes.test.tsx`, and `tests/unit/content.test.ts` exist on disk.
- Verified task commits `54579a3` and `08f55b3` are ancestors of `HEAD`.
- Verified `npx vitest run tests/unit/sub-routes.test.tsx tests/unit/content.test.ts` (13/13), `npm run lint`, `npm run type-check`, `npm run format:check`, `npm test` (39/39 across 7 files), and both subpath (`NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'`) and root `npm run build` outputs (`out/index.html`, `out/projects/index.html`, `out/certificates/index.html`, `out/leadership/index.html`, `out/.nojekyll`, `out/resume/resume-haris-zakuwan.pdf`) all exited 0 after final code edits.

---
*Phase: 02-app-shell-zero-friction-conversion-30-second-home-overview*
*Completed: 2026-12-15*
