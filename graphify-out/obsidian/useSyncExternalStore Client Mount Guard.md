---
title: "useSyncExternalStore Client Mount Guard"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-03-SUMMARY.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 1
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L128-L140"
rationale: "Replaced useState + useEffect mount state in ThemeToggle with React.useSyncExternalStore because eslint-config-next@16.5.1 enables React 19 react-hooks/set-state-in-effect while useSyncExternalStore preserves SSR false and client true cleanly."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# useSyncExternalStore Client Mount Guard

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `1` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[Hydration-Safe 44x44 Binary ThemeToggle]] - `implements` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs