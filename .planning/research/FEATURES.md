# Feature Research

**Domain:** Software Engineering Undergraduate Internship Portfolio (Multi-role: Software Development, QA/Testing, UI/UX)
**Researched:** 2026-12-14
**Confidence:** HIGH (Table stakes, anti-patterns, and case-study structure corroborated across multiple technical recruiting, QA, and UX sources; multi-role filter UX patterns MEDIUM-HIGH)

## Feature Landscape

### Table Stakes (Users Expect These)

Features technical recruiters and engineering hiring managers assume exist. Missing these causes an immediate bounce during a <30-second initial scan.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Above-the-Fold 30-Second Value Proposition** | Recruiters spend <30–60 seconds on a first pass and must immediately know who you are, your degree/graduation timeline, and which internship roles you want. | LOW | Must render immediately (no splash screen). Include name, USM School of Computer Sciences context (degree, expected grad, CGPA slot), target internship roles, and 1–2 sentence capability hook. |
| **Zero-Friction Conversion Bar (Resume + Contact)** | If a recruiter decides to shortlist you, hunting for a resume PDF or filling out a slow contact form drops conversion. | LOW | Sticky or prominent above-the-fold CTAs: instant PDF Resume download (`<a download>` / direct view), one-click copy email with toast feedback + `mailto:` fallback, and prominent GitHub & LinkedIn links. |
| **Curated Featured Projects (Rule of 3–4)** | Dumping 10+ half-finished class exercises or tutorial clones signals lack of depth; recruiters want 3–4 signal-dense flagship projects upfront. | LOW | Feature top 3–4 projects on `/` with hook, role tags, stack pills, 1 measurable outcome, and direct `Live Demo` + `GitHub` links; move full catalog to `/projects`. |
| **Scannable Tech Stack Grouping (No Skill Bars)** | Recruiters match candidates to open requisitions by scanning concrete tools and frameworks (`TypeScript`, `Playwright`, `Figma`, `PostgreSQL`). | LOW | Categorize skills cleanly by domain (e.g., Development, Testing/QA, UI/UX & Tooling) and link or pair them with projects that prove usage. |
| **Dedicated Deep-Dive Project Pages (`/projects/[slug]`)** | Engineering leads and hiring managers who pass the 30-second scan need shareable, deep-linkable URLs detailing problem, architecture, trade-offs, and outcomes. | MEDIUM | Static-export-friendly dynamic route covering Problem, Architecture/Trade-offs, QA/Testing Proof, UI/UX Artifacts, and Measurable Impact. |
| **Responsive Mobile-First Layout & Fast Load** | Recruiters frequently open portfolio links on phones or tablets from LinkedIn/ATS; heavy bundles or broken mobile grids ruin credibility (especially for UI/UX). | LOW | Sub-second initial paint, responsive editorial grid, clean typography hierarchy, and semantic HTML landmarks. |
| **Education & Availability Snapshot** | Internship eligibility depends on academic standing, expected graduation date, and internship window availability. | LOW | Compact academic block on `/` showing Universiti Sains Malaysia (USM), B.Sc./B.Eng. Software Engineering, expected graduation, internship availability window, and optional CGPA slot. |

### Differentiators (Competitive Advantage)

Features that set a multi-role USM Software Engineering undergrad apart from generic template portfolios—specifically proving depth across **Software Dev**, **QA/Testing**, and **UI/UX** without appearing unfocused.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **One-Click Multi-Role & Tech-Stack Filtering (`All`, `Software Dev`, `QA & Testing`, `UI/UX`)** | Prevents the "jack-of-all-trades, master of none" trap. A QA lead can filter to QA work in one click; a frontend/UX manager can isolate UI/UX & Dev work immediately. | MEDIUM | Client-side instant filtering on `/` and `/projects` with URL query-param sync (`?role=qa`) so recruiters can share filtered views with hiring managers, plus helpful empty-state fallback copy. |
| **Home Quick-View Project Drawers / Modals** | Bridges the 30-second scan and full case study: recruiters inspect architecture, QA proof, and UI/UX highlights without losing scroll position on `/`, while still having a `Open Full Case Study` link to `/projects/[slug]`. | MEDIUM | Must support `Escape` key, focus trapping, `aria-modal`, and background scroll lock—demonstrating UI/UX engineering and accessibility competence directly in the portfolio's own UI. |
| **Cross-Disciplinary Evidence Tabs/Sections in Case Studies** | Most student portfolios only show screenshots + GitHub link. Showing **Engineering Architecture** + **QA/Testing Proof** (test plans, bug reports, Playwright/CI evidence) + **UI/UX Artifacts** (wireframes, WCAG checks, Figma links) proves real SDLC maturity. | MEDIUM | Each project schema holds optional structured blocks for `engineering`, `qaEvidence` (coverage, test pyramid, sample bug report/CI status), and `uxArtifacts` (wireframe summary, accessibility notes, Figma URL). |
| **Verifiable Technical Certifications Page (`/certificates`)** | Unlinked certificate titles look padded. Displaying Issuer, Date, Credential ID, role category tag, and a direct **Verify Credential URL** builds immediate trust. | LOW | Filterable by domain (`Cloud/Dev`, `QA/Testing`, `UI/UX`) with external verification badge buttons (`Verify Credential ↗`) and clear issuer metadata. |
| **USM Leadership & Hackathon Impact (`/leadership`)** | Software engineering is collaborative; campus tech societies, hackathon wins, and workshop mentorship prove communication, ownership, and initiative beyond coursework. | LOW | Structured impact cards showing Role, Organization (e.g., USM CS Society / GDSC / Hackathon team), Dates, Responsibilities, and **quantified metrics** (attendees mentored, workshops run, placement/awards). |
| **Editorial Light/Dark Mode with Verified Contrast (WCAG AA)** | Reinforces the "crisp minimal editorial" brand and serves as a live, inspectable artifact of UI/UX and QA attention to detail. | LOW | Persistent theme toggle (`localStorage` + `prefers-color-scheme` respect, zero flash on load) with >=4.5:1 text contrast in both themes and visible keyboard focus rings. |
| **Portfolio-as-Proof Quality Signals** | Engineering managers often inspect the portfolio's own repo and Lighthouse/a11y quality. Having clean typed data files, Playwright smoke tests, and keyboard accessibility turns the site itself into a QA + UI/UX case study. | MEDIUM | Clean `src/data/` typed TypeScript/JSON schema, semantic HTML, accessible interactive controls, and reproducible test suite in repo. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem impressive on the surface but actively hurt recruiter conversion, slow down scanning, or create maintenance overhead.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| **Percentage Skill Bars / Radar Charts (e.g., "React 85%")** | Visual filler that looks "dashboard-like" to students. | Senior engineers treat self-assessed percentages as meaningless noise and a Dunning-Kruger red flag. | Categorized skill pills (`Languages`, `Frameworks`, `QA & Testing`, `Design`) paired directly with project links that prove usage. |
| **Splash Loaders, Typing Intros, & Heavy 3D/WebGL Heroes** | Looks flashy on social media showcases. | Blocks the 30-second scan, spikes bundle size, hurts mobile performance, and risks breaking in-app browsers (LinkedIn/ATS). | Instant server/static HTML render with crisp editorial typography and subtle, reduced-motion-safe CSS transitions. |
| **Server-Dependent Contact Form (or Multi-Step Form + CAPTCHA)** | Feels "complete" on traditional websites. | Free-tier email APIs silently drop messages or break; CAPTCHAs and multi-field forms add friction when recruiters just want an email address. | Direct `mailto:` button, one-click `Copy Email` with confirmation state, plus direct LinkedIn & GitHub links. |
| **Interactive Figma Iframes on `/` (Landing Page)** | Shows interactive prototypes inline. | Heavy third-party embeds kill initial page load, trap mobile touch scrolling, and break clean editorial layout. | Lightweight preview thumbnails on `/` and `/projects/[slug]` with explicit `[Open Figma Prototype ↗]` links (or lazy click-to-load embed only inside deep-dive view if needed). |
| **Backend CMS / Auth / Database** | "Make it easy to edit from a web dashboard." | Introduces hosting costs, auth security surface, runtime failure modes, and breaks static export portability (`output: 'export'`). | Strongly typed JSON/TypeScript data files in Git (`projects.ts`, `certificates.ts`, `leadership.ts`, `profile.ts`) with clear placeholder templates. |
| **Unfiltered Wall of Tutorial Clones** | Students want to look busy with 12+ repos. | Weather apps, basic calculators, and uncustomized Netflix clones dilute strong engineering or QA projects. | Cap `/` at 3–4 flagship projects; curate `/projects` to real coursework, hackathons, QA test suites, and UX case studies with clear problem statements. |

## Feature Dependencies

```
[Typed Structured Data Layer (profile, projects, certs, leadership)]
    ├──requires──> (Foundation for all routes and components)
    │
    ├──enables──> [30-Second Hero & Academic Snapshot (/)]
    ├──enables──> [Zero-Friction Conversion Bar (Resume PDF + Copy Email)]
    ├──enables──> [Multi-Role & Stack Filter Engine]
    │                  └──enhances──> [Featured Projects Grid (/)]
    │                  └──enhances──> [Full Projects Catalog (/projects)]
    │                  └──enhances──> [Verified Certifications (/certificates)]
    ├──enables──> [Accessible Quick-View Project Drawer/Modal]
    │                  └──links-to──> [Full Case Study Route (/projects/[slug])]
    │                                     └──displays──> [Cross-Disciplinary Evidence (Dev + QA + UX)]
    └──enables──> [USM Leadership & Hackathons (/leadership)]

[Editorial Theme System (Light/Dark + Focus/Contrast Tokens)]
    └──enhances──> [All UI Components, Drawers, & WCAG Credibility]

[Interactive Figma Iframe Embeds / Heavy 3D Hero] ──conflicts──> [Sub-Second Load & <30s Scan]
```

### Dependency Notes

- **Typed Structured Data Layer enables every content route:** Defining strict TypeScript interfaces for `Project` (including `roles`, `stack`, `engineering`, `qaEvidence`, `uxArtifacts`), `Certificate`, `LeadershipItem`, and `Profile` first ensures `/` quick-view modals, `/projects/[slug]`, `/certificates`, and `/leadership` share one source of truth with zero data drift.
- **Multi-Role Filter Engine enhances Projects and Certificates:** Once role tags (`Software Dev`, `QA & Testing`, `UI/UX`) exist in the data schema, the same filter pill pattern and URL query sync can drive `/`, `/projects`, and `/certificates` consistently.
- **Quick-View Drawer links to `/projects/[slug]`:** The drawer should render a crisp 15-second summary (hook, role contributions, key QA/UX metric, links) and hand off deep architecture/artifacts to `/projects/[slug]` rather than duplicating long-form scrolling inside a modal.
- **Heavy Embeds / Animations conflict with 30-second scan & static performance:** Keeping `/` free of heavy iframes and WebGL ensures instant First Contentful Paint and reliable mobile rendering.

## MVP Definition

### Launch With (v1)

Minimum viable feature set to validate the portfolio's core value (<30s evaluation + multi-role targeting + instant conversion) end-to-end with realistic USM Software Engineering placeholder content.

- [ ] **Typed JSON/TS Data Layer (`profile`, `projects`, `certificates`, `leadership`)** — Single source of truth making placeholder-to-real content swapping trivial.
- [ ] **30-Second Editorial Landing Page (`/`)** — Crisp hero with USM Software Engineering context, expected grad, CGPA slot, categorized skills, featured projects preview, cert/leadership summary highlights, and persistent Light/Dark toggle.
- [ ] **Zero-Friction Conversion Bar** — Instant PDF resume download (`/resume.pdf` placeholder slot), one-click Copy Email + `mailto:`, GitHub, and LinkedIn across header/hero/footer.
- [ ] **One-Click Multi-Role & Tech Filter (`All`, `Software Dev`, `QA & Testing`, `UI/UX`)** — Instant client-side filtering with clear active states and URL query sync on `/projects` (and role filter on `/`).
- [ ] **Accessible Quick-View Modal/Drawer + Deep-Link `/projects/[slug]`** — Keyboard-accessible quick-view on `/` paired with static-generated `/projects/[slug]` case studies containing Engineering, QA/Testing evidence, and UI/UX artifact sections.
- [ ] **Verified Certifications Route (`/certificates`)** — Filterable credential cards with Issuer, Date, Credential ID, and active Verification URL link.
- [ ] **USM Leadership & Extracurriculars Route (`/leadership`)** — Structured cards for student societies, hackathons, and technical workshops with measurable impact metrics.

### Add After Validation (v1.x)

Features to add once real personal artifacts (actual PDFs, screenshots, Playwright traces, Figma URLs) are swapped in and tested with peers/recruiters.

- [ ] **Command-K Quick Navigation / Search Palette** — Fast keyboard jump between projects, certs, and resume download for power-user engineering reviewers.
- [ ] **Interactive Evidence Previews (Lightbox for Wireframes / Bug Screenshots / CI Badges)** — Clean image zoom modal inside `/projects/[slug]` for inspecting test reports and low-fi wireframes without leaving the page.
- [ ] **Print-Friendly Case Study / Resume Summary Stylesheet (`@media print`)** — Clean print layout if a hiring manager exports a project case study to PDF for an interview packet.

### Future Consideration (v2+)

Features to defer unless specific internship targets demand them.

- [ ] **Technical Blog / Engineering Notes (`/writing`)** — MDX articles on QA automation or UI engineering lessons (only valuable if consistently maintained with 2–3 high-signal posts).
- [ ] **Privacy-Friendly Lightweight Analytics (e.g., Plausible/Vercel Analytics)** — Track which role filter or resume CTA recruiters click most after deploying publicly.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| 30-Second Hero + USM Academic Context (`/`) | HIGH | LOW | P1 |
| Zero-Friction Resume Download + Copy Email / Socials | HIGH | LOW | P1 |
| Typed JSON/TS Placeholder Data Layer | HIGH | LOW | P1 |
| Multi-Role Filter (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) | HIGH | MEDIUM | P1 |
| Evidence-Rich Case Studies (`/projects/[slug]` with Dev + QA + UX) | HIGH | MEDIUM | P1 |
| Home Quick-View Accessible Modal/Drawer | HIGH | MEDIUM | P1 |
| Verified Certifications Page (`/certificates` w/ Verify URLs) | HIGH | LOW | P1 |
| USM Leadership & Hackathon Impact (`/leadership`) | MEDIUM-HIGH | LOW | P1 |
| Editorial Light/Dark Mode (WCAG AA Contrast) | MEDIUM-HIGH | LOW | P1 |
| URL Query Param Filter Persistence (`?role=qa`) | MEDIUM | LOW | P2 |
| Evidence Image Lightbox on Case Studies | MEDIUM | LOW | P2 |
| `Cmd+K` Navigation Palette | LOW-MEDIUM | MEDIUM | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible (low-cost P2 items can ride with P1 filter work)
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | Generic Student Portfolio | Linktree / PDF-Only Resume | Our Approach (USM Multi-Role Editorial) |
|---------|---------------------------|----------------------------|----------------------------------------|
| **Initial Scan Time** | Often blocked by splash loaders, 3D animations, or vague bios | Fast, but lacks visual proof, interactive depth, and context | Instant static render; 30-second editorial hierarchy with academic & role context upfront |
| **Multi-Role Positioning** | Mixed unordered project grid ("jack-of-all-trades" confusion) | Static bullet list; hard to filter by discipline | One-click role tabs (`Software Dev`, `QA & Testing`, `UI/UX`) + stack tags with URL sync |
| **Project Proof** | Screenshot + GitHub link (often missing README or context) | Text-only bullets with no live UI or test artifacts | Quick-view drawer on `/` + `/projects/[slug]` featuring Architecture, QA/Testing proof, and UI/UX artifacts |
| **Certifications** | Plain text list without verification links | Plain text list or unorganized LinkedIn dump | Filterable `/certificates` route with Issuer, Date, Credential ID, and direct `Verify Credential ↗` links |
| **Campus Leadership** | Omitted or buried in an About paragraph | 1–2 compressed resume lines | Dedicated `/leadership` impact cards highlighting USM societies, hackathons, and quantified outcomes |
| **Conversion Path** | Broken EmailJS contact form | External links only | Zero-friction bar: 1-click PDF Resume download, 1-click Copy Email + `mailto:`, GitHub & LinkedIn |

## Sources

- Recruiter 30–60 second scan & case-study structure: [FolioX](https://foliox.me) / industry SWE portfolio breakdowns (via web search, verified across multiple career engineering guides)
- Hybrid Engineer / QA / UI-UX role filtering & cross-functional case study structure: [Medium / UX & SWE Hybrid Portfolio Guides](https://medium.com), [Indeed Career Guide](https://indeed.com) (via web search)
- QA & SDET portfolio evidence (Test Plans, Bug Reports, Playwright POM, GitHub Actions CI badges/artifacts): [The Testing Academy](https://thetestingacademy.com), [Remote.qa](https://remote.qa), [BugBug.io](https://bugbug.io) (via web search)
- UI/UX Engineering case studies (low-fi wireframes, WCAG AA contrast/keyboard accessibility, Figma prototype links): [Designlab](https://designlab.com), [UXfolio](https://uxfol.io), [Figment](https://figment.so) (via web search)
- Portfolio anti-patterns (skill bars, splash loaders, broken contact forms, tutorial clones): [Masai School](https://masaischool.com), [Scrimba](https://scrimba.com), [Showproof](https://showproof.io) (via web search)

---
*Feature research for: USM Software Engineering Internship Portfolio*
*Researched: 2026-12-14*
