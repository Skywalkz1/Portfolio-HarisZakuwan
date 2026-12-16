---
phase: "02"
reviewed: 2026-12-15T12:26:22Z
depth: standard
files_reviewed: 13
files_reviewed_list:
  - src/components/layout/SiteNav.tsx
  - src/components/layout/SiteHeader.tsx
  - src/components/layout/SiteFooter.tsx
  - src/app/layout.tsx
  - src/lib/labels.ts
  - src/app/page.tsx
  - src/app/projects/page.tsx
  - src/app/certificates/page.tsx
  - src/app/leadership/page.tsx
  - tests/unit/app-shell.test.tsx
  - tests/unit/home-overview.test.tsx
  - tests/unit/sub-routes.test.tsx
  - tests/unit/content.test.ts
findings:
  critical: 0
  warning: 5
  info: 3
  total: 8
status: issues_found
---

# Phase 02: Code Review Report

**Reviewed:** 2026-12-15T12:26:22Z
**Depth:** standard
**Files Reviewed:** 13
**Status:** issues_found

## Narrative Findings (AI reviewer)

## Summary

Reviewed all 13 Phase 02 source and unit-test files (`SiteNav`, `SiteHeader`, `SiteFooter`, `RootLayout`, `labels.ts`, `HomePage`, `/projects`, `/certificates`, `/leadership`, and unit suites) against `GEMINI.md`, `AGENTS.md`, `02-CONTEXT.md`, and `02-UI-SPEC.md`.

All 9 Phase 02 runtime modules comply with the static-export constraints (`zod` and `node:fs` absent from runtime bundles, `next/link` for internal routes, `withBasePath()` + `download` on all 4 resume links, `rel="noopener noreferrer"` on all external links), the 4-size typography ceiling (`text-sm`, `text-base`, `text-2xl`, Display `h1`), zero `font-bold`, zero `font-semibold` on `font-mono`, zero `backdrop-blur`, zero raw Unicode arrows, and zero nested cards inside Home teasers/experience. Verification commands (`npm run lint`, `npm run type-check`, `npm run format:check`, `npm test` with 39/39 passing, and `npm run build`) all passed prior to report generation.

Note on necessity assessment: `C:/Users/USER/.gemini/antigravity/gsd-core/references/necessity-review.md` could not be read due to a system file-access boundary restriction, so `necessity:` counts and `necessity` classifications are omitted from this report.

No critical/security issues were found, though 5 warnings (duplicated Work Experience JSX, misleading `cgpa` fallback, two WCAG accessibility issues on `SiteHeader` and `CertificatesPage`, and a vacuous test loop in `sub-routes.test.tsx`) and 3 informational notes should be addressed.

## Warnings

### WR-01: Duplicated Work Experience card markup across `/` and `/leadership`

**File:** `src/app/page.tsx:307-351`, `src/app/leadership/page.tsx:46-90`
**Issue:** The 45-line Work Experience `<article>` block (role heading, `Briefcase` + organization, monospace timeframe, and `divide-y` highlights list with `CheckCircle2` icons) is duplicated nearly verbatim between `HomePage` and `LeadershipPage`. This violates DRY / `/ponytail` single-source discipline and risks layout or field drift between `/` and `/leadership` as experience data evolves.
**Fix:** Extract a shared Server Component (e.g., `src/components/shared/WorkExperienceList.tsx`) accepting `experience: WorkExperienceItem[]` and render it from both `src/app/page.tsx` and `src/app/leadership/page.tsx`:

```tsx
// src/components/shared/WorkExperienceList.tsx
import { Briefcase, CheckCircle2 } from 'lucide-react';
import type { WorkExperienceItem } from '@/types/portfolio';

export function WorkExperienceList({
  experience,
}: {
  experience: WorkExperienceItem[];
}) {
  return (
    <div className="mt-6 space-y-6">
      {experience.map((job) => (
        <article
          key={`${job.organization}-${job.timeframe}`}
          className="rounded-md border border-border bg-surface p-6"
        >
          {/* header + highlights list */}
        </article>
      ))}
    </div>
  );
}
```

### WR-02: Optional `cgpa` fallback renders `expectedGraduation` under "Academic Standing"

**File:** `src/app/page.tsx:194-196`
**Issue:** Cell 3 of the Recruiter Quick-Facts strip renders `{profile.cgpa || profile.expectedGraduation}` under the `<dt>Academic Standing</dt>` label. Because `profile.cgpa` is optional in `ProfileData` and `profileSchema`, omitting `cgpa` causes `"2028"` to appear under "Academic Standing" right beside Cell 2 (`Expected 2028`), contradicting `02-UI-SPEC.md` ("omitted cleanly if absent").
**Fix:** Conditionally render the `cgpa` `<dd>` only when `profile.cgpa` is truthy, and promote the counts `<dd>` margin when `cgpa` is omitted:

```tsx
<div className="bg-surface p-4">
  <dt className="text-sm font-semibold text-ink-muted">
    Academic Standing
  </dt>
  {profile.cgpa ? (
    <dd className="mt-2 font-mono text-sm leading-[1.4] text-ink tabular-nums">
      {profile.cgpa}
    </dd>
  ) : null}
  <dd
    className={
      profile.cgpa
        ? 'mt-1 font-mono text-sm text-ink-muted tabular-nums'
        : 'mt-2 font-mono text-sm text-ink-muted tabular-nums'
    }
  >
    {totalProjectCount} projects · {certificates.length} certs ·{' '}
    {leadership.length} roles
  </dd>
</div>
```

### WR-03: Brand link accessible name degrades to `"HZ"` on mobile and concatenates on desktop

**File:** `src/components/layout/SiteHeader.tsx:18-26`
**Issue:** Inside the home `<Link href="/">`, the `HZ` monogram badge is exposed to assistive technology while `{profile.name}` uses `hidden sm:inline` (`display: none` below `640px`). On mobile viewports, screen readers announce the brand link solely as `"HZ"`; on `sm:` and wider, the two adjacent spans concatenate without whitespace (`"HZHaris Zakuwan Bin Sa-udi"`).
**Fix:** Hide the decorative monogram from assistive technology and keep the candidate name available to screen readers at all breakpoints:

```tsx
<Link
  href="/"
  className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
>
  <span
    aria-hidden="true"
    className="inline-flex h-8 w-8 items-center justify-center rounded border border-border bg-surface font-mono text-sm text-ink"
  >
    {initials}
  </span>
  <span className="sr-only sm:not-sr-only">{profile.name}</span>
</Link>
```

### WR-04: `aria-label` on certificate verification link breaks WCAG 2.5.3 Label in Name

**File:** `src/app/certificates/page.tsx:87-94`
**Issue:** The verification anchor has visible text `Verify Credential` while setting `aria-label={`Verify ${cert.title} credential`}`. Inserting `cert.title` between `"Verify"` and `"credential"` means the visible label `"Verify Credential"` is not a contiguous substring of the accessible name, breaking WCAG 2.1 SC 2.5.3 (Label in Name) for voice-control users.
**Fix:** Keep `"Verify Credential"` as a contiguous prefix of the accessible name by removing `aria-label` and appending an `sr-only` context span (or using `aria-label={`Verify Credential for ${cert.title}`}`):

```tsx
<a
  href={cert.verifyUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-accent-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
>
  <span>Verify Credential</span>
  <span className="sr-only"> for {cert.title}</span>
  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
</a>
```

### WR-05: Vacuous link-assertion loop in `sub-routes.test.tsx` runs zero iterations

**File:** `tests/unit/sub-routes.test.tsx:58-62`
**Issue:** In the unmocked `CertificatesPage` test, `for (const link of screen.queryAllByRole('link'))` asserts `href !== '#'`, `target="_blank"`, and `rel="noopener noreferrer"`. Because none of the 6 certificates in `src/data/certificates.ts` define `verifyUrl`, `screen.queryAllByRole('link')` returns `[]` and the loop executes 0 times—giving false coverage confidence and breaking if Phase 4 adds local PDF or internal links without `target="_blank"`.
**Fix:** Explicitly assert the expected link count for the current dataset (`expect(screen.queryAllByRole('link')).toHaveLength(certificates.filter((c) => Boolean(c.verifyUrl)).length)`) and rely on the dedicated mocked `verifyUrl` test (lines 69-94) to verify external link attributes.

## Info

### IN-01: `initials` derivation does not trim leading whitespace

**File:** `src/components/layout/SiteHeader.tsx:9-13`
**Issue:** `profile.name.split(/\s+/)` produces an empty first token if `profile.name` ever begins with whitespace, yielding a single-letter monogram.
**Fix:** Call `profile.name.trim().split(/\s+/)` before `.slice(0, 2)`.

### IN-02: Hardcoded plural nouns for dynamic collection counts

**File:** `src/app/page.tsx:198-199,369,396,413,438`, `src/app/certificates/page.tsx:34`
**Issue:** Strings such as `{certificates.length} Completed Certifications`, `View all {certificates.length} certifications`, and `{leadership.length} roles` assume plural counts (`> 1`). With the current dataset (4 projects, 6 certs, 4 roles) this renders accurately, though a 1-item collection would produce `1 certifications` / `1 roles`.
**Fix:** Add a simple ternary (`=== 1 ? 'role' : 'roles'`) if collection sizes may shrink to 1.

### IN-03: Reused Phase 1 `ProjectShowcase` still carries `text-xs` and `text-xl`

**File:** `src/app/page.tsx:241`, `src/app/projects/page.tsx:34`, `src/components/landing/ProjectShowcase.tsx:84,133,139,144,165,183,281,285,322,464`
**Issue:** Per `02-CONTEXT.md` D-07, `ProjectShowcase` was intentionally reused untouched from Phase 1. All Phase 2-authored files obey the 4-size ceiling (`text-sm`, `text-base`, `text-2xl`, Display `h1`), but `/` and `/projects` still render `text-xs` and `text-xl` inside `ProjectShowcase` until Phase 3 updates it.
**Fix:** Track reconciling `ProjectShowcase.tsx` typography tokens (`text-xs` -> `text-sm`, `text-xl` -> `text-base`) during Phase 3 (`/projects` enhancements).

---

_Reviewed: 2026-12-15T12:26:22Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
