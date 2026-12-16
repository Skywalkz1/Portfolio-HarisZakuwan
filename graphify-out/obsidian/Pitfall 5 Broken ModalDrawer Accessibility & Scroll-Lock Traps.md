---
title: "Pitfall 5: Broken Modal/Drawer Accessibility & Scroll-Lock Traps"
source_file: ".planning/research/PITFALLS.md"
type: "rationale"
layer: "Research & Architecture"
community: "Static Export & A11y Pitfalls"
community_id: 16
degree: 3
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L115-L139"
rationale: "Hand-rolled overlays fail focus trapping, Safari focus return, scrollbar width compensation, and route-transition scroll-lock cleanup; solved with accessible dialog primitives and clean unmount on navigation."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Static_Export__A11y_Pitfalls
  - layer/Research__Architecture
---

# Pitfall 5: Broken Modal/Drawer Accessibility & Scroll-Lock Traps

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `3` · **Community:** [[_COMMUNITY_Static Export & A11y Pitfalls|Static Export & A11y Pitfalls]]

## Connections
- [[@base-uireact 1.9.0 Dialog & Drawer (Replacing Unmaintained vaul)]] - `rationale_for` [INFERRED]
- [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] - `references` [EXTRACTED]
- [[WAI-ARIA Authoring Practices Guide (APG) — Dialog (Modal) Pattern]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Static_Export__A11y_Pitfalls