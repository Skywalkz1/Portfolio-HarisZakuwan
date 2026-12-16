---
phase: 02-app-shell-zero-friction-conversion-30-second-home-overview
verified: 2026-12-15T12:34:00Z
status: human_needed
score: 16/18 must-haves verified
behavior_unverified: 0
overrides_applied: 0
human_verification:
  - test: "Serve the compiled static bundle (`npx serve out -l 3000`) and inspect `/`, `/projects/`, `/certificates/`, and `/leadership/` across 375px, 768px, 1024px, and 1440px viewports"
    expected: "Above-the-fold Hero + 4-column Quick-Facts strip scan cleanly at desktop/mobile, mobile 4-link nav strip and footer conversion controls wrap with zero horizontal overflow or clipped buttons, and client-side <Link> navigation keeps active `aria-current=\"page\"` accurate under both root and `/PortfolioInternship/` builds"
    why_human: "jsdom and static HTML inspection do not compute real browser layout geometry, horizontal overflow across 375px-1440px viewports, or live client-side router transitions (automated Playwright coverage is scheduled for Phase 5 QUAL-01/QUAL-02)"
  - test: "Inspect Light (`#FAF9F6`) and Dark (`#0C0C0E`) themes across `/`, `/projects/`, `/certificates/`, and `/leadership/` and Tab through every interactive control (skip link, brand link, desktop/mobile nav links, Resume CTAs, ThemeToggle, CopyEmailButton, ProjectShowcase filters & Quick View Dialog, and footer/certificate external links)"
    expected: "Every text/badge/button pairing achieves >= 4.5:1 WCAG 2.1 AA contrast, active `bg-surface-muted` nav pill is visually distinct without accent fill, and every focused control displays a clear 2px `:focus-visible` outline"
    why_human: "Rendered contrast ratios, focus-ring visibility, and Light/Dark visual hierarchy require real browser/axe-core evaluation (`@axe-core/playwright` in Phase 5 QUAL-02)"
---

# Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview Verification Report

**Phase Goal:** Enable a technical recruiter visiting `/` to evaluate the candidate's USM Software Engineering profile, capabilities, and featured work in under 30 seconds and download the resume or copy contact details with zero friction.
**Verified:** 2026-12-15T12:34:00Z
**Status:** human_needed
**Re-verification:** No — initial verification

> **Tooling note:** `gsd-tools.cjs` (`$env:USERPROFILE\.gemini\antigravity\gsd-core\bin\gsd-tools.cjs`) was blocked by sandbox filesystem permissions (`Access is denied` / `MODULE_NOT_FOUND`), so `covered_files` / `covered_digest` (`verification.fingerprint`) and `verification.status` could not be executed inside this verifier session and must be run by the orchestrator if required. All codebase, unit/DOM test, lint, type-check, formatting, anti-pattern, and root + subpath `out/` static-export checks were executed directly.

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
| --- | --- | --- | --- |
| 1 | `ThemeToggle` in `SiteHeader` renders a fixed 44px x 44px disabled slot (`aria-label="Toggle color theme"`) before mount, then hydrates binary Light/Dark icon & label | ✓ VERIFIED | `src/components/ui/ThemeToggle.tsx:17-46`; mounted in `src/components/layout/SiteHeader.tsx:48`; `tests/unit/theme-toggle.test.tsx` (4/4) & `tests/unit/app-shell.test.tsx:90-92` pass |
| 2 | `SiteNav` `usePathname()` resolves with trailing-slash normalization (`normalizePathname`), stable link widths, and single active `aria-current="page"` | ✓ VERIFIED | `src/components/layout/SiteNav.tsx:14-55`; `tests/unit/app-shell.test.tsx:26-93`; verified `aria-current="page"` on 2 links (desktop + mobile) per route in `out/index.html`, `out/projects/index.html`, `out/certificates/index.html`, `out/leadership/index.html` |
| 3 | `CopyEmailButton` in `SiteFooter` catches clipboard rejection, sets `Copy failed`, announces fallback via `aria-live="polite"`, clears pending timers, and pairs with `mailto:` | ✓ VERIFIED | `src/components/landing/CopyEmailButton.tsx:18-41,67-80`; `src/components/layout/SiteFooter.tsx:41-46`; `tests/unit/landing.test.tsx:102-118` & `tests/unit/app-shell.test.tsx:147-155` pass |
| 4 | Resume download CTAs in `SiteHeader` and `SiteFooter` resolve `withBasePath(profile.resumePath)` with `download="Resume_HarisZakuwan.pdf"` under root and subpath builds | ✓ VERIFIED | `SiteHeader.tsx:36-37`, `SiteFooter.tsx:29-30`, `src/data/profile.ts:18-19`; `tests/unit/app-shell.test.tsx:95-184` passes; verified in both subpath (`/PortfolioInternship`) and root `out/` HTMLs |
| 5 | `SiteHeader` mobile nav strip and `SiteFooter` conversion bar use `flex-wrap`, `gap-1`/`gap-2`, and `min-h-11` hit targets without horizontal hamburger JS bloat | ✓ VERIFIED | `SiteNav.tsx:45,63`, `SiteFooter.tsx:27,31,43,88`; rendered visual 375px wrap verified under backstop Truth 17 |
| 6 | *[backstop]* Active navigation indicator highlights current route accurately with `aria-current="page"` across all 4 static routes under `trailingSlash` builds | ✓ VERIFIED | Directly observed `aria-current="page"` on single active route (`Home`, `Projects`, `Certificates`, `Leadership`) in all 4 compiled `out/*/index.html` files plus `tests/unit/app-shell.test.tsx` (client-side `<Link>` transition check noted in Human Verification #1) |
| 7 | *[backstop]* All Phase 2 App Shell, Home, and sub-route controls pass WCAG AA contrast and visible focus indicators in both Light and Dark themes | ? UNCERTAIN (`insufficient_spec`) | CSS tokens (`src/app/globals.css`) and `focus-visible:outline-2` classes are wired, but no browser/`@axe-core/playwright` contrast or focus-ring audit ran in Phase 2 (routed to Human Verification #2) |
| 8 | Hero on `/` shows Haris Zakuwan Bin Sa-udi, multi-role SWE positioning, availability window, and 4-column USM Quick-Facts strip above the fold | ✓ VERIFIED | `src/app/page.tsx:71-223`, `src/data/profile.ts:3-15`; `tests/unit/home-overview.test.tsx:24-55` passes; present in `out/index.html` |
| 9 | Hero CTA cluster renders strictly 4 grouped actions (`Download Resume (PDF)`, `CopyEmailButton`, `GitHub`, `LinkedIn` with `rel="noopener noreferrer"`), and Contact CTA pairs `Download Resume (PDF)`, `CopyEmailButton`, `Email directly` `mailto:`, and `LinkedIn` | ✓ VERIFIED | `src/app/page.tsx:104-157,439-485`; `tests/unit/home-overview.test.tsx:57-105` passes |
| 10 | `ProjectShowcase` on `/` renders empty-state copy and `Reset filters` button when a role filter yields zero matches | ✓ VERIFIED | `src/components/landing/ProjectShowcase.tsx:102-114`; `tests/unit/landing.test.tsx:65-73` passes |
| 11 | Home `/` renders 4 featured projects, 3 categorized Tech Stack groups as tool pills (zero `progressbar`), 1 compact `Sri Ranting Classic's Restaurant` work experience card, and 2-item Certifications & Leadership teasers linking to `/projects`, `/certificates`, `/leadership` | ✓ VERIFIED | `src/app/page.tsx:225-412`, `src/components/shared/WorkExperienceList.tsx`; `tests/unit/home-overview.test.tsx:107-167` passes; verified in `out/index.html` |
| 12 | Optional metadata (`profile.cgpa`, `profile.experience`, `cert.*`) omits cleanly without orphan labels, broken layout, or `href="#"` | ✓ VERIFIED | `src/app/page.tsx:194-205,292-317`, `src/app/certificates/page.tsx:50-106`; `tests/unit/sub-routes.test.tsx:31-92` passes; 0 `href="#"` in `src/` and `out/` |
| 13 | Prose paragraphs on `/` constrain line length to `max-w-[70ch]`, headings apply `text-balance`, raw email applies `break-words`, and teaser counts derive from `src/lib/content.ts` | ✓ VERIFIED | `src/app/page.tsx:91,100,234,261,301,329,333,342,360,373,377,384,402,423,427,432`; `WorkExperienceList.tsx:46`; `out/index.html` renders `View all 6 certifications` & `View all 4 leadership roles` |
| 14 | `HomePage` and sub-routes emit zero duplicate `<header>`, `<main>`, or `<footer>` landmarks (`SiteHeader`, `main#main-content`, `SiteFooter` live in `src/app/layout.tsx`) | ✓ VERIFIED | `src/app/layout.tsx:56-71`; `tests/unit/home-overview.test.tsx:52-54` & `tests/unit/sub-routes.test.tsx:26-28,62-64,132-134`; all 4 `out/*/index.html` files verified `headers=1 mains=1 footers=1` |
| 15 | *[backstop]* App Shell, mobile nav strip, Home 30s overview, and global footer render without horizontal overflow or clipped controls from 375px to 1440px | ? UNCERTAIN (`insufficient_spec`) | Responsive `flex-wrap`, `grid`, and `min-h-11` classes verified in code, but no browser viewport geometry test ran in Phase 2 (routed to Human Verification #1) |
| 16 | Sub-routes `/projects` (4), `/certificates` (6), `/leadership` (1 work + 4 roles) render full collections statically in `out/` with safe `verifyUrl` fallback (`Listed on PDF resume`) and `rel="noopener noreferrer"` | ✓ VERIFIED | `src/app/{projects,certificates,leadership}/page.tsx`; `tests/unit/sub-routes.test.tsx` (4/4) passes; `out/{projects,certificates,leadership}/index.html` generated and inspected |
| 17 | Bundle hygiene keeps `zod` and `node:fs` out of all Phase 2 runtime content, labels, layout, shared, shell, and route modules | ✓ VERIFIED | `tests/unit/content.test.ts:206-226`; regex scan across `src/` finds `zod` only in `src/lib/schemas.ts:1`; `out/_next/static/chunks/*.js` contains zero `portfolioBundleSchema` |
| 18 | Root and `NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'` builds emit all 4 route HTMLs, `out/.nojekyll`, and `out/resume/resume-haris-zakuwan.pdf` with subpath-prefixed resume links | ✓ VERIFIED | Direct execution of both builds exited 0; verified `out/index.html`, `out/projects/index.html`, `out/certificates/index.html`, `out/leadership/index.html`, `out/.nojekyll`, and `out/resume/resume-haris-zakuwan.pdf` |

**Score:** 16/18 must-haves verified (0 behavior-unverified; 2 `backstop` visual/contrast items routed to human verification -> `status: human_needed`)

### Required Artifacts

| Artifact | Expected | Status | Details |
| --- | --- | --- | --- |
| `src/components/layout/SiteNav.tsx` | Trailing-slash-normalized `SiteNav` (`PRIMARY_NAV_LINKS`, `normalizePathname`, `isNavHrefActive`) | ✓ VERIFIED | Exists (78 lines), exports all 4 symbols, wired in `SiteHeader.tsx` |
| `src/components/layout/SiteHeader.tsx` | Sticky opaque `<header>` with `HZ` monogram, desktop/mobile `SiteNav`, Resume CTA, `ThemeToggle` | ✓ VERIFIED | Exists (55 lines), Server Component, `aria-hidden` monogram + `sr-only sm:not-sr-only` name (`6f9a709`), wired in `layout.tsx` |
| `src/components/layout/SiteFooter.tsx` | Global conversion bar (`Download Resume (PDF)`, `CopyEmailButton`, `mailto:`, `GitHub`, `LinkedIn`, colophon) | ✓ VERIFIED | Exists (97 lines), Server Component, `rel="noopener noreferrer"` on external links, wired in `layout.tsx` |
| `src/app/layout.tsx` | Root App Shell (`Skip to main content`, `SiteHeader`, `main#main-content`, `SiteFooter`) | ✓ VERIFIED | Exists (76 lines), loads `Archivo`/`Public_Sans`/`JetBrains_Mono`, wraps `.root` in `ThemeProvider` |
| `src/lib/labels.ts` | Shared `CERT_DOMAIN_LABELS: Record<CertDomain, string>` | ✓ VERIFIED | Exists (7 lines), imported by `src/app/page.tsx` and `src/app/certificates/page.tsx` |
| `src/components/shared/WorkExperienceList.tsx` | Shared `WorkExperienceList` extracted in `6f9a709` (`WR-01`) | ✓ VERIFIED | Exists (56 lines), imported by `src/app/page.tsx` and `src/app/leadership/page.tsx`, guarded in `tests/unit/content.test.ts` |
| `src/app/page.tsx` | 6-band 30-second recruiter overview on `/` | ✓ VERIFIED | Exists (490 lines), pure Server Component fragment, strict 4-size UI-SPEC typography |
| `src/app/projects/page.tsx` | Static `/projects` route reusing `ProjectShowcase` | ✓ VERIFIED | Exists (38 lines), exports `metadata` & `ProjectsPage`, compiles to `out/projects/index.html` |
| `src/app/certificates/page.tsx` | Static `/certificates` route with all 6 certs & safe `verifyUrl` fallback | ✓ VERIFIED | Exists (112 lines), `Listed on PDF resume` fallback, accessible link label (`6f9a709`), compiles to `out/certificates/index.html` |
| `src/app/leadership/page.tsx` | Static `/leadership` route with Work Experience + 4 USM leadership roles | ✓ VERIFIED | Exists (131 lines), renders `WorkExperienceList` + 4 leadership articles, compiles to `out/leadership/index.html` |
| `tests/unit/app-shell.test.tsx` | Unit & DOM tests for `SiteNav`, `SiteHeader`, `SiteFooter` | ✓ VERIFIED | Exists (199 lines), 6/6 tests pass |
| `tests/unit/home-overview.test.tsx` | Unit & DOM tests for `HOME-01`..`HOME-05` & UI-SPEC rules | ✓ VERIFIED | Exists (182 lines), 5/5 tests pass |
| `tests/unit/sub-routes.test.tsx` | Unit & DOM tests for `/projects`, `/certificates`, `/leadership` | ✓ VERIFIED | Exists (136 lines), 4/4 tests pass |
| `tests/unit/content.test.ts` | Extended bundle hygiene guard across all 11 runtime files | ✓ VERIFIED | Exists (227 lines), 9/9 tests pass |

### Key Link Verification

| From | To | Via | Status | Details |
| --- | --- | --- | --- | --- |
| `src/app/layout.tsx` | `src/components/layout/SiteHeader.tsx` | Passes `getProfile()` into sticky `<header>` | ✓ WIRED | Verified at `layout.tsx:41,63` |
| `src/app/layout.tsx` | `src/components/layout/SiteFooter.tsx` | Passes `getProfile()` into `<footer>` after `</main>` | ✓ WIRED | Verified at `layout.tsx:70` |
| `src/components/layout/SiteHeader.tsx` | `src/components/layout/SiteNav.tsx` | Mounts desktop and mobile `SiteNav` | ✓ WIRED | Verified at `SiteHeader.tsx:32,52` |
| `src/components/layout/SiteHeader.tsx` | `src/lib/assets.ts` | `withBasePath(profile.resumePath)` | ✓ WIRED | Verified at `SiteHeader.tsx:5,36` & subpath `out/` |
| `src/components/layout/SiteFooter.tsx` | `src/components/landing/CopyEmailButton.tsx` | Mounts `<CopyEmailButton email={profile.email} />` adjacent to `mailto:` | ✓ WIRED | Verified at `SiteFooter.tsx:8,41,43` |
| `src/app/page.tsx` | `src/lib/content.ts` | `getProfile`, `getFeaturedProjects`, `getAllProjects`, `getAllCertificates`, `getAllLeadership` | ✓ WIRED | Verified at `page.tsx:19-25,62-66` |
| `src/app/page.tsx` | `src/components/landing/ProjectShowcase.tsx` | Passes `featuredProjects` | ✓ WIRED | Verified at `page.tsx:16,249` |
| `src/app/page.tsx` | `src/lib/labels.ts` | `CERT_DOMAIN_LABELS` in Certifications teaser | ✓ WIRED | Verified at `page.tsx:26,350` |
| `src/app/page.tsx` | `src/lib/assets.ts` | `withBasePath(profile.resumePath)` in Hero & Contact CTAs | ✓ WIRED | Verified at `page.tsx:18,106,441` |
| `src/app/projects/page.tsx` | `src/components/landing/ProjectShowcase.tsx` | Passes `getAllProjects()` | ✓ WIRED | Verified at `projects/page.tsx:2,34` |
| `src/app/certificates/page.tsx` | `src/lib/labels.ts` | `CERT_DOMAIN_LABELS[cert.domain]` | ✓ WIRED | Verified at `certificates/page.tsx:4,48` |
| `src/app/leadership/page.tsx` | `src/lib/content.ts` & `WorkExperienceList.tsx` | `getProfile().experience` & `getAllLeadership()` | ✓ WIRED | Verified at `leadership/page.tsx:3-4,47,63` |

### Data-Flow Trace (Level 4)

| Artifact | Data Variable | Source | Produces Real Data | Status |
| --- | --- | --- | --- | --- |
| `src/app/layout.tsx` (`SiteHeader`, `SiteFooter`) | `profile` | `getProfile()` -> `src/data/profile.ts` | Yes (Haris Zakuwan, `HZ` monogram, `resume-haris-zakuwan.pdf`, email, GitHub, LinkedIn, USM colophon) | ✓ FLOWING |
| `src/app/page.tsx` | `profile`, `featuredProjects`, `certificates`, `leadership` | `src/lib/content.ts` -> `src/data/*.ts` | Yes (4 featured projects, 3 tech stack groups, 1 work exp, 2-item slices with dynamic totals `6`/`4`) | ✓ FLOWING |
| `src/app/projects/page.tsx` | `projects` | `getAllProjects()` -> `src/data/projects.ts` | Yes (all 4 projects passed to `ProjectShowcase`) | ✓ FLOWING |
| `src/app/certificates/page.tsx` | `certificates` | `getAllCertificates()` -> `src/data/certificates.ts` | Yes (6 certs rendered with `CERT_DOMAIN_LABELS` & honest `Listed on PDF resume` fallback) | ✓ FLOWING |
| `src/app/leadership/page.tsx` | `profile.experience`, `leadership` | `getProfile()`, `getAllLeadership()` -> `src/data/*.ts` | Yes (Sri Ranting work exp + 4 USM leadership items with responsibilities & impactMetrics) | ✓ FLOWING |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
| --- | --- | --- | --- |
| Full Vitest suite | `npm test` | 7 files passed (7), 39 tests passed (39), `TEST_EXIT=0` | ✓ PASS |
| Prettier formatting check | `npm run format:check` | `All matched files use Prettier code style!`, `FORMAT_EXIT=0` | ✓ PASS |
| TypeScript & Next typegen | `npm run type-check` | `✓ Types generated successfully`, `tsc --noEmit` exited `0`, `TYPECHECK_EXIT=0` | ✓ PASS |
| ESLint 10 flat config | `npm run lint` | `eslint .` exited `0`, `LINT_EXIT=0` | ✓ PASS |
| Subpath static export (`NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'`) | `$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build` | Exited `0`; all 4 route HTMLs (`out/index.html` 106,877B, `out/projects/index.html` 54,191B, `out/certificates/index.html` 45,143B, `out/leadership/index.html` 60,298B) contain `/PortfolioInternship/resume/resume-haris-zakuwan.pdf`, 0 `href="#"`, `.nojekyll=True`, PDF=`True` | ✓ PASS |
| Root static export (`npm run build`) | `npm run build` | Exited `0`; all 4 route HTMLs (`out/index.html` 105,911B, `out/projects/index.html` 53,398B, `out/certificates/index.html` 44,410B, `out/leadership/index.html` 59,565B) have `headers=1 mains=1 footers=1`, `/resume/resume-haris-zakuwan.pdf`, 0 `/PortfolioInternship/` leaks, 0 `href="#"`, `aria-current="page"` on 2 nav links per route, `zodInChunks=False` | ✓ PASS |

### Probe Execution

N/A — no `scripts/*/tests/probe-*.sh` probes are declared in Phase 2 plans or present in the repository.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
| --- | --- | --- | --- | --- |
| `HOME-01` | `02-02` | Above-the-fold candidate name, multi-role SWE positioning, USM School of Computer Sciences snapshot (degree, graduation, CGPA, availability) | ✓ SATISFIED | `src/app/page.tsx:71-223`, `tests/unit/home-overview.test.tsx:24-55`, `out/index.html` |
| `HOME-02` | `02-01`, `02-02` | One-click PDF resume download from hero CTA bar and global navigation/footer | ✓ SATISFIED | `SiteHeader.tsx`, `SiteFooter.tsx`, `src/app/page.tsx` all resolve `withBasePath(profile.resumePath)` (`resume-haris-zakuwan.pdf`); verified in root & subpath `out/` (note: `REQUIREMENTS.md` still names legacy `usm-swe-intern-resume.pdf`) |
| `HOME-03` | `02-01`, `02-02` | One-click email copy (`aria-live`), `mailto:` fallback, GitHub & LinkedIn links | ✓ SATISFIED | `CopyEmailButton.tsx`, `SiteFooter.tsx`, `src/app/page.tsx`, `tests/unit/landing.test.tsx`, `tests/unit/app-shell.test.tsx`, `tests/unit/home-overview.test.tsx` |
| `HOME-04` | `02-02` | Categorized Tech Stack (`Development`, `QA & Testing`, `UI/UX & Tooling`) without percentage skill bars | ✓ SATISFIED | `src/app/page.tsx:253-289`, `tests/unit/home-overview.test.tsx:107-120`, 0 `progressbar` matches across `src/` |
| `HOME-05` | `02-02`, `02-03` | Curated Featured Projects (4) + compact teasers linking to static `/projects`, `/certificates`, `/leadership` | ✓ SATISFIED | `src/app/page.tsx:225-412`, `src/app/{projects,certificates,leadership}/page.tsx`, `tests/unit/home-overview.test.tsx`, `tests/unit/sub-routes.test.tsx`, `out/` static routes |

Orphaned requirements check: None. `REQUIREMENTS.md` maps `HOME-01..HOME-05` to Phase 2, and all 5 are declared and verified across `02-01`..`02-03`.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| --- | --- | --- | --- | --- |
| `src/components/landing/ProjectShowcase.tsx` | 84, 133, 139, 144, 165, 183, 281, 285, 322, 464 | Uses `text-xs`, `text-xl`, and `tracking-wider uppercase` | ℹ️ Info | Intentionally untouched Phase 1 component reused per `02-CONTEXT.md` D-07; deferred to Phase 3 (`02-REVIEW-DISPOSITION.md` `IN-03`) |
| `src/app/page.tsx` | 333, 360, 377, 402 | Plural strings (`certifications`, `leadership roles`) | ℹ️ Info | Open low-severity polish (`02-REVIEW-DISPOSITION.md` `IN-02`) if collections ever shrink to 1 |

Zero blocker anti-patterns (`TBD`, `FIXME`, `XXX`, `TODO`, `HACK`, `PLACEHOLDER`, `href="#"`, `javascript:`, `dangerouslySetInnerHTML`, `font-bold`, `backdrop-blur`, `font-semibold` on `font-mono`, Unicode arrows, or `zod`/`node:fs` in runtime modules) exist in any Phase 2 file. Zero new npm packages were added (`git diff --stat 7bbefdfa1e8f21ae4cc1b760034fe331361b7148..HEAD -- package.json package-lock.json` is empty).

### Human Verification Required

### 1. Responsive Layout, Overflow & Live Static-Bundle Navigation (375px–1440px)

**Test:** Serve the compiled static bundle (`npx serve out -l 3000`) and inspect `/`, `/projects/`, `/certificates/`, and `/leadership/` across `375px`, `768px`, `1024px`, and `1440px` viewports, navigating across all 4 routes via header/teaser links (and optionally testing a `/PortfolioInternship/` subpath serve).
**Expected:** Hero + 4-column Quick-Facts strip read cleanly above the fold on desktop, mobile 4-link nav strip and `SiteFooter` conversion controls wrap without horizontal overflow or clipped buttons at `375px`, and client-side `<Link>` navigation highlights the single active nav item (`aria-current="page"`) accurately.
**Why human:** `jsdom` and static HTML inspection do not compute real browser layout geometry, horizontal overflow, or live client-side navigation behavior (automated Playwright coverage is scheduled for Phase 5 `QUAL-01`/`QUAL-02`).

### 2. Light/Dark WCAG AA Contrast & Keyboard Focus Indicators

**Test:** Toggle between Light (`#FAF9F6`) and Dark (`#0C0C0E`) themes on `/`, `/projects/`, `/certificates/`, and `/leadership/` and `Tab` through every interactive control (skip-to-main-content link, brand link, desktop/mobile nav links, Resume CTAs, `ThemeToggle`, `CopyEmailButton`, `ProjectShowcase` filter & Quick View Dialog, and external/certificate links).
**Expected:** All text/badge/button pairs maintain `>= 4.5:1` WCAG 2.1 AA contrast, active `bg-surface-muted` nav pill remains visually distinct without accent fill, and every focused control renders a visible `2px` `:focus-visible` outline.
**Why human:** Rendered contrast ratios and visual focus-ring clarity require browser / `@axe-core/playwright` verification (`Phase 5` `QUAL-02`).

### Gaps Summary

No automated implementation gaps or code blockers were found. All 39 Vitest unit/DOM tests, ESLint, TypeScript `next typegen && tsc --noEmit`, Prettier formatting, and both subpath (`NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'`) and root `npm run build` static exports passed after all Phase 2 commits (`6f9a709`). Overall status is `human_needed` solely because the two visual/browser `backstop` checks (responsive geometry across `375px`–`1440px` and Light/Dark WCAG AA contrast + focus rings) cannot be proven without a real browser/Playwright run.

---

_Verified: 2026-12-15T12:34:00Z_
_Verifier: the agent (gsd-verifier)_
