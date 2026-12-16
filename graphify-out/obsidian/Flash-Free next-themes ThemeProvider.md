---
title: "Flash-Free next-themes ThemeProvider"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 3
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L111-L112"
rationale: "Wraps .root in next-themes ThemeProvider (attribute='class', defaultTheme='system', enableSystem, disableTransitionOnChange) with suppressHydrationWarning strictly on <html> so pre-paint script execution eliminates FOUC on static HTML."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Flash-Free next-themes ThemeProvider

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `3` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[Hydration-Safe 44x44 Binary ThemeToggle]] - `references` [EXTRACTED]
- [[Non-Colliding root.dark Tailwind v4 @theme inline Tokens]] - `conceptually_related_to` [EXTRACTED]
- [[Phase 1 Walking Skeleton Architecture & Slice Plan]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs