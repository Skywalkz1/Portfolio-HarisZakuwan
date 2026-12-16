---
title: "Gap: Post-Polish Live Browser, OS Dark Mode & Axe WCAG Audit"
type: roadmap-item
phase: 1
status: gap
layer: "Verification & Gaps"
requirements: "FOUND-03, QUAL-01, QUAL-02"
tags:
  - map/gap
  - testing/a11y
aliases:
  - Post-Polish Browser Audit Gap
---

# Gap — Post-Polish Browser, OS Dark Mode & Axe Verification

> [!todo] Pending Human UAT & Phase 5 Automation
> Back to [[05 - Verification, Tests & Open Gaps|Verification Hub]] · [[Phase 01 User Acceptance Testing]] · [[Phase 02 User Acceptance Testing]]

- **What was already verified:** Pre-polish `out/` bundle passed `1440x900` & `375x812` zero overflow, Light/Dark toggle & reload persistence, filter + Quick View + Copy Email, and PDF HTTP 200.
- **What remains pending:**
  1. Visual re-check of `npx serve out -l 3000` after post-polish `break-words` & hero `h1` clamp edits.
  2. First-visit `prefers-color-scheme: dark` emulation with fresh `localStorage`.
  3. `768px` / `1024px` viewports, `out/404.html`, full Tab `:focus-visible` ring sweep, and automated `@axe-core/playwright` contrast check.
