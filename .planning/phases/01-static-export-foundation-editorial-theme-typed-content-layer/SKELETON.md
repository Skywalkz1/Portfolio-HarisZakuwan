# Walking Skeleton — USM Software Engineering Internship Portfolio

**Phase:** 1
**Generated:** 2026-12-14

## Capability Proven End-to-End

> A technical recruiter or developer can load the static-exported `/` editorial verification shell in Light or Dark mode (persisted without first-paint flash), view live candidate/project/credential/leadership counts sourced from Zod-validated `src/data/*.ts` modules via `src/lib/content.ts`, and download a valid placeholder USM SWE resume PDF resolved through `withBasePath()` under both root (`/`) and `NEXT_PUBLIC_BASE_PATH` subpath builds.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js `16.5.1` App Router (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`) | Compiles every route to static HTML/RSC payloads in `out/` with zero Node runtime server, supporting Vercel and GitHub Pages. |
| Data layer | Typed `src/data/*.ts` modules (`satisfies`) + pure selectors in `src/lib/content.ts` + dev-only Zod v4 (`4.6.7`) validation in `src/lib/schemas.ts` | Zero runtime parsing cost in client bundles while guaranteeing strict schema compliance (`qaEvidence`, `uiuxArtifacts`, `https://` URLs) in Vitest. |
| Auth | None (public static read-only portfolio) | Student internship portfolio requires zero authentication, sessions, or backend database. |
| Theming & Typography | `next-themes@0.4.6` (`attribute="class"`, `defaultTheme="system"`) + Tailwind CSS v4 (`@custom-variant dark` + `@theme inline`) + `next/font/google` (`Archivo`, `Public_Sans`, `JetBrains_Mono`) | Eliminates light-to-dark flash (FOUC) via pre-paint `<script>`, self-hosts `.woff2` fonts into `out/`, and pairs warm editorial Light/Dark tokens with WCAG AA contrast. |
| Deployment target | Dual-host static export: Vercel root (`/`) and GitHub Pages subpath (`NEXT_PUBLIC_BASE_PATH`) via `normalizeBasePath()` / `withBasePath()` + `public/.nojekyll` | Centralizes `public/` asset prefixing so raw `<a>` / `<img>` tags and `/_next/` bundles never 404 on project subpaths. |
| Directory layout | `src/app/`, `src/components/{layout,ui}`, `src/data/`, `src/lib/`, `src/types/`, `public/resume/`, `tests/unit/` | Separates pure domain content (`src/data/`) from UI primitives and routes so Phases 2–5 add domain components and pages cleanly without refactoring foundation paths. |

## Stack Touched in Phase 1

- [ ] Project scaffold (`package.json`, `tsconfig.json` with `"types": ["node"]`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc`, `vitest.config.mts`)
- [ ] Routing — static `/` verification shell (`src/app/page.tsx`) and static `out/404.html` generation via `next build`
- [ ] Typed Content Layer — build-time read from `src/data/{profile,projects,certificates,leadership}.ts` -> `src/lib/content.ts` -> `src/app/page.tsx`, validated by `src/lib/schemas.ts` and `tests/unit/content.test.ts`
- [ ] UI & Asset Portability — hydration-safe `44px x 44px` `ThemeToggle` wired to `ThemeProvider` + `withBasePath()` download link to `public/resume/usm-swe-intern-resume.pdf`
- [ ] Deployment — `.github/workflows/deploy.yml` (`actions/configure-pages@v5` without `static_site_generator: next`) + local verification under root and `NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'` via `npx serve out -l 3000`

## Out of Scope (Deferred to Later Slices)

> Explicitly deferred so Phase 1 stays a lean architectural backbone:

- Phase 2: Global navigation bar, footer, 30-second recruiter hero, one-click `CopyEmailButton` (`aria-live="polite"`), categorized Tech Stack pills, and Featured Projects / section teasers on `/`.
- Phase 3: `/projects` catalog with `?role=` URL sync (`<Suspense>`), secondary tech-stack chips, `@base-ui/react` Quick-View `Dialog`/`Drawer`, and pre-rendered `/projects/[slug]` case studies.
- Phase 4: `/certificates` domain-filterable credential showcase and `/leadership` USM campus impact cards.
- Phase 5: Custom `not-found.tsx`, full responsive polish, and automated Playwright + `@axe-core/playwright` WCAG 2.1 AA suite against `out/`.

## Subsequent Slice Plan

Each later phase adds vertical slices on top of this skeleton without altering its architectural decisions:

- Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview (`/`)
- Phase 3: Multi-Role Project Explorer, Quick-View Drawer & Case Studies (`/projects`, `/projects/[slug]`)
- Phase 4: Verified Credentials & USM Campus Leadership (`/certificates`, `/leadership`)
- Phase 5: Responsive Polish, Custom 404 & Static-Bundle Verification (`not-found.tsx` + Playwright/Axe E2E)
