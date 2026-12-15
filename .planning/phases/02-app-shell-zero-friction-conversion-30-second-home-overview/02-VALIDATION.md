---
phase: "02"
slug: "app-shell-zero-friction-conversion-30-second-home-overview"
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-15"
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest `5.1.2` + `@testing-library/react` `16.3.3` + `jsdom` `31.3.0` |
| **Config file** | `vitest.config.mts` |
| **Quick run command** | `npx vitest run tests/unit/<file>.test.tsx` |
| **Full suite command** | `npm test` |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run tests/unit/<relevant>.test.tsx` and `npm run type-check`
- **After every plan wave:** Run `npm run lint; npm run type-check; npm run format:check; npm test`
- **Before `/gsd-verify-work`:** Full suite must be green plus root and `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` `npm run build` checks
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | HOME-02, D-01, D-02, D-04, D-08 | T-02-02, T-02-03 | Internal nav uses `next/link`; `SiteHeader` resume anchor passes through `withBasePath()` with `normalizePathname()` active state | unit + component | `npx vitest run tests/unit/app-shell.test.tsx` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | HOME-02, HOME-03, D-01, D-10 | T-02-01, T-02-02 | `SiteFooter` external links use `rel="noopener noreferrer"`; resume anchor uses `withBasePath()`; `CopyEmailButton` pairs with `mailto:` | component | `npx vitest run tests/unit/app-shell.test.tsx` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 2 | HOME-01..HOME-05, D-05..D-09 | T-02-04, T-02-05 | `HomePage` uses pure `src/lib/content.ts` selectors, `withBasePath()` resume anchors, and `rel="noopener noreferrer"` external links | type + lint | `npm run type-check; npm run lint` | ✅ | ⬜ pending |
| 02-02-02 | 02 | 2 | HOME-01..HOME-05, D-05..D-09 | T-02-04, T-02-05 | Verifies above-the-fold Quick-Facts, 4 Hero CTAs, 4 featured projects, 3 tech-stack groups (0 progressbars), work experience, and 2-item teasers | component | `npx vitest run tests/unit/home-overview.test.tsx` | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 3 | HOME-05, D-03, D-06, D-07 | T-02-06, T-02-07 | Static `/projects`, `/certificates`, and `/leadership` omit optional `verifyUrl` cleanly without `href="#"` and keep `zod`/`node:fs` out | type + lint | `npm run type-check; npm run lint` | ✅ | ⬜ pending |
| 02-03-02 | 03 | 3 | HOME-05, D-03, D-06, D-07 | T-02-06, T-02-07 | Verifies all 3 sub-routes, `content.test.ts` bundle hygiene, and root + `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` `out/` static builds | component + build | `npx vitest run tests/unit/sub-routes.test.tsx tests/unit/content.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/unit/app-shell.test.tsx` — covers `normalizePathname`, `isNavHrefActive`, `SiteHeader` (desktop + mobile nav landmarks, single `aria-current="page"`, `withBasePath` Resume CTA, `ThemeToggle`), and `SiteFooter` (`withBasePath` Resume CTA, `CopyEmailButton`, `mailto:`, GitHub/LinkedIn `rel="noopener noreferrer"`, colophon)
- [ ] `tests/unit/home-overview.test.tsx` — covers `HomePage` (`/`): above-the-fold identity & USM Quick-Facts, 4-action Hero CTA cluster, 4 featured projects + `/projects` link, 3-category Tech Stack without percentage bars, `Sri Ranting Classic's Restaurant` work experience, 2-item Certifications & Leadership teasers linking to `/certificates` and `/leadership`, Contact CTA card, and zero duplicate `<header>`/`<main>`/`<footer>` landmarks
- [ ] `tests/unit/sub-routes.test.tsx` — covers `ProjectsPage` (`/projects`), `CertificatesPage` (`/certificates`), and `LeadershipPage` (`/leadership`)
- [ ] `tests/unit/content.test.ts` extension — assert `zod` and `node:fs` remain absent from `src/app/layout.tsx`, `src/app/**/page.tsx`, and `src/components/layout/*.tsx`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Visual responsive layout across `375px`, `768px`, `1024px`, `1440px` and Light/Dark WCAG AA contrast + focus rings | HOME-01..HOME-05, UI-SPEC | `jsdom` does not compute browser layout geometry or rendered contrast | Serve `out/` via `npx serve out -l 3000`, inspect `/` and sub-routes in Light & Dark modes across mobile (`375px`) and desktop (`1440px`) viewports (automated Playwright + axe-core verification follows in Phase 5) |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
