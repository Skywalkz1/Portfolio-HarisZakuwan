# USM Software Engineering Internship Portfolio

<!-- Add live demo URL -->

A static Next.js portfolio built for **Haris Zakuwan Bin Sa-udi** (Software Engineering undergraduate at Universiti Sains Malaysia) targeting Software Development, QA & Testing, and UI/UX internship opportunities.

## Overview

Designed for recruiters and engineering managers to quickly review technical experience, engineering depth, QA evidence, and UI/UX thinking:

- **Home (`/`)**: Hero introduction with typewriter headline, interactive draggable/flippable lanyard badge (`LanyardBadge`), PDF resume download, copy-email action, tech stack marquee, featured projects, work experience, and previews of certifications and campus leadership.
- **Projects (`/projects`)**: Filterable showcase (`All Projects`, `Software Dev`, `QA & Testing`, `UI/UX`) with interactive project detail dialogs (`@base-ui/react` Dialog) inspecting engineering highlights, QA strategy/coverage, UI/UX accessibility notes, and screenshot galleries.
- **Certifications (`/certificates`)**: Track-filtered credential gallery (`All Tracks`, `Software Dev`, `QA & Testing`, `UI/UX & Cloud`) with preview modal, PDF/image support, and external verification links.
- **Experience & Leadership (`/leadership`)**: Applied work experience and USM campus leadership cards with quantified impact metrics and multi-image lightbox galleries.
- **Theming, Motion & Validation**: System-aware light/dark theme toggle (`next-themes`), `prefers-reduced-motion`-safe GSAP animations, and Zod schema validation enforcing unique IDs/slugs and lowercase kebab-case asset paths in unit tests.

## Tech Stack

| Category | Tools |
| --- | --- |
| **Framework** | Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript 6 |
| **Styling & UI** | Tailwind CSS v4, `@base-ui/react`, `lucide-react`, `next-themes`, `clsx`, `tailwind-merge` |
| **Animation** | GSAP (`gsap`, `@gsap/react`) |
| **Validation** | Zod |
| **Testing & Quality** | Vitest, Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`), `jsdom`, ESLint, Prettier (`prettier-plugin-tailwindcss`) |

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml              # CI checks + static GitHub Pages deployment
├── public/                     # Static assets (lowercase kebab-case paths)
│   ├── certificates/           # Certificate previews (.png/.jpg/.jpeg) and PDFs
│   ├── images/                 # Profile / lanyard badge images
│   ├── leadership/             # Campus leadership & event photos
│   ├── projects/               # Project screenshots grouped by slug
│   ├── resume/                 # Downloadable PDF resume
│   └── work-experience/        # Work & tutoring gallery images
├── src/
│   ├── app/                    # App Router pages (/, /projects, /certificates, /leadership)
│   ├── components/             # UI components (landing, layout, certificates, motion, shared, ui)
│   ├── data/                   # Typed portfolio content (profile, projects, certificates, leadership)
│   ├── lib/                    # Content helpers, basePath asset helpers, labels, Zod schemas
│   └── types/                  # Shared TypeScript interfaces
├── tests/
│   ├── setup.ts                # Vitest DOM/test setup
│   └── unit/                   # Unit & schema integrity tests
├── CONTENT_GUIDE.md            # Field-by-field content swap checklist & privacy rules
├── next.config.ts              # Static export & NEXT_PUBLIC_BASE_PATH config
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js** 22+ (matches `.github/workflows/deploy.yml`)
- **npm**

### Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Generate the static production bundle in `out/` |
| `npm run lint` | Run ESLint across the repository |
| `npm run type-check` | Generate Next.js route types and run `tsc --noEmit` |
| `npm test` | Run the Vitest unit and content-validation test suite (`vitest run`) |
| `npm run format:check` | Check Prettier formatting across `src/` and `tests/` |

## Customizing Content

All portfolio copy, links, and media references live in `src/data/` (`profile.ts`, `projects.ts`, `certificates.ts`, `leadership.ts`) with static files stored under `public/`.

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for the field-by-field replacement checklist, `public/` lowercase kebab-case naming rules, and privacy guardrails (never commit IC/matrix numbers, street addresses, or personal phone numbers).

## Deployment & Verification

This project builds as a fully static export (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` in `next.config.ts`) into `./out`.

- **GitHub Pages CI/CD**: Pushing to `main` or `master` triggers `.github/workflows/deploy.yml`, which runs `npm ci`, `npm run type-check`, `npm run lint`, `npm test`, and `npm run build` (injecting `NEXT_PUBLIC_BASE_PATH` from `actions/configure-pages`) before deploying `./out` to GitHub Pages.
- **Testing subpath builds locally**:

  **PowerShell (Windows):**
  ```powershell
  $env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build; Remove-Item Env:NEXT_PUBLIC_BASE_PATH
  ```

  **Bash (macOS/Linux):**
  ```bash
  NEXT_PUBLIC_BASE_PATH=/PortfolioInternship npm run build
  ```

### Pre-Deploy Verification

Run the full check suite before pushing:

```bash
npm run type-check
npm run lint
npm test
npm run format:check
npm run build
```
