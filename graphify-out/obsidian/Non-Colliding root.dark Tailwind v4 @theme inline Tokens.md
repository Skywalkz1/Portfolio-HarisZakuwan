---
title: "Non-Colliding :root/.dark Tailwind v4 @theme inline Tokens"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 4
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L105-L110"
rationale: "Defines raw CSS variables without the --color- prefix (--canvas, --surface, --ink) and maps them inside @theme inline alongside @custom-variant dark to avoid circular CSS variables and allow runtime dark-mode resolution."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Non-Colliding :root/.dark Tailwind v4 @theme inline Tokens

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `4` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[Editorial LightDark WCAG AA Color System]] - `implements` [EXTRACTED]
- [[Flash-Free next-themes ThemeProvider]] - `conceptually_related_to` [EXTRACTED]
- [[GPU-Only Motion & Reduced-Motion Contract]] - `conceptually_related_to` [EXTRACTED]
- [[WR-01 Incomplete @media print Dark-Mode Token Reset]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs