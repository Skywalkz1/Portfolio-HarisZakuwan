---
title: "Dev/Test-Only Zod v4 Validation Layer (src/lib/schemas.ts)"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-04-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 4
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L139-L146"
rationale: "Keeps Zod v4 schemas (z.url({ protocol: /^https$/ }), z.email(), lowercase public/ path regex, 3-4 featured projects, required qaEvidence/uiuxArtifacts) strictly in dev/test code so zero validation JS ships to the visitor client bundle."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Dev/Test-Only Zod v4 Validation Layer (src/lib/schemas.ts)

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `4` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[ASVS L1 Static Portfolio Security Model]] - `rationale_for` [EXTRACTED]
- [[Lowercase Kebab-Case public Assets Rule]] - `rationale_for` [EXTRACTED]
- [[Phase 1 Walking Skeleton Architecture & Slice Plan]] - `references` [EXTRACTED]
- [[Portfolio Domain TypeScript Contracts (srctypesportfolio.ts)]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs