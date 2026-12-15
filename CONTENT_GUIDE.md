# Content Swap Guide

This portfolio ships with **placeholder USM Software Engineering candidate data** so you can verify static builds, theming, filtering, and accessibility before publishing your own credentials.

Replace all placeholder entries (`isPlaceholder: true`) before sending applications to recruiters.

## 1. Files to Replace

| File | Purpose |
|------|---------|
| `src/data/profile.ts` | Candidate identity, USM academic details, contact links, resume metadata, and 3-category tech stack |
| `src/data/projects.ts` | Curated engineering, QA/testing, and UI/UX projects (`3–4` items marked `featured: true`) |
| `src/data/certificates.ts` | Technical certifications with issuer, date, credential ID, and real verification links |
| `src/data/leadership.ts` | USM society, hackathon, and mentoring roles with quantified `impactMetrics` |
| `public/resume/resume-haris-zakuwan.pdf` | Your exported PDF resume served by the global Download Resume CTA |

## 2. Field-by-Field Swap Checklist

1. **`src/data/profile.ts`**
   - Update `name`, `headline`, `tagline`, `expectedGraduation`, `availability`, and optional `cgpa` (remove `cgpa` cleanly if you prefer not to publish it).
   - Replace `email`, `githubUrl`, and `linkedinUrl` with your real `https://` URLs.
   - Update `resumeDownloadFilename` (letters, numbers, `_`, `-` ending in `.pdf`) and remove `isPlaceholder: true` (or set `false`).
   - Keep `techStack` grouped into `Development`, `QA & Testing`, and `UI/UX & Tooling`.
2. **`src/data/projects.ts`**
   - Replace each project with your real work, keeping `featured: true` on **3 to 4** flagship projects and unique lowercase kebab-case `slug` values.
   - Keep `qaEvidence` (`strategy`, `coverageOrMetrics`, `bugOrEdgeCaseNotes`) and `uiuxArtifacts` (`designGoal`, `wireframeOrFlowSummary`, `accessibilityNotes`) populated on every project.
   - Optional fields (`links.live`, `links.figma`, `thumbnailPath`, `qaEvidence.ciStatus`) may be omitted cleanly when absent.
   - Use `https://` URLs only (never `http://`, `javascript:`, or `#`).
3. **`src/data/certificates.ts`**
   - Replace each entry with real credentials, unique lowercase kebab-case `id` values, and real `https://` `verifyUrl` links.
   - Assign each certificate to `'software-dev'`, `'qa-testing'`, or `'ui-ux-cloud'`.
4. **`src/data/leadership.ts`**
   - Replace with your USM clubs, hackathons, or peer mentoring roles, unique `id` values, and quantified `impactMetrics`.
5. **`public/resume/resume-haris-zakuwan.pdf`**
   - Overwrite this file directly with your final PDF resume (keep the filename lowercase kebab-case or update `profile.resumePath` to match).

## 3. Public Asset Naming Rules

- All paths under `public/` MUST start with `/` and use **strictly lowercase kebab-case** (`/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/`), e.g. `/resume/resume-haris-zakuwan.pdf` or `/projects/clinic-queue-thumb.png`.
- Case mismatches work on Windows NTFS during development but return `404` on Linux-hosted GitHub Pages / Vercel CDNs.

## 4. Privacy Guardrails

Because this repository and the compiled `out/` bundle are publicly accessible:

- **NEVER** commit your Malaysian IC / MyKad number or USM student matrix number.
- **NEVER** commit a home street address (keep `location` at city/country level, e.g. `"Penang, Malaysia"`).
- **NEVER** commit personal phone numbers in `src/data/*.ts` or `public/resume/resume-haris-zakuwan.pdf`.

## 5. Pre-Deploy Verification Commands

Run these checks from the repository root after editing content:

```powershell
npx tsc --noEmit
npx vitest run
npm run build
$env:NEXT_PUBLIC_BASE_PATH='/PortfolioInternship'; npm run build; Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```
