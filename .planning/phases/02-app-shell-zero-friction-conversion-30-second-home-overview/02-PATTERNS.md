# Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview - Pattern Map

**Mapped:** 2026-12-15
**Files analyzed:** 13 (9 source + 4 test)
**Analogs found:** 13 / 13

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `src/components/layout/SiteNav.tsx` | component | event-driven (`usePathname`) | `src/components/ui/ThemeToggle.tsx` + `src/app/page.tsx` + `src/lib/assets.ts` | exact |
| `src/components/layout/SiteHeader.tsx` | component | static render (props) | `src/app/page.tsx` (lines 91-151) | exact |
| `src/components/layout/SiteFooter.tsx` | component | static render (props) | `src/app/page.tsx` (lines 589-637) + `src/components/landing/CopyEmailButton.tsx` | exact |
| `src/lib/labels.ts` | utility | transform / lookup | `src/app/page.tsx` (lines 36-40) + `src/components/landing/ProjectShowcase.tsx` (lines 21-25) | exact |
| `src/app/layout.tsx` (modify) | layout | static build-time (`getProfile`) | `src/app/layout.tsx` (self) + `src/app/page.tsx` (lines 83-90, 153) | exact |
| `src/app/page.tsx` (modify) | route | static build-time (`content.ts`) | `src/app/page.tsx` (self) | exact |
| `src/app/projects/page.tsx` | route | static build-time (`getAllProjects`) | `src/app/page.tsx` (lines 298-320) + `src/app/layout.tsx` (lines 27-31) | exact |
| `src/app/certificates/page.tsx` | route | static build-time (`getAllCertificates`) | `src/app/page.tsx` (lines 360-454) | exact |
| `src/app/leadership/page.tsx` | route | static build-time (`getProfile`, `getAllLeadership`) | `src/app/page.tsx` (lines 456-562) | exact |
| `tests/unit/app-shell.test.tsx` | test | unit / DOM (`jsdom`) | `tests/unit/theme-toggle.test.tsx` + `tests/unit/assets.test.ts` | exact |
| `tests/unit/home-overview.test.tsx` | test | unit / DOM (`jsdom`) | `tests/unit/landing.test.tsx` | exact |
| `tests/unit/sub-routes.test.tsx` | test | unit / DOM (`jsdom`) | `tests/unit/landing.test.tsx` | exact |
| `tests/unit/content.test.ts` (modify) | test | file-I/O (`readFileSync`) | `tests/unit/content.test.ts` (self, lines 206-219) | exact |

## Pattern Assignments

### `src/components/layout/SiteNav.tsx` (component, event-driven)

**Analogs:** `src/components/ui/ThemeToggle.tsx` (isolated `'use client'` leaf), `src/app/page.tsx` (lines 28-34, 103-116, 135-150 for desktop + mobile nav markup), `src/lib/assets.ts` (lines 1-4 for pure string normalization).

**Imports & `'use client'` isolation pattern** (`src/components/landing/CopyEmailButton.tsx` lines 1-5, `src/components/ui/ThemeToggle.tsx` lines 1-5):
```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
```

**Pure path-normalization helper pattern** (`src/lib/assets.ts` lines 1-4):
```ts
export function normalizeBasePath(raw?: string): string {
  const stripped = raw?.trim().replace(/^\/+|\/+$/g, '') ?? '';
  return stripped ? `/${stripped}` : '';
}
```
Apply the same pure exported-function pattern for `normalizePathname` and `isNavHrefActive` (stripping trailing slashes for `trailingSlash: true` while keeping `'/'` exact and matching `${href}/` prefixes for sub-routes).

**Desktop & mobile `<nav>` structure pattern** (`src/app/page.tsx` lines 103-116 and 135-150):
```tsx
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
```
```tsx
        <nav
          aria-label="Mobile section navigation"
          className="border-t border-border px-4 py-1 md:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-2 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 126-143):** Replace `<a>` with `next/link` (`Link`), point to `PRIMARY_NAV_LINKS` (`/`, `/projects`, `/certificates`, `/leadership`), upgrade mobile nav links from `text-xs` to `text-sm`, update `aria-label` to `"Primary navigation"` / `"Mobile navigation"`, and toggle `bg-surface-muted text-ink` + `aria-current={active ? 'page' : undefined}` (inactive: `text-ink-muted hover:bg-surface-muted hover:text-ink`).

---

### `src/components/layout/SiteHeader.tsx` (component, static render)

**Analog:** `src/app/page.tsx` (lines 76-80, 91-151).

**Monogram & sticky header shell pattern** (`src/app/page.tsx` lines 76-80, 91-101, 118-133):
```tsx
  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
```
```tsx
      <header className="sticky top-0 z-30 border-b border-border bg-canvas">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-surface font-mono text-xs text-ink">
              {initials}
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          {/* ... */}
          <div className="flex items-center gap-2">
            <a
              href={withBasePath(profile.resumePath)}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Download
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 123-136):** Keep `SiteHeader` as a Server Component receiving `{ profile }: { profile: ProfileData }`. Replace brand `<a href="#top">` with `<Link href="/">`, enforce 8-point spacing (`py-2`, `gap-2`, `h-8 w-8`, `px-4`), upgrade monogram `text-xs` to `text-sm`, add `aria-label="Download Resume (PDF)"` on the Resume `<a>`, and mount `<SiteNav variant="desktop" />` in the top row and `<SiteNav variant="mobile" />` below it.

---

### `src/components/layout/SiteFooter.tsx` (component, static render)

**Analogs:** `src/app/page.tsx` (lines 589-637 for conversion links + colophon) and `src/components/landing/CopyEmailButton.tsx` (embedded client island).

**Conversion actions & colophon pattern** (`src/app/page.tsx` lines 589-637):
```tsx
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={withBasePath(profile.resumePath)}
                download={profile.resumeDownloadFilename}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                <Download
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Download Resume (PDF)
              </a>
              <CopyEmailButton email={profile.email} />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-canvas px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                <Mail
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Email
              </a>
              {/* ... */}
            </div>
```
```tsx
          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p>
              {profile.name} · {profile.university}
            </p>
            <p className="font-mono">
              Static Next.js Export · WCAG 2.1 AA Editorial Tokens
            </p>
          </footer>
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 200-215):** `SiteFooter` wraps the global conversion bar (`border-t border-border bg-canvas`, inner `mx-auto max-w-5xl px-6 py-8`), uses Secondary styling (`bg-surface border border-border text-ink`) for `Download Resume (PDF)`, embeds `<CopyEmailButton email={profile.email} />`, renders Tertiary `Email directly` (`mailto:${profile.email}`), `GitHub` (`FolderGit2` + `ArrowUpRight`), and `LinkedIn` (`Briefcase` + `ArrowUpRight`), and uses `text-sm` (never `text-xs`) in the colophon row.

---

### `src/lib/labels.ts` (utility, lookup)

**Analogs:** `src/app/page.tsx` (lines 36-40) and `src/components/landing/ProjectShowcase.tsx` (lines 21-25).

**Typed `Record<UnionType, string>` map pattern** (`src/app/page.tsx` lines 36-40):
```ts
import type { CertDomain } from '@/types/portfolio';

export const CERT_DOMAIN_LABELS: Record<CertDomain, string> = {
  'software-dev': 'Software Dev',
  'qa-testing': 'QA & Testing',
  'ui-ux-cloud': 'UI/UX & Cloud',
};
```
Avoids duplicating `CERT_DOMAIN_LABELS` across `src/app/page.tsx` (2-item Certifications teaser) and `src/app/certificates/page.tsx` (6-item full grid). Keep `ProjectShowcase.tsx` untouched (`02-CONTEXT.md` D-07).

---

### `src/app/layout.tsx` (layout, static build-time)

**Analogs:** `src/app/layout.tsx` (lines 1-56) and `src/app/page.tsx` (lines 83-90, 153 for skip-link and `<main id="main-content">`).

**Fonts, `ThemeProvider`, and `.root` wrapper** (`src/app/layout.tsx` lines 33-56):
```tsx
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="root">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
```
**Skip-link & `<main>` landmark pattern** (`src/app/page.tsx` lines 84-89, 153):
```tsx
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-accent-fill focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 111-120):** Call `const profile = getProfile();`, set `.root` to `root flex min-h-screen flex-col bg-canvas text-ink`, adjust skip-link focus offset to 8-point `focus:top-4 focus:left-4`, and mount `<SiteHeader profile={profile} />`, `<main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16">{children}</main>`, and `<SiteFooter profile={profile} />`.

---

### `src/app/page.tsx` (route, static build-time)

**Analog:** `src/app/page.tsx` (lines 1-642) refactored per `02-CONTEXT.md` (D-05–D-10) and `02-UI-SPEC.md` (lines 144-199).

**Selector & data loading pattern** (`src/app/page.tsx` lines 71-75):
```tsx
export default function HomePage() {
  const profile = getProfile();
  const projects = getAllProjects();
  const certificates = getAllCertificates();
  const leadership = getAllLeadership();
```
**Phase 2 change:** Fetch `const featuredProjects = getFeaturedProjects();` for `<ProjectShowcase projects={featuredProjects} />` while keeping `const totalProjectCount = getAllProjects().length;` for the Quick-Facts strip count.

**Hero, Quick-Facts, Tech Stack, and Contact CTA patterns** (`src/app/page.tsx` lines 155-358, 564-628):
- Keep Hero status pill + location, Display `h1`, headline, tagline, 4-action CTA bar (add `<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />` to `GitHub` and `LinkedIn`), and 4-column `<dl aria-label="Recruiter quick facts">`.
- Remove `<div id="top">`, skip-link, `<header>`, `<main>`, and `<footer>` (all moved to `src/app/layout.tsx`).
- Tighten all typography to `02-UI-SPEC.md`'s 4-size ceiling (`text-sm`, `text-base`, `text-2xl`, Display `h1`): replace `text-xs` -> `text-sm`, `text-lg`/`text-xl` -> `text-base`, `sm:text-3xl` -> `text-2xl`, remove `tracking-wider uppercase` from Quick-Facts `<dt>` labels, and remove nested bordered boxes inside Work Experience highlights (`divide-y` or clean list rows with `CheckCircle2`).
- Add `next/link` section links paired with `<ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`:
  - Featured Projects header -> `/projects` (`View all projects`)
  - Work Experience header -> `/leadership` (`Full experience & leadership`)
  - 2-item Certifications teaser (`certificates.slice(0, 2)`) -> `/certificates` (`View all {certificates.length} certifications`)
  - 2-item USM Leadership teaser (`leadership.slice(0, 2)`) -> `/leadership` (`View all {leadership.length} leadership roles`)

---

### `src/app/projects/page.tsx` (route, static build-time)

**Analogs:** `src/app/page.tsx` (lines 17, 23, 298-320) and `src/app/layout.tsx` (lines 27-31 for `Metadata`).

**Metadata & `ProjectShowcase` mounting pattern** (`src/app/layout.tsx` lines 27-31, `src/app/page.tsx` lines 317-319):
```tsx
export const metadata: Metadata = {
  title: 'Haris Zakuwan | USM Software Engineering Intern Portfolio',
  description:
    'Software Engineering undergraduate at Universiti Sains Malaysia (USM) targeting Software Development, QA & Testing, and UI/UX internships (15 Feb – 1 Aug 2027).',
};
```
```tsx
          <div className="mt-8">
            <ProjectShowcase projects={projects} />
          </div>
```
Pass `getAllProjects()` to `<ProjectShowcase projects={projects} />` under a Display `h1` header band (`pt-12 pb-8 sm:pt-16` / `border-b border-border pb-8`, zero eyebrow kickers).

---

### `src/app/certificates/page.tsx` (route, static build-time)

**Analog:** `src/app/page.tsx` (lines 360-454 — Verified Credentials section).

**2-column certificate grid & optional metadata pattern** (`src/app/page.tsx` lines 383-453):
```tsx
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-md border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-border bg-surface-muted px-2 py-0.5 text-xs font-semibold text-ink-muted">
                      {CERT_DOMAIN_LABELS[cert.domain]}
                    </span>
                    {cert.issuedDate ? (
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        Issued {cert.issuedDate}
                      </span>
                    ) : null}
                  </div>
                  {/* title, issuer, optional credentialId, skills */}
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <p className="font-mono text-xs text-ink-muted">
                      Listed on PDF resume
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 224-228):** Import `CERT_DOMAIN_LABELS` from `@/lib/labels` (or shared module), start with Display `h1` + lead + count badge (`{certificates.length} Completed Certifications`), and align card typography (`text-base` title, `text-sm` domain/issuer/skills/fallback, `py-1` pills) to the 4-size ceiling.

---

### `src/app/leadership/page.tsx` (route, static build-time)

**Analog:** `src/app/page.tsx` (lines 456-562 — Work Experience & Campus Leadership section).

**Work experience & leadership cards pattern** (`src/app/page.tsx` lines 469-561):
```tsx
          {profile.experience?.length ? (
            <div className="mt-8 space-y-5">
              {profile.experience.map((job) => (
                <article
                  key={`${job.organization}-${job.timeframe}`}
                  className="rounded-md border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg leading-[1.3] font-semibold text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                        <Briefcase
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {job.organization}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {job.timeframe}
                    </span>
                  </div>
                  {/* highlights */}
                </article>
              ))}
            </div>
          ) : null}
```
**Phase 2 delta from `02-UI-SPEC.md` (lines 229-233):** Separate into Section 1 (`h2` `Work Experience` rendering `profile.experience`) and Section 2 (`h2` `USM Campus Leadership` rendering `getAllLeadership()` including `item.responsibilities` alongside `item.summary` and `item.impactMetrics`), using `text-base` card titles, `text-sm` timeframes, `max-w-[70ch]` prose, and 8-point spacing (`space-y-6`, `mt-6`, `p-6`).

---

### `tests/unit/app-shell.test.tsx` (test, unit / DOM)

**Analogs:** `tests/unit/theme-toggle.test.tsx` (lines 8-19 for `vi.mock` before component import) and `tests/unit/assets.test.ts` (lines 4-23 for pure string-helper unit tests).

**Module mock + RTL assertion pattern** (`tests/unit/theme-toggle.test.tsx` lines 8-18):
```tsx
const mockSetTheme = vi.fn();
let mockResolvedTheme: string | undefined = 'light';

vi.mock('next-themes', () => ({
  useTheme: () => ({
    resolvedTheme: mockResolvedTheme,
    setTheme: mockSetTheme,
  }),
}));

import { ThemeToggle } from '@/components/ui/ThemeToggle';
```
Use the same hoisted `vi.mock('next/navigation', () => ({ usePathname: () => mockPathname }))` + `vi.mock('next-themes', ...)` pattern before importing `SiteHeader` / `SiteNav` / `SiteFooter`, and combine `vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship')` from `tests/unit/assets.test.ts` lines 36-40 to verify `withBasePath` on Resume anchors in `SiteHeader` and `SiteFooter`.

---

### `tests/unit/home-overview.test.tsx` & `tests/unit/sub-routes.test.tsx` (test, unit / DOM)

**Analog:** `tests/unit/landing.test.tsx` (lines 1-82).

**Data-backed component render & semantic role query pattern** (`tests/unit/landing.test.tsx` lines 1-20, 75-81):
```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { getAllProjects } from '@/lib/content';
```
```tsx
  it('renders available external links without emitting blank or placeholder hrefs', () => {
    render(<ProjectShowcase projects={projects} />);
    const allLinks = screen.getAllByRole('link');
    for (const link of allLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });
```
Follow this exact pattern to render Server Component pages (`HomePage`, `ProjectsPage`, `CertificatesPage`, `LeadershipPage`) synchronously in `jsdom`, assert landmarks (`queryByRole('banner')` / `queryByRole('main')` / `queryByRole('contentinfo')` absent inside `HomePage` itself), verify `role="progressbar"` absence on Tech Stack, verify 2-item teaser slices + `/projects` / `/certificates` / `/leadership` `href` attributes, and verify external links carry `target="_blank"` + `rel="noopener noreferrer"`.

---

### `tests/unit/content.test.ts` (test, file-I/O)

**Analog:** `tests/unit/content.test.ts` (lines 206-219).

**Bundle hygiene static-source assertion** (`tests/unit/content.test.ts` lines 206-219):
```ts
  it('keeps zod and node:fs out of src/lib/content.ts and src/app/page.tsx', () => {
    const contentSource = readFileSync(
      resolve(process.cwd(), 'src/lib/content.ts'),
      'utf8',
    );
    const pageSource = readFileSync(
      resolve(process.cwd(), 'src/app/page.tsx'),
      'utf8',
    );

    expect(contentSource).not.toMatch(/from ['"]zod['"]/);
    expect(contentSource).not.toMatch(/node:fs|from ['"]fs['"]/);
    expect(pageSource).not.toMatch(/from ['"]zod['"]/);
  });
```
Extend this check array to include `src/app/layout.tsx`, `src/app/projects/page.tsx`, `src/app/certificates/page.tsx`, `src/app/leadership/page.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteNav.tsx`, and `src/components/layout/SiteFooter.tsx`.

## Shared Patterns

### Static Export Asset & Route Linking
**Sources:** `src/lib/assets.ts` (lines 6-23), `src/app/page.tsx` (lines 119-123)
**Apply to:** `SiteHeader.tsx`, `SiteFooter.tsx`, `src/app/page.tsx`
- Internal App Router pages (`/`, `/projects`, `/certificates`, `/leadership`): always use `next/link` (`Link`), never raw `<a href="/...">`.
- Static `public/` PDF resume (`profile.resumePath`): always use `<a href={withBasePath(profile.resumePath)} download={profile.resumeDownloadFilename}>`.

### External Link Security (`rel="noopener noreferrer"`)
**Source:** `src/app/page.tsx` (lines 208-234, 430-444)
**Apply to:** `SiteFooter.tsx`, `src/app/page.tsx`, `src/app/certificates/page.tsx`
- Every external link (`GitHub`, `LinkedIn`, `Verify Credential`) uses `target="_blank" rel="noopener noreferrer"` and pairs text with `<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />`.

### Accessible Hit Targets, Focus Ring & 4-Size Editorial Typography
**Sources:** `src/components/ui/ThemeToggle.tsx` (lines 23, 38), `src/components/landing/CopyEmailButton.tsx` (line 49), `02-UI-SPEC.md` (lines 59-72)
**Apply to:** All new/modified components and pages in `src/components/layout/` and `src/app/`
- Interactive controls: `min-h-11` (`44px`, plus `min-w-11` for icon-only buttons) + `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink`.
- Font sizes: strictly `text-sm`, `text-base`, `text-2xl`, and Display `h1` (`clamp(2rem, 1.5rem + 2.5vw, 2.75rem)`). Never `text-xs`, `text-lg`, `text-xl`, `sm:text-3xl`, `font-bold`, or `font-semibold` on `font-mono`.
- Zero eyebrow kickers, zero section numbers, zero `backdrop-blur`, zero raw Unicode arrows (`→`, `↗`), zero nested bordered boxes inside teasers or work experience cards.

### Static Bundle Hygiene (No `zod` or `node:fs` in App/Layout Modules)
**Source:** `tests/unit/content.test.ts` (lines 206-219)
**Apply to:** All `src/app/**/page.tsx`, `src/app/layout.tsx`, `src/components/layout/*.tsx`
- Import portfolio data strictly from `@/lib/content` and types from `@/types/portfolio`. Never import `@/lib/schemas`, `zod`, or `node:fs`.

## No Analog Found

None — all 13 Phase 2 source and test files have direct tracked analogs in the Phase 1 codebase.

## Metadata

**Analog search scope:** `src/` (`app/`, `components/`, `lib/`, `data/`, `types/`) and `tests/` (`unit/`)
**Files scanned:** 12 tracked source/test files read in full or partial; git index verified via `git ls-files`
**Pattern extraction date:** 2026-12-15
