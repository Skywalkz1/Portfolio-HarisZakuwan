---
title: "Phase 3: Multi-Role Project Explorer, Quick-View Drawer & Case Studies"
type: roadmap-item
phase: 3
status: planned
layer: "Planning & Roadmap"
requirements: "PROJ-01, PROJ-02, PROJ-03, PROJ-04"
plans_done: "0/TBD"
tags:
  - map/roadmap
  - phase/03
aliases:
  - Phase 3
---

# Phase 3 — Multi-Role Project Explorer, Quick-View Drawer & Case Studies

> [!todo] Status: `planned` (Depends on [[Phase 2 - 30-Second Home Overview|Phase 2]])
> Back to [[04 - Roadmap, Phases & Requirements|Roadmap Hub]] · [[00 - Project Map|Project Map]]

## Planned Deliverables

- **PROJ-01:** `/projects` discipline & tech-stack filter with `?role=` URL query sync and empty-state reset (building on [[ProjectShowcase.tsx]]).
- **PROJ-02:** Keyboard-accessible Quick-View `@base-ui/react` Dialog/Drawer ([[@base-uireact 1.9.0 (Dialog & Drawer)]]) with focus trapping, `Escape` close, and focus restoration.
- **PROJ-03:** Statically pre-rendered `/projects/[slug]` deep-dive case study routes via `generateStaticParams()` using [[getAllProjectSlugs()]] and [[getProjectBySlug()]].
- **PROJ-04:** Structured Engineering Architecture, **QA & Testing Proof**, and **UI/UX Artifacts** on every project modal and `/projects/[slug]` route.
