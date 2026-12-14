---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
plan: 01
subsystem: infra
tags: [nextjs, static-export, typescript, tailwind-v4, basepath]

requires: []
provides:
  - "Next.js 16.5.1 static-export workspace (output: 'export', trailingSlash: true, images.unoptimized: true)"
  - "Dual-host NEXT_PUBLIC_BASE_PATH normalization and withBasePath() asset helper in src/lib/assets.ts"
  - "GitHub Pages public/.nojekyll marker and verified static out/ walking skeleton"
affects:
  - 01-02
  - 01-03
  - 01-04
  - phase-2
  - phase-3
  - phase-4
  - phase-5

actuals:
  tokens: 1104
  tasks: 2
  commits: 2
plan_head_before: aaf598284a7219e560dfdef2012e46c98b5e78fb
plan_head_after: 15ee2714c023b43ca71567ebfbe45d199cad15ed

tech-stack:
  added:
    - next@16.5.1
    - react@19.3.1
    - react-dom@19.3.1
    - "@base-ui/react@1.9.0"
    - next-themes@0.4.6
    - lucide-react@1.91.0
    - clsx@2.1.1
    - tailwind-merge@3.7.3
    - tailwindcss@4.3.5
    - "@tailwindcss/postcss@4.3.5"
    - typescript@6.0.2
    - "@types/node@^24"
    - "@types/react@19.3.3"
    - "@types/react-dom@19.3.0"
    - eslint@10.17.0
    - eslint-config-next@16.5.1
    - prettier@3.10.3
    - prettier-plugin-tailwindcss@0.8.1
    - zod@4.6.7
    - vitest@5.1.2
    - "@vitejs/plugin-react@6.3.1"
    - jsdom@31.3.0
    - vite-tsconfig-paths@6.1.1
    - "@testing-library/react@16.3.3"
    - "@testing-library/jest-dom@8.0.0"
    - "@testing-library/user-event@14.6.15"
    - serve@14.2.8
  patterns:
    - "Static export contract: output: 'export', trailingSlash: true, images: { unoptimized: true }, conditional basePath/assetPrefix"
    - "Dual-host asset helper: normalizeBasePath() + withBasePath() for public/ assets without double-prefixing"

key-files:
  created:
    - package.json
    - package-lock.json
    - tsconfig.json
    - next.config.ts
    - postcss.config.mjs
    - .gitignore
    - public/.nojekyll
    - src/lib/assets.ts
    - src/app/globals.css
    - src/app/layout.tsx
    - src/app/page.tsx
  modified: []

key-decisions:
  - "Pinned typescript@6.0.2 with explicit types: [\"node\"] in tsconfig.json to retain eslint-config-next JS AST compatibility and satisfy TypeScript 6 explicit types default"
  - "Normalized NEXT_PUBLIC_BASE_PATH identically in next.config.ts and src/lib/assets.ts (stripping leading/trailing slashes and collapsing '/' or whitespace to '')"

patterns-established:
  - "Asset portability: every raw public/ asset URL passes through withBasePath() in src/lib/assets.ts"
  - "Static export build: next.config.ts configures output: 'export', trailingSlash: true, and images: { unoptimized: true }"

requirements-completed:
  - FOUND-01
  - FOUND-02

coverage:
  - id: D1
    description: "Next.js 16 static-export scaffold (package.json, tsconfig.json, next.config.ts, postcss.config.mjs, public/.nojekyll) compiles cleanly to out/index.html, out/404.html, and out/.nojekyll"
    requirement: FOUND-01
    verification:
      - kind: integration
        ref: "npm run build && Test-Path out/index.html,out/404.html,out/.nojekyll"
        status: pass
    human_judgment: false
  - id: D2
    description: "Dual-host normalizeBasePath() and withBasePath() helper in src/lib/assets.ts wired into src/app/page.tsx resume download link"
    requirement: FOUND-02
    verification:
      - kind: unit
        ref: "node --experimental-strip-types (normalizeBasePath + withBasePath assertions)"
        status: pass
      - kind: integration
        ref: "out/index.html contains /resume/usm-swe-intern-resume.pdf"
        status: pass
    human_judgment: false

duration: 18 min
completed: 2026-12-14
status: complete
---

# Phase 01 Plan 01: Static-Export Foundation & Tracer Summary

**Next.js 16.5.1 static-export workspace (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`), dual-host `withBasePath()` asset helper, and verified `out/` walking skeleton**

## Performance

- **Duration:** 18 min
- **Started:** 2026-12-14T16:01:13Z
- **Completed:** 2026-12-14T16:19:15Z
- **Tasks:** 2
- **Files modified:** 11

## Accomplishments
- Initialized greenfield Next.js 16.5.1 + React 19.3.1 + TypeScript 6.0.2 + Tailwind CSS v4 + Zod 4.6.7 + Vitest 5.1.2 workspace after spot-checking `npm view <pkg> scripts.postinstall` on all 10 core packages (all clean `[]`).
- Configured `tsconfig.json` (`strict: true`, `"types": ["node"]`, `@/*` path alias), `postcss.config.mjs`, `.gitignore`, and `next.config.ts` (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, and normalized `NEXT_PUBLIC_BASE_PATH` `basePath` / `assetPrefix`).
- Implemented `normalizeBasePath()` and `withBasePath()` in `src/lib/assets.ts`, added `public/.nojekyll`, and wired the minimal tracer shell (`src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`) compiling cleanly to `out/index.html`, `out/404.html`, and `out/.nojekyll`.

## Task Commits

Each task was committed atomically:

1. **Task 1: Initialize Next.js 16 workspace, dependencies, and static-export configuration** - `2be77a9` (chore)
2. **Task 2: Wire `withBasePath()` tracer Walking Skeleton and verify static `out/` compilation** - `15ee271` (feat)

## Files Created/Modified
- `package.json` - Workspace scripts (`dev`, `build`, `lint`, `type-check`, `test`, `format:check`) and pinned runtime/dev dependencies
- `package-lock.json` - Locked npm dependency graph (0 vulnerabilities)
- `tsconfig.json` - TypeScript 6 strict config with explicit `"types": ["node"]` and `@/*` alias
- `next.config.ts` - Static-export config (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, normalized `basePath` / `assetPrefix`)
- `postcss.config.mjs` - `@tailwindcss/postcss` v4 PostCSS plugin
- `.gitignore` - Excludes `node_modules/`, `.next/`, `out/`, `.env*.local`, `*.tsbuildinfo`, `next-env.d.ts`
- `public/.nojekyll` - Disables GitHub Pages Jekyll filtering for `_next/` assets
- `src/lib/assets.ts` - `normalizeBasePath()` and `withBasePath()` dual-host asset URL helpers
- `src/app/globals.css` - Minimal Tailwind v4 `@import "tailwindcss";` tracer stylesheet
- `src/app/layout.tsx` - Minimal root layout with metadata
- `src/app/page.tsx` - Minimal tracer home page wired with `withBasePath('/resume/usm-swe-intern-resume.pdf')`

## Decisions Made
- Pinned `typescript@6.0.2` with `"types": ["node"]` in `tsconfig.json` so `eslint-config-next@16.5.1` retains JS compiler AST compatibility and Node globals type-check under TS 6.
- Stripped all leading/trailing slashes via `raw?.trim().replace(/^\/+|\/+$/g, '')` in `normalizeBasePath()` so bare `'/'`, `'///'`, whitespace, and `undefined` all collapse cleanly to `''`.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
- Initial `npm view` and `npm install` commands failed with `ENOTFOUND registry.npmjs.org` inside the Windows sandbox and `git commit` hit `.git/index.lock: Permission denied` in sandbox; each command was retried with `BypassSandbox: true` per execution notes and succeeded cleanly.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- Static export pipeline (`npm run build` -> `out/`) and `withBasePath()` are verified and ready for Plan 01-02 (ESLint/Prettier/Vitest config, `cn()`, GitHub Pages workflow, `assets.test.ts`, and subpath build check).
- No blockers.

## Self-Check: PASSED

- Verified all 11 created files exist on disk (`package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `public/.nojekyll`, `src/lib/assets.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`).
- Verified task commits `2be77a9` and `15ee271` are ancestors of `HEAD`.
- Verified `npx next typegen`, `npx tsc --noEmit`, `npm run build`, and `out/index.html` + `out/404.html` + `out/.nojekyll` exist.
