# Phase 1: Static-Export Foundation, Editorial Theme & Typed Content Layer - Research

**Researched:** 2026-12-14
**Domain:** Next.js 16 App Router (`output: 'export'`), Tailwind CSS v4, `next-themes`, TypeScript + Zod v4, Vitest
**Confidence:** HIGH (architecture, Next.js static export, Tailwind v4, Zod v4, and UI-SPEC tokens verified against official docs and project files; npm CLI postinstall checks deferred to install step due to offline/restricted sandbox)

## Project Constraints (from GEMINI.md)

Extracted verbatim/actionably from [GEMINI.md](file:///D:/PortfolioInternship/GEMINI.md):
- **Tech Stack:** Next.js (App Router, TypeScript) configured to be static-export friendly (`output: 'export'` compatible) for deployment on Vercel or GitHub Pages `[VERIFIED: GEMINI.md:13]`.
- **Visual Direction:** Crisp minimal editorial aesthetic with strong typography, high readability, and a light/dark mode toggle `[VERIFIED: GEMINI.md:14]`.
- **Performance & Accessibility:** Fast initial load, responsive across mobile/tablet/desktop, keyboard-accessible modals/drawers, semantic HTML, and strong color contrast `[VERIFIED: GEMINI.md:15]`.
- **Portability:** No server-only runtime dependencies required for core portfolio browsing or resume download `[VERIFIED: GEMINI.md:16]`.
- **Pinned Stack & Tooling Rules (from `GEMINI.md` Stack section):**
  - Pin TypeScript to `6.0.2` (or `^5.9`) and avoid `7.0.2` directly so `eslint-config-next@16.5.1` (`>=4.8.4 <6.1.0`) keeps JS compiler AST compatibility `[VERIFIED: GEMINI.md:30, 62]`.
  - Use ESLint flat config (`eslint.config.mjs`) via `npx eslint .` (`next lint` is removed and `.eslintrc.json` is unsupported in ESLint 10) `[VERIFIED: GEMINI.md:45, 67]`.
  - Use Tailwind CSS v4 with `@custom-variant dark (&:where(.dark, .dark *));` and `@theme inline` `[VERIFIED: GEMINI.md:79-80]`.
  - Use `trailingSlash: true`, `images: { unoptimized: true }`, and conditional `basePath`/`assetPrefix` driven by `NEXT_PUBLIC_BASE_PATH` plus a `withBasePath()` helper for raw `<a>`/`<img>` assets `[VERIFIED: GEMINI.md:74-75]`.
  - Never use `vaul`, `cookies()`, `headers()`, Server Actions, Middleware, ISR, default `next/image` optimization, client-side PDF generation (`jspdf`), or `next start` `[VERIFIED: GEMINI.md:61-68]`.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FOUND-01 | Site compiles cleanly with Next.js App Router static export (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, `public/.nojekyll`) for zero-server deployment on Vercel or GitHub Pages | `next.config.ts` configuration pattern, `public/.nojekyll` commit, `.github/workflows/deploy.yml` without `static_site_generator: next`, and `next build` verification outputting `out/` |
| FOUND-02 | All internal `public/` asset links (resume PDF, thumbnails, diagrams) resolve cleanly under both root (`/`) and subpath (`NEXT_PUBLIC_BASE_PATH`) deployments via a shared path helper | `withBasePath()` helper in `src/lib/assets.ts`, normalized `basePath` / `assetPrefix` handling (`""` vs `"/<repo>"`, rejecting `"/"`), lowercase kebab-case `public/` naming rule, and unit tests covering root + subpath builds |
| FOUND-03 | User can toggle between crisp minimal editorial Light and Dark themes with `localStorage` persistence, `prefers-color-scheme` support, zero light-to-dark flash on initial paint, and WCAG AA contrast | `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`), `suppressHydrationWarning` on `<html>`, Tailwind v4 `@custom-variant dark` + `@theme inline` with non-colliding `:root`/`.dark` tokens from `01-UI-SPEC.md`, hydration-safe `44px x 44px` `ThemeToggle`, and Phase 1 editorial verification shell |
| FOUND-04 | Portfolio content (`profile`, `projects`, `certificates`, `leadership`) lives in strongly typed TypeScript/JSON data files validated by Zod and Vitest integrity checks with realistic USM SWE placeholders and a `CONTENT_GUIDE.md` swap checklist | `src/types/portfolio.ts`, `src/lib/schemas.ts` (Zod v4 `z.email()` and `z.url({ protocol: /^https$/ })`), `src/data/{profile,projects,certificates,leadership}.ts`, `src/lib/content.ts`, valid minimal PDF at `public/resume/usm-swe-intern-resume.pdf`, Vitest data + asset-existence tests, and `CONTENT_GUIDE.md` |
</phase_requirements>

## Summary

Phase 1 establishes the zero-server Next.js 16 static-export foundation, editorial Light/Dark token system, and Zod-validated USM Software Engineering content layer on which Phases 2–5 build. Because this is a greenfield Windows workspace containing only `.planning/` and `GEMINI.md` on Node `v24.12.0` and npm `11.21.3`, the entire application scaffold (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc`, `vitest.config.mts`), base layout (`src/app/layout.tsx`, `src/app/globals.css`, Phase 1 verification shell `src/app/page.tsx`), theme plumbing (`ThemeProvider`, `ThemeToggle`), asset helper (`withBasePath`), typed USM datasets, placeholder resume PDF, and `CONTENT_GUIDE.md` must be created cleanly together.

Three toolchain subtleties uncovered during research directly shape Phase 1 planning. First, **TypeScript 6.0** changes the `tsconfig.json` `types` default from auto-discovering all `@types/*` packages to `[]` `[CITED: typescriptlang.org]`, and the `@typescript/typescript6` compatibility package exposes a `tsc6` binary rather than guaranteed `tsc` `[CITED: npmjs.com]` — so installing `typescript@6.0.2` (or `^5.9`) and explicitly declaring `"types": ["node"]` in `tsconfig.json` ensures `tsc --noEmit`, `process.env`, and `node:fs` tests work immediately while remaining inside `eslint-config-next`'s `<6.1.0` peer range `[CITED: github.com]`. Second, **Tailwind CSS v4** resolves `@theme inline` variables directly into utilities, meaning `:root` / `.dark` custom properties must NOT reuse the `--color-*` prefix (e.g., define `--canvas: #FAF9F6` in `:root` and map `--color-canvas: var(--canvas)` in `@theme inline`) to avoid circular CSS variable definitions, and `.prettierrc` must set `"tailwindStylesheet": "./src/app/globals.css"` `[CITED: tailwindcss.com, github.com]`. Third, **GitHub Actions + `next.config.ts`** fails or generates a conflicting `.js` file if `actions/configure-pages@v5` is given `static_site_generator: next` `[CITED: github.com]`; omitting that flag and passing `NEXT_PUBLIC_BASE_PATH: ${{ steps.pages.outputs.base_path }}` keeps `next.config.ts` as the single source of truth.

**Primary recommendation:** Initialize the Next.js 16.5.1 + React 19.3.1 + Tailwind v4.3.5 + TypeScript 6.0.2 (`"types": ["node"]`) scaffold with `output: 'export'`, non-colliding `:root`/`.dark` tokens mapped via `@theme inline`, a `withBasePath()` helper tested against both `""` and `"/PortfolioInternship"`, and `devDependencies`-only Zod v4 schemas verified by Vitest against realistic USM SWE placeholder data and a valid generated PDF at `public/resume/usm-swe-intern-resume.pdf`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Static HTML & RSC pre-rendering (`out/`) | Build / Static Export (`next build`) | CDN / Static Host (Vercel / GitHub Pages) | `output: 'export'` compiles App Router routes at build time with zero Node runtime server `[CITED: nextjs.org]` |
| `basePath` & `public/` asset URL resolution | Shared Utility (`src/lib/assets.ts`) | `next.config.ts` (`basePath`, `assetPrefix`) | Next `<Link>` prepends `basePath` automatically, whereas raw `<a>` / `<img>` paths pointing to `public/` require `withBasePath()` `[CITED: nextjs.org]` |
| Theme persistence & zero-FOUC class injection | Browser / Client (`next-themes` pre-paint `<script>` + `ThemeToggle`) | CSS Token Layer (`globals.css` `:root` / `.dark` + `@theme inline`) | Static HTML has no request-time cookies; an inline pre-paint script applies `.dark` before first paint while CSS variables re-skin surfaces without JS re-renders `[CITED: github.com/pacocoursey/next-themes]` |
| Portfolio content & selectors | Build-time Data Modules (`src/data/*.ts`, `src/lib/content.ts`) | Test-time Validation (`src/lib/schemas.ts` + Vitest) | Typed TS modules import with zero runtime parsing cost; Zod validates integrity and `public/` asset existence in CI/tests without bloating client JS |
| Resume PDF asset delivery | Static CDN (`public/resume/usm-swe-intern-resume.pdf`) | Browser (`<a href={withBasePath(...)} download>`) | Zero client PDF-generation runtime; instant download under root and subpath deployments |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `next` | `16.5.1` | App Router framework & static HTML generator (`output: 'export'`) | First-class static export, `next/font/google` self-hosting into `out/`, `next typegen` route typing `[CITED: nextjs.org, npmjs.com]` |
| `react` / `react-dom` | `19.3.1` | UI runtime | Required by Next.js 16 (`>=19.2`) `[VERIFIED: .planning/research/STACK.md:14]` |
| `next-themes` | `0.4.6` | Flash-free light/dark/system theme persistence | Injects blocking inline `<script>` before first paint with `localStorage` + `prefers-color-scheme` sync `[CITED: github.com/pacocoursey/next-themes]` |
| `lucide-react` | `1.91.0` | Editorial UI icons (`1.5px–1.75px` stroke) | Tree-shakable SVGs required by `01-UI-SPEC.md` (strictly no raw Unicode glyphs for icons) `[VERIFIED: 01-UI-SPEC.md:24, 185]` |
| `@base-ui/react` | `1.9.0` | Accessible headless `Dialog` & `Drawer` primitives | Pre-installed in Phase 1 per `STACK.md`/`01-UI-SPEC.md`; Phase 1 adds `.root { isolation: isolate; }` portal stacking context in `layout.tsx`/`globals.css` `[VERIFIED: 01-UI-SPEC.md:23]`, `[CITED: base-ui.com]` |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `clsx` + `tailwind-merge` | `2.1.1` / `3.7.3` | Conditional & conflict-free Tailwind class merging (`cn()`) | Reusable editorial UI primitives accepting `className` overrides `[VERIFIED: .planning/research/STACK.md:26]` |
| `zod` | `4.6.7` | Schema validation in `devDependencies` (`src/lib/schemas.ts`) | Validate `profile`, `projects`, `certificates`, `leadership` in Vitest (`z.email()`, `z.url({ protocol: /^https$/ })`) with zero client bundle cost `[CITED: zod.dev]` |
| `next/font/google` | built-in | Self-hosted `Archivo`, `Public_Sans`, `JetBrains_Mono` | Required by `01-UI-SPEC.md:26, 66-69`; bundles `.woff2` into `out/` at build time `[CITED: nextjs.org]` |

### Development Tools
| Tool | Version | Purpose | Notes |
|------|---------|---------|-------|
| `typescript` | `6.0.2` (or `^5.9`) | TypeScript compiler (`tsc --noEmit`) | Must stay `<6.1.0` for `eslint-config-next@16.5.1` compatibility; include `"types": ["node"]` in `tsconfig.json` due to TS 6 `types: []` default `[CITED: typescriptlang.org, github.com]` |
| `tailwindcss` + `@tailwindcss/postcss` | `4.3.5` | CSS-first design tokens (`@theme inline`) + `@custom-variant dark` | Zero `tailwind.config.js` needed `[CITED: tailwindcss.com]` |
| `eslint` + `eslint-config-next` | `10.17.0` / `16.5.1` | Flat config (`eslint.config.mjs`) linting | Use `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` `[CITED: nextjs.org]` |
| `prettier` + `prettier-plugin-tailwindcss` | `3.10.3` / `0.8.1` | Formatting & Tailwind v4 class sorting | Requires `"tailwindStylesheet": "./src/app/globals.css"` in `.prettierrc` `[CITED: github.com]` |
| `vitest` + `@vitejs/plugin-react` + `jsdom` + `vite-tsconfig-paths` + `@testing-library/react` + `@testing-library/jest-dom` + `@testing-library/user-event` | `5.1.2` / `6.3.1` / `31.3.0` / `6.1.1` / `16.3.3` / `8.0.0` / `14.6.15` | Unit, schema, asset-existence, and client component (`ThemeToggle`) testing | Run `vitest run` (`vitest.config.mts`) `[CITED: nextjs.org, vitest.dev, npmjs.com]` |
| `serve` | `14.2.8` | Local static-bundle HTTP server for `out/` verification | Serves `out/` (`npx serve out -l 3000`) to test real static HTML routes (`@playwright/test` + `@axe-core/playwright` used in Phase 5, optionally pre-installed per `STACK.md`) `[VERIFIED: .planning/research/STACK.md:37]` |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `typescript@6.0.2` | `typescript@npm:@typescript/typescript6@6.0.2` | `@typescript/typescript6` defines `bin.tsc6` and pulls `@typescript/old` for `tsc`; installing standard `typescript@6.0.2` (pinned, not `7.x`) avoids bin-linking ambiguity `[CITED: npmjs.com, github.com]` |
| `next-themes@0.4.6` | Custom inline `<script>` + `useSyncExternalStore` | `next-themes@0.4.6` is locked by `01-UI-SPEC.md:21, 216`; note React 19 emits a dev-mode-only `<script>` console warning in `next dev` (does not affect static production `out/` builds) `[CITED: github.com]` |

**Installation:**
```bash
# Core runtime
npm install next@16.5.1 react@19.3.1 react-dom@19.3.1 @base-ui/react@1.9.0 next-themes@0.4.6 lucide-react@1.91.0 clsx@2.1.1 tailwind-merge@3.7.3

# Styling, TypeScript, Linting & Schema Validation
npm install -D tailwindcss@4.3.5 @tailwindcss/postcss@4.3.5 typescript@6.0.2 @types/node@^24 @types/react@19.3.3 @types/react-dom@19.3.0 eslint@10.17.0 eslint-config-next@16.5.1 prettier@3.10.3 prettier-plugin-tailwindcss@0.8.1 zod@4.6.7

# Unit & Static Verification Tooling (Playwright packages may also be installed now or in Phase 5)
npm install -D vitest@5.1.2 @vitejs/plugin-react@6.3.1 jsdom@31.3.0 vite-tsconfig-paths@6.1.1 @testing-library/react@16.3.3 @testing-library/jest-dom@8.0.0 @testing-library/user-event@14.6.15 serve@14.2.8
```

## Package Legitimacy Audit

> **Sandbox audit notice:** `gsd-tools query package-legitimacy check` (`Access is denied` on user profile `.gemini` path) and live `npm view` CLI queries (network timeout in sandbox) could not execute directly in this session. Package existence and versions were cross-checked against `npmjs.com` and official framework documentation via web search and `.planning/research/STACK.md`. During Wave 0 / `npm install`, the executor should confirm clean `npm view <pkg> scripts.postinstall` before committing `package-lock.json`.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| `next@16.5.1` | npm | Established | High (official Vercel) | `github.com/vercel/next.js` | `[CITED: npmjs.com, nextjs.org]` | Approved — verify postinstall during install |
| `react@19.3.1` / `react-dom@19.3.1` | npm | Established | High (official Meta) | `github.com/facebook/react` | `[CITED: npmjs.com]` | Approved |
| `typescript@6.0.2` | npm | Established | High (official Microsoft) | `github.com/microsoft/TypeScript` | `[CITED: npmjs.com, typescriptlang.org]` | Approved (pin `<6.1.0` for ESLint peer range) |
| `tailwindcss@4.3.5` / `@tailwindcss/postcss@4.3.5` | npm | Established | High (official Tailwind Labs) | `github.com/tailwindlabs/tailwindcss` | `[CITED: tailwindcss.com]` | Approved |
| `next-themes@0.4.6` | npm | Established | High | `github.com/pacocoursey/next-themes` | `[CITED: github.com]` | Approved (locked in `01-UI-SPEC.md`) |
| `@base-ui/react@1.9.0` | npm | Established | High (official MUI) | `github.com/mui/base-ui` | `[CITED: base-ui.com]` | Approved (pre-install for Phase 3) |
| `lucide-react@1.91.0` | npm | Established | High | `github.com/lucide-icons/lucide` | `[VERIFIED: .planning/research/STACK.md:19]` | Approved |
| `zod@4.6.7` | npm | Established | High | `github.com/colinhacks/zod` | `[CITED: zod.dev, npmjs.com]` | Approved (`devDependencies` only) |
| `clsx@2.1.1` / `tailwind-merge@3.7.3` | npm | Established | High | `github.com/lukeed/clsx`, `github.com/dcastil/tailwind-merge` | `[VERIFIED: .planning/research/STACK.md:26]` | Approved |
| `eslint@10.17.0` / `eslint-config-next@16.5.1` | npm | Established | High | `github.com/eslint/eslint`, `github.com/vercel/next.js` | `[CITED: nextjs.org, github.com]` | Approved |
| `prettier@3.10.3` / `prettier-plugin-tailwindcss@0.8.1` | npm | Established | High | `github.com/prettier/prettier`, `github.com/tailwindlabs/prettier-plugin-tailwindcss` | `[CITED: github.com]` | Approved |
| `vitest@5.1.2` + RTL + `jsdom` + `serve` | npm | Established | High | `github.com/vitest-dev/vitest`, `github.com/testing-library/react-testing-library` | `[CITED: npmjs.com, nextjs.org]` | Approved |

**Packages removed due to `[SLOP]` verdict:** none
**Packages flagged as suspicious `[SUS]`:** none (`[ASSUMED]` postinstall cleanliness pending local `npm view <pkg> scripts.postinstall` during install)

## Architecture Patterns

### System Architecture Diagram

```
src/data/*.ts (profile, projects, certificates, leadership)
    │
    ├──► src/lib/schemas.ts (Zod v4 dev-time / Vitest validation + asset path checks)
    │
    ├──► src/lib/content.ts (Pure selectors: featured projects, slug lookup, role filters)
    │
    └──► src/app/layout.tsx (Archivo, Public_Sans, JetBrains_Mono + ThemeProvider + .root)
             │
             ├──► src/app/globals.css (@custom-variant dark, :root/.dark tokens, @theme inline)
             ├──► src/components/ui/ThemeToggle.tsx (mounted guard, 44x44 binary toggle)
             └──► src/app/page.tsx (Phase 1 Editorial Verification Shell; replaced in Phase 2)
                      │
                      ├──► src/lib/assets.ts (withBasePath() using NEXT_PUBLIC_BASE_PATH)
                      │
                      ▼ [npm run build (output: 'export')]
                   out/
                   ├── .nojekyll (from public/.nojekyll)
                   ├── index.html
                   ├── 404.html
                   └── resume/usm-swe-intern-resume.pdf (from public/resume/)
```

### Recommended Project Structure

Phase 1 creates only the foundational files needed for `FOUND-01..04` (keeping Phases 2–5 clean):

```
d:\PortfolioInternship\
├── .github/workflows/deploy.yml        # GitHub Pages static build & deploy workflow
├── public/
│   ├── .nojekyll                       # Disables Jekyll so _next/ assets serve on GH Pages
│   └── resume/
│       └── usm-swe-intern-resume.pdf   # Valid minimal placeholder PDF (>500B, %PDF-1.4)
├── src/
│   ├── app/
│   │   ├── globals.css                 # Tailwind v4 tokens, @custom-variant dark, a11y/print rules
│   │   ├── layout.tsx                  # Root layout, Google fonts, ThemeProvider, .root wrapper
│   │   └── page.tsx                    # Phase 1 editorial verification shell (UI-SPEC:188)
│   ├── components/
│   │   ├── layout/
│   │   │   └── ThemeProvider.tsx       # Client wrapper around next-themes ThemeProvider
│   │   └── ui/
│   │       └── ThemeToggle.tsx         # 44x44 hydration-safe Light/Dark toggle
│   ├── data/
│   │   ├── profile.ts                  # USM SWE candidate profile & categorized tech stack
│   │   ├── projects.ts                 # 4 realistic USM SWE/QA/UI-UX placeholder projects
│   │   ├── certificates.ts             # Verified-format placeholder certs (no href="#")
│   │   └── leadership.ts               # USM society/hackathon leadership with metrics
│   ├── lib/
│   │   ├── assets.ts                   # withBasePath() + normalizeBasePath() helper
│   │   ├── cn.ts                       # clsx + tailwind-merge helper
│   │   ├── content.ts                  # Pure selectors (featured projects, slugs, counts)
│   │   └── schemas.ts                  # Zod v4 schemas (dev/test validation only)
│   └── types/
│       └── portfolio.ts                # Shared strict TypeScript interfaces & unions
├── tests/
│   ├── setup.ts                        # @testing-library/jest-dom/vitest + cleanup
│   └── unit/
│       ├── assets.test.ts              # withBasePath root + subpath + edge-case tests
│       ├── content.test.ts             # Zod schema integrity + public/ asset existence + uniqueness
│       └── theme-toggle.test.tsx       # Hydration-safe pre-mount & binary toggle a11y tests
├── CONTENT_GUIDE.md                    # Step-by-step placeholder-to-real swap checklist
├── eslint.config.mjs                   # ESLint flat config (core-web-vitals + typescript)
├── next.config.ts                      # output: 'export', trailingSlash, images.unoptimized, basePath
├── postcss.config.mjs                  # @tailwindcss/postcss
├── .prettierrc                         # prettier-plugin-tailwindcss + tailwindStylesheet
├── tsconfig.json                       # strict: true, types: ["node"], @/* -> ./src/*
├── vitest.config.mts                   # jsdom + vite-tsconfig-paths + @vitejs/plugin-react
└── package.json                        # dev, build, lint, type-check, test scripts
```

### Pattern 1: Dual-Host `NEXT_PUBLIC_BASE_PATH` Normalization
**What:** Normalize `NEXT_PUBLIC_BASE_PATH` identically in `next.config.ts` and `src/lib/assets.ts` so `""` (Vercel/local root), `"/PortfolioInternship"` (GitHub Pages project subpath), and `"/"` (custom domain output from `actions/configure-pages`) all behave predictably.
**When to use:** Every `public/` asset URL (`resumePath`, future `thumbnailPath`, OG images) passed to raw `<a>`, `<img>`, or `<link>` elements.
**Why:** Next.js throws if `basePath` is `"/"` or ends with a trailing slash `[CITED: nextjs.org]`, and raw `public/` URLs are not auto-prefixed by Next.js `<Link>`.

### Pattern 2: Non-Colliding Tailwind v4 Theme Variables (`:root` / `.dark` + `@theme inline`)
**What:** Define semantic CSS variables under `:root` and `.dark` without the `--color-` prefix (e.g., `--canvas`, `--ink`, `--surface`, `--accent-fill`), then map them inside `@theme inline` as `--color-canvas: var(--canvas);`.
**When to use:** All color and font tokens in `src/app/globals.css`.
**Why:** Mapping `--color-canvas: var(--color-canvas)` creates an invalid circular CSS variable in the browser. Using distinct base variable names (`--canvas` -> `--color-canvas`) generates Tailwind utilities (`bg-canvas`, `text-ink`, `border-border`, `bg-accent-fill`) that resolve dynamically when `next-themes` toggles `.dark` on `<html>` `[CITED: tailwindcss.com]`.

### Pattern 3: Phase 1 Verification Shell (`src/app/page.tsx`)
**What:** Per `01-UI-SPEC.md:188`, Phase 1 renders a temporary internal verification shell on `/` displaying the editorial `Display` (`Archivo`) heading, `Public Sans` body copy, `JetBrains Mono` tabular/ID specimen, live `ThemeToggle`, Light/Dark surface & contrast token swatches, and a `withBasePath()` placeholder resume download link — explicitly marked to be replaced in Phase 2 by the full 30-second recruiter hero.
**When to use:** Phase 1 only, so `next build`, visual theme switching, font self-hosting, and static asset resolution can be verified before Phase 2 builds the full navigation and hero.

### Pattern 4: Build-Time Content + Dev-Only Zod Validation
**What:** Keep `src/data/*.ts` strictly typed with `satisfies` against `src/types/portfolio.ts`, while `src/lib/schemas.ts` defines Zod v4 schemas imported only by `tests/unit/content.test.ts` (and optionally a prebuild script), never by `src/app/` or client components.
**When to use:** Static portfolios where content is authored in Git and compiled into `out/`.
**Why:** Zero runtime validation JavaScript ships to visitors while guaranteeing strict schema compliance (`https://` URLs, required `qaEvidence` and `uiuxArtifacts`, 3–4 featured projects, existing lowercase `public/` files).

### Anti-Patterns to Avoid
- **Using `actions/configure-pages@v5` with `static_site_generator: next`:** It fails to parse `next.config.ts` and writes a competing `next.config.js` `[CITED: github.com]`. Omit `static_site_generator` and pass `NEXT_PUBLIC_BASE_PATH` from `${{ steps.pages.outputs.base_path }}`.
- **Using `font-bold` (`700`) or `font-semibold` on `JetBrains Mono`:** `01-UI-SPEC.md:68-69, 179` explicitly bans `font-bold` (`700`) and semibold mono (`600`) because only weights `400` and `600` (`Public Sans`), `600` (`Archivo`), and `400` (`JetBrains Mono`) are loaded, preventing browser faux-bolding.
- **Circular CSS variables in `@theme inline`:** Never write `--color-foo: var(--color-foo)` inside `@theme inline`.
- **Importing `zod` inside `src/app/` or `src/components/`:** Keep `zod` in `devDependencies` and `tests/`.
- **Inline POSIX env vars in Windows PowerShell scripts:** `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship npm run build` fails in PowerShell 5.1; use `$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build` or a Node one-liner script in `package.json` (`node -e "..."`).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Pre-paint theme detection & `localStorage` sync | Custom `<script>` string + `useEffect` storage listeners | `next-themes@0.4.6` (`ThemeProvider`, `useTheme`) | Handles `prefers-color-scheme`, cross-tab storage events, `disableTransitionOnChange`, and FOUC prevention `[CITED: github.com/pacocoursey/next-themes]` |
| Google Fonts self-hosting for static export | Manual `<link href="https://fonts.googleapis.com/...">` or downloaded `.woff2` files | `next/font/google` (`Archivo`, `Public_Sans`, `JetBrains_Mono`) | Downloads and self-hosts `.woff2` into `out/_next/static/media` at build time with zero external network latency `[CITED: nextjs.org]` |
| URL & email format validation | Hand-written regexes for URLs/emails | Zod v4 `z.email()` and `z.url({ protocol: /^https$/ })` | Powered by native `URL` parsing in Zod v4, rejecting `javascript:`, `http://`, and malformed hosts reliably `[CITED: zod.dev]` |
| Tailwind class conflict resolution | String concatenation for component variants | `clsx` + `tailwind-merge` (`cn()`) | Safely resolves conflicting Tailwind v4 utilities (`px-4` vs `px-6`) `[VERIFIED: .planning/research/STACK.md:26]` |

**Key insight:** Static-export theming, font self-hosting, and URL validation each contain subtle browser and security edge cases (FOUC, font fallback metrics, `javascript:` XSS URLs); leveraging `next-themes`, `next/font/google`, and Zod v4 prevents all three with minimal code.

## Common Pitfalls

### Pitfall 1: TypeScript 6.0 `types: []` Default and `@typescript/typescript6` Binary Naming
**What goes wrong:** Installing `@typescript/typescript6` can expose `tsc6` instead of `tsc` `[CITED: npmjs.com]`, and TypeScript 6.0 defaults `compilerOptions.types` to `[]` `[CITED: typescriptlang.org]` — causing `Cannot find name 'process'` in `next.config.ts` or missing Node types in Vitest tests.
**Why it happens:** TS 6.0 stopped auto-including all `node_modules/@types/*` packages for performance.
**How to avoid:** Install `typescript@6.0.2` directly (pinned `<6.1.0` for `eslint-config-next`) and add `"types": ["node"]` to `tsconfig.json` `compilerOptions`.
**Warning signs:** `tsc --noEmit` failing on `process.env` or `node:fs` despite `@types/node` being installed.

### Pitfall 2: Tailwind CSS v4 Circular Variable Names & Prettier v4 Config
**What goes wrong:** Defining `--color-canvas` in `:root` AND `--color-canvas: var(--color-canvas)` in `@theme inline` causes broken colors (all inheriting fallback/transparent). Additionally, `prettier-plugin-tailwindcss` silently skips sorting custom theme classes if `tailwindStylesheet` is omitted.
**How to avoid:** Name raw variables `--canvas`, `--ink`, `--surface`, `--surface-muted`, `--border`, `--accent-fill`, `--accent-ink`, `--focus-ring`, `--verified`, `--verified-surface`, `--verified-ink`, `--destructive` in `:root` / `.dark`, map `--color-<name>: var(--<name>)` inside `@theme inline`, and configure `"tailwindStylesheet": "./src/app/globals.css"` in `.prettierrc` `[CITED: tailwindcss.com, github.com]`.

### Pitfall 3: `next-themes@0.4.6` React 19 Dev-Mode `<script>` Warning & `mounted` Hydration Mismatch
**What goes wrong:** In `next dev`, React 19 logs `"Encountered a script tag while rendering React component"` because `next-themes` renders an inline `<script>` inside a client component `[CITED: github.com]`. Separately, rendering `"Switch to dark mode"` or theme-specific icons before `useEffect` hydration causes a React hydration mismatch.
**How to avoid:**
1. Follow `01-UI-SPEC.md:216-217`: put `suppressHydrationWarning` strictly on `<html>`, wrap with `ThemeProvider`, and render a fixed `44px x 44px` `<button type="button" aria-label="Toggle color theme" disabled>` until `mounted === true`, then swap to `"Switch to dark mode"` / `"Switch to light mode"` using `resolvedTheme`.
2. Do **not** enable experimental `cacheComponents` in `next.config.ts` (incompatible with `next-themes@0.4.6` `[CITED: github.com]`).
3. Treat the React 19 dev-only `<script>` warning in `next dev` as an upstream `next-themes@0.4.6` dev notice; verify zero console errors in the production static export (`out/`).

### Pitfall 4: Windows PowerShell Subpath Env Vars & Case-Sensitivity
**What goes wrong:** Running `NEXT_PUBLIC_BASE_PATH=/PortfolioInternship npm run build` fails in Windows PowerShell 5.1 (`NEXT_PUBLIC_BASE_PATH=/PortfolioInternship` is not recognized as a cmdlet). Also, mixed-case `public/` paths work on NTFS and 404 on GitHub Pages Linux CDN.
**How to avoid:** Add a cross-platform Node wrapper script or document PowerShell syntax (`$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build; Remove-Item Env:NEXT_PUBLIC_BASE_PATH`) in `package.json`/plans, and enforce strictly lowercase kebab-case `public/` paths in Zod (`/^\/[a-z0-9\-/]+\.[a-z0-9]+$/`) + Vitest `fs.existsSync` checks.

### Pitfall 5: Invalid Empty/Damaged Placeholder PDF or Missing `.nojekyll`
**What goes wrong:** Creating a `0`-byte or plain-text `.pdf` file passes `fs.existsSync` but fails browser PDF viewers when recruiters click Download Resume. Omitting `public/.nojekyll` causes GitHub Pages Jekyll to drop `/_next/`.
**How to avoid:** Generate a structurally valid PDF 1.4 file (`%PDF-1.4` header, catalog, page object, Helvetica content stream with placeholder USM SWE resume text, valid byte-offset `xref` table, `trailer`, `%%EOF`) via a deterministic Node script, and assert `%PDF-1.` header + `%%EOF` + non-trivial byte length in Vitest. Commit an empty `public/.nojekyll` file.

## Code Examples

### 1. `next.config.ts` (Root & `NEXT_PUBLIC_BASE_PATH` Dual-Host Support)
```typescript
// Source: https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath & static-exports
import type { NextConfig } from 'next';

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? '';
const basePath =
  rawBasePath && rawBasePath !== '/'
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}`
    : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
```

### 2. `src/lib/assets.ts` (`withBasePath()` Shared Helper)
```typescript
export function normalizeBasePath(raw: string | undefined): string {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed || trimmed === '/') return '';
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}`;
}

export function withBasePath(assetPath: string): string {
  if (/^(https?:|mailto:|tel:|data:)/i.test(assetPath)) {
    return assetPath;
  }
  const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
  const normalizedAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  if (basePath && (normalizedAsset === basePath || normalizedAsset.startsWith(`${basePath}/`))) {
    return normalizedAsset;
  }
  return `${basePath}${normalizedAsset}`;
}
```

### 3. `src/app/globals.css` (Tailwind v4 + `01-UI-SPEC.md` Tokens & Craft Rules)
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --canvas: #FAF9F6;
  --surface: #FFFFFF;
  --surface-muted: #F3F2EE;
  --ink: #18181B;
  --ink-muted: #52525B;
  --border: #E4E2DD;
  --accent-fill: #1D4ED8;
  --accent-ink: #1D4ED8;
  --focus-ring: #1D4ED8;
  --verified: #166534;
  --verified-surface: #DCFCE7;
  --verified-ink: #166534;
  --destructive: #B91C1C;
}

.dark {
  --canvas: #0C0C0E;
  --surface: #16161A;
  --surface-muted: #222228;
  --ink: #F4F4F5;
  --ink-muted: #A1A1AA;
  --border: #3F3F46;
  --accent-fill: #2563EB;
  --accent-ink: #60A5FA;
  --focus-ring: #60A5FA;
  --verified: #4ADE80;
  --verified-surface: #14532D;
  --verified-ink: #BBF7D0;
  --destructive: #F87171;
}

@theme inline {
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-surface-muted: var(--surface-muted);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-border: var(--border);
  --color-accent-fill: var(--accent-fill);
  --color-accent-ink: var(--accent-ink);
  --color-focus-ring: var(--focus-ring);
  --color-verified: var(--verified);
  --color-verified-surface: var(--verified-surface);
  --color-verified-ink: var(--verified-ink);
  --color-destructive: var(--destructive);

  --font-display: var(--font-archivo), system-ui, sans-serif;
  --font-sans: var(--font-public-sans), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;
}

html {
  scroll-padding-top: 5rem;
}

body {
  background-color: var(--canvas);
  color: var(--ink);
  font-family: var(--font-sans);
  caret-color: var(--accent-ink);
}

.root {
  isolation: isolate;
}

strong,
b {
  font-weight: 600;
}

::selection {
  background-color: #1D4ED8;
  color: #FAFAFA;
}

.dark ::selection {
  background-color: #60A5FA;
  color: #0C0C0E;
}

:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

@media print {
  :root,
  .dark {
    --canvas: #FFFFFF;
    --surface: #FFFFFF;
    --surface-muted: #F3F2EE;
    --ink: #18181B;
    --ink-muted: #52525B;
    --border: #E4E2DD;
  }
}
```
*(All color hex values match `01-UI-SPEC.md:77-99` and `190-198` verbatim `[VERIFIED: .planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-UI-SPEC.md:77-99, 190-198]`.)*

### 4. `src/app/layout.tsx` + `ThemeProvider` + `ThemeToggle`
```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Archivo, Public_Sans, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-archivo',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-public-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'USM Software Engineering Intern Portfolio',
  description:
    'Software Engineering undergraduate at Universiti Sains Malaysia (USM) targeting Software Development, QA & Testing, and UI/UX internships.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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

```tsx
// src/components/ui/ThemeToggle.tsx
'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const [mounted, setMounted] = React.useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle color theme"
        disabled
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border bg-surface text-ink-muted"
      >
        <span className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={label}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors duration-150 hover:bg-surface-muted"
    >
      {isDark ? (
        <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
```
*(Matches `01-UI-SPEC.md:158, 189, 217` verbatim `[VERIFIED: .planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-UI-SPEC.md:158, 189, 217]`.)*

### 5. `src/lib/schemas.ts` (Zod v4 Data Integrity Schema)
```typescript
// Source: https://zod.dev/v4 (top-level z.email(), z.url({ protocol }))
import { z } from 'zod';

const httpsUrlSchema = z.url({ protocol: /^https$/ });
const publicAssetPathSchema = z
  .string()
  .regex(/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/, {
    error: 'Public asset paths must start with / and use strictly lowercase kebab-case filenames.',
  });

export const roleTrackSchema = z.enum(['software-dev', 'qa-testing', 'ui-ux']);
export const certDomainSchema = z.enum(['software-dev', 'qa-testing', 'ui-ux-cloud']);

export const techStackGroupSchema = z.object({
  category: z.enum(['Development', 'QA & Testing', 'UI/UX & Tooling']),
  items: z.array(z.string().min(1)).min(1),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  headline: z.string().min(1),
  tagline: z.string().min(1),
  location: z.string().min(1),
  university: z.string().min(1),
  school: z.string().min(1),
  degree: z.string().min(1),
  expectedGraduation: z.string().min(1),
  cgpa: z.string().min(1).optional(),
  availability: z.string().min(1),
  email: z.email(),
  githubUrl: httpsUrlSchema,
  linkedinUrl: httpsUrlSchema,
  resumePath: publicAssetPathSchema,
  resumeDownloadFilename: z.string().regex(/^[A-Za-z0-9_-]+\.pdf$/),
  techStack: z.array(techStackGroupSchema).length(3),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  impactMetric: z.string().min(1),
  featured: z.boolean(),
  timeframe: z.string().min(1),
  roles: z.array(roleTrackSchema).min(1),
  techStack: z.array(z.string().min(1)).min(1),
  thumbnailPath: publicAssetPathSchema.optional(),
  links: z.object({
    repo: httpsUrlSchema,
    live: httpsUrlSchema.optional(),
    figma: httpsUrlSchema.optional(),
  }),
  engineering: z.object({
    architecture: z.string().min(1),
    highlights: z.array(z.string().min(1)).min(1),
  }),
  qaEvidence: z.object({
    strategy: z.string().min(1),
    coverageOrMetrics: z.array(z.string().min(1)).min(1),
    ciStatus: z.string().min(1).optional(),
    bugOrEdgeCaseNotes: z.string().min(1),
  }),
  uiuxArtifacts: z.object({
    designGoal: z.string().min(1),
    wireframeOrFlowSummary: z.string().min(1),
    accessibilityNotes: z.array(z.string().min(1)).min(1),
  }),
});
```

### 6. Minimal Valid PDF 1.4 Generator Pattern (Node Built-in, Zero Dependencies)
```javascript
// Generates a valid minimal PDF 1.4 file with accurate byte-offset xref table
function buildMinimalPdf(lines) {
  const escapePdf = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const textOps = lines
    .map((line, idx) => `BT /F1 ${idx === 0 ? 14 : 10} Tf 54 ${740 - idx * 20} Td (${escapePdf(line)}) Tj ET`)
    .join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(textOps, 'ascii')} >>\nstream\n${textOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'ascii'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'ascii');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'ascii');
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `tailwind.config.js` + `darkMode: 'class'` | CSS-first `@import "tailwindcss"`, `@custom-variant dark`, `@theme inline` | Tailwind CSS v4 (2025) | Zero JS config; dynamic dark variables require non-circular `:root`/`.dark` names + `tailwindStylesheet` in Prettier `[CITED: tailwindcss.com, github.com]` |
| `next lint` + `.eslintrc.json` | ESLint 10 flat config (`eslint.config.mjs`) via `npx eslint .` | Next.js 16 / ESLint 10 | Legacy `.eslintrc` removed; `eslint-config-next/core-web-vitals` + `/typescript` exports flat arrays `[CITED: nextjs.org]` |
| `z.string().email()` / `z.string().url()` | Top-level `z.email()` and `z.url({ protocol: /^https$/ })` | Zod v4 (2025) | Deprecated chained validators replaced by native URL-engine tree-shakable functions `[CITED: zod.dev]` |
| Implicit `@types/*` scanning in `tsconfig.json` | Explicit `"types": ["node"]` (TS 6.0 defaults `types` to `[]`) | TypeScript 6.0 (2026) | Must explicitly list `"node"` in `tsconfig.json` for `process` and `node:*` imports `[CITED: typescriptlang.org]` |

**Deprecated/outdated:**
- `vaul`: Unmaintained; `@base-ui/react@1.9.0` is used instead in Phase 3 `[VERIFIED: .planning/research/STACK.md:69]`.
- `typescript@7.x` (`tsgo`): Incompatible with `eslint-config-next@16.5.1` (`typescript <6.1.0` peer bound) `[CITED: github.com]`.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | All packages listed in `Package Legitimacy Audit` have clean `postinstall` scripts | Package Legitimacy Audit | Low — standard well-known npm packages, but executor must run `npm view <pkg> scripts.postinstall` / audit during install because sandbox blocked live `npm view` |
| A2 | `next-themes@0.4.6` renders without errors in the static production `out/` bundle under Next.js `16.5.1` / React `19.3.1` (only logging a dev-mode warning in `next dev`) | Common Pitfalls | Low — verified from GitHub issues for React 19 + `next-themes`; static `out/` verification in Phase 1 confirms directly |
| A3 | `Archivo`, `Public_Sans`, and `JetBrains_Mono` accept explicit `weight: '600'`, `['400', '600']`, and `'400'` in `next/font/google` cleanly at build time | Code Examples | Low — standard Google variable font API; caught immediately by `npm run build` |

## Open Questions

1. **Pre-installing Playwright now vs Phase 5**
   - What we know: `STACK.md` lists `@playwright/test@1.66.0` and `@axe-core/playwright@4.14.1` in devDependencies `[VERIFIED: .planning/research/STACK.md:37, 53]`, while `ROADMAP.md` assigns Playwright E2E + axe verification to Phase 5 `[VERIFIED: .planning/ROADMAP.md:75-83]`.
   - What's unclear: Whether Phase 1 needs Playwright installed immediately (which downloads browser binaries) or only `vitest` + `serve`.
   - Recommendation: Keep Phase 1 focused on `vitest` + `serve` (fast install, zero Chromium download delay), and install `@playwright/test` + `@axe-core/playwright` in Phase 5 (or install the npm devDependencies without `playwright install` until Phase 5).

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 16 (`>=20.9.0`), Vitest, PDF generator | ✓ | `v24.12.0` | — |
| npm | Package installation & scripts | ✓ | `11.21.3` | — |
| Git | Version control & GH Actions parity | ✓ | `2.51.2.windows.1` | — |
| PowerShell | Windows shell execution (`d:\PortfolioInternship`) | ✓ | Windows PowerShell 5.1 | Use `$env:VAR='val'` or Node scripts instead of POSIX `VAR=val cmd` |

**Missing dependencies with no fallback:**
- None (all required local runtimes are installed and verified).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest `5.1.2` + `@testing-library/react` `16.3.3` + `jsdom` `31.3.0` + `zod` `4.6.7` |
| Config file | `vitest.config.mts` + `tests/setup.ts` (created in Wave 0) |
| Quick run command | `npx vitest run` |
| Full suite command | `npx next typegen && npx tsc --noEmit && npx eslint . && npx vitest run && npm run build` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-01 | Static export produces `out/index.html`, `out/404.html`, `out/.nojekyll`, and `out/resume/usm-swe-intern-resume.pdf` with `trailingSlash: true` and `images.unoptimized: true` | build / smoke | `npm run build` + PowerShell/Node check on `out/` artifacts (`Test-Path out/.nojekyll, out/index.html, out/resume/usm-swe-intern-resume.pdf`) | ❌ Wave 0 |
| FOUND-02 | `withBasePath()` resolves root (`""`), subpath (`"/PortfolioInternship"`), slash normalization (`"/"`, trailing slashes), and external `https://`/`mailto:` passthrough; subpath `next build` emits subpath-prefixed links | unit + subpath build | `npx vitest run tests/unit/assets.test.ts` + `$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build; Remove-Item Env:NEXT_PUBLIC_BASE_PATH` | ❌ Wave 0 |
| FOUND-03 | `ThemeToggle` renders `44px x 44px` (`min-h-11 min-w-11`) pre-mount fallback (`aria-label="Toggle color theme"`) without mismatch, then toggles Light/Dark via `resolvedTheme` with accessible label; `globals.css` contains `@custom-variant dark`, `@theme inline`, non-colliding tokens, and reduced-motion/print rules | unit + static CSS check | `npx vitest run tests/unit/theme-toggle.test.tsx` | ❌ Wave 0 |
| FOUND-04 | `profile`, `projects` (3–4 featured, required `qaEvidence` & `uiuxArtifacts`), `certificates` (no `#` URLs, valid `https://`), and `leadership` (quantified `impactMetrics`) pass Zod v4 schemas; unique slugs/IDs; every referenced `public/` file exists on disk, uses lowercase kebab-case, and `public/resume/usm-swe-intern-resume.pdf` begins with `%PDF-1.` and ends with `%%EOF`; `CONTENT_GUIDE.md` exists | unit / data-integrity | `npx vitest run tests/unit/content.test.ts` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npx tsc --noEmit && npx vitest run`
- **Per wave merge:** `npx next typegen && npx tsc --noEmit && npx eslint . && npx vitest run && npm run build`
- **Phase gate:** Full suite green (root build AND `NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'` subpath build verified in `out/`, plus manual/static preview smoke check via `npx serve out -l 3000`)

### Wave 0 Gaps
- [ ] `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc` — project scaffold
- [ ] `vitest.config.mts` + `tests/setup.ts` — Vitest + `jsdom` + `vite-tsconfig-paths` + `@testing-library/jest-dom/vitest`
- [ ] `tests/unit/assets.test.ts` — covers `FOUND-02`
- [ ] `tests/unit/theme-toggle.test.tsx` — covers `FOUND-03`
- [ ] `tests/unit/content.test.ts` — covers `FOUND-04` (`profile`, `projects`, `certificates`, `leadership`, `public/resume/usm-swe-intern-resume.pdf` magic bytes, `CONTENT_GUIDE.md` presence)

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Static read-only portfolio (no login/auth) |
| V3 Session Management | no | No sessions or auth cookies |
| V4 Access Control | no | Public portfolio content only |
| V5 Input Validation | yes | Zod v4 `z.url({ protocol: /^https$/ })` and `z.email()` in `src/lib/schemas.ts` preventing `javascript:` / malformed URLs in data files; strict kebab-case regex on `public/` asset paths |
| V6 Cryptography | no | No custom crypto |

### Known Threat Patterns for Static Portfolio Stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| DOM XSS via `javascript:` URLs in JSON/TS content files | Tampering | Enforce `z.url({ protocol: /^https$/ })` on all project/certificate/social URLs in Zod validation tests `[VERIFIED: .planning/research/PITFALLS.md:216]` |
| Reverse tabnabbing on external verification/GitHub links | Elevation of Privilege | Require `rel="noopener noreferrer"` alongside `target="_blank"` on external links `[VERIFIED: .planning/research/PITFALLS.md:215]` |
| Accidental PII exposure in placeholder data or sample PDF | Information Disclosure | Omit IC/matrix numbers, street addresses, and personal phone numbers from `src/data/profile.ts` and `public/resume/usm-swe-intern-resume.pdf`; limit location to `"Penang, Malaysia"` `[VERIFIED: .planning/research/PITFALLS.md:214]` |

## Sources

### Primary (HIGH confidence)
- [01-UI-SPEC.md](file:///D:/PortfolioInternship/.planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-UI-SPEC.md) — Approved visual, typography, color contrast, motion, and hydration-safety contract
- [GEMINI.md](file:///D:/PortfolioInternship/GEMINI.md) & [STACK.md](file:///D:/PortfolioInternship/.planning/research/STACK.md) — Project constraints and locked dependency versions
- [ARCHITECTURE.md](file:///D:/PortfolioInternship/.planning/research/ARCHITECTURE.md) & [PITFALLS.md](file:///D:/PortfolioInternship/.planning/research/PITFALLS.md) — Static-export patterns, directory layout, and failure prevention
- [Next.js Official Docs](https://nextjs.org/docs) — `output: 'export'`, `basePath` normalization, `eslint.config.mjs` flat config, `next typegen && tsc --noEmit`, `vitest.config.mts`, `next/font/google`
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs) — `@custom-variant dark`, `@theme inline`, `@tailwindcss/postcss`
- [Zod v4 Docs](https://zod.dev) — `z.email()`, `z.url({ protocol: /^https$/ })`, unified `error` parameter
- [TypeScript 6.0 Docs](https://www.typescriptlang.org/docs) — `compilerOptions.types` default `[]`
- [Base UI Docs](https://base-ui.com) — `.root { isolation: isolate; }` portal stacking context

### Secondary (MEDIUM confidence)
- [GitHub `pacocoursey/next-themes`](https://github.com/pacocoursey/next-themes) & community React 19 issue threads — `next-themes@0.4.6` React 19 dev-mode `<script>` warning & `cacheComponents` avoidance
- [GitHub `tailwindlabs/prettier-plugin-tailwindcss`](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) — `tailwindStylesheet` configuration for Tailwind v4
- [GitHub `actions/configure-pages`](https://github.com/actions/configure-pages) — avoiding `static_site_generator: next` when using `next.config.ts`

### Tertiary (LOW confidence)
- None (all architectural and configuration claims verified via official docs or repo specs; pending install-time `postinstall` script check noted in Assumptions Log).

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — verified against `STACK.md`, `npmjs.com`, and official framework docs (`next.js`, `tailwindcss`, `zod`, `typescriptlang`)
- Architecture & Tokens: HIGH — verified against `01-UI-SPEC.md`, `ARCHITECTURE.md`, and `PITFALLS.md`
- Pitfalls & Windows DX: HIGH — TypeScript 6 `types: []`, circular CSS variables, PowerShell env syntax, and `actions/configure-pages` verified directly

**Research date:** 2026-12-14
**Valid until:** 2027-01-13 (30 days; stable core stack)
