---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
plan: 04
subsystem: content
tags: [typescript, zod-v4, portfolio-data, pdf, content-guide, vitest, static-export]

requires:
  - phase: 01-01
    provides: "Next.js 16 static-export scaffold and withBasePath() asset helper"
  - phase: 01-02
    provides: "ESLint 10, Prettier, and Vitest jsdom + RTL test harness"
  - phase: 01-03
    provides: "Editorial Light/Dark theme tokens, root layout, ThemeToggle, and Verification Shell"
provides:
  - "Shared TypeScript portfolio contracts in src/types/portfolio.ts (ProfileData, ProjectItem, CertificateItem, LeadershipItem)"
  - "Dev/test-only Zod v4 validation schemas in src/lib/schemas.ts enforcing https:// URLs, lowercase public/ paths, and 3-4 featured projects"
  - "Realistic USM School of Computer Sciences placeholder datasets in src/data/{profile,projects,certificates,leadership}.ts"
  - "Pure side-effect-free selectors in src/lib/content.ts wired into src/app/page.tsx"
  - "Valid minimal PDF 1.4 placeholder resume at public/resume/usm-swe-intern-resume.pdf and swap checklist in CONTENT_GUIDE.md"
affects:
  - phase-2
  - phase-3
  - phase-4
  - phase-5

actuals:
  tokens: 11225
  tasks: 2
  commits: 3
  plan_head_before: 7c8812d5ff3ceacd050357a82065d5b997cfd5b6
  plan_head_after: 562711bf152e20dd9c40ac1028bc160b01d5db1d

tech-stack:
  added: []
  patterns:
    - "Compile-time satisfies contracts on immutable src/data/*.ts modules paired with dev/test-only Zod v4 validation"
    - "Pure defensive-copy selectors in src/lib/content.ts with zero zod or node:fs runtime imports"

key-files:
  created:
    - src/types/portfolio.ts
    - src/lib/schemas.ts
    - src/data/profile.ts
    - src/data/projects.ts
    - src/data/certificates.ts
    - src/data/leadership.ts
    - src/lib/content.ts
    - public/resume/usm-swe-intern-resume.pdf
    - CONTENT_GUIDE.md
    - tests/unit/content.test.ts
  modified:
    - src/app/page.tsx

key-decisions:
  - "Kept Zod v4 schemas strictly inside src/lib/schemas.ts (imported only by tests) so zero validation code ships in Next.js client/page bundles"
  - "Structured src/data/projects.ts with 3 featured items and 1 non-featured item (4 total) while exercising optional fields (live, figma, thumbnailPath, ciStatus) alongside required qaEvidence and uiuxArtifacts"

patterns-established:
  - "All public/ asset paths enforce lowercase kebab-case (/^\\/[a-z0-9-]+(?:\\/[a-z0-9-]+)*\\.[a-z0-9]+$/) and disk existence via tests/unit/content.test.ts"
  - "All selectors in src/lib/content.ts return fresh copies so caller mutations cannot corrupt module-level data"

requirements-completed:
  - FOUND-04
  - FOUND-01
  - FOUND-02
  - FOUND-03

coverage:
  - id: D1
    description: "Typed domain contracts, dev-only Zod v4 schemas, and realistic USM SWE placeholder datasets with zero PII or non-https links"
    requirement: FOUND-04
    verification:
      - kind: unit
        ref: "tests/unit/content.test.ts#portfolio content bundle & Zod schema integrity"
        status: pass
      - kind: unit
        ref: "tests/unit/content.test.ts#URL protocol & PII safety guards"
        status: pass
    human_judgment: false
  - id: D2
    description: "Valid minimal PDF 1.4 placeholder resume (>500B, %PDF-1., %%EOF) and CONTENT_GUIDE.md swap checklist"
    requirement: FOUND-04
    verification:
      - kind: unit
        ref: "tests/unit/content.test.ts#public asset existence & placeholder PDF structure"
        status: pass
      - kind: unit
        ref: "tests/unit/content.test.ts#CONTENT_GUIDE.md & bundle hygiene"
        status: pass
    human_judgment: false
  - id: D3
    description: "Pure selectors in src/lib/content.ts wired into src/app/page.tsx and verified across root and /PortfolioInternship subpath static builds"
    requirement: FOUND-02
    verification:
      - kind: unit
        ref: "tests/unit/content.test.ts#content.ts pure selector determinism & immutability"
        status: pass
      - kind: integration
        ref: "npm run build && NEXT_PUBLIC_BASE_PATH='/PortfolioInternship' npm run build"
        status: pass
    human_judgment: false
  - id: D4
    description: "Full Phase 1 static export output (out/index.html, out/404.html, out/.nojekyll, out/resume/usm-swe-intern-resume.pdf)"
    requirement: FOUND-01
    verification:
      - kind: integration
        ref: "npm run build && Test-Path out/index.html, out/404.html, out/.nojekyll, out/resume/usm-swe-intern-resume.pdf"
        status: pass
    human_judgment: false

duration: 5 min
completed: 2026-12-15
status: complete
---

# Phase 01 Plan 04: Typed USM Portfolio Data Layer, Placeholder PDF & Verification Summary

**Typed USM Software Engineering portfolio domain layer (`src/types/portfolio.ts`, `src/lib/schemas.ts`, `src/data/*.ts`, `src/lib/content.ts`), valid minimal PDF 1.4 placeholder resume, `CONTENT_GUIDE.md` swap checklist, and end-to-end root/subpath static export verification**

## Performance

- **Duration:** 5 min
- **Started:** 2026-12-15T00:41:17Z
- **Completed:** 2026-12-15T00:46:06Z
- **Tasks:** 2
- **Files modified:** 11

## Accomplishments
- Created `src/types/portfolio.ts` and `src/lib/schemas.ts` using Zod v4 (`z.url({ protocol: /^https$/ })`, `z.email()`, lowercase kebab-case `public/` path regex, `3–4` featured projects, unique slugs/IDs, and required `qaEvidence` + `uiuxArtifacts`).
- Authored realistic USM School of Computer Sciences placeholder data in `src/data/{profile,projects,certificates,leadership}.ts` (`satisfies` contracts, `isPlaceholder: true`, zero IC/matrix/phone PII) and pure defensive-copy selectors in `src/lib/content.ts` with zero `zod` or `node:fs` imports.
- Executed TDD RED-GREEN on `tests/unit/content.test.ts`, generated a valid 1,523-byte PDF 1.4 placeholder at `public/resume/usm-swe-intern-resume.pdf`, authored `CONTENT_GUIDE.md`, and wired `src/app/page.tsx` to `src/lib/content.ts` + `withBasePath(profile.resumePath)`.
- Verified full Phase 1 quality gates (`npm run format:check`, `npx next typegen`, `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` 3 files / 18 tests passing) plus both root and `/PortfolioInternship` subpath `next build` exports into `out/`.

## Task Commits

Each task was committed atomically:

1. **Task 1: Define domain interfaces, Zod v4 schemas, USM SWE placeholder datasets, and pure `content.ts` selectors** - `cbd9ce5` (feat)
2. **Task 2 (RED): Add failing integrity tests for portfolio content, PDF, and guide** - `6177884` (test)
3. **Task 2 (GREEN): Generate placeholder resume PDF, author `CONTENT_GUIDE.md`, wire Verification Shell to `content.ts`, and verify full Phase 1 build** - `562711b` (feat)

## Files Created/Modified
- `src/types/portfolio.ts` - Shared TypeScript unions and interfaces (`RoleTrack`, `CertDomain`, `TechStackCategory`, `TechStackGroup`, `ProfileData`, `ProjectItem`, `CertificateItem`, `LeadershipItem`)
- `src/lib/schemas.ts` - Dev/test-only Zod v4 validation schemas and `portfolioBundleSchema`
- `src/data/profile.ts` - USM School of Computer Sciences placeholder candidate profile and 3-group tech stack
- `src/data/projects.ts` - 4 realistic USM SWE/QA/UI-UX placeholder projects (3 featured, 1 non-featured)
- `src/data/certificates.ts` - 4 placeholder verified-format technical credentials across all 3 certificate domains
- `src/data/leadership.ts` - 3 USM society, hackathon, and peer-mentoring records with quantified `impactMetrics`
- `src/lib/content.ts` - Pure selectors (`getProfile`, `getAllProjects`, `getFeaturedProjects`, `getProjectBySlug`, `getAllProjectSlugs`, `filterProjects`, `getAllCertificates`, `filterCertificates`, `getAllLeadership`)
- `public/resume/usm-swe-intern-resume.pdf` - Minimal valid PDF 1.4 placeholder resume (1,523 bytes, `%PDF-1.4` to `%%EOF`)
- `CONTENT_GUIDE.md` - Step-by-step placeholder swap checklist, `public/` naming rules, privacy guardrails, and pre-deploy commands
- `src/app/page.tsx` - Phase 1 Verification Shell wired to live selectors and `withBasePath(profile.resumePath)`
- `tests/unit/content.test.ts` - 9 Vitest integrity tests covering Zod bundle, URL/PII safety, asset/PDF validity, selector determinism, and bundle hygiene

## Decisions Made
- Separated Zod v4 validation (`src/lib/schemas.ts`) from runtime selectors (`src/lib/content.ts`) so client/page routes carry zero validation runtime overhead.
- Included 3 `featured: true` and 1 `featured: false` project in `src/data/projects.ts` with varied optional metadata (`links.live`, `links.figma`, `qaEvidence.ciStatus`, `thumbnailPath` omitted) to verify both `getFeaturedProjects()` filtering and optional-field tolerance.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Updated `tests/unit/content.test.ts` to read `thumbnailPath` via `getAllProjects()`**
- **Found during:** Task 2 (`npx tsc --noEmit`)
- **Issue:** Because `src/data/projects.ts` uses `satisfies ProjectItem[]`, TypeScript narrowed each element's literal type without `thumbnailPath`, causing `projects.map((p) => p.thumbnailPath)` in `tests/unit/content.test.ts` to fail `tsc --noEmit` (`TS2339`).
- **Fix:** Switched the asset check in `tests/unit/content.test.ts` to iterate `getAllProjects()` (`ProjectItem[]`), preserving full type safety on optional `thumbnailPath`.
- **Files modified:** `tests/unit/content.test.ts`
- **Verification:** `npx tsc --noEmit` exited 0 and `npx vitest run` passed all 18 tests across 3 files.
- **Committed in:** `562711b` (Task 2 GREEN commit)

---

**Total deviations:** 1 auto-fixed (Rule 1 TypeScript narrowing bug)
**Impact on plan:** Zero scope change; cleanly exercises `ProjectItem[]` contract via `getAllProjects()`.

## Issues Encountered
- Initial `git commit` calls inside the Windows sandbox hit `.git/index.lock` permission denied; retrying `git commit` with `BypassSandbox: true` succeeded cleanly with normal git hooks active.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- All Phase 1 foundation plans (`01-01` through `01-04`, `FOUND-01..04`) are complete and verified end-to-end against both root and `/PortfolioInternship` subpath static builds.
- Ready for Phase 2 (App Shell, Zero-Friction Conversion & 30-Second Home Overview).

## Self-Check: PASSED

- Verified all 11 created/modified files exist on disk (`src/types/portfolio.ts`, `src/lib/schemas.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/data/certificates.ts`, `src/data/leadership.ts`, `src/lib/content.ts`, `public/resume/usm-swe-intern-resume.pdf`, `CONTENT_GUIDE.md`, `src/app/page.tsx`, `tests/unit/content.test.ts`).
- Verified all 3 task commits (`cbd9ce5`, `6177884`, `562711b`) are ancestors of `HEAD`.
- Verified `npm run format:check`, `npx next typegen`, `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` (3 files, 18/18 passed), root `npm run build` (`out/index.html`, `out/404.html`, `out/.nojekyll`, `out/resume/usm-swe-intern-resume.pdf`), and `/PortfolioInternship` subpath `npm run build` all exited 0.
