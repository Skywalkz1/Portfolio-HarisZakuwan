# Requirements: USM Software Engineering Internship Portfolio

**Defined:** 2026-12-14
**Core Value:** Enable a technical recruiter or hiring manager to evaluate engineering capability, verified credentials, and campus leadership impact in under 30 seconds—and immediately download a resume or initiate contact with zero friction.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Foundation & Static Portability

- [x] **FOUND-01**: Site compiles cleanly with Next.js App Router static export (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, `public/.nojekyll`) for zero-server deployment on Vercel or GitHub Pages
- [x] **FOUND-02**: All internal `public/` asset links (resume PDF, thumbnails, diagrams) resolve cleanly under both root (`/`) and subpath (`NEXT_PUBLIC_BASE_PATH`) deployments via a shared path helper
- [x] **FOUND-03**: User can toggle between crisp minimal editorial Light and Dark themes with `localStorage` persistence, `prefers-color-scheme` support, zero light-to-dark flash on initial paint, and WCAG AA contrast
- [x] **FOUND-04**: Portfolio content (`profile`, `projects`, `certificates`, `leadership`) lives in strongly typed TypeScript/JSON data files validated by Zod and Vitest integrity checks with realistic USM SWE placeholders and a `CONTENT_GUIDE.md` swap checklist

### Recruiter Overview & Conversion (`/`)

- [ ] **HOME-01**: Recruiter sees candidate name, target SWE internship positioning (Software Development, QA & Testing, UI/UX), and USM School of Computer Sciences academic snapshot (degree, expected graduation, CGPA slot, availability window) immediately above the fold
- [ ] **HOME-02**: Recruiter can download the PDF resume in one click (`public/resume/usm-swe-intern-resume.pdf` placeholder slot) from the hero CTA bar and site navigation/footer
- [ ] **HOME-03**: Recruiter can copy the candidate's email address in one click (with accessible `aria-live` confirmation), trigger a `mailto:` fallback, or open GitHub and LinkedIn profiles
- [ ] **HOME-04**: Recruiter can scan a categorized Tech Stack section grouped by `Development`, `QA & Testing`, and `UI/UX & Tooling` without self-assessed percentage skill bars
- [ ] **HOME-05**: Recruiter can browse a curated Featured Projects section (3–4 flagship projects) plus compact summary teasers linking to `/projects`, `/certificates`, and `/leadership`

### Projects, Multi-Role Filtering & Evidence (`/projects`, `/projects/[slug]`)

- [ ] **PROJ-01**: Recruiter can filter projects by discipline (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) and tech stack tags on `/projects` (and role filter on `/`) with URL query sync (`?role=`) and an empty-state reset control
- [ ] **PROJ-02**: Recruiter can open a keyboard-accessible Quick-View modal/drawer from project cards on `/` and `/projects` (with focus trap, `Escape` close, focus restoration, and clean unmount on navigation)
- [ ] **PROJ-03**: Recruiter can open dedicated, statically pre-rendered `/projects/[slug]` case-study pages directly or from the Quick-View drawer (`Open Full Case Study`) without 404s on refresh
- [ ] **PROJ-04**: Each project modal and `/projects/[slug]` case study displays structured Engineering Architecture summaries alongside concrete **QA/Testing Proof** (test strategy, coverage/CI status, sample bug/edge-case notes) and **UI/UX Artifacts** (wireframe/flow summary, accessibility notes, Figma/prototype links)

### Credentials & USM Leadership (`/certificates`, `/leadership`)

- [ ] **CERT-01**: Recruiter can browse and filter verified technical certifications on `/certificates` by role domain (`All`, `Software Dev`, `QA & Testing`, `UI/UX` / Cloud)
- [ ] **CERT-02**: Every certificate card displays Issuer, Issue Date, Credential ID, role category badge, and a working `Verify Credential ↗` external link (`rel="noopener noreferrer"`, no `href="#"` placeholders)
- [ ] **LEAD-01**: Recruiter can view USM extracurricular and campus leadership impact on `/leadership` with role title, organization, dates, responsibilities, and quantified outcome metrics (e.g., members mentored, workshops hosted, hackathon placements)

### Quality, Accessibility & Verification

- [ ] **QUAL-01**: Application renders cleanly across mobile, tablet, and desktop viewports with semantic landmarks, visible keyboard focus indicators, and custom `not-found.tsx` handling
- [ ] **QUAL-02**: Automated Playwright E2E and `@axe-core/playwright` WCAG 2.1 AA checks pass against the real compiled `out/` static bundle (including direct `/projects/[slug]/` loads, role filtering, modal keyboard flow, theme persistence, PDF download, and email copy)

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Navigation & Polish (v1.x)

- **NAVX-01**: User can open a `Cmd+K` quick-navigation palette to jump between projects, certificates, and resume download
- **UXEV-01**: User can zoom case-study wireframes and QA screenshots in an accessible evidence image lightbox on `/projects/[slug]`
- **PRNT-01**: Hiring managers receive a clean `@media print` layout when printing project case studies to PDF

### Content & Analytics (v2+)

- **BLOG-01**: Candidate can publish technical engineering and QA/UX notes on a `/writing` MDX route
- **ANLY-01**: Portfolio tracks privacy-friendly aggregate CTA and role-filter clicks via Plausible or Vercel Analytics

## Out of Scope

| Feature | Reason |
|---------|--------|
| Percentage skill bars / radar charts | Senior engineers treat self-assessed percentages as noise; categorized tool pills paired with project proof carry higher signal |
| Splash loaders or heavy 3D/WebGL heroes | Blocks <30s recruiter scan, hurts mobile/ATS in-app browser load times |
| Server-dependent contact form + CAPTCHA | Adds runtime failure modes and friction compared to one-click email copy + `mailto:` |
| Inline Figma iframe embeds on `/` | Slows First Contentful Paint and traps mobile scrolling; use thumbnails + external Figma links instead |
| Backend CMS, auth, or database | Unnecessary hosting/security surface; breaks zero-cost static export portability |
| Unfiltered wall of tutorial clones | Dilutes signal; cap `/` to 3–4 flagship projects and curate `/projects` around real engineering/QA/UX depth |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | Complete |
| FOUND-02 | Phase 1 | Complete |
| FOUND-03 | Phase 1 | Complete |
| FOUND-04 | Phase 1 | Complete |
| HOME-01 | Phase 2 | Pending |
| HOME-02 | Phase 2 | Pending |
| HOME-03 | Phase 2 | Pending |
| HOME-04 | Phase 2 | Pending |
| HOME-05 | Phase 2 | Pending |
| PROJ-01 | Phase 3 | Pending |
| PROJ-02 | Phase 3 | Pending |
| PROJ-03 | Phase 3 | Pending |
| PROJ-04 | Phase 3 | Pending |
| CERT-01 | Phase 4 | Pending |
| CERT-02 | Phase 4 | Pending |
| LEAD-01 | Phase 4 | Pending |
| QUAL-01 | Phase 5 | Pending |
| QUAL-02 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 18 total
- Mapped to phases: 18
- Unmapped: 0

---
*Requirements defined: 2026-12-14*
*Last updated: 2026-12-14 after roadmap creation*
