---
phase: "02"
slug: "app-shell-zero-friction-conversion-30-second-home-overview"
status: secured
threats_open: 0
asvs_level: 1
block_on: high
verdict: SECURED
audited_at: "2026-12-15"
---

# Phase 02 — Security Audit (`02-SECURITY.md`)

**Verdict:** `SECURED` (`8/8` threats closed: 7 mitigated in code, 1 low-severity accepted risk `RISK-02-01` below `block_on: high`)
**ASVS Level:** 1 (`security_block_on: high`)

## Threat Verification

| Threat ID | Category | Severity | Disposition | Evidence |
|-----------|----------|----------|-------------|----------|
| T-02-01 | Elevation of Privilege | medium | mitigate | `src/components/layout/SiteFooter.tsx:48-52` (GitHub) and `src/components/layout/SiteFooter.tsx:67-71` (LinkedIn) — all `target="_blank"` anchors pair with `rel="noopener noreferrer"`. |
| T-02-02 | Tampering | medium | mitigate | `src/components/layout/SiteHeader.tsx:5,32` and `SiteFooter.tsx:9,29` resolve `profile.resumePath` strictly via `withBasePath()` (`src/lib/assets.ts:6-23`); `SiteHeader.tsx:2,18` and `SiteNav.tsx:3,7-12,40-42` use `next/link` for all internal routes (`/`, `/projects`, `/certificates`, `/leadership`); 0 `dangerouslySetInnerHTML` matches across `src/`. |
| T-02-03 | Information Disclosure | low | accept | Code preconditions verified: `src/app/layout.tsx:6,41`, `SiteHeader.tsx`, `SiteNav.tsx`, `SiteFooter.tsx`, and `ThemeProvider.tsx` read only public non-PII fields from `getProfile()` (`src/data/profile.ts`) with zero `zod` or `node:fs` imports (`tests/unit/content.test.ts:107-119,206-225`). Tracked as `RISK-02-01`. |
| T-02-04 | Elevation of Privilege | medium | mitigate | `src/app/page.tsx:120-124` (Hero GitHub), `139-143` (Hero LinkedIn), and `503-507` (Contact CTA LinkedIn) — all 3 `target="_blank"` anchors include `rel="noopener noreferrer"`. |
| T-02-05 | Tampering | medium | mitigate | `src/app/page.tsx:18,106,477` resolves both Resume CTAs via `withBasePath(profile.resumePath)`; `src/app/page.tsx:15,230,297,395,437` routes `/projects`, `/leadership`, `/certificates` strictly via `next/link`; `src/app/page.tsx` and `src/lib/labels.ts` import neither `zod` nor `node:fs`; 0 `dangerouslySetInnerHTML` matches in `src/`. |
| T-02-06 | Elevation of Privilege | medium | mitigate | `src/app/certificates/page.tsx:86-105` conditionally renders `<a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">` when present and plain `<p>Listed on PDF resume</p>` when absent; 0 `href="#"` matches across `src/`. |
| T-02-07 | Information Disclosure | medium | mitigate | `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx` contain zero `zod`/`node:fs` imports; `tests/unit/content.test.ts:206-225` enforces absence across all 10 runtime content/label/layout/shell/route modules; repo-wide search in `src/` finds `zod` only in `src/lib/schemas.ts:1` and 0 `node:fs`/`fs` matches. |
| T-02-SC | Tampering | high | mitigate | `git diff --stat 7bbefdfa1e8f21ae4cc1b760034fe331361b7148..HEAD -- package.json package-lock.json` is empty (zero new packages installed in Phase 2); `package.json:41` keeps `zod` in `devDependencies`. |

## Accepted Risks Log

| Risk ID | Threat ID | Rationale | Source | Date |
|---------|-----------|-----------|--------|------|
| RISK-02-01 | T-02-03 | Layout and App Shell components read only public non-PII candidate fields from `getProfile()` without importing `zod` or `node:fs`; inherits Phase 1 PII/PDF risk posture (`RISK-01-02`). | Plan 02-01 | 2026-12-15 |

## Unregistered Flags

None — `02-01-SUMMARY.md`, `02-02-SUMMARY.md`, and `02-03-SUMMARY.md` contain no `## Threat Flags` entries. All `target="_blank"` links across `src/` remain paired with `rel="noopener noreferrer"`, and `npm test` passed 7/7 files (39/39 tests).
