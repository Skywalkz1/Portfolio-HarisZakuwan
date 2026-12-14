---
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
reviewed: 2026-12-14T21:15:00Z
depth: standard
files_reviewed: 27
files_reviewed_list:
  - .github/workflows/deploy.yml
  - CONTENT_GUIDE.md
  - eslint.config.mjs
  - next.config.ts
  - package.json
  - postcss.config.mjs
  - .prettierrc
  - tsconfig.json
  - vitest.config.mts
  - src/app/globals.css
  - src/app/layout.tsx
  - src/app/page.tsx
  - src/components/layout/ThemeProvider.tsx
  - src/components/ui/ThemeToggle.tsx
  - src/data/certificates.ts
  - src/data/leadership.ts
  - src/data/profile.ts
  - src/data/projects.ts
  - src/lib/assets.ts
  - src/lib/cn.ts
  - src/lib/content.ts
  - src/lib/schemas.ts
  - src/types/portfolio.ts
  - tests/setup.ts
  - tests/unit/assets.test.ts
  - tests/unit/content.test.ts
  - tests/unit/theme-toggle.test.tsx
findings:
  critical: 0
  warning: 5
  info: 4
  total: 9
  necessity: 0
status: issues_found
---

# Phase 01: Code Review Report

**Reviewed:** 2026-12-14T21:15:00Z
**Depth:** standard
**Files Reviewed:** 27
**Status:** issues_found

## Summary

Reviewed all 27 Phase 1 source, configuration, CI/CD, content, and test files at `standard` depth against static-export safety (`output: 'export'`), `withBasePath()` asset portability, bundle hygiene (zero `zod`/`fs` in runtime routes/components), `next-themes` hydration safety, `01-UI-SPEC.md` editorial craft rules, ASVS L1 URL/PII hygiene, CI/CD pipeline patterns, and necessity criteria.

**Verification commands run (read-only):** `npm run type-check`, `npm run lint`, `npm run format:check`, and `npm test` (3 files, 18 tests) all exited 0 in the repository root.

**Overall assessment:** No critical security vulnerabilities or broken static-export fundamentals were found—`next.config.ts` enforces `output: 'export'`, `ThemeToggle` uses `useSyncExternalStore` cleanly for `CLS = 0` hydration, `src/lib/content.ts` returns defensive copies with zero `zod`/`node:fs` imports, and `src/data/*.ts` placeholder entries satisfy Zod v4 `https://` and PII constraints. Five warnings should be fixed before shipping: incomplete `@media print` dark-mode token resets in `src/app/globals.css`, inconsistent multi-slash `basePath` normalization in `next.config.ts`, protocol-relative `//` passthrough on root builds in `withBasePath()`, and missing `timeout-minutes` plus post-deploy health checks in `.github/workflows/deploy.yml`.

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: Incomplete `@media print` token reset breaks dark-mode semantic ink contrast

**File:** `src/app/globals.css:106-116`
**Issue:** `@media print` resets `--canvas`, `--surface`, `--surface-muted`, `--ink`, `--ink-muted`, and `--border` on `:root, .dark`, but omits `--accent-fill`, `--accent-ink`, `--focus-ring`, `--verified`, `--verified-surface`, `--verified-ink`, and `--destructive`. When a user prints while `.dark` is active (especially with browser background graphics disabled by default), semantic colors remain at their `.dark` values on `#ffffff` white paper—resulting in `#bbf7d0` (`--verified-ink`, `1.18:1`), `#4ade80` (`--verified`, `1.63:1`), `#60a5fa` (`--accent-ink`, `2.54:1`), and `#f87171` (`--destructive`, `2.70:1`), all failing WCAG AA contrast and violating `01-UI-SPEC.md:197`.
**Fix:** Reset every semantic color variable inside `@media print`:

```css
@media print {
  :root,
  .dark {
    --canvas: #ffffff;
    --surface: #ffffff;
    --surface-muted: #f3f2ee;
    --ink: #18181b;
    --ink-muted: #52525b;
    --border: #e4e2dd;
    --accent-fill: #1d4ed8;
    --accent-ink: #1d4ed8;
    --focus-ring: #1d4ed8;
    --verified: #166534;
    --verified-surface: #dcfce7;
    --verified-ink: #166534;
    --destructive: #b91c1c;
  }
}
```

### WR-02: `next.config.ts` `basePath` normalization emits invalid `'/'` on multi-slash inputs

**File:** `next.config.ts:3-7`
**Issue:** `next.config.ts` checks `rawBasePath && rawBasePath !== '/'` before stripping leading and trailing slashes. If `NEXT_PUBLIC_BASE_PATH` is `'//'` or `'///'`, the guard passes and `/${rawBasePath.replace(/^\/+|\/+$/g, '')}` evaluates to `'/'` instead of `''`, diverging from `normalizeBasePath()` in `src/lib/assets.ts:1-4` and producing an invalid Next.js `basePath`.
**Fix:** Strip leading/trailing slashes before checking emptiness (or import `normalizeBasePath` from `./src/lib/assets`):

```ts
const strippedBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/^\/+|\/+$/g, '') ?? '';
const basePath = strippedBasePath ? `/${strippedBasePath}` : '';
```

### WR-03: `withBasePath()` allows protocol-relative `//host` URLs on root builds

**File:** `src/lib/assets.ts:13-22`
**Issue:** For inputs not matching `/^(https?:|mailto:|tel:|data:)/i`, `withBasePath()` computes `const normalizedAsset = trimmed.startsWith('/') ? trimmed : \`/${trimmed}\`;`. When `assetPath` starts with `//` (e.g. `'//evil.com/resume.pdf'`) and `NEXT_PUBLIC_BASE_PATH` is unset (`basePath === ''`), `withBasePath()` returns `'//evil.com/resume.pdf'`—a protocol-relative URL pointing to an external origin instead of a local `public/` asset.
**Fix:** Collapse repeated leading slashes so local paths always begin with a single `/`:

```ts
const normalizedAsset = `/${trimmed.replace(/^\/+/, '')}`;
```

### WR-04: GitHub Actions `build` and `deploy` jobs omit `timeout-minutes`

**File:** `.github/workflows/deploy.yml:20-21, 58-60`
**Issue:** Both `build` (`runs-on: ubuntu-latest`) and `deploy` (`runs-on: ubuntu-latest`) omit job-level `timeout-minutes:`. A hung dependency install, test runner, or Pages deployment step will hold the runner until the 6-hour default timeout.
**Fix:** Add job-level `timeout-minutes` to both jobs (e.g., `timeout-minutes: 15` for `build` and `timeout-minutes: 10` for `deploy`):

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 15
...
  deploy:
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 10
```

### WR-05: Deploy workflow lacks post-deploy health check

**File:** `.github/workflows/deploy.yml:58-67`
**Issue:** `.github/workflows/deploy.yml` is a production deploy workflow (`on: push` to `main`/`master`, `environment: github-pages`, `uses: actions/deploy-pages@v4`), but the `deploy` job stops immediately after `actions/deploy-pages@v4` with no post-deploy HTTP verification of `${{ steps.deployment.outputs.page_url }}`. A broken `basePath`, missing asset, or 404 on GitHub Pages would remain live undetected.
**Fix:** Add a post-deploy smoke-check step verifying `${{ steps.deployment.outputs.page_url }}` returns HTTP 200 (with brief retry/backoff for CDN propagation) and note the rollback procedure (re-running the previous successful workflow deployment or reverting the commit):

```yaml
      - name: Verify live deployment
        run: |
          curl --fail --silent --show-error --retry 5 --retry-delay 5 "${{ steps.deployment.outputs.page_url }}" > /dev/null
```

## Info

### IN-01: CI workflow does not run `npm run format:check`

**File:** `.github/workflows/deploy.yml:35-43`
**Issue:** `package.json:10` defines `format:check` (`prettier --check`), which is used in local Phase 1 verification, but `.github/workflows/deploy.yml` only runs `type-check`, `lint`, and `test`.
**Fix:** Add a `Format check` step running `npm run format:check` in the `build` job.

### IN-02: Redundant `vite-tsconfig-paths` plugin in `vitest.config.mts`

**File:** `vitest.config.mts:2, 6`
**Issue:** Running `npm test` emits a Vite/Vitest warning that `vite-tsconfig-paths` is redundant because Vite natively supports tsconfig path resolution via `resolve.tsconfigPaths: true`.
**Fix:** Replace `tsconfigPaths()` with `resolve: { tsconfigPaths: true }` in `vitest.config.mts` and remove `vite-tsconfig-paths` if unused elsewhere.

### IN-03: Minor wording and command inaccuracies in `CONTENT_GUIDE.md`

**File:** `CONTENT_GUIDE.md:21, 55`
**Issue:** Line 21 groups `email` with `githubUrl` and `linkedinUrl` as `your real https:// URLs` (whereas `email` is validated by `z.email()`). Line 55 recommends `npx tsc --noEmit` instead of `npm run type-check` (`next typegen && tsc --noEmit`), which misses route type generation on a fresh checkout before `.next/` exists.
**Fix:** Clarify that `email` should be a real email address (and `githubUrl`/`linkedinUrl` `https://` URLs), and update line 55 to `npm run type-check`.

### IN-04: Bundle hygiene test checks only `src/lib/content.ts` and `src/app/page.tsx`

**File:** `tests/unit/content.test.ts:197-210`
**Issue:** The bundle-hygiene test checks `src/lib/content.ts` for `zod`/`node:fs` and `src/app/page.tsx` only for `from ['"]zod['"]`, leaving `src/app/layout.tsx`, `src/components/**`, and `src/data/**` unchecked by automated test (manual inspection confirmed none import `zod` or `fs`).
**Fix:** Expand the test to scan all non-test runtime files under `src/app/`, `src/components/`, `src/data/`, and `src/lib/content.ts` for both `zod` and `fs`/`node:fs`.

---

_Reviewed: 2026-12-14T21:15:00Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
