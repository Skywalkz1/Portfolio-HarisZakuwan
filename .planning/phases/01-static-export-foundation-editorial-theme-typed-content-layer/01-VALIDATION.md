---
phase: "1"
slug: "static-export-foundation-editorial-theme-typed-content-layer"
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-14"
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest `5.1.2` + `@testing-library/react` `16.3.3` + `jsdom` `31.3.0` + `zod` `4.6.7` |
| **Config file** | `vitest.config.mts` + `tests/setup.ts` (Wave 0 installs) |
| **Quick run command** | `npx vitest run` |
| **Full suite command** | `npx next typegen && npx tsc --noEmit && npx eslint . && npx vitest run && npm run build` |
| **Estimated runtime** | ~20 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx tsc --noEmit && npx vitest run`
- **After every plan wave:** Run `npx next typegen && npx tsc --noEmit && npx eslint . && npx vitest run && npm run build`
- **Before `/gsd-verify-work`:** Full suite must be green (root build AND `NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'` subpath build verified in `out/`)
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | FOUND-01 | — | Static export produces `out/` with `.nojekyll` and zero runtime server APIs | build / smoke | `npm run build` + check `out/.nojekyll`, `out/index.html`, `out/404.html` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | FOUND-02 | — | `withBasePath()` normalizes root and subpath prefixes cleanly | unit + build | `npx vitest run tests/unit/assets.test.ts` + subpath build | ❌ W0 | ⬜ pending |
| 1-02-01 | 02 | 1 | FOUND-03 | — | Hydration-safe `ThemeToggle` (`44px x 44px` slot), `next-themes` class toggle, Tailwind v4 `@theme inline` tokens | unit + CSS check | `npx vitest run tests/unit/theme-toggle.test.tsx` | ❌ W0 | ⬜ pending |
| 1-03-01 | 03 | 2 | FOUND-04 | T-01-01 / T-01-02 | Zod v4 enforces `https://` URLs, `z.email()`, lowercase `public/` filenames, valid `%PDF-1.` magic bytes, no personal PII | unit / data-integrity | `npx vitest run tests/unit/content.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc` — project scaffold
- [ ] `vitest.config.mts` + `tests/setup.ts` — Vitest + `jsdom` + `vite-tsconfig-paths` + `@testing-library/jest-dom/vitest`
- [ ] `tests/unit/assets.test.ts` — covers `FOUND-02`
- [ ] `tests/unit/theme-toggle.test.tsx` — covers `FOUND-03`
- [ ] `tests/unit/content.test.ts` — covers `FOUND-04` (`profile`, `projects`, `certificates`, `leadership`, `public/resume/usm-swe-intern-resume.pdf` magic bytes, `CONTENT_GUIDE.md` presence)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Visual theme toggle Light/Dark transition & zero FOUC in browser | FOUND-03 | Static `out/` visual paint & `localStorage` reload check (automated Playwright suite lands in Phase 5) | Serve `out/` via `npx serve out -l 3000`, toggle theme, reload page, verify dark class persists without flash |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
