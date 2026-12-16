---
title: "Phase 5: Responsive Polish, Custom 404 & Static-Bundle Verification"
type: roadmap-item
phase: 5
status: planned
layer: "Planning & Roadmap"
requirements: "QUAL-01, QUAL-02"
plans_done: "0/TBD"
tags:
  - map/roadmap
  - phase/05
aliases:
  - Phase 5
---

# Phase 5 — Responsive Polish, Custom 404 & Static-Bundle Verification

> [!todo] Status: `planned` (Depends on [[Phase 3 - Multi-Role Explorer & Case Studies|Phase 3]] & [[Phase 4 - Credentials & USM Leadership|Phase 4]])
> Back to [[04 - Roadmap, Phases & Requirements|Roadmap Hub]] · [[00 - Project Map|Project Map]]

## Planned Deliverables

- **QUAL-01:** Cross-viewport responsive polish (`375px`, `768px`, `1024px`, `1440px`), semantic landmarks, visible `2px` focus rings, and custom `not-found.tsx`.
- **QUAL-02:** Automated Playwright E2E + `@axe-core/playwright` WCAG 2.1 AA suite executed against `npx serve out -l 3000` (covering direct `/projects/[slug]/` loads, role filtering, modal keyboard flow, theme persistence, PDF download, email copy, and `NEXT_PUBLIC_BASE_PATH` subpath parity).
