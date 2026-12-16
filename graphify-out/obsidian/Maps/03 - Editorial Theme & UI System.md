---
title: "03 - Editorial Theme & UI System Map"
type: map-hub
layer: "App & UI"
status: verifying
phase: 1
tags:
  - map/hub
  - layer/ui
aliases:
  - Editorial Theme Hub
  - UI System Map
---

# 03 — Editorial Theme & UI System Map

> [!abstract] Flash-Free Light/Dark Editorial UI, Liquid Glass Mirror & GSAP Motion
> Back to [[00 - Project Map|Project Map]] · Spec: [[Design System Haris Zakuwan Portfolio]] · [[Liquid Glass Mirror Elevation & Refraction System]]

## Component Tree & Theme Architecture

```mermaid
flowchart TB
    LAYOUT["layout.tsx"] --> PROVIDER["ThemeProvider.tsx"]
    CSS["refstylesheetsrcappglobals.css"] --> LAYOUT
    PROVIDER --> HEADER["SiteHeader.tsx"]
    HEADER --> NAV["SiteNav.tsx"]
    HEADER --> TOGGLE["ThemeToggle.tsx"]
    PROVIDER --> MOTION["MirrorMotion.tsx"]
    MOTION --> PAGE["apppage.tsx"]
    MOTION --> PROJ["projectspage.tsx"]
    MOTION --> CERT["certificatespage.tsx"]
    MOTION --> LEAD["leadershippage.tsx"]
    PAGE --> MARQUEE["TechMarquee.tsx"]
    PAGE --> COPY["CopyEmailButton.tsx"]
    PAGE --> SHOWCASE["ProjectShowcase.tsx"]
    PAGE --> WORK["WorkExperienceList.tsx"]
    PROVIDER --> FOOTER["SiteFooter.tsx"]

    class LAYOUT internal-link;
    class PROVIDER internal-link;
    class CSS internal-link;
    class HEADER internal-link;
    class NAV internal-link;
    class TOGGLE internal-link;
    class MOTION internal-link;
    class PAGE internal-link;
    class PROJ internal-link;
    class CERT internal-link;
    class LEAD internal-link;
    class MARQUEE internal-link;
    class COPY internal-link;
    class SHOWCASE internal-link;
    class WORK internal-link;
    class FOOTER internal-link;
```

*(Note: `CSS` links to [[refstylesheetsrcappglobals.css|globals.css]], the `src/app/globals.css` stylesheet node.)*

## Design Tokens, Motion & Interactive Controls

- **Color Tokens ([[refstylesheetsrcappglobals.css|globals.css]] & [[Design System Haris Zakuwan Portfolio|DESIGN.md]]):**
  - Warm paper (`#faf9f6`) / charcoal (`#0c0c0e`) grounds with editorial cobalt (`#1d4ed8` / `#2563eb` / `#60a5fa`) and verification green (`#166534` / `#4ade80`), plus **Liquid Glass Mirror** frosted surfaces (`72%–88%` opacity, `backdrop-filter`).
  - Mapped dynamically via `@theme inline` + `@custom-variant dark`, `@media (prefers-reduced-motion: reduce)`, `@media (prefers-reduced-transparency: reduce)`, and `@media print`.
- **Self-Hosted Typography ([[layout.tsx]]):** [[archivo]] (`600`), [[publicSans]] (`400`, `600`), [[jetbrainsMono]] (`400`) bundled into `out/_next/static/media/`.
- **App Shell & Motion ([[SiteHeader.tsx]], [[SiteNav.tsx]], [[SiteFooter.tsx]], [[MirrorMotion.tsx]], [[TechMarquee.tsx]]):**
  - `SiteNav` renders active trailing-slash nav pills across `/`, `/projects/`, `/certificates/`, `/leadership/`.
  - `TechMarquee` animates 14 framework SVG emblems right-to-left via GSAP `useGSAP` + `gsap.matchMedia()`, pausing on hover, focus, offscreen, hidden tab, or Pause button.
  - `ThemeToggle` morphs Sun/Moon via GSAP and uses `useSyncExternalStore` for zero-CLS SSR mounting.
- **Interactive Showcase ([[ProjectShowcase.tsx]] & [[CopyEmailButton.tsx]]):** Role-track filter pills, `@base-ui/react/dialog` Quick View Evidence modal, and `aria-live="polite"` clipboard email copy.
