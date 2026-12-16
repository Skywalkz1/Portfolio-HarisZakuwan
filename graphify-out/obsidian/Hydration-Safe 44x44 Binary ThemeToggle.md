---
title: "Hydration-Safe 44x44 Binary ThemeToggle"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 4
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L148-L157"
rationale: "Renders a fixed 44px x 44px disabled placeholder until mounted to avoid SSR hydration mismatches and CLS, then toggles binary resolvedTheme Light/Dark without a confusing 3rd 'system' click state."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Hydration-Safe 44x44 Binary ThemeToggle

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `4` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[Flash-Free next-themes ThemeProvider]] - `references` [EXTRACTED]
- [[Phase 1 Editorial Verification Shell (srcapppage.tsx)]] - `references` [EXTRACTED]
- [[UI State Considerations & Backstop Matrix]] - `references` [EXTRACTED]
- [[useSyncExternalStore Client Mount Guard]] - `implements` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs