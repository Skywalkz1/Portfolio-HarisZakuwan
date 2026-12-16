---
title: "Dual-Host withBasePath() Asset Helper"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-01-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 7
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L31-L53"
rationale: "Centralizes NEXT_PUBLIC_BASE_PATH normalization in normalizeBasePath() and withBasePath() identically to next.config.ts because Next <Link> auto-prepends basePath while raw <a>/<img> public/ references do not, preventing double-prefixing while passing external protocols unchanged."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Dual-Host withBasePath() Asset Helper

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `7` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[FOUND-02 Path Helper Wiring]] - `implements` [EXTRACTED]
- [[GitHub Pages CI Workflow (.githubworkflowsdeploy.yml)]] - `shares_data_with` [INFERRED]
- [[Phase 1 Walking Skeleton Architecture & Slice Plan]] - `references` [EXTRACTED]
- [[Phase 1 Walking Skeleton Tracer]] - `references` [EXTRACTED]
- [[WR-02 next.config.ts Multi-Slash basePath Bug]] - `references` [EXTRACTED]
- [[WR-03 withBasePath() Protocol-Relative host Leak]] - `references` [EXTRACTED]
- [[withBasePath() Dual-Host Edge-Case Unit Suite]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs