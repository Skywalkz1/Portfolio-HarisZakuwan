---
title: "ASVS L1 Static Portfolio Security Model"
source_file: ".planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-RESEARCH.md"
type: "rationale"
layer: "Planning & Roadmap"
community: "Phase 1 Implementation Specs"
community_id: 3
degree: 2
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L703-L722"
rationale: "Enforces https:// URLs via Zod v4 to block javascript: DOM XSS, requires rel='noopener noreferrer' against reverse tabnabbing, and excludes IC/matrix/address/phone PII from public datasets and sample PDFs."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Phase_1_Implementation_Specs
  - layer/Planning__Roadmap
---

# ASVS L1 Static Portfolio Security Model

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `2` · **Community:** [[_COMMUNITY_Phase 1 Implementation Specs|Phase 1 Implementation Specs]]

## Connections
- [[DevTest-Only Zod v4 Validation Layer (srclibschemas.ts)]] - `rationale_for` [EXTRACTED]
- [[WR-03 withBasePath() Protocol-Relative host Leak]] - `semantically_similar_to` [INFERRED]

#graphify/rationale #graphify/EXTRACTED #community/Phase_1_Implementation_Specs