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
| `public/images/` | Optional front/back lanyard badge images (e.g. `profile-haris.jpg`, `badge-back.jpg`) linked via `profile.avatarPath` and `profile.badgeBackImagePath` |
| `public/projects/` | Optional project webpage screenshots (e.g. `bijak-ppdk.png`) linked via `project.thumbnailPath` |
| `public/certificates/` | Optional certificate images or PDFs (e.g. `google-data-analytics.png` / `.pdf`) linked via `imagePath` / `pdfPath` |
| `public/leadership/` | Optional USM leadership event photos (e.g. `pmi-usm-welfare.jpg`) linked via `leadership.imagePath` |

## 2. Field-by-Field Swap Checklist

1. **`src/data/profile.ts`**
   - Update `name`, `headline`, `tagline`, `expectedGraduation`, `availability`, and optional `cgpa` (remove `cgpa` cleanly if you prefer not to publish it).
   - Add `avatarPath: '/images/profile-haris.jpg'` (front lanyard badge photo) and optional `badgeBackImagePath: '/images/badge-back.jpg'` (back lanyard badge image) once you drop images into `public/images/`.
   - Replace `email`, `githubUrl`, and `linkedinUrl` with your real `https://` URLs.
   - Update `resumeDownloadFilename` (letters, numbers, `_`, `-` ending in `.pdf`) and remove `isPlaceholder: true` (or set `false`).
   - Keep `techStack` grouped into `Development`, `QA & Testing`, and `UI/UX & Tooling`.
2. **`src/data/projects.ts`**
   - Replace each project with your real work, keeping `featured: true` on **3 to 4** flagship projects and unique lowercase kebab-case `slug` values.
   - Add `thumbnailPath: '/projects/<slug>.png'` for the cover screenshot and `screenshots: ['/projects/<slug>/screen-1.png', '/projects/<slug>/screen-2.png']` for extra Quick View modal slides, then populate `links: { repo: 'https://github.com/...', live: 'https://...' }`.
   - Keep `qaEvidence` (`strategy`, `coverageOrMetrics`, `bugOrEdgeCaseNotes`) and `uiuxArtifacts` (`designGoal`, `wireframeOrFlowSummary`, `accessibilityNotes`) populated on every project.
   - Optional fields (`links.live`, `links.figma`, `thumbnailPath`, `qaEvidence.ciStatus`) may be omitted cleanly when absent.
   - Use `https://` URLs only (never `http://`, `javascript:`, or `#`).
3. **`src/data/certificates.ts`**
   - Replace or append entries with real credentials, unique lowercase kebab-case `id` values, and Coursera `https://coursera.org/verify/...` links in `verifyUrl`.
   - Add `imagePath: '/certificates/<id>.png'` (recommended for fast card + modal preview) and/or `pdfPath: '/certificates/<id>.pdf'`.
   - Assign each certificate to `'software-dev'`, `'qa-testing'`, or `'ui-ux-cloud'`.
4. **`src/data/leadership.ts`**
   - Replace with your USM clubs, hackathons, or peer mentoring roles, unique `id` values, and quantified `impactMetrics`.
   - Add `imagePath: '/leadership/<id>.jpg'` (cover) and/or `images: ['/leadership/<id>/photo-1.jpg', '/leadership/<id>/photo-2.jpg']` plus optional `imageCaption` to showcase multiple event or contribution photos.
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
