# Phase 2: App Shell, Zero-Friction Conversion & 30-Second Home Overview - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-12-15
**Phase:** 2-app-shell-zero-friction-conversion-30-second-home-overview
**Areas discussed:** Site Navigation & Shared App Shell, Home Page (/) Length & Teaser Split, Hero, Mobile Header & CTA Placement

---

## Site Navigation & Shared App Shell

| Option | Description | Selected |
|--------|-------------|----------|
| Shared App Shell in `layout.tsx` | Extract `SiteHeader` + `SiteFooter` from `page.tsx` into `layout.tsx` so all routes share one nav, Resume CTA, and `ThemeToggle` | ✓ |
| Keep Header/Footer inside `page.tsx` | Defer extraction until Phase 3 | |

| Option | Description | Selected |
|--------|-------------|----------|
| Multi-page routes (`/`, `/projects`, `/certificates`, `/leadership`) + lightweight real pages now | Every nav and teaser link returns HTTP 200 in Phase 2 before Phases 3–4 expand them | ✓ |
| Keep `#section` anchors on `/` | Switch nav links to multi-page routes in Phases 3–4 | |

| Option | Description | Selected |
|--------|-------------|----------|
| Subtle `surface-muted` pill + `text-ink` with `aria-current="page"` | Matches existing hover style via `usePathname()` | ✓ |
| Underline / `accent-ink` text only | Minimal underline active state | |
| You decide | Agent discretion | |

**User's choice:** Shared App Shell in `layout.tsx`, multi-page routes with lightweight static pages shipped in Phase 2, and subtle `surface-muted` active pill with `aria-current="page"`.
**Notes:** User also asked whether to store local certificate credentials as images or PDFs; recommended PDF (`public/certificates/<id>.pdf`) and logged under Phase 4 (`CERT-02`) Deferred Ideas.

---

## Home Page (/) Length & Teaser Split

| Option | Description | Selected |
|--------|-------------|----------|
| Compact 30-second overview | Hero, Quick Facts, 4 Featured Projects, Tech Stack, Work Experience, plus 2-item teaser previews with "View all →" links to `/certificates` and `/leadership` | ✓ |
| Full inline sections on `/` | Render all 6 certifications and 4 leadership cards on `/` + header links | |
| Ultra-minimal `/` | Hero, Quick Facts, Featured Projects, Tech Stack, and count-only teaser cards | |

| Option | Description | Selected |
|--------|-------------|----------|
| Show Sri Ranting work experience on both `/` (compact card) and `/leadership` (full section) | 30-second recruiters see real POS UX work history immediately | ✓ |
| Move strictly to `/leadership` | Keep `/` purely academic/projects/skills | |

| Option | Description | Selected |
|--------|-------------|----------|
| Keep working `ProjectShowcase` on `/` + add "View all projects →" link to `/projects` | Reuses existing UI with zero rework | ✓ |
| Static featured cards only on `/` | Move interactive role filtering strictly to `/projects` | |

**User's choice:** Compact 30-second overview on `/` with 2-item teasers, Sri Ranting experience shown on both `/` and `/leadership`, and existing `ProjectShowcase` retained on `/` with link to `/projects`.
**Notes:** Aligns with `/ponytail` lean reuse.

---

## Hero, Mobile Header & CTA Placement

| Option | Description | Selected |
|--------|-------------|----------|
| Compact inline mobile nav strip below header | `Home`, `Projects`, `Certificates`, `Leadership` with `min-h-11` targets, zero JS menu bloat | ✓ |
| Collapsible hamburger menu on mobile | Keeps sticky header to 1 row until tapped | |

| Option | Description | Selected |
|--------|-------------|----------|
| Keep Hero at 4 grouped actions | `Download Resume`, `Copy email`, `GitHub`, `LinkedIn` per `01-UI-SPEC.md` (`mailto:` in Contact CTA + `SiteFooter`) | ✓ |
| Add explicit `mailto:` "Email" button in Hero | 5 buttons in Hero CTA row | |

| Option | Description | Selected |
|--------|-------------|----------|
| Compact global `SiteFooter` conversion bar on all routes + prominent Contact CTA block on `/` | Avoids repeating a large box on every subpage while keeping global conversion everywhere | ✓ |
| Full Contact CTA card inside `SiteFooter` on every route | Identical prominent box on all routes | |

**User's choice:** Compact inline mobile nav strip, 4 grouped Hero CTA actions, and compact global `SiteFooter` conversion bar with full Contact CTA card on `/`.
**Notes:** Zero scope creep; consistent with `01-UI-SPEC.md`.

---

## Agent Discretion
- Exact component file paths under `src/components/layout/` and compact card styling rhythm within `01-UI-SPEC.md` constraints.

## Deferred Ideas
- **Phase 4 (`CERT-02`):** Store clickable local certificate credentials as PDFs under `public/certificates/<id>.pdf` (external Coursera/Credly `verifyUrl` preferred when available, local PDF fallback opening in a new tab; optional WebP/PNG thumbnails only if desired later).
