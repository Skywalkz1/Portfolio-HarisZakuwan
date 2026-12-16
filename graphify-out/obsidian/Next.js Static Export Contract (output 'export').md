---
title: "Next.js Static Export Contract (output: 'export')"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-01-PLAN.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 4
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L30-L44"
rationale: "Uses output: 'export', trailingSlash: true, images: { unoptimized: true }, and public/.nojekyll so zero-server static HTML compiles for Vercel and GitHub Pages without deep-link 404s or Jekyll dropping _next/ assets."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# Next.js Static Export Contract (output: 'export')

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `4` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[FOUND-01 Static Export Verification]] - `implements` [EXTRACTED]
- [[GitHub Pages CI Workflow (.githubworkflowsdeploy.yml)]] - `implements` [EXTRACTED]
- [[Phase 1 Walking Skeleton Architecture & Slice Plan]] - `references` [EXTRACTED]
- [[Phase 1 Walking Skeleton Tracer]] - `implements` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs