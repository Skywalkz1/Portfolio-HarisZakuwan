---
name: Haris Zakuwan Portfolio
description: USM Software Engineering internship portfolio combining warm editorial typography with Liquid Glass Mirror refraction and GSAP motion.
colors:
  cobalt-primary: "#1d4ed8"
  cobalt-dark-fill: "#2563eb"
  cobalt-dark-ink: "#60a5fa"
  verified-green: "#166534"
  verified-tint: "#dcfce7"
  verified-dark: "#4ade80"
  verified-dark-tint: "#14532d"
  verified-dark-ink: "#bbf7d0"
  warm-paper: "#faf9f6"
  surface-white: "#ffffff"
  surface-stone: "#f3f2ee"
  border-warm: "#e4e2dd"
  ink-charcoal: "#18181b"
  ink-slate: "#52525b"
  night-canvas: "#0c0c0e"
  night-surface: "#16161a"
  night-elevated: "#222228"
  night-border: "#3f3f46"
  night-ink: "#f4f4f5"
  night-muted: "#a1a1aa"
  destructive-light: "#b91c1c"
  destructive-dark: "#f87171"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 2.5vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "{colors.surface-white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-glass-control:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  chip-glass-pill:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  card-glass-mirror:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: Haris Zakuwan Portfolio

## Overview

**Creative North Star: "Refractive Editorial Precision"**

This portfolio pairs disciplined Swiss-editorial typography and warm paper/charcoal neutrals with **Liquid Glass Mirror** surfaces and purposeful **GSAP** motion. Technical recruiters and hiring leads scan capabilities, project architecture, QA proof, and campus leadership in under 30 seconds without decorative clutter, while frosted refractive layers and diagonal mirror sheen give key interactive surfaces tactile polish.

The palette remains strictly anchored to warm off-white paper (`#faf9f6`) in light mode and deep obsidian charcoal (`#0c0c0e`) in dark mode, paired with editorial cobalt (`#1d4ed8` / `#2563eb` / `#60a5fa`) and verification green (`#166534` / `#4ade80`). Translucent glass fills sit over subtle cobalt and emerald ambient light sources so underlying hues refract smoothly while keeping every body and metadata text pair above WCAG 2.1 AA (`>= 4.5:1`).

**Key Characteristics:**
- Warm editorial paper/charcoal neutrals combined with Liquid Glass Mirror refraction (`12px–16px` backdrop blur + diagonal specular sheen).
- Strictly 4 typographic sizes (`14px`, `16px`, `24px`, `32px–44px`) and 2 weights (`400`, `600`).
- GSAP-choreographed motion (`ThemeToggle` in/out morph, infinite right-to-left framework logo marquee, subtle ScrollTrigger reveals, and hover mirror-sheen sweeps) gated by `gsap.matchMedia()`.
- Zero server runtime dependencies (`output: 'export'` static HTML parity across Vercel and GitHub Pages).

## Colors

The palette preserves warm paper and deep charcoal grounds, deep cobalt action focus, and semantic verification green across opaque, frosted-glass, and print states.

### Primary
- **Editorial Cobalt Fill** (`#1d4ed8` light / `#2563eb` dark): Reserved exclusively for the primary `Download Resume (PDF)` conversion CTA per viewport and the active role filter tab, paired with `#ffffff` ink (`6.70:1` light, `5.17:1` dark).
- **Editorial Cobalt Ink & Focus** (`#1d4ed8` light / `#60a5fa` dark): Used for inline section links (`View all projects`), positioning headlines, organization subtitles, text selection (`::selection`), caret color, and `2px` `:focus-visible` outlines.

### Secondary
- **Verification Green** (`#166534` on `#dcfce7` light / `#4ade80` and `#bbf7d0` on `#14532d` dark): Reserved strictly for real proof and status indicators — internship availability badge, `Email copied` confirmation, passing CI/QA evidence badges, and completed certification counts.

### Neutral
- **Warm Paper & Charcoal Canvas** (`#faf9f6` light / `#0c0c0e` dark): Page canvas and translucent sticky header base.
- **Elevated Surface & Stone/Slate Wells** (`#ffffff` / `#f3f2ee` light; `#16161a` / `#222228` dark): Card surfaces, modal panels, metadata wells, and inactive pill fills, frosted at `72%–88%` opacity in Liquid Glass Mirror layers.
- **Primary & Muted Ink** (`#18181b` / `#52525b` light; `#f4f4f5` / `#a1a1aa` dark): High-contrast editorial typography (`>= 6.17:1` across all surfaces).
- **Hairline Borders** (`#e4e2dd` light / `#3f3f46` dark) & **Destructive** (`#b91c1c` light / `#f87171` dark): Structural card/list dividers and copy-error alerts.

### Named Rules
**The One-Primary-CTA Rule.** Solid cobalt fills appear on at most one primary conversion CTA per viewport (`Download Resume (PDF)`) plus the active project filter button so visual attention stays anchored.

**The High-Opacity Refraction Rule.** Liquid Glass Mirror fills stay at `72%–88%` base opacity (`rgba(255,255,255,0.72–0.88)` light, `rgba(22,22,26,0.72–0.88)` dark) so scrolled content behind glass never pulls text contrast below `4.5:1`.

## Typography

**Display Font:** `Archivo` (weight `600`, self-hosted via `next/font/google`, fallback `system-ui, sans-serif`)
**Body Font:** `Public Sans` (weights `400`, `600`, self-hosted via `next/font/google`, fallback `system-ui, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (weight `400`, self-hosted via `next/font/google`, fallback `ui-monospace, monospace`)

**Character:** Geometric grotesk display headers paired with crisp humanist body copy and tabular monospace metadata create a technical specification-sheet rhythm without faux-bold distortion.

### Hierarchy
- **Display** (`600`, `clamp(2rem, 1.5rem + 2.5vw, 2.75rem)`, `1.1`, `-0.03em` tracking): Candidate `h1` identity and sub-route page titles with `text-wrap: balance`.
- **Headline** (`600`, `1.5rem` / `24px`, `1.2`, `-0.025em` tracking): Major section `h2` headings (`Featured Projects`, `Technical Stack & Engineering Practices`, `Certifications`, `USM Leadership`) and modal titles.
- **Title** (`600`, `1rem` / `16px`, `1.3`): Card headings (`h3`) and Hero role positioning line, distinguished from `16px` body text via `Archivo` SemiBold.
- **Body** (`400`, `1rem` / `16px`, `1.6`): Descriptions, summaries, and highlight bullets constrained to `65ch–75ch` (`max-w-[70ch]`).
- **Label & Metadata** (`600` Public Sans / `400` JetBrains Mono, `0.875rem` / `14px`, `1.4`): Navigation items, buttons, badges, credential IDs, framework stream labels, and `tabular-nums` dates/counts.

### Named Rules
**The Two-Weight Ceiling Rule.** Only `400` and `600` weights are loaded (`strong, b { font-weight: 600 }`); `font-bold` (`700`) and semibold `JetBrains Mono` (`600`) are prohibited to eliminate browser faux-bolding.

## Layout

Content aligns along a single `max-w-5xl` (`1024px`) centered column with `24px` (`px-6`) horizontal gutters across header, `<main id="main-content">`, and footer. Vertical rhythm follows an 8-point multiple-of-4 scale (`4px`, `8px`, `16px`, `24px`, `32px`, `48px`, `64px`) with strictly more space above headings (`48px–64px`) than below (`16px–24px`).

Interactive controls enforce a `44px` (`min-h-11`) minimum hit target, `html` sets `scroll-padding-top: 5rem` (`80px`) for sticky header clearance, and the root container applies `overflow-x-clip` while the GSAP framework marquee wraps inside `overflow-hidden` with edge fade masks so `375px` mobile viewports never scroll horizontally.

## Elevation & Depth

Depth uses **Liquid Glass Mirror** layering rather than heavy opaque drop shadows:
- **Ambient Refractive Layer:** Fixed `pointer-events-none` cobalt (`--accent-fill`) and verification-green (`--verified`) radial orbs behind the root canvas provide subtle color variation for frosted layers to refract.
- **Frosted Refractive Surfaces (`.glass-header`, `.glass-mirror`, `.glass-modal`, `.glass-control`):** Combine `72%–88%` translucent fills with `backdrop-filter: blur(12px–16px) saturate(145%–160%)` and crisp `1px` specular borders.
- **Mirror Sheen & Edge Highlights:** Diagonal `135deg` surface gradients paired with `inset 0 1px 0` top-edge and `inset 1px 0 0` left-edge specular highlights mimic polished mirror glass, plus a GPU-composited `.glass-sheen-layer` (`110deg` highlight sweep) driven by GSAP on card hover and theme toggle.
- **Reduced Transparency & Print Fallbacks:** `@media (prefers-reduced-transparency: reduce)` and `@media print` strip `backdrop-filter` and gradients back to solid editorial surfaces.

### Named Rules
**The Single-Blur-Layer Rule.** Apply `backdrop-filter` only to top-level glass containers (sticky header, primary cards, modal dialog, and controls); nested metric wells and tool tags inside a glass card stay flat without stacked blur passes.

## Shapes

- **Primary Containers & Controls (`6px` / `rounded-md`):** Uniform crisp radius across glass cards, buttons, navigation pills, and desktop modal popups.
- **Mobile Bottom Sheet (`12px` top corners / `rounded-t-xl`):** Applied to the Quick-View dialog on viewports `< 640px`.
- **Inline Badges & Tags (`4px` / `rounded`):** Compact radius for monogram badge, role chips, and monospace stack pills.

## Components

### Buttons & Interactive Controls
- **Primary (`button-primary`):** Solid `--accent-fill` (`#1d4ed8` / `#2563eb`), `#ffffff` text, `44px` min height, `16px` horizontal padding.
- **Glass Control (`button-glass-control` / `.glass-control`):** Frosted fill with `1px` specular border, top-edge highlight, `44px` min height; used for `Copy email`, header `Resume`, `Quick View Evidence`, inactive role filters, and `ThemeToggle`.
- **ThemeToggle:** Renders a `44px x 44px` `disabled` placeholder with `aria-label="Toggle color theme"` on SSR (`CLS = 0`), then animates outgoing (`Sun`/`Moon`) out (`y: 10, scale: 0.35, rotation: 90, autoAlpha: 0`) and incoming in (`y: -10 -> 0, scale: 0.35 -> 1, rotation: -90 -> 0`) with a diagonal mirror sheen sweep via GSAP (`useGSAP` + `gsap.matchMedia()`).

### Chips & Framework Marquee
- **Glass Pill (`.glass-pill`):** Frosted stone/slate pill (`4px 8px` padding) with top specular edge highlight.
- **Right-to-Left Framework Marquee (`TechMarquee`):** Full-width `overflow-hidden` stream with edge fade mask (`marquee-mask`), animating official vector SVG framework emblems (`React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `GSAP`, `Flutter`, `Node.js`, `Python`, `Playwright`, `Vitest`, `Firebase`, `Figma`, `Zod`, `Git`) smoothly right-to-left (`xPercent: -50`, `duration: 34s`, `ease: "none"`, `repeat: -1`). Pauses automatically on hover, keyboard focus, offscreen scroll (`IntersectionObserver`), hidden tab (`visibilitychange`), or via the `44px` Pause/Resume control, and collapses to a static wrapped grid under `prefers-reduced-motion: reduce`.

### Cards & Quick-View Modal
- **Glass Mirror Cards (`.glass-mirror`):** Used on the Hero Quick-Facts strip, Project cards, Contact CTA card, `/certificates` cards, `/leadership` cards, and the interactive `LanyardBadge` card holder, featuring diagonal mirror sheen and a GSAP hover sheen sweep (plus `-2px` `y` lift on `[data-glass-lift]` cards).
- **Interactive Physics Lanyard (`LanyardBadge`):** Hero-right elastic lanyard strap + two-sided Liquid Glass Mirror acrylic ID card holder (`228px x 324px`). Uses a damped spring-pendulum `requestAnimationFrame` loop (`touch-action: none`, elastic SVG Bezier strap narrowing under tension, auto-sleep at rest, disabled under `prefers-reduced-motion`) and a 3D `preserve-3d` GSAP `rotationY` flip (`0.62s power3.inOut`) exposing image slots on both sides (`avatarPath` front, `badgeBackImagePath` back) plus a `44px` keyboard `Flip card to back` control.
- **Quick-View Modal (`@base-ui/react/dialog`):** Uses `.glass-modal` (`max-h-[90dvh]` mobile / `85dvh` desktop), `.glass-header` sticky title bar, proper `h2` (`Dialog.Title`) -> `h3` section headings, and a GSAP `scale: 0.97 -> 1, y: 12 -> 0` entrance gated by `prefers-reduced-motion`.

### Navigation
- **Sticky Glass Header (`.glass-header`):** Frosted top bar (`z-30`) with `HZ` monogram, 4 desktop routes (`Home`, `Projects`, `Certificates`, `Leadership` with `aria-current="page"`), `Resume` download, `ThemeToggle`, and a wrapped `44px`-tall mobile nav strip (`< md`).

## Do's and Don'ts

### Do:
- **Do** keep every text pairing at `>= 4.5:1` contrast in both light (`#faf9f6`) and dark (`#0c0c0e`) themes by keeping glass opacity at `72%–88%`.
- **Do** wrap every GSAP animation in `useGSAP()` + `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` and animate only compositor properties (`x`, `y`, `xPercent`, `scale`, `rotation`, `autoAlpha`).
- **Do** provide pause controls and static wrapped fallbacks for continuous motion (`TechMarquee`) and opaque fallbacks for `prefers-reduced-transparency: reduce`.
- **Do** use `lucide-react` icons (or clean authored vector SVGs for framework emblems) with `aria-hidden="true"` beside visible text labels.

### Don't:
- **Don't** stack `backdrop-filter` blur inside nested child elements inside a `.glass-mirror` card.
- **Don't** use gradient text, eyebrows/kickers above headings, section numbers (`01 / 02`), percentage skill bars, or `font-bold` (`700`).
- **Don't** leave below-the-fold sections stuck at `opacity: 0` without a reduced-motion / immediate-scroll safeguard.
- **Don't** emit raw `text-xs` (`12px`) or raw Unicode arrows (`→`, `↗`, `✓`) in UI components.
