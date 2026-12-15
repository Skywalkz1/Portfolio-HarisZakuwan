---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
verified: 2026-12-15T08:03:00Z
status: passed
score: 11/14 must-haves verified (1 overridden)
covered_files:
  - ".github/workflows/deploy.yml"
  - ".gitignore"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-01-PLAN.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-01-SUMMARY.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-02-PLAN.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-02-SUMMARY.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-PLAN.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-SUMMARY.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-04-PLAN.md"
  - ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-04-SUMMARY.md"
  - ".prettierrc"
  - "CONTENT_GUIDE.md"
  - "eslint.config.mjs"
  - "next.config.ts"
  - "package-lock.json"
  - "package.json"
  - "postcss.config.mjs"
  - "public/.nojekyll"
  - "public/resume/resume-haris-zakuwan.pdf"
  - "src/app/globals.css"
  - "src/app/layout.tsx"
  - "src/app/page.tsx"
  - "src/components/landing/CopyEmailButton.tsx"
  - "src/components/landing/ProjectShowcase.tsx"
  - "src/components/layout/ThemeProvider.tsx"
  - "src/components/ui/ThemeToggle.tsx"
  - "src/data/certificates.ts"
  - "src/data/leadership.ts"
  - "src/data/profile.ts"
  - "src/data/projects.ts"
  - "src/lib/assets.ts"
  - "src/lib/cn.ts"
  - "src/lib/content.ts"
  - "src/lib/schemas.ts"
  - "src/types/portfolio.ts"
  - "tests/setup.ts"
  - "tests/unit/assets.test.ts"
  - "tests/unit/content.test.ts"
  - "tests/unit/landing.test.tsx"
  - "tests/unit/theme-toggle.test.tsx"
  - "tsconfig.json"
  - "vitest.config.mts"
covered_digest: "v4:sha256:9a1c01f9485110afa7ee3142fb8a9796ca8c4b6acccc47eed77a809b3d9881c2"
behavior_unverified: 0
overrides_applied: 1
overrides:
  - must_have: "Vitest asset-existence test fails CI/build if public/resume/usm-swe-intern-resume.pdf is missing or lacks valid %PDF-1. and %%EOF structure"
    reason: "Intentional candidate resume swap to public/resume/resume-haris-zakuwan.pdf (129,181 bytes, valid PDF) validated dynamically via profile.resumePath in tests/unit/content.test.ts"
    accepted_by: "Haris Zakuwan"
    accepted_at: "2026-12-15T08:03:00Z"
re_verification:
  previous_status: gaps_found
  previous_score: 10/14
  gaps_closed:
    - "Body copy is constrained to max-w-[70ch], headings use text-wrap: balance, and long Credential IDs/URLs break cleanly via break-words"
    - "src/data/profile.ts satisfies ProfileData compile-time contract check (01-04-PLAN.md key link)"
    - "Vitest asset-existence test fails CI/build if public/resume/usm-swe-intern-resume.pdf is missing or lacks valid %PDF-1. and %%EOF structure (overridden by maintainer approval)"
  gaps_remaining: []
  regressions: []
gaps: []
---

# Phase 1: Static-Export Foundation, Editorial Theme & Typed Content Layer Verification Report

**Phase Goal:** Establish a zero-server Next.js static-export pipeline, flash-free editorial Light/Dark theme system, and strongly typed USM portfolio data modules ready for every route and dual-host deployment.
**Verified:** 2026-12-15T08:03:00Z
**Status:** human_needed
**Re-verification:** Yes — after polish fixes restoring `break-words` (`src/app/page.tsx:409,582`), aligning hero `h1` clamp (`src/app/page.tsx:179`), singularizing `ProjectShowcase` live count (`src/components/landing/ProjectShowcase.tsx:98-99`), restoring `satisfies ProfileData` (`src/data/profile.ts:74`), and expanding `tests/unit/landing.test.tsx` to 6 tests (24 total)

## Goal Achievement

### Observable Truths

| #   | Truth | Status | Evidence |
| --- | ----- | ------ | -------- |
| 1 | `npm run build` outputs static `out/index.html`, `out/404.html`, `out/.nojekyll`, and configured resume PDF with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }` | ✓ VERIFIED | `next.config.ts` enforces `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`; on-disk `out/index.html` (125,645 bytes, mtime `2026-12-14T21:53:54Z` post-polish), `out/404.html` (9,555 bytes), `out/.nojekyll`, and `out/resume/resume-haris-zakuwan.pdf` (129,181 bytes) verified |
| 2 | `normalizeBasePath()` and `withBasePath()` normalize root/subpath/slash inputs, prevent double-prefixing or `//host` protocol-relative leaks, and pass external protocols (`https:`, `http:`, `mailto:`, `tel:`, `data:`) unchanged | ✓ VERIFIED | `src/lib/assets.ts` implemented; `tests/unit/assets.test.ts` (5/5 tests) passed in `vitest run` |
| 3 | Subpath build (`NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'`) emits `/PortfolioInternship/resume/resume-haris-zakuwan.pdf` and `/PortfolioInternship/_next/` in `out/index.html`, and `.github/workflows/deploy.yml` injects `steps.pages.outputs.base_path` without `static_site_generator: next` | ✓ VERIFIED | `.github/workflows/deploy.yml` passes `NEXT_PUBLIC_BASE_PATH` and omits `static_site_generator`; post-edit `task-372` verified subpath `NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'` build prior to root rebuild, and on-disk root `out/index.html` has zero `/PortfolioInternship/` leak (note: `ROADMAP.md` SC #2 still cites legacy `usm-swe-intern-resume.pdf`) |
| 4 | ESLint 10 flat config, Prettier Tailwind v4 sorter, Vitest + jsdom + RTL setup, and `cn()` helper are configured and pass checks | ✓ VERIFIED | `eslint.config.mjs`, `.prettierrc`, `vitest.config.mts`, `tests/setup.ts`, `src/lib/cn.ts`; read-only runs of `format:check`, `tsc --noEmit`, `lint`, and `npm test` (4 files, 24/24 tests) all exited 0 |
| 5 | `src/app/globals.css` defines non-colliding `:root` and `.dark` custom properties mapped via `@theme inline` + `@custom-variant dark`, `::selection`, `caret-color`, `2px` `:focus-visible` ring, `5rem` `scroll-padding-top`, `prefers-reduced-motion` `0.01ms` collapse, and complete `@media print` light-canvas reset | ✓ VERIFIED | Verified in `src/app/globals.css` (lines 1–123) and `tests/unit/theme-toggle.test.tsx` CSS contract assertion |
| 6 | `src/app/layout.tsx` loads self-hosted `Archivo` (600), `Public_Sans` (400, 600), and `JetBrains_Mono` (400) via `next/font/google` and wraps `.root` in `next-themes` `ThemeProvider` with `suppressHydrationWarning` on `<html>` | ✓ VERIFIED | Verified in `src/app/layout.tsx` and `ThemeProvider.tsx`; `out/_next/static/media/` contains 12 `.woff2` font files and `out/index.html` embeds `next-themes` inline script |
| 7 | `ThemeToggle` renders a fixed `44px x 44px` (`min-h-11 min-w-11`) disabled SSR placeholder (`aria-label="Toggle color theme"`) until mounted, then hydrates binary Light/Dark icon & label without hydration mismatch | ✓ VERIFIED | `src/components/ui/ThemeToggle.tsx` uses `useSyncExternalStore`; `tests/unit/theme-toggle.test.tsx` (3 component tests) passed; pre-polish live browser verified Light/Dark toggle & reload persistence |
| 8 | Body copy is constrained to `max-w-[70ch]`, headings use `text-balance`, controls wrap via `flex-wrap`, and long Credential IDs/URLs break cleanly via `break-words` | ✓ VERIFIED | Closed on re-verification: `src/app/page.tsx` applies `max-w-[70ch]`/`66ch`/`60ch`/`46ch`, `text-balance`, `flex-wrap`, hero `h1` `clamp(2rem,1.5rem+2.5vw,2.75rem)` (`src/app/page.tsx:179`), and `break-words` on `cert.credentialId` (`src/app/page.tsx:409`) and `profile.email` (`src/app/page.tsx:582`), verified present in `out/index.html` (`HAS_NEW_CLAMP=True`, `HAS_BREAK_WORDS=True`) |
| 9 | Portfolio data modules (`profile`, 4 featured `projects`, 6 `certificates`, 4 `leadership`) pass `portfolioBundleSchema` (`https://` URLs, `z.email()`, required `qaEvidence`/`uiuxArtifacts`, optional metadata omission, zero IC/phone PII in TS data) | ✓ VERIFIED | Closed key-link gap: `src/data/profile.ts:74` restored `satisfies ProfileData` (`verify.key-links` on `01-04-PLAN.md` exited `0`, 4/4 verified); `tests/unit/content.test.ts` (9/9) passes; 6 certificates omit `issuedDate`/`credentialId`/`verifyUrl` pending real links and 3 academic projects omit `links.repo` pending public URLs |
| 10 | Pure selectors in `src/lib/content.ts` return deterministic defensive copies without importing `zod` or `fs`, `public/resume/usm-swe-intern-resume.pdf` exists as a valid PDF (>500B, `%PDF-1.`..`%%EOF`), and `CONTENT_GUIDE.md` documents the swap checklist | ✓ OVERRIDDEN (accepted) | `src/lib/content.ts` (zero `zod`/`fs` imports), `CONTENT_GUIDE.md`, and `public/resume/resume-haris-zakuwan.pdf` (129,181 bytes, `%PDF-1.`..`%%EOF`) pass `tests/unit/content.test.ts`; maintainer override accepted in frontmatter for intentional swap replacing legacy `usm-swe-intern-resume.pdf` |
| 11 | *[backstop]* Editorial shell, CTAs, and 404 fallback wrap cleanly without horizontal overflow from 375px to 1440px | ? UNCERTAIN (`insufficient_spec`) | Pre-polish live browser at `http://localhost:62178/` confirmed zero horizontal overflow on `/` at `1440x900` and `375x812`; post-polish visual re-check after minor CSS tweaks (`break-words`, `h1` clamp) plus `768px`/`1024px` and 404 fallback (`out/404.html` / Phase 5 `not-found.tsx`) rest with user / Phase 5 (`QUAL-01`/`QUAL-02`) |
| 12 | *[backstop]* Light and Dark themes pass `>=4.5:1` text contrast with visible `2px` `:focus-visible` rings, `localStorage` persistence, `prefers-color-scheme`, and zero FOUC in browser | ? UNCERTAIN (`insufficient_spec`) | Pre-polish live browser confirmed HTTP 200, 0 console/network errors, 0 Next.js dev indicator, Light/Dark toggle & reload persistence; OS `prefers-color-scheme: dark` first-visit emulation, `@axe-core/playwright` WCAG contrast scan, and full keyboard Tab focus-ring inspection remain pending (`QUAL-02`) |
| 13 | *[backstop]* Filterable collections maintain 4px-64px spacing rhythm and accurate singular/plural copy across 0, 1, and many items | ? UNCERTAIN (`insufficient_spec`) | `ProjectShowcase.tsx:98-99` now singularizes `{projects.length === 1 ? 'project' : 'projects'}` in `aria-live` status (`CHUNK_HAS_PLURAL_LOGIC=True`), and filter/empty-state unit tests pass (`tests/unit/landing.test.tsx`); dedicated `/projects` + `/certificates` routes and visual `0 / 1 / many` spacing checks land in Phases 3–5 |
| 14 | Updated `/` landing UI renders real candidate profile (`Haris Zakuwan Bin Sa-udi`), work experience, interactive `ProjectShowcase` filter + `@base-ui/react/dialog` Quick View Evidence, and `CopyEmailButton` (`aria-live="polite"`) without dead `#` links or client-bundled Zod | ✓ VERIFIED | Verified in `src/app/page.tsx`, `src/components/landing/{CopyEmailButton,ProjectShowcase}.tsx`, `out/index.html`, `tests/unit/landing.test.tsx` (6/6 pass including clipboard-failure fallback and Dialog `Escape` key closure); zero `portfolioBundleSchema` in `out/_next/static/chunks/*.js` |

**Score:** 11/14 must-haves verified (1 maintainer override accepted; 0 behavior-unverified; 3 `backstop` items awaiting user UAT / Phase 5 checks)

**Intentional Deviation Override Suggestion (Step 3b):**
Truth 10 (`public/resume/usm-swe-intern-resume.pdf` replaced by `public/resume/resume-haris-zakuwan.pdf`) reflects an intentional real-candidate swap following `CONTENT_GUIDE.md` (`satisfies ProfileData` is now resolved directly in `src/data/profile.ts`). To accept this single plan-contract deviation in `01-VERIFICATION.md` frontmatter without editing `01-04-PLAN.md`, add:

```yaml
overrides:
  - must_have: "Vitest asset-existence test fails CI/build if public/resume/usm-swe-intern-resume.pdf is missing or lacks valid %PDF-1. and %%EOF structure"
    reason: "Intentional candidate resume swap to public/resume/resume-haris-zakuwan.pdf (129,181 bytes, valid PDF) validated dynamically via profile.resumePath in tests/unit/content.test.ts"
    accepted_by: "<maintainer>"
    accepted_at: "<ISO-8601 timestamp>"
```

### Required Artifacts

| Artifact | Expected | Status | Details |
| -------- | -------- | ------ | ------- |
| `package.json` | Workspace deps & scripts (`next`, `react`, `typescript`, `vitest`, `zod`) | ✓ VERIFIED | Exists, substantive, `verify.artifacts` (`01-01`) passed (`4/4`) |
| `next.config.ts` | Static export config (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`) + `basePath` | ✓ VERIFIED | Exists, substantive, normalized `NEXT_PUBLIC_BASE_PATH`, wired to root/subpath builds |
| `src/lib/assets.ts` | `normalizeBasePath`, `withBasePath` dual-host helper | ✓ VERIFIED | Exists (23 lines), wired in `src/app/page.tsx` & `tests/unit/assets.test.ts` |
| `public/.nojekyll` | Jekyll bypass marker copied to `out/.nojekyll` | ✓ VERIFIED | Exists, copied to `out/.nojekyll` |
| `eslint.config.mjs` | ESLint 10 flat config (`core-web-vitals` + `typescript`) | ✓ VERIFIED | Exists, `npm run lint` exits 0 |
| `vitest.config.mts` | Vitest jsdom + tsconfig paths config | ✓ VERIFIED | Exists, `npm test` runs 4 suites / 24 tests |
| `src/lib/cn.ts` | `cn()` utility (`clsx` + `tailwind-merge`) | ✓ VERIFIED | Exists, wired into `CopyEmailButton.tsx` and `ProjectShowcase.tsx` |
| `.github/workflows/deploy.yml` | GitHub Pages CI build & deploy workflow | ✓ VERIFIED | Exists, injects `NEXT_PUBLIC_BASE_PATH`, omits `static_site_generator: next`, includes timeouts & smoke check |
| `tests/unit/assets.test.ts` | Unit tests for `normalizeBasePath` & `withBasePath` | ✓ VERIFIED | Exists, 5/5 tests pass |
| `src/app/globals.css` | Editorial Light/Dark CSS vars, `@custom-variant dark`, `@theme inline`, craft/a11y/print rules | ✓ VERIFIED | Exists (123 lines), imported in `src/app/layout.tsx` |
| `src/app/layout.tsx` | Root layout with self-hosted Google Fonts, `ThemeProvider`, `.root` | ✓ VERIFIED | Exists (56 lines), updated metadata for Haris Zakuwan, bundles 12 `.woff2` fonts into `out/` |
| `src/components/layout/ThemeProvider.tsx` | Client wrapper for `next-themes` | ✓ VERIFIED | Exists, wired in `src/app/layout.tsx` |
| `src/components/ui/ThemeToggle.tsx` | Hydration-safe `44px x 44px` binary theme toggle | ✓ VERIFIED | Exists (47 lines), wired in `src/app/page.tsx` |
| `src/app/page.tsx` | Landing page wired to `content.ts`, `ThemeToggle`, `CopyEmailButton`, `ProjectShowcase` | ✓ VERIFIED | Exists (642 lines), `break-words` restored at lines 409 & 582, hero `h1` clamp aligned at line 179, rendered to `out/index.html` |
| `src/components/landing/CopyEmailButton.tsx` | Client clipboard copy button with `aria-live="polite"` status & fallback | ✓ VERIFIED | Exists (83 lines), wired in `src/app/page.tsx`, tested in `tests/unit/landing.test.tsx` (success + failure fallback) |
| `src/components/landing/ProjectShowcase.tsx` | Client role filter + `@base-ui/react/dialog` Quick View Evidence modal | ✓ VERIFIED | Exists (479 lines), singular/plural `aria-live` count at lines 98–99, wired in `src/app/page.tsx`, tested in `tests/unit/landing.test.tsx` |
| `tests/unit/theme-toggle.test.tsx` | SSR + client hydration + `globals.css` tests | ✓ VERIFIED | Exists, 4/4 tests pass |
| `tests/unit/landing.test.tsx` | Role filter, Quick View dialog (`Escape` + Close), empty state, external link & copy-email (success + failure) tests | ✓ VERIFIED | Exists (119 lines), 6/6 tests pass |
| `src/types/portfolio.ts` | Shared domain types/unions (incl. `WorkExperienceItem`, optional cert/repo links) | ✓ VERIFIED | Exists (95 lines), imported across `src/data/*.ts`, `src/lib/content.ts`, and `ProjectShowcase.tsx` |
| `src/lib/schemas.ts` | Dev/test-only Zod v4 validation schemas | ✓ VERIFIED | Exists (183 lines), imported only by `tests/unit/content.test.ts` |
| `src/data/profile.ts` | Candidate profile (`Haris Zakuwan Bin Sa-udi`), 3-group tech stack, experience | ✓ VERIFIED | Exists (74 lines), restored `satisfies ProfileData` at line 74, `isPlaceholder: false`, zero IC/phone PII |
| `src/data/projects.ts` | 4 USM/hackathon projects (all `featured: true`), required `qaEvidence` & `uiuxArtifacts` | ✓ VERIFIED | Exists (207 lines), `: ProjectItem[]`, `isPlaceholder: false`; 3 academic projects omit `links.repo` pending public URLs |
| `src/data/certificates.ts` | 6 technical certifications across 3 domains (`isPlaceholder: false`) | ✓ VERIFIED | Exists (52 lines), `: CertificateItem[]`; `issuedDate`, `credentialId`, and `verifyUrl` left `undefined` pending real verification links |
| `src/data/leadership.ts` | 4 USM leadership records with quantified `impactMetrics` | ✓ VERIFIED | Exists (70 lines), `: LeadershipItem[]`, `isPlaceholder: false` |
| `src/lib/content.ts` | Pure defensive-copy selectors (incl. `profile.experience` deep copy) | ✓ VERIFIED | Exists (104 lines), zero `zod`/`fs` imports, wired into `src/app/page.tsx` |
| `public/resume/usm-swe-intern-resume.pdf` | Original placeholder resume path declared in `01-04-PLAN.md` | ✗ MISSING | Deleted and replaced intentionally by `public/resume/resume-haris-zakuwan.pdf` (`verify.artifacts` `EXIT=1`) |
| `public/resume/resume-haris-zakuwan.pdf` | Real candidate PDF resume served at `/resume/resume-haris-zakuwan.pdf` | ✓ VERIFIED | Exists (129,181 bytes, `%PDF-1.`..`%%EOF`), copied to `out/resume/resume-haris-zakuwan.pdf` |
| `CONTENT_GUIDE.md` | Candidate swap checklist & privacy rules | ✓ VERIFIED | Exists (59 lines), updated for `resume-haris-zakuwan.pdf`, covers all 4 data files + PDF + commands |
| `tests/unit/content.test.ts` | Content bundle, URL/PII, PDF, selector & hygiene tests | ✓ VERIFIED | Exists (222 lines), 9/9 tests pass (validates `profile.resumePath` dynamically) |

### Key Link Verification

| From | To | Via | Status | Details |
| ---- | -- | --- | ------ | ------- |
| `next.config.ts` | `src/lib/assets.ts` | Identical `NEXT_PUBLIC_BASE_PATH` normalization rules | ✓ WIRED | Both strip leading/trailing slashes and collapse `/` or empty to `""` (`verify.key-links` `01-01` `EXIT=0`) |
| `src/app/page.tsx` | `src/lib/assets.ts` | `withBasePath(profile.resumePath)` | ✓ WIRED | Emits `/resume/resume-haris-zakuwan.pdf` in `out/index.html` |
| `.github/workflows/deploy.yml` | `next.config.ts` | `NEXT_PUBLIC_BASE_PATH` env injection | ✓ WIRED | Passes `steps.pages.outputs.base_path` to `npm run build` (`verify.key-links` `01-02` `EXIT=0`) |
| `tests/unit/assets.test.ts` | `src/lib/assets.ts` | `vi.stubEnv` unit assertions | ✓ WIRED | 5 tests exercise `normalizeBasePath` & `withBasePath` |
| `src/app/layout.tsx` | `src/components/layout/ThemeProvider.tsx` | Wraps `.root` with `attribute="class"`, `defaultTheme="system"` | ✓ WIRED | Verified in `src/app/layout.tsx` and `out/index.html` script (`verify.key-links` `01-03` `EXIT=0`) |
| `src/app/layout.tsx` | `src/app/globals.css` | `--font-archivo`, `--font-public-sans`, `--font-jetbrains-mono` | ✓ WIRED | Mapped to `--font-display`, `--font-sans`, `--font-mono` |
| `src/app/page.tsx` | `src/components/ui/ThemeToggle.tsx` | Renders `<ThemeToggle />` in sticky header | ✓ WIRED | Verified in `src/app/page.tsx:131` and `out/index.html` |
| `src/app/page.tsx` | `src/components/landing/{CopyEmailButton,ProjectShowcase}.tsx` | Renders email copy CTAs and project showcase | ✓ WIRED | Verified in `src/app/page.tsx:206, 318, 602` |
| `src/data/profile.ts` | `src/types/portfolio.ts` | `01-04-PLAN.md` pattern `satisfies ProfileData` | ✓ WIRED | Closed on re-verification: `src/data/profile.ts:74` uses `} satisfies ProfileData;` (`verify.key-links` `01-04` `EXIT=0`, 4/4 verified) |
| `src/lib/content.ts` | `src/data/*.ts` | Pure defensive-copy selectors | ✓ WIRED | Imports and deep-copies all 4 datasets (including `profile.experience`) |
| `src/app/page.tsx` | `src/lib/content.ts` | `getProfile`, `getAllProjects`, `getAllCertificates`, `getAllLeadership` | ✓ WIRED | Renders real candidate details, experience, 4 projects, 6 certs, 4 leadership items into `out/index.html` |
| `tests/unit/content.test.ts` | `src/lib/schemas.ts` | `portfolioBundleSchema.safeParse` | ✓ WIRED | Validates full bundle, optional-field omission, and negative URL/schema cases |

### Data-Flow Trace (Level 4)

| Artifact | Data Variable | Source | Produces Real Data | Status |
| -------- | ------------- | ------ | ------------------ | ------ |
| `src/app/page.tsx` | `profile`, `projects`, `certificates`, `leadership` | `src/lib/content.ts` -> `src/data/{profile,projects,certificates,leadership}.ts` | Yes (renders Haris Zakuwan profile, experience, 4 projects, 6 certs, 4 leadership roles, and `withBasePath(profile.resumePath)` into static `out/index.html`) | ✓ FLOWING |
| `src/components/landing/ProjectShowcase.tsx` | `projects` -> `visibleProjects`, `selectedProject` | Passed from `src/app/page.tsx` (`getAllProjects()`) | Yes (filters 4 live projects by role track and opens real architecture/QA/UI-UX evidence in `@base-ui/react/dialog`) | ✓ FLOWING |
| `src/components/landing/CopyEmailButton.tsx` | `email` | Passed from `src/app/page.tsx` (`profile.email`) | Yes (`hzhariszakuwan@gmail.com` copied to clipboard with `aria-live` feedback and failure fallback) | ✓ FLOWING |

### Behavioral Spot-Checks & Live-Browser Observations

| Behavior | Command / Target | Result | Status |
| -------- | ---------------- | ------ | ------ |
| Prettier formatting + Tailwind sorting | `npm run format:check` | `All matched files use Prettier code style!` (`FORMAT_EXIT=0`, run directly) | ✓ PASS |
| TypeScript strict check | `npx tsc --noEmit` | Exited 0 (`TSC_EXIT=0`, run directly) | ✓ PASS |
| ESLint 10 flat config | `npm run lint` | Exited 0 (`LINT_EXIT=0`, run directly) | ✓ PASS |
| Vitest unit test suite | `npm test` | 4 test files, 24/24 tests passed (`assets.test.ts` 5, `content.test.ts` 9, `theme-toggle.test.tsx` 4, `landing.test.tsx` 6; `TEST_EXIT=0`, run directly) | ✓ PASS |
| `gsd-tools` artifact & key-link checks | `verify.artifacts` & `verify.key-links` on `01-01..04-PLAN.md` | `verify.key-links`: `01-01..04` all `EXIT=0`; `verify.artifacts`: `01-01..03` `EXIT=0`, `01-04` `9/10` (`EXIT=1`, missing `public/resume/usm-swe-intern-resume.pdf`) | ⚠️ PARTIAL (1 swapped PDF filename) |
| Compiled root `out/` bundle inspection | Read-only check on `out/` (built post-polish at `21:53:54Z`) | `out/index.html` (125,645 bytes), `out/404.html` (9,555 bytes), `out/.nojekyll`, `out/resume/resume-haris-zakuwan.pdf` (129,181 bytes), 12 `.woff2` fonts, `HAS_NEW_CLAMP=True`, `HAS_BREAK_WORDS=True`, `HAS_RESUME_HREF=True`, `NO_SUBPATH_LEAK=True`, `ZOD_IN_CHUNKS=False`, `CHUNK_HAS_PLURAL_LOGIC=True` (subpath + root builds also reported passed by `task-372` post-edit) | ✓ PASS |
| Live-browser check (pre-polish bundle) | `http://localhost:62178/` | Browser subagent verified HTTP 200, 0 console/network errors, 0 Next.js dev indicator, Light/Dark toggle & reload persistence, zero horizontal overflow at `1440x900` and `375x812`, filter + Quick View + Copy email, and PDF HTTP 200 (`129,181` bytes) on the **pre-polish** `out/` bundle; visual re-check after minor CSS tweaks rests with user | ? PENDING RE-CHECK |

### Probe Execution

N/A — no `scripts/*/tests/probe-*.sh` probes are declared in Phase 1 plans or present in the repository.

### Requirements Coverage

| Requirement | Source Plan(s) | Description | Status | Evidence |
| ----------- | -------------- | ----------- | ------ | -------- |
| `FOUND-01` | `01-01`, `01-02`, `01-04` | Next.js App Router static export (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, `public/.nojekyll`) | ✓ SATISFIED | `next.config.ts`, `public/.nojekyll`, `.github/workflows/deploy.yml`, verified `out/` artifacts |
| `FOUND-02` | `01-01`, `01-02`, `01-04` | `public/` asset links resolve under both `/` and `NEXT_PUBLIC_BASE_PATH` via shared helper | ✓ SATISFIED (plan text deviates on filename) | `src/lib/assets.ts`, `tests/unit/assets.test.ts` (5/5), verified root `out/index.html` & `task-372` `/PortfolioInternship` build for `resume-haris-zakuwan.pdf`; `ROADMAP.md` SC #2 & `01-04-PLAN.md` still cite deleted `usm-swe-intern-resume.pdf` |
| `FOUND-03` | `01-03`, `01-04` | Light/Dark editorial themes with `localStorage` persistence, `prefers-color-scheme`, zero flash on paint, WCAG AA contrast | ? NEEDS HUMAN | CSS tokens, `ThemeProvider`, `ThemeToggle`, 12 `.woff2` fonts, `break-words`, hero `h1` clamp, and pre-polish live-browser toggle verified; post-polish visual check, OS `prefers-color-scheme: dark` first-visit emulation, `@axe-core/playwright` contrast, `768px`/`1024px` + 404 overflow, and full focus-ring check remain pending |
| `FOUND-04` | `01-04` | Typed TypeScript/JSON portfolio data validated by Zod & Vitest with `CONTENT_GUIDE.md` swap checklist | ✓ SATISFIED (plan artifact override suggested) | `src/types/portfolio.ts`, `src/lib/schemas.ts`, `src/data/*.ts` (`satisfies ProfileData`), `src/lib/content.ts`, `public/resume/resume-haris-zakuwan.pdf`, `CONTENT_GUIDE.md`, `tests/unit/content.test.ts` (9/9) |

Orphaned requirements check: None. All 4 Phase 1 requirement IDs in `REQUIREMENTS.md` (`FOUND-01`, `FOUND-02`, `FOUND-03`, `FOUND-04`) are declared in Phase 1 plans and evaluated above.

### Decision Coverage

No `CONTEXT.md` — nothing to check (`check.decision-coverage-verify` skipped with `reason: "CONTEXT.md missing"`).

### Test Quality Audit

| Test File | Linked Req(s) | Active | Skipped | Circular | Assertion Level | Verdict |
| --------- | ------------- | ------ | ------- | -------- | --------------- | ------- |
| `tests/unit/assets.test.ts` | `FOUND-02` | 5 | 0 | 0 | Value | ✓ PASS (uses `/resume/usm-swe-intern-resume.pdf` as path fixture string) |
| `tests/unit/theme-toggle.test.tsx` | `FOUND-03` | 4 | 0 | 0 | Value / Behavioral | ✓ PASS |
| `tests/unit/content.test.ts` | `FOUND-01`, `FOUND-02`, `FOUND-04` | 9 | 0 | 0 | Value | ✓ PASS (note `IN-04`: bundle hygiene checks `content.ts` & `page.tsx`; `profile.experience` mutation copy not directly asserted) |
| `tests/unit/landing.test.tsx` | Phase 1–3 UI preview (`CopyEmailButton`, `ProjectShowcase`) | 6 | 0 | 0 | Behavioral | ✓ PASS (now covers clipboard-failure fallback and Dialog `Escape` key closure; Dialog trigger focus restoration remains untested at unit level) |

**Disabled tests on requirements:** 0
**Circular patterns detected:** 0
**Insufficient assertions:** 0

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| ---- | ---- | ------- | -------- | ------ |
| `public/resume/resume-haris-zakuwan.pdf` | pp. 1–2 | Real candidate resume PDF includes mobile phone (`+6011-57873908`) and academic advisor contact (`nursakirah.arm@usm.my`, `+60 4-653 3611`) | ⚠️ Warning | Publicly accessible when `out/` is deployed to GitHub Pages / Vercel; `CONTENT_GUIDE.md` §4 cautions against committing personal phone numbers (`src/data/*.ts` keeps zero phone/IC PII) |
| `vitest.config.mts`, `CONTENT_GUIDE.md`, `.github/workflows/deploy.yml`, `tests/unit/content.test.ts` | — | Open info findings `IN-01`..`IN-04` documented in `01-REVIEW-DISPOSITION.md` | ℹ️ Info | Non-blocking polish items; Vite emits `vite-tsconfig-paths` redundancy notice during `npm test` |
| `ResumeInternship_HarisZakuwan.md` (repo root) | 7, 108 | Untracked resume source markdown containing personal phone & advisor phone/email | ℹ️ Info | Not copied to `out/`, but would become public if committed as-is |

Zero blocker anti-patterns (`TBD`, `FIXME`, `XXX`, `font-bold`, server-only Next.js APIs, `zod`/`fs` in client/page bundles, `href="#"` / `javascript:` URLs, or `static_site_generator: next`) were found in `src/`.

### Advisory (New Scope, Unevidenced)

None.

### Human Verification & Pending Candidate Items

*(Overall status remains `gaps_found` solely because `public/resume/usm-swe-intern-resume.pdf` declared in `01-04-PLAN.md` is un-overridden after the intentional candidate PDF swap; `break-words` and `satisfies ProfileData` gaps are closed.)*

### 1. Remaining Browser Checks (Post-Polish Visual Re-Check, OS Theme, Intermediate Viewports, 404, Focus Rings & Axe Contrast)

**Test:** Open the freshly built static bundle (`npx serve out -l 3000`) to re-check visual rendering after the minor CSS adjustments (`break-words` on Credential ID/email, `clamp(2rem,1.5rem+2.5vw,2.75rem)` hero `h1`), then test OS `prefers-color-scheme: dark` emulated on a fresh `localStorage` session, check `768px` and `1024px` viewports and an invalid route (`out/404.html`), Tab through every interactive control (skip link, nav, Resume CTAs, `ThemeToggle`, `CopyEmailButton`, role filters, Quick View Dialog open/Escape/focus-restore), and run `@axe-core/playwright`.
**Expected:** Post-polish landing page preserves clean wrapping and display sizing, initial paint honors OS dark preference without flash, `768px`/`1024px` and 404 pages wrap cleanly without horizontal overflow, every interactive control displays a `2px` `:focus-visible` outline, and all Light/Dark text pairs pass `>= 4.5:1` contrast.
**Why human:** Browser subagent verified the pre-polish `out/` bundle at `http://localhost:62178/` (HTTP 200, 0 console/network errors, 0 dev indicator, Light/Dark toggle & reload persistence, `1440x900` & `375x812` zero overflow, interactive filter + Quick View + Copy email, PDF HTTP 200), while post-polish visual re-check and OS dark / `768px` / `1024px` / 404 / `@axe-core/playwright` checks (`QUAL-01`/`QUAL-02`) remain pending.

### 2. Candidate Content & Privacy Confirmations Pending Real Links

**Test:** Review pending optional fields and public PDF contact exposure:
- `src/data/certificates.ts`: all 6 certificates (`google-data-analytics`, `google-git-github`, `databases-sql-data-science-python`, `ibm-genai-software-developers`, `genai-prompt-engineering-basics`, `genai-intro-applications`) currently leave `verifyUrl`, `credentialId`, and `issuedDate` `undefined` (displaying `"Listed on PDF resume"`).
- `src/data/projects.ts`: 3 academic projects (`bijak-ppdk`, `cs-careerprep`, `hoodtechpc-ecommerce`) leave `links.repo` `undefined` (displaying `"Repository private — architecture and test notes summarized above."` in Quick View).
- `public/resume/resume-haris-zakuwan.pdf`: confirm whether to keep candidate mobile phone (`+6011-57873908`) and academic advisor phone/email (`nursakirah.arm@usm.my`, `+60 4-653 3611`) in the publicly deployed static PDF.
**Expected:** Candidate supplies real credential verification links/IDs/dates (needed for Phase 4 `CERT-02`) and any public repository links when ready, and consciously approves or redacts contact details in the public PDF.
**Why human:** External credential URLs, repository visibility, and personal contact-sharing preferences cannot be derived from the codebase.

### Gaps Summary

Two of the previous re-verification gaps are now closed in the codebase:
- **Closed:** `break-words` was restored on `cert.credentialId` (`src/app/page.tsx:409`) and `profile.email` (`src/app/page.tsx:582`), and hero `h1` uses `clamp(2rem,1.5rem+2.5vw,2.75rem)` (`src/app/page.tsx:179`).
- **Closed:** `satisfies ProfileData` was restored in `src/data/profile.ts:74`, resolving `gsd-tools verify.key-links` on `01-04-PLAN.md` (`4/4 verified`, `EXIT=0`).
- **Also polished:** `ProjectShowcase.tsx:98-99` now singularizes `project`/`projects` in `aria-live` status, and `tests/unit/landing.test.tsx` expanded to 6 passing tests (24/24 total).

One non-runtime plan-contract gap remains open until accepted via override or plan/roadmap update:
1. **Intentional Resume Filename Swap (`01-04-PLAN.md` / `ROADMAP.md` SC #2):** Replacing placeholder `public/resume/usm-swe-intern-resume.pdf` with `public/resume/resume-haris-zakuwan.pdf` causes `gsd-tools verify.artifacts` on `01-04-PLAN.md` to exit `1` (`9/10`) until the single suggested override above is accepted in `01-VERIFICATION.md` frontmatter or `01-04-PLAN.md` / `ROADMAP.md` SC #2 are updated.

---

_Verified: 2026-12-14T21:56:18Z_
_Verifier: the agent (gsd-verifier)_
