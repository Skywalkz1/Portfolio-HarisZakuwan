---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
plan: 03
subsystem: ui
tags: [tailwindcss-v4, next-themes, next-font-google, wcag-aa, editorial-theme, vitest]

requires:
  - phase: 01-01
    provides: "Next.js 16 static-export scaffold and withBasePath() asset helper"
  - phase: 01-02
    provides: "ESLint 10, Prettier Tailwind v4 sorting, and Vitest jsdom + RTL test harness"
provides:
  - "Non-colliding Light/Dark CSS variables and Tailwind v4 @theme inline token system in src/app/globals.css"
  - "Self-hosted Archivo (600), Public Sans (400, 600), and JetBrains Mono (400) root layout with ThemeProvider"
  - "Hydration-safe 44px x 44px binary ThemeToggle component in src/components/ui/ThemeToggle.tsx"
  - "Phase 1 Editorial Verification Shell in src/app/page.tsx with verified bundled .woff2 fonts"
affects:
  - 01-04
  - phase-2
  - phase-3
  - phase-4
  - phase-5

actuals:
  tokens: 3804
  tasks: 2
  commits: 3
  plan_head_before: b3d71829022db3c834fac34d897c96696a16dc17
  plan_head_after: 0452d0aa395c2de9203b936643506c34b1e926a0

tech-stack:
  added: []
  patterns:
    - "Non-colliding :root/.dark CSS variables mapped inside @theme inline alongside @custom-variant dark"
    - "Hydration-safe mounted detection via React.useSyncExternalStore for binary ThemeToggle"

key-files:
  created:
    - src/components/layout/ThemeProvider.tsx
    - src/components/ui/ThemeToggle.tsx
    - tests/unit/theme-toggle.test.tsx
  modified:
    - src/app/globals.css
    - src/app/layout.tsx
    - src/app/page.tsx

key-decisions:
  - "Defined raw CSS custom properties without the --color- prefix (--canvas, --surface, --ink) and mapped them via @theme inline so Tailwind v4 utilities resolve dynamically in Light and Dark modes"
  - "Used React.useSyncExternalStore in ThemeToggle for SSR-safe pre-mount placeholder rendering without triggering eslint-plugin-react-hooks react-hooks/set-state-in-effect"

patterns-established:
  - "Editorial color tokens: bg-canvas, bg-surface, bg-surface-muted, text-ink, text-ink-muted, border-border, bg-accent-fill, text-accent-ink, bg-verified-surface, text-verified-ink"
  - "Client mount guard: useSyncExternalStore(emptySubscribe, () => true, () => false) returns false during SSR renderToString and true on client mount"

requirements-completed:
  - FOUND-03

coverage:
  - id: D1
    description: "Light/Dark editorial CSS variables, @theme inline tokens, craft/a11y rules, self-hosted Google Fonts, and flash-free ThemeProvider root layout"
    requirement: FOUND-03
    verification:
      - kind: unit
        ref: "tests/unit/theme-toggle.test.tsx#globals.css editorial theme contract"
        status: pass
      - kind: integration
        ref: "npm run build && out/_next/static/media/*.woff2 (12 bundled font files)"
        status: pass
    human_judgment: false
  - id: D2
    description: "Hydration-safe 44px x 44px binary ThemeToggle switching Light/Dark without hydration mismatch or third system state"
    requirement: FOUND-03
    verification:
      - kind: unit
        ref: "tests/unit/theme-toggle.test.tsx#ThemeToggle"
        status: pass
    human_judgment: false
  - id: D3
    description: "Phase 1 Editorial Verification Shell typography, swatches, and responsive wrapping across 375px-1440px and Light/Dark WCAG AA contrast"
    requirement: FOUND-03
    verification:
      - kind: integration
        ref: "npm run build && out/index.html"
        status: pass
    human_judgment: true
    rationale: "Visual layout wrapping across 375px-1440px and runtime browser Light/Dark axe-core contrast audit are verified in Phase 5 Playwright backstop (QUAL-02)"

duration: 5 min
completed: 2026-12-14
status: complete
---

# Phase 01 Plan 03: Editorial Theme Tokens, Self-Hosted Typography & ThemeToggle Summary

**Tailwind v4 Light/Dark editorial token system, self-hosted `Archivo` / `Public Sans` / `JetBrains Mono` typography, flash-free `next-themes` provider, and hydration-safe `44px x 44px` binary `ThemeToggle`**

## Performance

- **Duration:** 5 min
- **Started:** 2026-12-14T16:31:04Z
- **Completed:** 2026-12-14T16:36:14Z
- **Tasks:** 2
- **Files modified:** 6

## Accomplishments
- Replaced `src/app/globals.css` with all 13 Light (`:root`) and 13 Dark (`.dark`) editorial color tokens mapped through `@theme inline`, `@custom-variant dark`, `::selection`, `caret-color`, `2px` `:focus-visible` outline, `5rem` `scroll-padding-top`, `3px` `text-underline-offset`, `prefers-reduced-motion` collapse, and `@media print` light-canvas overrides.
- Created `src/components/layout/ThemeProvider.tsx` and updated `src/app/layout.tsx` to load self-hosted `Archivo` (`600`), `Public_Sans` (`400`, `600`), and `JetBrains_Mono` (`400`) via `next/font/google` (producing 12 `.woff2` bundles in `out/_next/static/media/`), wrapping `.root` with `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`, and `suppressHydrationWarning` on `<html>`.
- Executed TDD RED-GREEN on `ThemeToggle` and the Phase 1 Editorial Verification Shell (`src/app/page.tsx`), verifying SSR pre-mount `44px x 44px` `disabled` placeholder (`CLS = 0`), binary Light/Dark transitions, `tabular-nums` metric specimen, `withBasePath('/resume/usm-swe-intern-resume.pdf')` CTA, and passing Vitest, TypeScript, ESLint, Prettier, and static export build checks.

## Task Commits

Each task was committed atomically:

1. **Task 1: Configure Tailwind v4 Light/Dark tokens, craft rules, Google Fonts, and `ThemeProvider`** - `cc76269` (feat)
2. **Task 2 (RED): Add failing tests for `ThemeToggle` and editorial CSS tokens** - `29b71e5` (test)
3. **Task 2 (GREEN): Implement `ThemeToggle` and Phase 1 Editorial Verification Shell** - `0452d0a` (feat)

## Files Created/Modified
- `src/app/globals.css` - Light/Dark editorial CSS variables, `@custom-variant dark`, `@theme inline`, selection/focus/caret rules, reduced-motion, and print overrides
- `src/components/layout/ThemeProvider.tsx` - Client wrapper around `next-themes` `ThemeProvider`
- `src/app/layout.tsx` - Root layout loading `Archivo`, `Public_Sans`, and `JetBrains_Mono` with `ThemeProvider` and `.root` stacking isolation
- `src/components/ui/ThemeToggle.tsx` - Hydration-safe `44px x 44px` binary Light/Dark theme toggle button
- `src/app/page.tsx` - Temporary Phase 1 Editorial Verification Shell (`01-UI-SPEC.md:188`) showcasing typography, swatches, `tabular-nums` IDs, and `withBasePath()` resume CTA
- `tests/unit/theme-toggle.test.tsx` - 4 Vitest tests covering SSR pre-mount placeholder, mounted Light/Dark toggles, `aria-hidden` icons, and `globals.css` contracts

## Decisions Made
- Mapped `:root` and `.dark` base variables (`--canvas`, `--surface`, `--ink`, etc.) into `@theme inline` (`--color-canvas: var(--canvas)`) so Tailwind v4 generates dynamic Light/Dark utility classes without circular variable definitions.
- Used `React.useSyncExternalStore` in `ThemeToggle.tsx` instead of `useState` + `useEffect` so SSR renders the disabled `44px x 44px` placeholder cleanly while satisfying ESLint 10 / React 19 `react-hooks/set-state-in-effect`.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug / Rule 3 - Blocking] Replaced `useState` + `useEffect` mount guard with `React.useSyncExternalStore` in `ThemeToggle.tsx`**
- **Found during:** Task 2 (`npm run lint`)
- **Issue:** `eslint-config-next@16.5.1` enables React 19 `react-hooks/set-state-in-effect`, flagging synchronous `setMounted(true)` inside `useEffect` as an ESLint error.
- **Fix:** Switched `ThemeToggle.tsx` to `React.useSyncExternalStore(emptySubscribe, () => true, () => false)`, which preserves identical `false` SSR `renderToString` output and `true` client state while avoiding cascading effect renders.
- **Files modified:** `src/components/ui/ThemeToggle.tsx`
- **Verification:** `npx vitest run` (9/9 passed), `npx tsc --noEmit` (0 errors), `npm run lint` (0 errors), `npm run format:check` (passed), and `npm run build` (passed).
- **Committed in:** `0452d0a` (Task 2 commit)

---

**Total deviations:** 1 auto-fixed (Rule 1 / Rule 3 blocking lint rule)
**Impact on plan:** Zero behavioral change; strictly cleaner React 19 hydration-safe mount detection.

## Issues Encountered
- `npm run build` initially failed inside the Windows sandbox because `next/font/google` could not reach `fonts.googleapis.com`, and `git commit` hit `.git/index.lock` permission denied in sandbox; both succeeded cleanly when run with `BypassSandbox: true` per execution instructions.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- Editorial theme tokens, self-hosted fonts, `ThemeProvider`, and `ThemeToggle` are built and verified, ready for Plan `01-04` (typed portfolio domain layer, Zod v4 validation, USM placeholders, valid PDF resume, and `CONTENT_GUIDE.md`).
- No blockers.

## Self-Check: PASSED

- Verified all 6 created/modified files exist on disk (`src/app/globals.css`, `src/app/layout.tsx`, `src/components/layout/ThemeProvider.tsx`, `src/components/ui/ThemeToggle.tsx`, `src/app/page.tsx`, `tests/unit/theme-toggle.test.tsx`).
- Verified all 3 task commits (`cc76269`, `29b71e5`, `0452d0a`) are ancestors of `HEAD`.
- Verified `npx vitest run` (2 files, 9/9 tests passed), `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, and `npm run build` (12 `.woff2` font files in `out/_next/static/media/`, `out/index.html`, `out/404.html`, `out/.nojekyll`).
