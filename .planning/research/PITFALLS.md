# Pitfalls Research

**Domain:** Next.js App Router (`output: 'export'`) Multi-Role SWE Internship Portfolio (Software Dev / QA & Testing / UI-UX)
**Researched:** 2026-12-14
**Confidence:** HIGH (verified against Next.js static export documentation, React hydration/a11y standards, and recruiter UX research)

---

## Critical Pitfalls

### Pitfall 1: Next.js `output: 'export'` Server-Runtime Traps Failing Build or Production

**What goes wrong:**
Developers configure `output: 'export'` late—or assume standard Next.js App Router features work statically—and hit hard build failures or broken pages during `next build`:
1. `<Image />` throws a build error because Next.js's default Image Optimization API requires a Node.js server.
2. Dynamic routes (`/projects/[slug]`) fail the build with `Page "/projects/[slug]" is missing "generateStaticParams()"`.
3. Client filter components using `useSearchParams()` (e.g., `?role=qa` or `?tech=playwright`) fail `next build` with `useSearchParams() should be wrapped in a suspense boundary`.
4. Accidental use of `cookies()`, `headers()`, `middleware.ts`, `redirect()`/`rewrites()` in `next.config`, or dynamic Route Handlers fails static export.

**Why it happens:**
`next dev` runs a local Node.js server that masks static-export incompatibilities. Developers build the whole app in `next dev`, use `useSearchParams()` or default `<Image>` seamlessly, and only discover incompatibilities when running `next build` for GitHub Pages.

**How to avoid:**
- **Configure `output: 'export'` on Day 1** in `next.config.ts` and add a CI/local verification script (`npm run build`) from the first milestone.
- **Image config:** Set `images: { unoptimized: true }` in `next.config.ts` (since static exports on GitHub Pages have no image server), and enforce pre-optimized WebP/AVIF assets with explicit `width`/`height` to prevent CLS.
- **Dynamic route generation:** Export `generateStaticParams()` in `app/projects/[slug]/page.tsx` reading directly from the typed local data source, and export `export const dynamicParams = false` so unknown slugs cleanly resolve to the static `404.html`.
- **Suspense boundary around `useSearchParams()`:** Isolate any URL query-param reading (like role/skill filters) into a dedicated Client Component wrapped in `<Suspense fallback={...}>` inside the page.

**Warning signs:**
- `npm run dev` works, but `npm run build` has never been executed.
- Dynamic route pages exist without `generateStaticParams`.
- Filter state reads `useSearchParams()` directly inside a top-level page or layout without `<Suspense>`.

**Phase to address:**
Phase 1 (Project Foundation & Static-Export Pipeline) and Phase 3/4 (Filtering & `/projects/[slug]` routes).

---

### Pitfall 2: GitHub Pages Subpath (`basePath`), `.nojekyll`, and Windows Case-Sensitivity 404s

**What goes wrong:**
The site works on `localhost:3000` and even on a Vercel root domain, but breaks catastrophically when deployed to GitHub Pages at `https://<username>.github.io/<repo>/`:
- Every CSS and JS bundle under `/_next/static/...` returns **404** because GitHub Pages runs Jekyll by default, which strips folders starting with `_`.
- Direct links to `public/` assets (`<img src="/images/project.png">`, `<a href="/resume.pdf">`, favicon) resolve to `https://<username>.github.io/images/...` instead of `/<repo>/images/...`, returning 404.
- Refreshing `/projects/some-slug` directly returns a GitHub Pages 404 if `trailingSlash` and static HTML generation don't match static host routing.
- Asset paths like `public/Images/Cert.png` referenced as `/images/cert.png` work locally on Windows (case-insensitive NTFS) and fail with 404 on Linux GitHub Pages CDN (case-sensitive).

**Why it happens:**
Next.js `<Link>` and static asset imports automatically prepend `basePath`, whereas raw `<img>`, `<a href="/resume.pdf">`, and CSS `url(/...)` strings pointing to `public/` do **not**. Additionally, developing on Windows hides filename casing mismatches.

**How to avoid:**
- **Commit `public/.nojekyll`** (an empty file) on Day 1 so Next.js copies it to `out/.nojekyll` and disables Jekyll processing.
- **Parameterize `basePath` cleanly for dual Vercel + GitHub Pages portability:** Drive `basePath` and `NEXT_PUBLIC_BASE_PATH` from a single environment variable (e.g., `NEXT_PUBLIC_BASE_PATH="/PortfolioInternship"` in the GitHub Actions Pages workflow, empty `""` on Vercel/local).
- **Centralize `public/` URL resolution:** Create one helper `withBasePath(path: string)` (e.g., in `src/lib/paths.ts`) and require every raw `public/` reference—especially the resume PDF link, OG images, and JSON-referenced thumbnails—to pass through it, or use static ES imports for images.
- **Enable `trailingSlash: true`** in `next.config.ts` so routes emit as `out/projects/slug/index.html`, ensuring direct URL hits and refreshes resolve cleanly on static file servers.
- **Enforce lowercase kebab-case filenames** for all files under `public/` (`resume.pdf`, `usm-capstone-arch.webp`) to eliminate Windows-vs-Linux case bugs.

**Warning signs:**
- Unstyled HTML in GitHub Pages preview (404s on `/_next/` in DevTools Network tab).
- Raw string paths like `"/resume.pdf"` or `"/images/..."` appearing in components or JSON data without a path helper or static import.
- Mixed-case filenames in `public/`.

**Phase to address:**
Phase 1 (Foundation, `next.config.ts`, `withBasePath` helper, CI build/export check).

---

### Pitfall 3: Dark-Mode Hydration Mismatch & White Flash (FOUC)

**What goes wrong:**
On page load or hard refresh in dark mode, the static HTML renders in light mode first and visibly flashes white before snapping to dark mode (FOUC)—or React logs a hydration mismatch error (`Text content / className did not match server-rendered HTML`) because client `localStorage` differs from the static HTML generated at build time.

**Why it happens:**
With `output: 'export'`, there is no server request to read a theme cookie. The static HTML is identical for every visitor. If theme state is only applied inside `useEffect`, the browser paints the default light theme before JavaScript hydrates. Conversely, if a component conditionally renders `"Dark Mode"` vs `"Light Mode"` text or a Sun vs Moon SVG during the initial render pass based on `window`/`localStorage`, hydration mismatches occur.

**How to avoid:**
- **Use a tiny blocking inline `<script>` in `<head>`** (or `next-themes` with `attribute="class"`, which injects one automatically) that reads `localStorage` + `window.matchMedia('(prefers-color-scheme: dark)')` and sets `class="dark"` on `<html>` *before* first paint.
- **Add `suppressHydrationWarning` to `<html>`** in `app/layout.tsx` (strictly on `<html>`, not scattered across child components).
- **Guard theme-dependent toggle UI with a `mounted` state:** Render a neutral placeholder/fixed-size icon slot until `useEffect` confirms mount so server HTML and initial client render match byte-for-byte.
- **Style via CSS variables (`@theme` / `:root` & `.dark`)** so all surfaces transition cleanly without JS re-renders.

**Warning signs:**
- Brief white flash when refreshing `/` while dark mode is active.
- Console warning: `Prop 'className' did not match` or hydration errors in `ThemeToggle`.

**Phase to address:**
Phase 1 (Design System & Theme Foundation).

---

### Pitfall 4: Multi-Role Recruiter Cognitive Overload (Diluting Engineering Depth)

**What goes wrong:**
A portfolio targeting Software Development, QA/Testing, and UI/UX tries to present all three disciplines equally in the hero, bio, and every card simultaneously. Recruiters—who spend **6 to 30 seconds** on an initial pass—cannot tell what role the candidate is actually strongest at, perceive a lack of engineering focus ("jack of all trades, master of none"), and bounce before opening a case study.

**Why it happens:**
Treating multi-role capability as three separate identities instead of a unified **Software Engineering** core enriched by QA rigor and UI/UX craft. Long narrative paragraphs, equal-weight buzzword clouds, and unquantified descriptions ("built a web app and tested it") fail fast scanning.

**How to avoid:**
- **Anchor on one primary identity in the Hero:** Lead clearly as a *Software Engineering Undergraduate (USM)* who builds reliable, tested, user-centered software—framing QA and UI/UX as concrete engineering multipliers rather than competing careers.
- **Make the 30-second scan path unmistakable above the fold:** Name + USM School of Computer Sciences context (degree, expected grad, CGPA slot) + 1-line value proposition + primary CTAs (`Download Resume`, `Copy Email`, `GitHub`, `LinkedIn`) + scannable featured work.
- **Use role filters (`All`, `Software Dev`, `QA & Testing`, `UI/UX`) to *focus* evidence, not clutter cards:** Every project card stays crisp (title, 1-line impact metric, role badges, top 3–4 stack tags). Selecting `QA & Testing` or `UI/UX` dynamically surfaces the relevant role highlight or orders matching projects first, while full technical + QA + UX artifacts live inside the expandable quick-view modal and `/projects/[slug]`.
- **Enforce metric-driven bullets (X-Y-Z style):** Require measurable outcomes or concrete artifacts (e.g., *"94% branch coverage via Playwright + Jest CI"*, *"Reduced checkout flow steps from 5 to 2; WCAG AA contrast verified"*) in the data schema rather than vague responsibilities.

**Warning signs:**
- Hero section exceeds ~4 lines of text or forces scrolling to find Resume/GitHub/Featured Projects.
- Project cards display >6 badges/tags or multi-paragraph summaries before clicking.
- "QA" or "UI/UX" sections contain generic claims with zero tangible artifacts (no test metrics, CI links, wireframes, or accessibility notes).

**Phase to address:**
Phase 2 (Structured Data Schema & Copy Guidelines) and Phase 3 (Home 30-Second Overview & Filtering UX).

---

### Pitfall 5: Broken Modal/Drawer Accessibility & Browser History Traps

**What goes wrong:**
The expandable quick-view project modals/drawers on `/` (paired with `/projects/[slug]`) look polished with a mouse, but fail keyboard users, screen readers, and mobile/Safari visitors:
1. Pressing `Tab` inside the modal moves focus into background cards behind the backdrop.
2. Pressing `Escape` does nothing, or closes the modal without restoring focus to the project card button that opened it (in Safari, mouse-clicking a trigger doesn't focus it, causing `document.activeElement` to fall back to `<body>`).
3. Background page scrolls on mobile touch drag behind the drawer, or setting `overflow: hidden` causes a jarring horizontal layout jump when the desktop scrollbar disappears.
4. Clicking a deep link inside a modal or hitting the browser **Back** button navigates away from `/` unexpectedly instead of closing the drawer, or leaves stale scroll locks active after route navigation to `/projects/[slug]`.

**Why it happens:**
Hand-rolling `div` overlays with `fixed inset-0` without full WAI-ARIA Dialog semantics, `inert` background handling, scrollbar-width compensation, and route-unmount cleanup.

**How to avoid:**
- **Do not hand-roll dialog primitives:** Use **Radix UI Dialog** (or native HTML `<dialog>` with `.showModal()` carefully tested for drawer animations). Radix handles `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trapping, `Escape` dismissal, background `inert`/`aria-hidden`, scrollbar-width layout-shift compensation, and focus restoration reliably—including Safari focus quirks.
- **Clean up on route transition:** Ensure clicking *"Open Full Case Study (`/projects/[slug]`)"* inside a quick-view modal cleanly closes/unmounts the dialog so body scroll locks never leak onto the destination route.
- **Keep mobile viewports comfortable:** Give drawers/modals an internal scrollable container (`max-h-[90dvh] overflow-y-auto`) with a sticky header/close button (`min-h-[44px] min-w-[44px]` touch target) so long case study evidence never overflows off-screen.

**Warning signs:**
- Hand-written `useEffect` keydown listeners or `div` overlays lacking `role="dialog"` / `aria-modal="true"`.
- Layout horizontally shifts by ~15px when opening a project quick-view on Windows/Linux desktop browsers.
- Body scroll stays frozen after navigating from a modal into `/projects/[slug]`.

**Phase to address:**
Phase 4 (Quick-View Modals/Drawers & `/projects/[slug]` Case Studies).

---

### Pitfall 6: Unverified Credentials, Dead Links & Placeholder Leakage

**What goes wrong:**
A recruiter clicks a certificate's "Verify Credential" badge, a project's live demo/repo link, or the "Download Resume" button and hits a `#` anchor, a `404`, an expired private link, or unreplaced placeholder text (`Jane Doe`, `GPA: X.XX`, `Resume_Final_v2.pdf`). Even a single dead link or unverifiable certificate undermines trust—especially for a candidate applying to **QA/Testing** roles where attention to detail is the core evaluation criterion.

**Why it happens:**
Placeholders are written loosely during UI prototyping (`href="#"`), external credential URLs aren't separated from display metadata, and no automated build-time or schema check validates that placeholder/example data is clearly marked or free of broken internal paths.

**How to avoid:**
- **Type-check and validate the data layer:** Define strict TypeScript interfaces (or Zod validation during build/test) requiring valid URLs (`https://...`), non-empty `credentialId`, `issuer`, and `issuedDate` for every certificate, and an explicit `isPlaceholder?: boolean` flag or clear `TODO` markers in one central `src/data/` directory.
- **Never use `href="#"` for disabled/unlinked actions:** If a project has no public live demo (e.g., internal hackathon/course project), omit the Live Demo button or label it honestly (e.g., *"Architecture & Source on GitHub"*), never a dead `#` link.
- **Standardize the Resume PDF slot:** Ship a real, clean sample PDF at `public/resume.pdf` with a clean download filename attribute (`download="Firstname_Lastname_SWE_Intern_Resume.pdf"` or clean canonical filename) and a test/check verifying the file exists and is non-empty.
- **Provide a single "Swap Personal Data" checklist:** Document all `src/data/*.ts` files and `public/resume.pdf` in one `CONTENT_GUIDE.md` or `README` section so the user never misses a hardcoded name, email, or CGPA buried in a JSX component.

**Warning signs:**
- Hardcoded project titles, emails, GitHub URLs, or CGPA strings inside `app/**/page.tsx` instead of `src/data/`.
- `href="#"` or `target="_blank"` without `rel="noopener noreferrer"`.
- Resume button pointing to a missing `/resume.pdf` or named `draft-resume.pdf`.

**Phase to address:**
Phase 2 (Structured Data Layer & Validation) and Phase 5/6 (Credentials, Conversion Flow & Pre-Release Verification).

---

## Technical Debt Patterns

Shortcuts that seem reasonable during buildout but create high-friction maintenance or deployment bugs later.

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Hardcoding `basePath: '/PortfolioInternship'` in `next.config.ts` | Quick first GitHub Pages deploy | Breaks local root URLs or Vercel preview deployments | **Never** — read from `process.env.NEXT_PUBLIC_BASE_PATH` |
| Inline `projects` / `certs` arrays inside JSX page components | Faster initial prototyping | Impossible to keep `/` featured cards, `/projects`, and `/projects/[slug]` in sync; hard for user to swap placeholder data | **Never** — centralize in `src/data/` from Phase 2 |
| Hand-rolled modal `div` + `onClick` backdrop | Zero extra dependency | Focus trap leaks, Safari focus-return bug, broken `inert` state, scroll-lock CLS | **Only** if using native `<dialog>` cleanly tested; otherwise use Radix Dialog |
| Raw `<img>` with `public/` string paths without `withBasePath()` | Simpler JSX syntax | Silent 404s on GitHub Pages subpath deployment | **Never** — always use `withBasePath()` or static imports |
| Dropping unoptimized 3–5 MB Figma/PNG exports into `public/` | Instant screenshot insertion | Severe LCP regression because `images: { unoptimized: true }` skips Next.js resizing | **Never** — pre-compress to WebP/AVIF (<200 KB) |

---

## Integration Gotchas

Common mistakes when integrating browser APIs, external links, and static hosting providers.

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| **GitHub Pages** | Omitting `public/.nojekyll` and `trailingSlash: true` | Commit `public/.nojekyll`, set `trailingSlash: true`, and test `out/` locally via `npx serve out` under a matching subpath |
| **Vercel + GitHub Pages** | Assuming both host at `/` | Drive `basePath` and `assetPrefix` via `NEXT_PUBLIC_BASE_PATH` env var in GitHub Actions while leaving blank on Vercel |
| **Windows Local Dev → Linux CI** | Referencing `public/Images/Logo.PNG` as `/images/logo.png` | Enforce strictly lowercase kebab-case filenames across `src/` and `public/` |
| **Clipboard Email Copy** | Calling `navigator.clipboard.writeText()` without HTTPS fallback or visual confirmation | Check `navigator.clipboard` availability, wrap in `try/catch` with `execCommand` fallback, and update button label + `aria-live="polite"` status (`Copied!`) |
| **`mailto:` Contact Action** | Using `mailto:` as the *only* way to see/contact the email address | Display the plain email address visibly alongside a one-click `Copy Email` button and `mailto:` link (many recruiters use webmail without a desktop mail client) |
| **External Verification Badges** | Linking external Credly/Coursera/GitHub/Figma URLs with `target="_blank"` alone | Always pair `target="_blank" rel="noopener noreferrer"`, display Credential ID + Issue Date directly on the card, and include an external-link icon + `sr-only` `"opens in new tab"` cue |

---

## Performance Traps

Patterns that pass local checks on fast developer hardware but degrade sub-second load targets on mobile/corporate networks.

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Uncompressed hero/project screenshots with `unoptimized: true` | Slow LCP (>2.5s), choppy scrolling on mobile | Convert screenshots/diagrams to WebP/AVIF sized to max display dimensions (e.g., 1200px wide, <200 KB); set explicit `width`/`height` | Immediately on first 3G/4G mobile load |
| Missing dimensions on `<Image>` / `<img>` | Layout jumps as images stream in (high CLS) | Provide explicit aspect-ratio containers (`aspect-video`) and `width`/`height` props on all media | On any throttled connection |
| Barrel imports / heavy icon or syntax-highlight libraries in `/` client bundle | Bloated initial JS payload (>150 KB first-load JS) | Keep `/` mostly Server Components; import individual icons (`lucide-react` tree-shaking) and keep heavy syntax/diagram rendering out of the root page | As project case studies grow beyond 3–4 items |
| Animating layout properties (`width`, `height`, `top`, `left`) on filter/drawer transitions | Dropped frames on mid-tier laptops/phones | Animate only GPU-composited `transform` and `opacity`; respect `prefers-reduced-motion` | On mobile Safari and low-power devices |

---

## Security & Privacy Mistakes

Static portfolios have no backend auth, so security/privacy risks focus on **client-side data exposure, XSS vectors, and external link safety**.

| Mistake | Risk | Prevention |
|---------|------|------------|
| Publishing real personal PII in placeholder or live JSON/PDFs (IC number, home address, personal phone) | Scraping, identity theft, spam | Keep contact strictly to professional email, LinkedIn, GitHub, and general region (`Penang, Malaysia`); omit street address and IC/student matrix numbers from both site data and `resume.pdf` |
| Missing `rel="noopener noreferrer"` on external cert/GitHub/Figma links | Reverse tabnabbing / opener access in older browsers | Enforce `rel="noopener noreferrer"` on every external `target="_blank"` link via a shared `<ExternalLink>` component |
| Unvalidated URLs in data files (`javascript:...` or malformed `href`) | Potential DOM XSS if user/contributor edits JSON carelessly | Enforce `https://` / `mailto:` schema validation on all external URL fields in data validation tests |
| Leaking USM coursework academic-integrity code or private team NDA data in case studies | Academic misconduct or NDA violation | Frame coursework case studies around architecture, own contributions, anonymized metrics, and public-safe artifacts |

---

## UX Pitfalls

Common user experience mistakes in multi-role student portfolios.

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| **Hiding Resume & Email in Footer/Subpage** | Recruiter bounces in <15s without converting | Place `Download Resume (PDF)`, `Copy Email`, `GitHub`, and `LinkedIn` in the hero CTA bar and persistent minimal header |
| **Combined Filter Dead-Ends** | Selecting `UI/UX` + `Playwright` yields an empty blank space with no explanation | Show active filter counts, disable or visually indicate non-matching secondary tech chips, and render a clean empty state with a one-click `Reset filters` button |
| **Filter State Lost on Back Navigation** | Recruiter filters by `QA & Testing`, clicks `/projects/api-test-suite`, hits Back, and gets reset to `All` | Sync active role filter to URL query params (`?role=qa`) inside `<Suspense>` so browser Back preserves context |
| **Buzzword-Only QA & UI/UX Claims** | Reviewers dismiss "QA" and "UI/UX" tags as resume padding | Require concrete evidence blocks in project data: QA metrics (coverage %, test types, CI status, bug sample) and UI/UX artifacts (wireframe/before-after, a11y contrast notes, Figma link) |
| **Non-Descriptive Resume File Name** | Downloaded file appears as `resume.pdf` or `cv(1).pdf` in recruiter's Downloads folder | Use explicit download filename `Firstname_Lastname_SWE_Intern_Resume.pdf` via `<a download="...">` |

---

## "Looks Done But Isn't" Checklist

Verify every item below before considering the portfolio ready to ship:

- [ ] **Static Export Build:** `npm run build` succeeds cleanly with `output: 'export'` and produces `out/` with **zero** dynamic server routes or un-Suspense'd `useSearchParams()` errors.
- [ ] **Subpath Deployment Parity:** Tested serving `out/` under a simulated subpath (e.g., `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship`), confirming CSS/JS (`/_next/`), `public/.nojekyll`, `/resume.pdf`, project thumbnails, and direct refresh on `/projects/<slug>/` all return `200 OK`.
- [ ] **Windows-to-Linux Casing Check:** Every asset path referenced in code and `src/data/*.ts` matches the exact filename casing in `public/`.
- [ ] **Dark-Mode Reload Test:** Hard-reloading `/` and `/projects/[slug]` while dark mode is enabled shows **zero** white flash (FOUC) and **zero** React hydration warnings in Console.
- [ ] **30-Second Recruiter Audit:** On desktop (`1440px`) and mobile (`390px`), USM context, role positioning, top projects, Resume PDF download, and Email Copy/LinkedIn/GitHub are scannable without hunting.
- [ ] **Keyboard-Only Modal/Drawer Test:** Opening a project quick-view via `Enter`, tabbing through all controls (confirming focus stays trapped), pressing `Escape` to close, and verifying focus returns to the exact trigger button—plus checking zero horizontal layout shift from scrollbar lock.
- [ ] **Conversion Flow Check:** Clicking `Download Resume` serves a valid, non-empty PDF with a professional filename; clicking `Copy Email` copies cleanly and announces confirmation; `mailto:` opens cleanly alongside visible email text.
- [ ] **Zero Dead Links & Clean Swap Surface:** Zero `href="#"` placeholders; all external verification links open safely in a new tab; all placeholder content lives strictly inside `src/data/` (none hardcoded in JSX) with a clear checklist for swapping real USM details.

---

## Recovery Strategies

When a pitfall slips through despite prevention, how to recover quickly.

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| `next build` fails due to `useSearchParams` or missing `generateStaticParams` | LOW | Wrap search-param consumer in `<Suspense>` in the parent page; add `generateStaticParams()` + `dynamicParams = false` to `[slug]/page.tsx` |
| GitHub Pages deploys broken CSS/images due to missing `.nojekyll` or `basePath` | LOW | Add `public/.nojekyll`, wire `NEXT_PUBLIC_BASE_PATH` in `next.config.ts` + `withBasePath()` helper, re-run GitHub Actions deploy |
| Dark-mode FOUC or hydration warnings | LOW | Add inline blocking `<head>` theme script (or `next-themes`), add `suppressHydrationWarning` to `<html>`, and defer toggle icon state until `mounted` |
| Hand-rolled modal fails focus trap / Safari focus return | MEDIUM | Swap custom overlay wrapper for Radix UI `@radix-ui/react-dialog` while keeping inner project evidence JSX intact |
| Multi-role cards feel bloated / low recruiter conversion | MEDIUM | Tighten `src/data/` summaries to 1-line impact metrics, move deep QA/UX evidence strictly into modal/detail view, and promote primary SWE positioning + CTA bar above the fold |

---

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| `output: 'export'` build traps (`next/image`, `generateStaticParams`, `Suspense`) | Phase 1: Foundation & Static Export Setup | `npm run build` produces `out/` cleanly in CI |
| GitHub Pages `basePath`, `.nojekyll`, `trailingSlash`, case-sensitive paths | Phase 1: Foundation & Deployment Pipeline | Subpath build preview returns 200 on `/_next/`, `/resume.pdf`, and `/projects/[slug]/` |
| Dark-mode hydration mismatch & FOUC | Phase 1: Design System & Theme Setup | Hard refresh in dark mode shows zero flash and zero console warnings |
| Unverified credentials, dead links, scattered placeholder text | Phase 2: Typed Data Layer & Content Schema | TypeScript/schema check passes; zero hardcoded content in JSX; valid PDF at `public/resume.pdf` |
| Recruiter cognitive overload across Dev / QA / UI-UX | Phase 3: Home 30-Second Overview & Filtering | 30-second scan test passes on desktop/mobile; filter state persists in URL |
| Quick-view modal/drawer keyboard, focus trap & scroll-lock bugs | Phase 4: Quick-View Drawers & Case Study Routes | Full keyboard (`Tab`/`Shift+Tab`/`Esc`) + screen reader/inert check passes |
| Broken resume/email conversion or external cert link issues | Phase 5: Credentials, Leadership & Conversion | End-to-end check of PDF download name, clipboard copy fallback, and cert verify links |
| Asset bloat, CLS, and case-sensitivity regressions | Phase 6: Polish, A11y & Pre-Deploy Audit | Lighthouse Performance/Accessibility >=95; all `public/` paths lowercase and verified |

---

## Sources

- Next.js Official Documentation — Static Exports (`output: 'export'`, `generateStaticParams`, `images.unoptimized`, `trailingSlash`, `useSearchParams` Suspense boundary): https://nextjs.org/docs/app/building-your-application/deploying/static-exports
- Next.js Official Documentation — `basePath` and `assetPrefix` configuration for subpath hosting
- GitHub Pages Documentation — Bypassing Jekyll processing with `.nojekyll` and Actions artifact deployment (`actions/deploy-pages`)
- WAI-ARIA Authoring Practices Guide (APG) — Dialog (Modal) Pattern (`role="dialog"`, `aria-modal`, focus trapping, `Escape`, focus restoration, `inert`)
- Recruiter UX & SWE Portfolio Hiring Research — 6–30 second initial scan behavior, ATS-friendly PDF naming, and quantified X-Y-Z engineering impact framing

---
*Pitfalls research for: USM Software Engineering Internship Portfolio (Next.js App Router Static Export)*
*Researched: 2026-12-14*
