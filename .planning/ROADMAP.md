# Roadmap: USM Software Engineering Internship Portfolio

## Overview

Build a static-export-friendly (`output: 'export'`), crisp minimal editorial internship portfolio for a Universiti Sains Malaysia (USM) School of Computer Sciences undergraduate targeting Software Development, QA & Testing, and UI/UX internships. The roadmap progresses from static portability, theming, and typed content foundations through the 30-second `/` recruiter conversion overview, interactive multi-role project exploration and deep-dive case studies, verified credentials and USM leadership pages, and full Playwright + WCAG 2.1 AA verification against the compiled `out/` bundle.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Static-Export Foundation, Editorial Theme & Typed Content Layer** - Configure Next.js static export (`NEXT_PUBLIC_BASE_PATH`, `.nojekyll`), editorial light/dark theme tokens, and Zod-validated USM portfolio data with placeholder resume PDF (completed 2026-12-15)
- [ ] **Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview** - Deliver navigation, global recruiter CTA bar (PDF resume download, one-click email copy, GitHub/LinkedIn), USM academic hero, categorized tech stack, and featured work overview on `/`
- [ ] **Phase 3: Multi-Role Project Explorer, Quick-View Drawer & Case Studies** - Deliver discipline/stack filtering (`?role=` URL sync), keyboard-accessible Quick-View modal/drawer, and pre-rendered `/projects/[slug]` case studies with QA/Testing and UI/UX evidence
- [ ] **Phase 4: Verified Credentials & USM Campus Leadership** - Deliver domain-filterable verified certifications on `/certificates` and quantified USM society/hackathon impact on `/leadership`
- [ ] **Phase 5: Responsive Polish, Custom 404 & Static-Bundle Verification** - Complete responsive/focus polish, custom `not-found.tsx`, and automated Playwright E2E + `@axe-core/playwright` WCAG 2.1 AA verification against the compiled `out/` bundle

## Phase Details

### Phase 1: Static-Export Foundation, Editorial Theme & Typed Content Layer
**Goal**: Establish a zero-server Next.js static-export pipeline, flash-free editorial Light/Dark theme system, and strongly typed USM portfolio data modules ready for every route and dual-host deployment.
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03, FOUND-04
**Success Criteria** (what must be TRUE):
  1. Running the production build outputs a static `out/` directory with `public/.nojekyll`, `trailingSlash: true`, and `images: { unoptimized: true }` compatible with Vercel and GitHub Pages
  2. All internal `public/` assets (including `public/resume/usm-swe-intern-resume.pdf` and project media paths) resolve accurately under both root (`/`) and `NEXT_PUBLIC_BASE_PATH` subpath builds via a shared helper
  3. Visitor can switch between Light and Dark editorial themes with `localStorage` persistence, `prefers-color-scheme` support, zero light-to-dark flash on initial paint, and WCAG AA contrast
  4. Portfolio content (`profile`, `projects`, `certificates`, `leadership`) lives in typed TypeScript/JSON modules with realistic USM SWE placeholders that pass Zod + Vitest validation and include a `CONTENT_GUIDE.md` swap checklist
**Plans:** 4/4 plans complete

Plans:
**Wave 1**
- [x] 01-01-PLAN.md — Next.js 16 static-export scaffold, `withBasePath()` helper, and tracer Walking Skeleton build

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 01-02-PLAN.md — ESLint/Prettier/Vitest tooling, `cn()`, GitHub Pages deploy workflow, `withBasePath()` tests, and subpath `out/` build check

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 01-03-PLAN.md — Editorial Light/Dark theme tokens (`globals.css`), self-hosted Google Fonts, `ThemeProvider`, hydration-safe `ThemeToggle`, and Verification Shell

**Wave 4** *(blocked on Wave 3 completion)*
- [x] 01-04-PLAN.md — Typed portfolio domain layer, Zod v4 validation, realistic USM SWE placeholders, valid resume PDF, `CONTENT_GUIDE.md`, and integrity test suite
**UI hint**: yes

### Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview
**Goal**: Enable a technical recruiter visiting `/` to evaluate the candidate's USM Software Engineering profile, capabilities, and featured work in under 30 seconds and download the resume or copy contact details with zero friction.
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04, HOME-05
**Success Criteria** (what must be TRUE):
  1. Recruiter immediately sees candidate name, multi-role SWE internship positioning (Software Dev, QA & Testing, UI/UX), and USM School of Computer Sciences academic context (degree, expected graduation, CGPA slot, availability) above the fold on `/`
  2. Recruiter can download the placeholder PDF resume in one click from both the hero CTA bar and global navigation/footer
  3. Recruiter can copy the candidate's email address in one click (receiving an accessible `aria-live` confirmation), trigger a `mailto:` fallback, or open GitHub and LinkedIn links
  4. Recruiter can scan a categorized Tech Stack section (`Development`, `QA & Testing`, `UI/UX & Tooling`) rendered as clean tool pills without self-assessed percentage skill bars
  5. Recruiter can browse 3–4 curated Featured Projects on `/` alongside compact summary teasers linking to `/projects`, `/certificates`, and `/leadership`
**Plans:** 3/3 plans executed

Plans:
**Wave 1**
- [x] 02-01-PLAN.md — Shared App Shell (`SiteNav`, `SiteHeader`, `SiteFooter`) in `layout.tsx` with trailing-slash-normalized active nav & global conversion bar

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 02-02-PLAN.md — Refactored 6-band 30-second Home overview (`/`) with Hero Quick-Facts, 4 featured projects, categorized Tech Stack, Work Experience, and 2-item teasers

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 02-03-PLAN.md — Lightweight static `/projects`, `/certificates`, and `/leadership` routes, bundle hygiene extension, and root + subpath `out/` verification
**UI hint**: yes

### Phase 3: Multi-Role Project Explorer, Quick-View Drawer & Case Studies
**Goal**: Let hiring managers filter projects by target discipline or tech stack, inspect quick previews without losing browsing context, and read full deep-dive case studies backed by Engineering, QA/Testing, and UI/UX artifacts.
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: PROJ-01, PROJ-02, PROJ-03, PROJ-04
**Success Criteria** (what must be TRUE):
  1. Recruiter can filter projects by discipline (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) and tech-stack tags on `/projects` (and role filter on `/`) with `?role=` URL query sync and a reset control when no items match
  2. Recruiter can open a Quick-View modal/drawer from project cards on `/` and `/projects`, navigate within trapped focus, close via `Escape` with focus restored to the trigger, and navigate to full routes cleanly without scroll-lock leaks
  3. Recruiter can open any statically pre-rendered `/projects/[slug]` case study directly, via browser refresh, or via `Open Full Case Study` from the Quick-View drawer without 404 errors
  4. Every project Quick-View and `/projects/[slug]` page presents Engineering Architecture alongside concrete QA/Testing Proof (strategy, coverage/CI status, bug/edge-case notes) and UI/UX Artifacts (wireframe/flow summary, accessibility notes, Figma/prototype links)
**Plans**: TBD
**UI hint**: yes

### Phase 4: Verified Credentials & USM Campus Leadership
**Goal**: Provide verifiable technical certifications and quantified USM campus leadership proof so recruiters can validate credentials and teamwork impact in dedicated routes.
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: CERT-01, CERT-02, LEAD-01
**Success Criteria** (what must be TRUE):
  1. Recruiter can browse `/certificates` and filter certifications by role domain (`All`, `Software Dev`, `QA & Testing`, `UI/UX` / Cloud)
  2. Every certificate card displays Issuer, Issue Date, Credential ID, role category badge, and a working external `Verify Credential ↗` link (`rel="noopener noreferrer"`, no `href="#"` placeholders)
  3. Recruiter can browse `/leadership` to evaluate USM student society, workshop, and hackathon leadership roles with dates, responsibilities, and quantified impact metrics
**Plans**: TBD
**UI hint**: yes

### Phase 5: Responsive Polish, Custom 404 & Static-Bundle Verification
**Goal**: Verify responsive editorial polish, custom 404 handling, WCAG 2.1 AA accessibility, and end-to-end static-bundle behavior across root and subpath deployments.
**Mode:** mvp
**Depends on**: Phase 3, Phase 4
**Requirements**: QUAL-01, QUAL-02
**Success Criteria** (what must be TRUE):
  1. Application renders cleanly across mobile, tablet, and desktop viewports with semantic landmarks, visible keyboard focus indicators, and a custom `not-found.tsx` page for invalid routes
  2. Automated Playwright E2E and `@axe-core/playwright` WCAG 2.1 AA checks pass against the compiled `out/` static bundle (covering direct `/projects/[slug]/` loads, role filtering, modal keyboard flow, theme persistence, PDF download, email copy, and `NEXT_PUBLIC_BASE_PATH` subpath parity)
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Static-Export Foundation, Editorial Theme & Typed Content Layer | 4/4 | Complete    | 2026-12-15 |
| 2. App Shell, Zero-Friction Conversion & 30-Second Home Overview | 3/3 | In Progress | - |
| 3. Multi-Role Project Explorer, Quick-View Drawer & Case Studies | 0/TBD | Not started | - |
| 4. Verified Credentials & USM Campus Leadership | 0/TBD | Not started | - |
| 5. Responsive Polish, Custom 404 & Static-Bundle Verification | 0/TBD | Not started | - |
