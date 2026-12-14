# Project Research Summary

**Project:** USM Software Engineering Internship Portfolio
**Domain:** Static-export-friendly Next.js App Router personal portfolio (Multi-role: Software Dev, QA & Testing, UI/UX)
**Researched:** 2026-12-14
**Confidence:** HIGH

## Executive Summary

This project is a multi-disciplinary technical internship portfolio for a Universiti Sains Malaysia (USM) Software Engineering undergraduate targeting Software Development, QA/Testing, and UI/UX roles. Experts build high-converting engineering portfolios as sub-second, statically exported web applications (`output: 'export'`) organized around a 30-second recruiter scan path: immediate academic and role framing above the fold, zero-friction conversion actions (instant PDF resume download, one-click email copy, GitHub/LinkedIn), 3–4 signal-dense featured projects, and deep-linkable case studies backed by concrete engineering, testing, and design artifacts.

The recommended approach pairs **Next.js `16.5.1` (App Router, `output: 'export'`)**, **React `19.3.1`**, **TypeScript `6.0.2`** (pinned below `6.1` for `eslint-config-next` compatibility), **Tailwind CSS `4.3.5`**, **`next-themes` `0.4.6`**, and **`@base-ui/react` `1.9.0`** for accessible Dialog/Drawer primitives. All portfolio content (profile, projects, certificates, leadership) lives in strictly typed `src/data/*.ts` modules with realistic USM placeholder data, feeding both static App Router routes (`/`, `/projects`, `/projects/[slug]`, `/certificates`, `/leadership`) and lightweight `'use client'` interactive islands for instant role/stack filtering and quick-view drawers without a backend server, database, or CMS.

The primary technical risks stem from static-export constraints (`next/image` optimization errors, un-`Suspense`d `useSearchParams()`, App Router intercepting route 404s, GitHub Pages `basePath`/`.nojekyll`/casing mismatches, and dark-mode FOUC) alongside UX risks from multi-role cognitive overload and inaccessible hand-rolled modals. Mitigating these requires configuring `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, `public/.nojekyll`, and a centralized `withBasePath()` helper on Day 1; anchoring the hero on a cohesive Software Engineering identity enriched by QA and UI/UX proof; using `@base-ui/react` with a shared `<ProjectCaseStudy />` component instead of intercepting routes; and running Playwright + `@axe-core/playwright` against the real `out/` build rather than `next dev`.

## Key Findings

### Recommended Stack

The stack is designed for zero-runtime-server static portability across Vercel and GitHub Pages while maintaining strict type safety, crisp editorial styling, and verifiable accessibility/E2E testing. See [STACK.md](file:///D:/PortfolioInternship/.planning/research/STACK.md) for exact versions, installation commands, and compatibility notes.

**Core technologies:**
- **Next.js `16.5.1` + React `19.3.1`:** App Router static HTML/RSC export (`output: 'export'`), `generateStaticParams()` for `/projects/[slug]`, and built-in `next/font/google` self-hosting.
- **TypeScript `6.0.2` (`@typescript/typescript6` or `^5.9`):** Enforces strict schemas across `src/data/*.ts`; intentionally avoids `7.0.2` (`tsgo`) because `eslint-config-next@16.5.1` requires `<6.1.0` JS compiler AST APIs.
- **Tailwind CSS `4.3.5` + `@tailwindcss/postcss`:** Zero-runtime CSS-first `@theme inline` tokens paired with `@custom-variant dark` for class-based editorial theming.
- **`@base-ui/react` `1.9.0`:** Native React 19 headless `Dialog` and swipeable `Drawer` primitives with WAI-ARIA focus trapping and Escape handling (replaces unmaintained `vaul`).
- **`next-themes` `0.4.6`:** Pre-paint inline script prevents light-to-dark flash (FOUC) and hydration mismatches on static HTML.
- **`lucide-react` `1.91.0`:** Tree-shakable stroke icons aligned with minimal editorial typography.
- **Quality & Test Tooling (`zod` `4.6.7`, ESLint `10.17.0`, Vitest `5.1.2` + RTL `16.3.3`, Playwright `1.66.0` + `@axe-core/playwright` `4.14.1`):** Validates data schemas, client interactions, WCAG 2.1 AA compliance, and the built `out/` artifact served via `serve@14.2.8`.

### Expected Features

Recruiters decide within 6–30 seconds whether to shortlist a candidate; every feature must shorten the path to proof and conversion while proving cross-disciplinary competence across Software Development, QA/Testing, and UI/UX. See [FEATURES.md](file:///D:/PortfolioInternship/.planning/research/FEATURES.md) for the full feature matrix and competitor analysis.

**Must have (table stakes):**
- **30-second above-the-fold value proposition (`/`):** Immediate static render with candidate name, USM School of Computer Sciences context (degree, expected graduation, CGPA slot, internship window), and crisp capability hook.
- **Zero-friction conversion bar:** Instant PDF resume download (`/resume.pdf`), one-click email copy with `aria-live` feedback + `mailto:` fallback, and prominent GitHub/LinkedIn links.
- **Curated featured projects (Rule of 3–4) + categorized tech stack:** Flagship projects on `/` with 1-line measurable impact metrics and clean tool groupings (strictly no self-assessed percentage skill bars).
- **Dedicated deep-dive project routes (`/projects/[slug]`):** Shareable, pre-rendered case studies with Engineering Architecture, QA/Testing Proof, and UI/UX Artifacts.
- **Mobile-first responsive layout:** Sub-second load, semantic HTML landmarks, and clean typography hierarchy.

**Should have (competitive differentiators):**
- **One-click multi-role & tech-stack filter (`All`, `Software Dev`, `QA & Testing`, `UI/UX`):** Instant client-side filtering with `?role=` URL query sync so hiring leads isolate relevant work immediately.
- **Accessible Home quick-view modal/drawer:** Keyboard-accessible preview on `/` preserving scroll/filter state with a direct `Open full case study` link to `/projects/[slug]`.
- **Cross-disciplinary evidence blocks in projects:** Structured engineering highlights, QA evidence (coverage, test pyramid, bug/CI notes), and UI/UX artifacts (wireframes, WCAG checks, Figma links).
- **Verifiable certifications (`/certificates`) & USM leadership (`/leadership`):** Filterable credentials with Issuer, Date, Credential ID, and `Verify Credential ↗` links, plus quantified campus society and hackathon impact cards.
- **Editorial Light/Dark mode (WCAG AA) & Portfolio-as-Proof quality:** Verified contrast, visible focus rings, and clean repo test coverage.

**Defer (v2+ / post-validation):**
- `Cmd+K` quick navigation palette, case-study evidence image lightbox, `@media print` stylesheet (v1.x); MDX technical writing `/writing` and lightweight privacy-friendly analytics (v2+).
- **Explicitly excluded anti-features:** Percentage skill bars, splash loaders/3D WebGL heroes, server-dependent contact forms, inline Figma iframes on `/`, backend CMS/auth, and walls of tutorial clones.

### Architecture Approach

The application follows a static-first React Server Component architecture with thin `'use client'` interactive islands and a single strongly typed content boundary (`src/types/portfolio.ts` → `src/data/*.ts` → `src/lib/content.ts`). See [ARCHITECTURE.md](file:///D:/PortfolioInternship/.planning/research/ARCHITECTURE.md) for directory layout, TypeScript interfaces, and data flow diagrams.

**Major components:**
1. **Typed Content Layer (`src/types/portfolio.ts`, `src/data/*.ts`, `src/lib/content.ts`, `src/lib/assets.ts`):** Single source of truth for USM profile, projects (with `engineering`, `qaEvidence`, `uiuxArtifacts`), certificates, and leadership records, plus pure selector/filter functions and a `basePath`-safe asset URL helper.
2. **Static Route Pages (`src/app/**/page.tsx`):** Server Components generating static HTML for `/`, `/projects`, `/projects/[slug]` (`generateStaticParams` + `dynamicParams = false`), `/certificates`, `/leadership`, and `not-found.tsx`.
3. **Interactive Client Islands (`ProjectExplorer`, `CertificateExplorer`, `ModalDrawer`, `RecruiterCtaBar`, `ThemeToggle`):** Handle instant in-memory role/stack filtering (with `<Suspense>` around `useSearchParams()`), accessible quick-view overlays without App Router intercepting routes, clipboard copy, and theme toggling.
4. **Shared Domain Views (`ProjectCaseStudy`, `ProjectCard`, `CertificateCard`, `LeadershipCard`):** Canonical presentational components shared between `/` quick-view modals (`variant="modal"`) and `/projects/[slug]` pages (`variant="page"`) so content never drifts.

### Critical Pitfalls

1. **Next.js `output: 'export'` server-runtime traps:** Default `<Image>`, missing `generateStaticParams()`, un-`Suspense`d `useSearchParams()`, or `cookies()`/`headers()`/Route Handlers pass `next dev` and crash `next build`. **Avoid:** Enable `output: 'export'` and `images: { unoptimized: true }` on Day 1, export `dynamicParams = false` + `generateStaticParams()`, wrap URL-param readers in `<Suspense>`, and validate with `npm run build` in CI.
2. **GitHub Pages subpath, `.nojekyll`, and Windows case-sensitivity 404s:** Missing `.nojekyll` strips `/_next/` assets, raw `/resume.pdf` or `/images/...` strings ignore `basePath`, and mixed-case filenames pass Windows NTFS but 404 on Linux CDN. **Avoid:** Commit `public/.nojekyll`, set `trailingSlash: true`, parameterize `basePath` via `NEXT_PUBLIC_BASE_PATH`, route all `public/` paths through `withBasePath()`, and enforce lowercase kebab-case filenames.
3. **App Router intercepting routes breaking static export & hand-rolled modal accessibility failures:** Parallel/intercepting routes (`@modal/(.)projects/[slug]`) fail on direct static refreshes, while custom `div` modals leak focus, fail Safari focus return, and lock body scroll across route transitions. **Avoid:** Use client state + `@base-ui/react` `Dialog`/`Drawer` rendering `<ProjectCaseStudy variant="modal" />` and unmount cleanly on navigation to `/projects/[slug]`.
4. **Dark-mode FOUC & React hydration mismatches:** Static HTML cannot read cookies at request time, causing light-to-dark flash or `className` mismatches. **Avoid:** Use `next-themes` (`attribute="class"`), `suppressHydrationWarning` strictly on `<html>`, Tailwind v4 `@theme inline` + `@custom-variant dark`, and a `mounted` guard inside `ThemeToggle`.
5. **Multi-role cognitive overload & placeholder/dead-link leakage:** Giving equal visual weight to Dev, QA, and UI/UX in the hero or shipping `href="#"` placeholders and missing PDFs destroys recruiter credibility—especially for QA roles. **Avoid:** Lead the hero as a USM Software Engineering candidate, keep cards crisp (1-line impact metric + 3–4 tags), validate all data/URLs/PDF existence in Zod + Vitest, and prohibit `href="#"`.

## Implications for Roadmap

Based on dependencies in `ARCHITECTURE.md` and risk gates in `PITFALLS.md`, a **6-phase roadmap** is recommended:

### Phase 1: Foundation, Static-Export Pipeline & Editorial Theme System
**Rationale:** Static-export settings (`output: 'export'`, `basePath`, `.nojekyll`, `trailingSlash`), Tailwind v4 `@theme inline` tokens, and flash-free dark mode are structural prerequisites. Fixing them late causes build failures and cascade rework across every route and asset reference.
**Delivers:** Configured Next.js `16.5.1` + React `19.3.1` + TS `6.0.2` app, `public/.nojekyll`, `next.config.ts` with `NEXT_PUBLIC_BASE_PATH` support, `src/lib/assets.ts` (`withBasePath`), ESLint flat config / Prettier, `next-themes` + `globals.css` editorial typography/color tokens, and passing baseline `npm run build` (`out/`).
**Uses:** Next.js, Tailwind CSS v4 (`@custom-variant dark`, `@theme inline`), `next-themes`, `next/font/google`, ESLint `eslint-config-next`.
**Avoids:** Pitfall 1 (`output: 'export'` traps), Pitfall 2 (GitHub Pages subpath/`.nojekyll`/casing 404s), Pitfall 3 (dark-mode FOUC & hydration mismatch).

### Phase 2: Typed Data Layer, Content Selectors & Resume Asset Slot
**Rationale:** Every route, filter, modal, and test depends on one canonical schema. Defining strict types and realistic USM placeholder datasets early prevents JSX hardcoding and makes final personal-data swapping a single-directory edit.
**Delivers:** `src/types/portfolio.ts`, `src/data/{profile,projects,certificates,leadership}.ts` (with realistic USM placeholder records, X-Y-Z metrics, QA/UI-UX evidence blocks, and `https://` verify URLs), `src/lib/content.ts` pure selectors, sample `public/resume/usm-swe-intern-resume.pdf`, and Zod + Vitest schema/asset-existence tests.
**Addresses:** Maintainable structured data layer, scannable tech stack groupings, placeholder swap readiness.
**Avoids:** Pitfall 4 (vague unquantified claims), Pitfall 6 (dead `href="#"` links, missing PDF, PII leakage).

### Phase 3: App Shell, Zero-Friction Conversion & 30-Second Home Overview (`/`)
**Rationale:** The landing page `/` and global conversion bar represent the primary 30-second recruiter journey. Building the shell, CTA primitives, and `/` overview before subpages validates visual hierarchy, responsiveness, and conversion mechanics early.
**Delivers:** `Navbar`, `MobileNav`, `Footer`, `ThemeToggle` (with `mounted` guard), `RecruiterCtaBar` (`CopyEmailButton` with `aria-live` + `mailto:` + `ResumeDownloadLink` + GitHub/LinkedIn), `Hero` (USM academic context, expected grad, CGPA slot), categorized Tech Stack block, curated Featured Projects section (3–4 items), and Credential/Leadership preview teasers.
**Addresses:** 30-second recruiter overview, zero-friction resume & contact flow, responsive editorial light/dark UI, Education & Availability snapshot.
**Avoids:** Pitfall 4 (multi-role hero overload), UX pitfalls (hidden resume/email, skill bars, splash loaders).

### Phase 4: Multi-Role Filtering, Accessible Quick-View Drawer & Case Study Routes (`/projects`, `/projects/[slug]`)
**Rationale:** Interactive filtering, accessible quick-view overlays, and static dynamic routes carry the highest interaction complexity (`useSearchParams` Suspense boundaries, focus trapping, shared modal/page rendering) and belong together in one dedicated slice.
**Delivers:** `@base-ui/react` `ModalDrawer` (`Dialog`/`Drawer`), `<ProjectCaseStudy variant="modal" | "page" />`, `ProjectExplorer` (`All` / `Software Dev` / `QA & Testing` / `UI/UX` + tech stack filters + `?role=` URL sync inside `<Suspense>` + empty-state reset), `/projects` full catalog, and `/projects/[slug]` static routes (`generateStaticParams` + `dynamicParams = false`) showcasing Engineering, QA/Testing proof, and UI/UX artifacts, plus Vitest + RTL interaction tests.
**Addresses:** Multi-role targeting, expandable quick-view modals/drawers, evidence-rich project case studies.
**Avoids:** Architecture Anti-Pattern 1 (intercepting routes under `output: 'export'`) and Anti-Pattern 3 (duplicating modal vs page markup); Pitfall 1 (`useSearchParams` build crash) and Pitfall 5 (modal focus trap, Safari focus return, scroll-lock leak).

### Phase 5: Verifiable Credentials (`/certificates`) & USM Leadership (`/leadership`)
**Rationale:** Once the core project explorer and shared UI primitives exist, `/certificates` and `/leadership` reuse the exact same filter/card patterns to deliver high-trust differentiators cleanly and fast.
**Delivers:** `CertificateCard`, `CertificateExplorer` (filterable by domain with Issuer, Date, Credential ID, and `ExternalLink` `Verify Credential ↗` badges), `LeadershipCard` (USM societies, hackathons, workshops with quantified impact metrics), `/certificates`, `/leadership`, and custom `not-found.tsx`.
**Addresses:** Verifiable technical certifications (`/certificates`), USM leadership & extracurricular impact (`/leadership`).
**Avoids:** Pitfall 6 (unverified certs, missing `rel="noopener noreferrer"`), Architecture Anti-Pattern 2 (server APIs).

### Phase 6: Static-Export E2E, Accessibility (WCAG AA) & Dual-Host Deployment Hardening
**Rationale:** Testing only against `next dev` hides static-export regressions. A dedicated verification phase validates the compiled `out/` bundle under real browser, keyboard, contrast, and subpath conditions before ship.
**Delivers:** Playwright E2E suite running against `npm run build && npx serve out -l 3000` (all routes 200 OK, direct `/projects/[slug]/` reload, subpath `NEXT_PUBLIC_BASE_PATH` parity check, theme persistence, PDF download + clipboard copy, modal keyboard trap/Escape), `@axe-core/playwright` WCAG 2.1 AA zero-violation pass, image/LCP optimization audit, GitHub Actions Pages workflow, and `CONTENT_GUIDE.md` swap checklist.
**Addresses:** Portfolio-as-proof quality signals, Vercel & GitHub Pages static portability.
**Avoids:** Architecture Anti-Pattern 4 (testing only `next dev`), Pitfall 2 (subpath/casing regressions), Performance traps (uncompressed screenshots, CLS).

### Phase Ordering Rationale

- **Foundation → Data → Shell/`/` → Interactive Projects → Secondary Routes → Static Verification** follows strict dependency order: static-export rules and theme tokens cannot be retrofitted cleanly, data schemas unlock every UI component simultaneously, and `/` conversion paths establish the design language before building `/projects/[slug]` and secondary pages.
- Grouping filtering (`useSearchParams` + `<Suspense>`), `@base-ui/react` `ModalDrawer`, and `/projects/[slug]` in **Phase 4** isolates the trickiest static-export and accessibility integration points so they are tested together as one coherent unit.
- Pushing Playwright + `@axe-core/playwright` static-bundle verification to **Phase 6** ensures full coverage across every route and subpath configuration, while Phases 2 and 4 run fast Vitest/RTL checks incrementally.

### Research Flags

Phases likely needing deeper research/verification during planning:
- **Phase 4 (`@base-ui/react` `1.9.0` Drawer + `useSearchParams` static export):** `@base-ui/react`'s `Drawer` subpackage is newer than Radix `Dialog`; verify exact responsive `Dialog` (desktop) vs `Drawer` (mobile) composition, Tailwind v4 `data-*` animation attributes, and `<Suspense>` wrapping for `?role=` query params during `/gsd-plan-phase 4`.
- **Phase 1 (Dual-host `NEXT_PUBLIC_BASE_PATH` + Tailwind v4 `@theme inline`):** Well-documented in official docs, though verifying the GitHub Actions subpath workflow alongside Vercel root builds warrants explicit smoke checks in plan tasks.

Phases with standard patterns (skip `research-phase`):
- **Phase 2:** Standard TypeScript interfaces, Zod schemas, and Vitest data-integrity assertions.
- **Phase 3:** Standard Next.js App Router layouts, semantic HTML editorial hero, and clipboard/`mailto:` interactions.
- **Phase 5:** Standard static list/filter pages reusing Phase 3/4 components.
- **Phase 6:** Established Playwright (`serve out`) + `@axe-core/playwright` static-export testing pattern.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All package versions, peer dependencies (`typescript@6.0.2` vs `7.0.2` for `eslint-config-next`), and `output: 'export'` / Tailwind v4 constraints verified against official docs and npm registries. |
| Features | HIGH | Table stakes, 30-second recruiter scan patterns, QA/UI-UX proof artifacts, and anti-patterns corroborated across technical recruiting, QA, and UX sources; multi-role filter UX is MEDIUM-HIGH. |
| Architecture | HIGH | Verified against Next.js official App Router static export and testing docs; explicit avoidance of intercepting routes eliminates the primary static-export modal pitfall. |
| Pitfalls | HIGH | Grounded in Next.js static export mechanics, GitHub Pages Jekyll/subpath/NTFS-vs-Linux behavior, WAI-ARIA Dialog APG, and React hydration rules. |

**Overall confidence:** HIGH

### Gaps to Address

- **Candidate-specific real artifacts:** The site ships with realistic USM Software Engineering placeholder content (`src/data/*.ts` and sample `public/resume/*.pdf`). Actual personal project metrics, live demo/GitHub URLs, Figma prototype links, credential verification URLs, CGPA, and final PDF resume must be supplied by the user via the `CONTENT_GUIDE.md` checklist before public submission.
- **Responsive Modal vs. Drawer breakpoint behavior:** Confirm during Phase 4 planning whether `@base-ui/react/drawer` triggers only below `md` (`<768px`) while `@base-ui/react/dialog` renders on desktop, or whether a single responsive `Dialog` sheet handles both cleanly with less code.
- **Exact GitHub repository subpath name:** `NEXT_PUBLIC_BASE_PATH` defaults to empty `""` for Vercel/root domains and must match the GitHub repository name (e.g., `/PortfolioInternship`) in `.github/workflows/deploy.yml` if deployed to GitHub Pages project pages.

## Sources

### Primary (HIGH confidence)
- [Next.js Static Exports Official Documentation](https://nextjs.org/docs/app/building-your-application/deploying/static-exports) — `output: 'export'`, `generateStaticParams`, `images.unoptimized`, `trailingSlash`, `basePath`, `useSearchParams` Suspense rules, unsupported server APIs
- [Next.js App Router Testing Documentation](https://nextjs.org/docs/app/building-your-application/testing/vitest) — Vitest + Playwright static app testing boundaries
- Official package specs & docs (verified via web search in `STACK.md`): `next@16.5.1`, `react@19.3.1`, `@typescript/typescript6@6.0.2`, `tailwindcss@4.3.5` (`@theme inline`, `@custom-variant dark`), `@base-ui/react@1.9.0`, `next-themes@0.4.6`, `lucide-react@1.91.0`, `zod@4.6.7`, `vitest@5.1.2`, `@playwright/test@1.66.0`, `@axe-core/playwright@4.14.1`
- WAI-ARIA Authoring Practices Guide (APG) — Dialog (Modal) pattern (`role="dialog"`, `aria-modal`, focus trap, `Escape`, focus restoration)
- GitHub Pages Documentation — `.nojekyll` handling and Actions static artifact deployment

### Secondary (MEDIUM confidence)
- Technical recruiting, QA/SDET, and UX/SWE hybrid portfolio guides (FolioX, The Testing Academy, Remote.qa, Designlab, UXfolio, Masai School, Scrimba) — 6–30 second initial scan behavior, X-Y-Z metric framing, QA/UX evidence expectations, and portfolio anti-patterns

---
*Research completed: 2026-12-14*
*Ready for roadmap: yes*
