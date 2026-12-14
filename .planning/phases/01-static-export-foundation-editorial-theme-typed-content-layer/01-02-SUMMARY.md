---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
plan: 02
subsystem: testing
tags: [eslint, prettier, vitest, tailwindcss, github-pages, basepath]

requires:
  - phase: 01-01
    provides: "Next.js 16 static-export scaffold, next.config.ts basePath normalization, and src/lib/assets.ts"
provides:
  - "ESLint 10 flat config (core-web-vitals + typescript) and Prettier Tailwind v4 config"
  - "Vitest + jsdom + React Testing Library test harness (vitest.config.mts, tests/setup.ts)"
  - "Conflict-free Tailwind class utility cn() in src/lib/cn.ts"
  - "GitHub Pages static CI workflow (.github/workflows/deploy.yml) injecting NEXT_PUBLIC_BASE_PATH"
  - "Verified withBasePath()/normalizeBasePath() unit suite and dual-host root/subpath out/ builds"
affects:
  - 01-03
  - 01-04
  - phase-2
  - phase-3
  - phase-4
  - phase-5

actuals:
  tokens: 1638
  tasks: 2
  commits: 2
plan_head_before: 0fd401547d8b2bed1fe076fd729b27fd677308c9
plan_head_after: 47c660cd7424af217cf96bb9cd81b28a77c62350

tech-stack:
  added: []
  patterns:
    - "Class merging via cn() in src/lib/cn.ts using clsx and tailwind-merge"
    - "GitHub Pages CI without static_site_generator: next; actions/configure-pages base_path injected into NEXT_PUBLIC_BASE_PATH"

key-files:
  created:
    - eslint.config.mjs
    - .prettierrc
    - vitest.config.mts
    - tests/setup.ts
    - src/lib/cn.ts
    - .github/workflows/deploy.yml
    - tests/unit/assets.test.ts
  modified: []

key-decisions:
  - "Omitted static_site_generator: next in actions/configure-pages@v5 so next.config.ts remains the single source of truth for NEXT_PUBLIC_BASE_PATH"
  - "Confirmed src/lib/assets.ts from Plan 01-01 satisfies all 5 normalizeBasePath/withBasePath edge-case groups on first run without code changes"

patterns-established:
  - "Unit tests run under Vitest jsdom with @testing-library/jest-dom/vitest and automatic RTL cleanup() in tests/setup.ts"
  - "Dual-host static export verification runs $env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship' build check followed by clean root npm run build"

requirements-completed:
  - FOUND-01
  - FOUND-02

coverage:
  - id: D1
    description: "ESLint 10 flat config, Prettier Tailwind v4 config, Vitest jsdom harness, cn() helper, and GitHub Pages deploy workflow"
    requirement: FOUND-01
    verification:
      - kind: integration
        ref: "npx tsc --noEmit && npx eslint ."
        status: pass
    human_judgment: false
  - id: D2
    description: "Unit tests covering normalizeBasePath() and withBasePath() empty/root inputs, slash normalization, subpath prefixing, adjacency, and external protocol passthrough"
    requirement: FOUND-02
    verification:
      - kind: unit
        ref: "tests/unit/assets.test.ts#withBasePath"
        status: pass
    human_judgment: false
  - id: D3
    description: "Subpath static export (NEXT_PUBLIC_BASE_PATH='/PortfolioInternship') emits /PortfolioInternship/resume/usm-swe-intern-resume.pdf and /PortfolioInternship/_next/ in out/index.html, followed by clean root build"
    requirement: FOUND-01
    verification:
      - kind: integration
        ref: "out/index.html subpath + root npm run build checks"
        status: pass
    human_judgment: false

duration: 5 min
completed: 2026-12-14
status: complete
---

# Phase 01 Plan 02: Linting, Testing, CI Workflow & Dual-Host Subpath Verification Summary

**ESLint 10 flat config, Prettier Tailwind v4 sorting, Vitest jsdom + RTL setup, `cn()` helper, GitHub Pages deploy workflow, and verified `withBasePath()` + subpath `out/` static builds**

## Performance

- **Duration:** 5 min
- **Started:** 2026-12-14T16:23:12Z
- **Completed:** 2026-12-14T16:27:36Z
- **Tasks:** 2
- **Files modified:** 7

## Accomplishments
- Configured ESLint 10 flat config (`eslint.config.mjs`), Prettier Tailwind v4 stylesheet sorting (`.prettierrc`), Vitest + `jsdom` + `vite-tsconfig-paths` (`vitest.config.mts`, `tests/setup.ts`), `cn()` (`src/lib/cn.ts`), and GitHub Pages static deployment workflow (`.github/workflows/deploy.yml`).
- Authored `tests/unit/assets.test.ts` covering all 5 `normalizeBasePath()` and `withBasePath()` edge-case groups (empty/root inputs, slash normalization, root vs subpath prefixing, no double-prefixing adjacency, and external/special protocol passthrough) — `src/lib/assets.ts` from Plan 01-01 satisfied all 5 groups on the first run.
- Verified subpath static export (`$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build`) emitted `/PortfolioInternship/resume/usm-swe-intern-resume.pdf` and `/PortfolioInternship/_next/` in `out/index.html`, then re-ran clean root `npm run build`.

## Task Commits

Each task was committed atomically:

1. **Task 1: Configure ESLint, Prettier, Vitest, `cn()` utility, and GitHub Pages deploy workflow** - `658ab13` (chore)
2. **Task 2: Test `withBasePath()` dual-host edge cases and verify subpath `out/` build** - `47c660c` (test)

## Files Created/Modified
- `eslint.config.mjs` - ESLint 10 flat config loading `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, ignoring `.next/**` and `out/**`
- `.prettierrc` - Prettier formatting config with `prettier-plugin-tailwindcss` and `tailwindStylesheet: "./src/app/globals.css"`
- `vitest.config.mts` - Vitest config with `@vitejs/plugin-react`, `vite-tsconfig-paths`, `jsdom`, and `tests/setup.ts`
- `tests/setup.ts` - Imports `@testing-library/jest-dom/vitest` and runs RTL `cleanup()` after each test
- `src/lib/cn.ts` - Exports `cn(...inputs: ClassValue[])` via `clsx` + `tailwind-merge`
- `.github/workflows/deploy.yml` - GitHub Pages CI workflow running `type-check`, `lint`, `test`, `configure-pages@v5` (without `static_site_generator: next`), `build` with `NEXT_PUBLIC_BASE_PATH`, and `deploy-pages@v4`
- `tests/unit/assets.test.ts` - 5 Vitest unit tests verifying `normalizeBasePath()` and `withBasePath()` with `vi.stubEnv`

## Decisions Made
- Omitted `static_site_generator: next` on `actions/configure-pages@v5` in `.github/workflows/deploy.yml` so `next.config.ts` stays the single source of truth via `NEXT_PUBLIC_BASE_PATH`.
- Retained `src/lib/assets.ts` unchanged because Plan 01-01's implementation already passed all 5 `withBasePath()` / `normalizeBasePath()` test groups on the initial Vitest run.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
- Initial `git commit` calls hit `Unable to create 'D:/PortfolioInternship/.git/index.lock': Permission denied` inside the Windows sandbox; retried with `BypassSandbox: true` per instructions and succeeded cleanly.
- Running `npm run format:check` flagged pre-existing Plan 01-01 files (`src/app/globals.css` and `src/app/page.tsx`) created before `.prettierrc` existed; left untouched per scope boundary (all files created in Plan 01-02 pass `prettier --check`).

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- ESLint, Prettier, Vitest, `cn()`, and verified root/subpath `out/` builds are ready for Plan 01-03 (editorial theme tokens, self-hosted fonts, `ThemeProvider`, and `ThemeToggle`) and Plan 01-04 (typed portfolio data + Zod schemas).
- No blockers.

## Self-Check: PASSED

- Verified all 7 created files exist on disk (`eslint.config.mjs`, `.prettierrc`, `vitest.config.mts`, `tests/setup.ts`, `src/lib/cn.ts`, `.github/workflows/deploy.yml`, `tests/unit/assets.test.ts`).
- Verified task commits `658ab13` and `47c660c` are ancestors of `HEAD` (`47c660c`).
- Verified `npx tsc --noEmit`, `npx eslint .`, `npx vitest run tests/unit/assets.test.ts` (5/5 passed), subpath `npm run build` (`out/index.html` contains `/PortfolioInternship/resume/usm-swe-intern-resume.pdf` and `/PortfolioInternship/_next/`), and clean root `npm run build` all passed.
