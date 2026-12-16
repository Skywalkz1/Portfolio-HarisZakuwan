---
title: "GitHub Pages CI Workflow (.github/workflows/deploy.yml)"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-02-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 5
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L98-L100"
rationale: "Omits static_site_generator: next on actions/configure-pages@v5 and injects steps.pages.outputs.base_path into NEXT_PUBLIC_BASE_PATH so next.config.ts stays the single source of truth without generating a conflicting next.config.js."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# GitHub Pages CI Workflow (.github/workflows/deploy.yml)

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `5` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[Dual-Host withBasePath() Asset Helper]] - `shares_data_with` [INFERRED]
- [[Next.js Static Export Contract (output 'export')]] - `implements` [EXTRACTED]
- [[Phase 1 Walking Skeleton Architecture & Slice Plan]] - `references` [EXTRACTED]
- [[WR-04 GitHub Actions Missing timeout-minutes]] - `references` [EXTRACTED]
- [[WR-05 Deploy Workflow Missing Post-Deploy HTTP Check]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs