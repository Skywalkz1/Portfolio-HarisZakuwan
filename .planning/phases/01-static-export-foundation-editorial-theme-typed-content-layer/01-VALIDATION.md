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
| 1-01-01 | 01 | 1 | FOUND-01 | T-01-SC | Pinned deps checked for clean `postinstall`; `next.config.ts` enforces `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }` | config / typecheck | `npx tsc --noEmit` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | FOUND-01, FOUND-02 | T-01-01 | Static tracer build produces `out/index.html`, `out/404.html`, `out/.nojekyll` with `withBasePath()` wired | build / smoke | `npm run build` | ❌ W0 | ⬜ pending |
| 1-02-01 | 02 | 2 | FOUND-01, FOUND-02 | T-01-02 | ESLint/Prettier/Vitest configured; `.github/workflows/deploy.yml` omits `static_site_generator: next` | lint / typecheck | `npx eslint .` | ❌ W0 | ⬜ pending |
| 1-02-02 | 02 | 2 | FOUND-02 | T-01-01, T-01-02 | `withBasePath()` normalizes root, subpath, adjacency, and external URLs; subpath `out/index.html` prefixes assets | unit + subpath build | `npx vitest run tests/unit/assets.test.ts` | ❌ W0 | ⬜ pending |
| 1-03-01 | 03 | 3 | FOUND-03 | T-01-03, T-01-04 | Tailwind v4 `@custom-variant dark` + `@theme inline` tokens, self-hosted Google Fonts, and `next-themes` `ThemeProvider` | typegen + lint | `npm run lint` | ❌ W0 | ⬜ pending |
| 1-03-02 | 03 | 3 | FOUND-03 | T-01-03, T-01-04 | Hydration-safe `44px x 44px` `ThemeToggle` and Verification Shell (`max-w-[70ch]`, `flex-wrap`) | unit + CSS check | `npx vitest run tests/unit/theme-toggle.test.tsx` | ❌ W0 | ⬜ pending |
| 1-04-01 | 04 | 4 | FOUND-04 | T-01-05, T-01-06 | Domain types, Zod v4 `https://` + `z.email()` schemas, USM placeholder datasets (`satisfies`), and pure `content.ts` selectors | typecheck + lint | `npx eslint src/types src/lib src/data` | ❌ W0 | ⬜ pending |
| 1-04-02 | 04 | 4 | FOUND-04, FOUND-01, FOUND-02, FOUND-03 | T-01-05, T-01-06, T-01-07 | Zod bundle + PII guard + `%PDF-1.` / `%%EOF` + `CONTENT_GUIDE.md` + full root & subpath `out/` pipeline | unit + full build | `npx vitest run` | ❌ W0 | ⬜ pending |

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
