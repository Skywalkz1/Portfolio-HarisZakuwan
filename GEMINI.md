<!-- GSD:project-start source:PROJECT.md -->

## Project

**USM Software Engineering Internship Portfolio**

A modern, responsive personal portfolio website for a Software Engineering undergraduate at the School of Computer Sciences, Universiti Sains Malaysia (USM) applying for technical internships across Software Development, Software Testing/QA, and UI/UX roles. Built as a crisp minimal editorial web application with light/dark mode, it lets technical recruiters and hiring managers scan key capabilities, projects, verified certifications, and campus leadership impact in under 30 seconds, while offering expandable quick-view drawers and dedicated deep-dive routes.

**Core Value:** Enable a technical recruiter or hiring manager to evaluate engineering capability, verified credentials, and campus leadership impact in under 30 seconds—and immediately download a resume or initiate contact with zero friction.

### Constraints

- **Tech Stack:** Next.js (App Router, TypeScript) configured to be static-export friendly (`output: 'export'` compatible) for deployment on Vercel or GitHub Pages.
- **Visual Direction:** Crisp minimal editorial aesthetic with strong typography, high readability, and a light/dark mode toggle.
- **Performance & Accessibility:** Fast initial load, responsive across mobile/tablet/desktop, keyboard-accessible modals/drawers, semantic HTML, and strong color contrast.
- **Portability:** No server-only runtime dependencies required for core portfolio browsing or resume download.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->

## Technology Stack

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Next.js | `16.5.1` | App Router framework & static HTML generator (`output: 'export'`) | First-class React Server Components compiled to static HTML/RSC payloads at build time, `generateStaticParams()` for `/projects/[slug]`, built-in `next/font/google` self-hosting, and zero-runtime-server portability to Vercel or GitHub Pages. **Confidence: HIGH** |
| React & React DOM | `19.3.1` | UI runtime | Required by Next.js 16 App Router (`>= 19.2`); provides native concurrent rendering, View Transitions, and improved hydration diagnostics. **Confidence: HIGH** |
| TypeScript | `6.0.2` (via `@typescript/typescript6` or `^5.9`) | Static typing for app code & portfolio data schemas | Provides strict type checking for structured project/certificate/leadership data files while preserving JS compiler API compatibility with `eslint-config-next` (`typescript` peer range `>=4.8.4 <6.1.0`). Avoid `7.0.2` directly until `typescript-eslint` supports the Go-native AST API. **Confidence: HIGH** |
| Tailwind CSS + `@tailwindcss/postcss` | `4.3.5` | Utility-first CSS & editorial design token system | CSS-first `@theme inline` tokens and zero-runtime stylesheet generation suit a minimal editorial layout with sub-second static loads. Pairs cleanly with `@custom-variant dark` for class-based theme toggling. **Confidence: HIGH** |
| `@base-ui/react` | `1.9.0` | Accessible headless `Dialog` & `Drawer` primitives | Built by MUI and original Radix contributors with native React 19 support and no `asChild` ref-merging quirks. Ships both `@base-ui/react/dialog` (desktop quick-view modals) and `@base-ui/react/drawer` (swipeable mobile drawers) with WAI-ARIA roles, focus trapping, and Escape dismissal. **Confidence: HIGH** |
| `next-themes` | `0.4.6` | Flash-free light/dark/system theme persistence | Injects a blocking inline `<script>` before first paint to set `.dark` on `<html>` (with `suppressHydrationWarning`), eliminating light-to-dark flash on static HTML loads across both Vercel and GitHub Pages. **Confidence: HIGH** |
| `lucide-react` | `1.91.0` | Editorial UI & role-badge SVG icons | Tree-shakable crisp stroke icons (`1.5px`–`2px` weight matches minimal editorial typography), zero font-loading flash, and full React 19 compatibility. **Confidence: HIGH** |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `zod` | `4.6.7` | Build-time / test-time schema validation | Use in Vitest data-integrity tests (and optional build-time checks) to validate structured JSON/TS portfolio entries (valid slugs, required credential IDs, `https://` verification URLs, non-empty role tags) without shipping validation code to the client bundle. **Confidence: HIGH** |
| `clsx` + `tailwind-merge` | `2.1.1` / `3.7.3` | Conditional & conflict-free Tailwind class merging | Use when building reusable editorial primitives (buttons, role-filter pills, badges) that accept override `className` props. Skip if components keep fixed variant maps. **Confidence: HIGH** |
| `next/font/google` (built-in) | Next.js built-in | Self-hosted editorial typography | Always use instead of external `<link>` tags: downloads and bundles fonts into `out/` at build time so `output: 'export'` has zero external font-network latency or FOUT. **Confidence: HIGH** |

### Development Tools

| Tool | Version | Purpose | Notes |
|------|---------|---------|-------|
| Node.js | `>=20.9.0` (`24.12.0` LTS verified) | Build & test runtime | Next.js 16 drops Node 18; use Node 22+ or 24 LTS with matching `@types/node@^24`. **Confidence: HIGH** |
| ESLint + `eslint-config-next` | `10.17.0` / `16.5.1` | Static linting & a11y/Core Web Vitals checks | Use ESLint flat config (`eslint.config.mjs`) with `eslint-config-next/core-web-vitals`. Run via `npx eslint .` (`next lint` was removed in newer Next.js). **Confidence: HIGH** |
| Prettier + `prettier-plugin-tailwindcss` | `3.10.3` / `0.8.1` | Consistent formatting & class sorting | Keeps TSX/CSS/JSON data files clean and automatically sorts Tailwind v4 utility classes. **Confidence: HIGH** |
| Vitest + React Testing Library | `5.1.2` / `16.3.3` | Unit & client-component testing | Use with `@vitejs/plugin-react` (`6.3.1`), `jsdom` (`31.3.0`), `vite-tsconfig-paths` (`6.1.1`), `@testing-library/jest-dom` (`8.0.0`), and `@testing-library/user-event` (`14.6.15`). Test filter logic, data schemas, theme toggle, copy-email state, and client interactions—not async Server Components. **Confidence: HIGH** |
| Playwright + `@axe-core/playwright` | `1.66.0` / `4.14.1` | Static-export E2E & WCAG 2.1 AA accessibility testing | Serve the real `out/` build with `serve` (`14.2.8`) via `webServer` (`npm run build && npx serve out -l 3000`) to test multi-page routes, modal/drawer keyboard trapping, PDF download links, and zero axe-core WCAG violations. **Confidence: HIGH** |

## Installation

# Core

# Supporting (optional helpers + schema validation)

# Styling & TypeScript / Linting (pin TS 6.x for eslint-config-next compatibility)

# Testing (Unit + Static-Export E2E + Accessibility)

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| `@base-ui/react` (`1.9.0`) | `radix-ui` unified package (`1.8.4`) | Use `radix-ui` if you prefer `asChild` slot composition or plan to copy older Radix-based shadcn/ui blocks verbatim (note: Radix has no native swipeable `Drawer` primitive). |
| Tailwind CSS v4 (`4.3.5`) | CSS Modules / Vanilla Extract | Use CSS Modules if the team dislikes utility classes or wants strict per-component `.module.css` scoping without PostCSS plugins. |
| Structured TypeScript/JSON modules (`src/data/*.ts`) | MDX (`@next/mdx` / `contentlayer`) | Use `@next/mdx` only if case studies grow into long-form narrative essays with embedded interactive demos. Plain typed TS/JSON keeps multi-role filtering and schema validation trivial. |
| `next-themes` (`0.4.6`) | Custom inline `<script>` + React Context | Use a 15-line custom inline script only if you want zero external theme dependency; `next-themes` already solves cross-tab sync, `system` preference changes, and transition suppression cleanly. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| `vaul` | Upstream repository is officially unmaintained and has React 19 / focus-trap composition issues. | `@base-ui/react/drawer` or `@base-ui/react/dialog` |
| `typescript@7.0.2` (unaliased) | TS 7.0 uses the Go-native compiler (`tsgo`) without the full JS compiler AST API expected by `typescript-eslint` / `eslint-config-next@16.5.1` (`<6.1.0`), breaking type-aware linting. | `typescript@npm:@typescript/typescript6@6.0.2` (or `typescript@^5.9`) |
| Next.js `cookies()`, `headers()`, Server Actions, Middleware, ISR, or default `next/image` optimization | All require a live Node.js server runtime and either fail `next build` with `output: 'export'` or break on GitHub Pages. | Static `generateStaticParams()`, client-side filter state/URL params, `images: { unoptimized: true }`, and static `/public/*.pdf` |
| Heavy UI suites (MUI Material, Chakra UI, Ant Design) or 3D/WebGL hero libraries (`three`, `@react-three/fiber`) | Adds large client JS bundles, hurts sub-second recruiter scan speed, and clashes with a crisp minimal editorial aesthetic. | Tailwind CSS v4 + `@base-ui/react` + subtle CSS transitions |
| Client-side PDF generation (`jspdf`, `@react-pdf/renderer`) for the resume | Slow, brittle layout fidelity, and unnecessary JS weight when recruiters expect instant download. | Pre-rendered static PDF in `public/resume.pdf` with `<a href="..." download>` |
| `next lint` CLI or `.eslintrc.json` | `next lint` is removed in modern Next.js and ESLint 10 removed `.eslintrc` support entirely. | ESLint flat config (`eslint.config.mjs`) invoked via `npx eslint .` |
| `next start` in Playwright `webServer` | `next start` does not run when `output: 'export'` is enabled. | `npm run build && npx serve out -l 3000` |

## Stack Patterns by Variant

- Configure `next.config.ts` with `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, and conditional `basePath` / `assetPrefix` when `process.env.GITHUB_ACTIONS === 'true'` (or a dedicated `NEXT_PUBLIC_BASE_PATH` env var).
- Because `trailingSlash: true` outputs `/projects/index.html` instead of `/projects.html`, GitHub Pages resolves deep links (`/projects/`, `/certificates/`, `/leadership/`) without 404 errors, and `basePath` prevents broken `/resume.pdf` or asset links (centralize asset paths through a small `withBasePath()` helper for raw `<a>`/`<img>` tags, since Next `<Link>` prepends `basePath` automatically while raw `href="/resume.pdf"` does not).
- Keep `output: 'export'`, `images: { unoptimized: true }`, and omit `basePath`.
- `trailingSlash: true` remains safe on Vercel and keeps local `serve out` / GitHub Pages parity identical.
- Put `@custom-variant dark (&:where(.dark, .dark *));` directly after `@import "tailwindcss";` in `app/globals.css`.
- Declare semantic CSS variables under `:root` and `.dark`, and map them via `@theme inline` (not plain `@theme`) so dark-mode CSS variables resolve dynamically at runtime rather than getting inlined as static light-mode hex values at build time.

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| `next@16.5.1` | `react@19.3.1`, `react-dom@19.3.1`, Node `>=20.9.0` | Next.js 16 requires React 19.2+ and Node 20.9+; verified on Node `24.12.0`. |
| `eslint-config-next@16.5.1` | `eslint@>=9.0.0` (`10.17.0`), `typescript@>=4.8.4 <6.1.0` | Pin `typescript` to `6.0.2` (`@typescript/typescript6`) or `5.x`; TS `7.0.2` breaks `typescript-eslint`. |
| `next-themes@0.4.6` | `react@19.3.1`, `tailwindcss@4.3.5` | Requires `suppressHydrationWarning` on `<html>` and `@custom-variant dark` + `@theme inline` in Tailwind v4. |
| `@base-ui/react@1.9.0` | `react@19.3.1`, `tailwindcss@4.3.5` | Supports React 17–19 natively; exposes `data-state` / `data-swiping` attributes for Tailwind styling. |
| `vitest@5.1.2` | `@vitejs/plugin-react@6.3.1`, `@testing-library/react@16.3.3` | Runs client components & utilities in `jsdom`; use Playwright for async Server Components and full App Router routes. |

## Sources

- Next.js Static Exports & Configuration (`output: 'export'`, `images.unoptimized`, `trailingSlash`, `basePath`, `next/font/google`, ESLint flat config, minimum Node/React/TS requirements): verified via `nextjs.org` official docs in web search (HIGH confidence)
- Next.js `16.5.1` & `eslint-config-next@16.5.1` release notes and peer dependencies: verified via `npmjs.com` & `nextjs.org` & `github.com` in web search (HIGH confidence)
- React `19.3.1`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/node@^24`: verified via `npmjs.com` in web search (HIGH confidence)
- TypeScript `6.0.2` (`@typescript/typescript6`) vs `7.0.2` `typescript-eslint` / ESLint `10.17.0` compatibility: verified via `npmjs.com`, `nextjs.org`, and `typescript-eslint.io` in web search (HIGH confidence)
- Tailwind CSS `4.3.5`, `@tailwindcss/postcss@4.3.5`, `@custom-variant dark`, `@theme inline`: verified via `tailwindcss.com` & `npmjs.com` in web search (HIGH confidence)
- `@base-ui/react@1.9.0` Dialog/Drawer primitives & `vaul` unmaintained status: verified via `base-ui.com`, `npmjs.com`, and `github.com` in web search (HIGH confidence)
- `next-themes@0.4.6`, `lucide-react@1.91.0`, `zod@4.6.7`, `clsx@2.1.1`, `tailwind-merge@3.7.3`, `prettier@3.10.3`, `prettier-plugin-tailwindcss@0.8.1`: verified via `npmjs.com` in web search (HIGH confidence)
- `vitest@5.1.2`, `@vitejs/plugin-react@6.3.1`, `jsdom@31.3.0`, `vite-tsconfig-paths@6.1.1`, `@testing-library/react@16.3.3`, `@testing-library/jest-dom@8.0.0`, `@testing-library/user-event@14.6.15`, `@playwright/test@1.66.0`, `@axe-core/playwright@4.14.1`, `serve@14.2.8`: verified via `npmjs.com`, `nextjs.org`, `playwright.dev`, `vitest.dev`, and `snyk.io` in web search (HIGH confidence)

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.agents/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-fast` for a trivial task inline, with no subagents and no PLAN.md
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
