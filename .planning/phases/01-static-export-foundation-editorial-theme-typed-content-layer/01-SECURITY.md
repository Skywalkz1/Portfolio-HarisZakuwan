---
phase: "01"
slug: "static-export-foundation-editorial-theme-typed-content-layer"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
block_on: high
verdict: SECURED
created: "2026-12-15"
---

# Phase 01 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| Build-time env (`NEXT_PUBLIC_BASE_PATH`) -> `next.config.ts` & `withBasePath()` | Untrimmed, multi-slash, or protocol-relative strings enter static URL prefix construction | Build configuration strings / public asset paths |
| Public npm registry -> `package.json` & `package-lock.json` | Third-party packages and install lifecycle scripts during workspace bootstrap and CI (`npm ci`) | Package tarballs & dependency metadata |
| Static build output (`out/`) & GitHub Actions runner -> GitHub Pages / Vercel CDN | Zero-server static HTML/JS/CSS and `public/` assets deployed publicly | Public portfolio markup, scripts, fonts, and resume PDF |
| Browser `localStorage` / `prefers-color-scheme` -> `next-themes` pre-paint script & `ThemeToggle` | Client-side theme preference read before React hydration | Non-sensitive theme preference (`light` / `dark` / `system`) |
| Authored data modules (`src/data/*.ts`) -> Static HTML / `<a href>` / `CopyEmailButton` | External URLs, email address, and `public/` asset paths flow into rendered links and downloads | Candidate profile, projects, certifications, leadership records |
| Public git repository & `public/resume/*.pdf` -> Public internet | Source repository and deployed static bundle are publicly readable | Candidate identity, academic details, resume PDF |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-01-01 | Tampering | `src/lib/assets.ts` (`normalizeBasePath`, `withBasePath`) & `next.config.ts` | medium | mitigate | `normalizeBasePath()` (`src/lib/assets.ts:1-4`) and `next.config.ts:3-5` identically strip leading/trailing slashes and collapse empty/slash-only values to `''`. `withBasePath()` (`src/lib/assets.ts:6-23`) collapses repeated leading slashes (`/${trimmed.replace(/^\/+/, '')}`) blocking `//host` protocol-relative external-origin leaks, prevents double-prefixing, and passes `https:`, `http:`, `mailto:`, `tel:`, `data:` unchanged. Verified by 5/5 tests in `tests/unit/assets.test.ts` (incl. `//evil.com/resume.pdf` -> `/evil.com/resume.pdf`). | closed |
| T-01-02 | Denial of Service | GitHub Pages static serving (`.github/workflows/deploy.yml`, `public/.nojekyll`, `tests/unit/assets.test.ts`) | medium | mitigate | `.github/workflows/deploy.yml` enforces least-privilege `permissions` (`contents: read`, `pages: write`, `id-token: write`), `concurrency` (`group: pages`, `cancel-in-progress: false`), job `timeout-minutes` (`15` build / `10` deploy), `npm ci` + `type-check` + `lint` + `test` gates, omits `static_site_generator: next` on `actions/configure-pages@v5`, injects `NEXT_PUBLIC_BASE_PATH: ${{ steps.pages.outputs.base_path }}`, and runs a post-deploy `curl --fail --retry 5` health check (`deploy.yml:70-71`). `public/.nojekyll` copies to `out/.nojekyll`. | closed |
| T-01-03 | Tampering | `src/components/layout/ThemeProvider.tsx`, `src/components/ui/ThemeToggle.tsx`, `src/app/layout.tsx` | medium | mitigate | Uses `next-themes@^0.4.6` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`) with `suppressHydrationWarning` strictly on `<html>` (`src/app/layout.tsx:39-52`) and `React.useSyncExternalStore` mount guard in `src/components/ui/ThemeToggle.tsx:9-28` (`44px x 44px` disabled SSR placeholder, binary Light/Dark toggle). Zero custom inline `<script>`, `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `new Function` in `src/`. Verified by `tests/unit/theme-toggle.test.tsx` (4/4 pass). | closed |
| T-01-04 | Information Disclosure | `src/app/globals.css`, `src/app/page.tsx` | low | accept | Verified WCAG 2.1 AA Light/Dark token contrast pairs, `2px` `:focus-visible` outline, `prefers-reduced-motion: reduce` `0.01ms` collapse, and complete 13-token `@media print` light-canvas reset (`src/app/globals.css:4-123`). Confirmed in `tests/unit/theme-toggle.test.tsx:76-92` and `01-UAT.md` Test 1; automated `@axe-core/playwright` audit tracked for Phase 5 (`QUAL-02`). See `RISK-01-01`. | closed |
| T-01-05 | Tampering | `src/lib/schemas.ts`, `src/data/*.ts`, `src/app/page.tsx`, `src/components/landing/*` | high | mitigate | `src/lib/schemas.ts:3,45-47,81-85,111` enforces `z.url({ protocol: /^https$/ })` on all social/project/certificate URLs and `z.email()` on `profile.email`. `tests/unit/content.test.ts:84-105` verifies rejection of `javascript:`, `http://`, `#`, and malformed emails alongside full live `portfolioBundleSchema` validation; `tests/unit/landing.test.tsx:75-81` verifies rendered project links match `^https:\/\/`. Zero `dangerouslySetInnerHTML`/`javascript:`/`eval` in `src/`. Client bundle hygiene verified: `zod` is imported only in dev/test-only `src/lib/schemas.ts`, absent from `src/lib/content.ts`, `src/app/page.tsx`, and all 9 compiled JS files in `out/_next/static/chunks/` (0 matches for `zod` or `node:fs`). | closed |
| T-01-06 | Information Disclosure | `src/data/profile.ts`, `src/data/*.ts`, `public/resume/resume-haris-zakuwan.pdf`, `CONTENT_GUIDE.md` | high | mitigate | All `src/data/*.ts` modules omit IC/MyKad numbers, USM matrix numbers, street addresses, and personal phone numbers (`location: 'Penang, Malaysia'` in `src/data/profile.ts:8`), enforced by `tests/unit/content.test.ts:107-119` regex assertions and documented in `CONTENT_GUIDE.md:42-49`. Candidate-supplied `public/resume/resume-haris-zakuwan.pdf` contact exposure is explicitly user-acknowledged and accepted for later update (`RISK-01-02`); `ResumeInternship_HarisZakuwan.md` remains untracked and excluded from `out/`. | closed |
| T-01-07 | Elevation of Privilege | `src/lib/schemas.ts`, `public/resume/resume-haris-zakuwan.pdf`, `src/app/page.tsx`, `src/components/landing/ProjectShowcase.tsx` | medium | mitigate | `publicAssetPathSchema` (`src/lib/schemas.ts:5-10`) enforces strictly lowercase kebab-case `public/` paths (`/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/`) and `resumeDownloadFilename` enforces `/^[A-Za-z0-9_-]+\.pdf$/`. `tests/unit/content.test.ts:122-153` enforces disk existence and valid PDF structure (`>500B`, `%PDF-1.`..`%%EOF`). Every `target="_blank"` anchor across `src/app/page.tsx` (lines 210, 224, 433, 616) and `src/components/landing/ProjectShowcase.tsx` (lines 210, 226, 242, 419, 434, 449) pairs with `rel="noopener noreferrer"` (10/10 verified). | closed |
| T-01-SC | Tampering | npm installs (`package.json`, `package-lock.json`, `.github/workflows/deploy.yml`) | high | mitigate | Core packages spot-checked clean via `npm view <pkg> scripts.postinstall` (`[]`) prior to locking `package-lock.json` (`01-01-SUMMARY.md:127,140`, 0 vulnerabilities); no new packages added in Plans 02–04; `zod` scoped strictly to `devDependencies`; CI enforces lockfile integrity with `npm ci` (`.github/workflows/deploy.yml:34`). | closed |

*Status: open · closed · open — below high threshold (non-blocking)*
*Severity: critical > high > medium > low — only open threats at or above workflow.security_block_on (`high`) count toward `threats_open`*
*Disposition: mitigate (implementation required) · accept (documented risk) · transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| RISK-01-01 | T-01-04 | Light/Dark editorial color pairs (`src/app/globals.css`) are verified by contrast calculation, unit CSS contract assertions, and manual UAT (`01-UAT.md` Test 1); automated browser `@axe-core/playwright` contrast & focus-ring enforcement is scheduled in Phase 5 (`QUAL-02`). | Plan 01-03 / Haris Zakuwan | 2026-12-15 |
| RISK-01-02 | T-01-06 | Candidate intentionally replaced placeholder `usm-swe-intern-resume.pdf` with real `public/resume/resume-haris-zakuwan.pdf` (`01-VERIFICATION.md` override & `01-UAT.md` Test 3), which currently includes candidate mobile phone and academic advisor contact details. Candidate explicitly acknowledged this public-deployment advisory and will update/redact the PDF later. All `src/data/*.ts` modules remain strictly free of phone/IC/matrix PII, and `ResumeInternship_HarisZakuwan.md` is intentionally kept untracked and excluded from `out/` (advisory: keep out of git or add to `.gitignore` before pushing). | Haris Zakuwan (`01-UAT.md` Test 3) | 2026-12-15 |

*Accepted risks do not resurface in future audit runs.*

---

## Unregistered Threat Flags / Advisories

- **None from `SUMMARY.md`** (no `## Threat Flags` entries were raised in `01-01..01-04-SUMMARY.md`).
- **Post-plan landing surface reviewed (informational):** `src/components/landing/CopyEmailButton.tsx` (clipboard write with `try/catch` fallback and timeout cleanup) and `src/components/landing/ProjectShowcase.tsx` (`@base-ui/react/dialog`, client filter, 6/6 external links with `rel="noopener noreferrer"`) were audited alongside `src/app/page.tsx` with zero open security gaps.
- **Untracked source file hygiene (informational):** `ResumeInternship_HarisZakuwan.md` in the workspace root is untracked and not copied into `out/`. Do not stage or commit it when pushing to a public repository.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-15 | 8 | 8 | 0 | gsd-security-auditor |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-15
