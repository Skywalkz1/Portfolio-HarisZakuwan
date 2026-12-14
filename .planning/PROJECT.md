# USM Software Engineering Internship Portfolio

## What This Is

A modern, responsive personal portfolio website for a Software Engineering undergraduate at the School of Computer Sciences, Universiti Sains Malaysia (USM) applying for technical internships across Software Development, Software Testing/QA, and UI/UX roles. Built as a crisp minimal editorial web application with light/dark mode, it lets technical recruiters and hiring managers scan key capabilities, projects, verified certifications, and campus leadership impact in under 30 seconds, while offering expandable quick-view drawers and dedicated deep-dive routes.

## Core Value

Enable a technical recruiter or hiring manager to evaluate engineering capability, verified credentials, and campus leadership impact in under 30 seconds—and immediately download a resume or initiate contact with zero friction.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **30-second recruiter overview (`/`)**: Crisp minimal editorial landing page with USM School of Computer Sciences academic context (degree, expected graduation, CGPA slot), role-ready positioning, featured work, and instant CTA bar
- [ ] **Multi-role targeting across Projects & Skills**: One-click role/skill filters (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) plus tech-stack filtering so recruiters find relevant experience immediately
- [ ] **Multi-page routes + expandable quick-view modals**: Dedicated routes (`/projects`, `/projects/[slug]`, `/certificates`, `/leadership`) paired with expandable detail modals/drawers on `/` for fast scanning without losing context
- [ ] **Evidence-rich project case studies**: Project modals and `/projects/[slug]` pages displaying architecture/engineering summaries alongside QA/testing evidence (test coverage, CI pipelines, bug reports) and UI/UX artifacts (wireframes, accessibility notes, Figma/design links)
- [ ] **Verified technical certifications (`/certificates`)**: Filterable credential showcase with issuer, date, credential ID, and direct verification URL badges on every certificate
- [ ] **USM Leadership & Extracurricular impact (`/leadership`)**: Structured cards highlighting student societies, tech events, hackathons, role responsibilities, and measurable impact metrics
- [ ] **Zero-friction resume & contact flow**: Instant PDF resume download, one-click copy email / `mailto:` action, and prominent GitHub & LinkedIn links
- [ ] **Maintainable structured data layer**: Clean JSON/TypeScript data files with realistic USM Software Engineering placeholder content ready to swap for real details
- [ ] **Responsive light/dark editorial design**: Accessible, mobile-friendly, high-contrast minimal editorial UI with persistent light/dark theme toggle

### Out of Scope

- Backend CMS or admin dashboard — structured JSON/TS data files in Git keep maintenance simple and zero-cost for a student portfolio
- User authentication or database — static portfolio needs no login or runtime database
- Server-dependent contact form backend — one-click email copy, `mailto:`, and social links avoid third-party form failures and spam maintenance in v1
- Heavy 3D/WebGL hero animations — harms sub-second load times and distracts from fast recruiter scanning

## Context

- **Candidate Profile:** Software Engineering undergraduate at Universiti Sains Malaysia (USM), School of Computer Sciences, applying for technical internships.
- **Target Roles:** Multi-disciplinary SWE internships spanning Software Development (frontend/backend/full-stack), Software Testing / QA Automation, and UI/UX Engineering.
- **Audience Behavior:** Technical recruiters and hiring managers typically spend under 30 seconds on an initial portfolio pass; visual hierarchy, scannable metrics, and clear verification links matter more than flashy effects.
- **Content Strategy:** Build with clean, strongly-typed JSON/TS data files populated with realistic USM Software Engineering placeholder data (projects, certifications, leadership roles, resume PDF slot) so the user can swap in personal details effortlessly.

## Constraints

- **Tech Stack:** Next.js (App Router, TypeScript) configured to be static-export friendly (`output: 'export'` compatible) for deployment on Vercel or GitHub Pages.
- **Visual Direction:** Crisp minimal editorial aesthetic with strong typography, high readability, and a light/dark mode toggle.
- **Performance & Accessibility:** Fast initial load, responsive across mobile/tablet/desktop, keyboard-accessible modals/drawers, semantic HTML, and strong color contrast.
- **Portability:** No server-only runtime dependencies required for core portfolio browsing or resume download.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js App Router (static-export friendly) | Supports dedicated routes (`/projects/[slug]`, `/certificates`, `/leadership`), strong SEO/metadata, and zero-cost hosting on Vercel or GitHub Pages | — Pending |
| Structured JSON/TS data files with realistic placeholders | Allows immediate end-to-end build and visual polish while letting the user swap real USM projects, certs, and leadership data in one place | — Pending |
| Multi-page routes + Home expandable modals/drawers | Balances 30-second single-pass recruiter scanning on `/` with shareable, deep-linkable URLs for full case studies and sections | — Pending |
| Role/skill tag filtering (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) | Directly serves multi-role internship applications without diluting the main engineering narrative | — Pending |
| Evidence sections (QA/testing + UI/UX artifacts) in project details | Demonstrates concrete proof for Software Tester and UI/UX reviewers alongside Software Developer architecture details | — Pending |
| Instant PDF download + one-click email copy / `mailto:` | Fastest, most reliable recruiter conversion path without backend form dependencies | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-14 after initialization*
