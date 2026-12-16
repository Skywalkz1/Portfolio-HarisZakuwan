---
title: "Pitfall 3: Dark-Mode Hydration Mismatch & White Flash (FOUC)"
source_file: ".planning/research/PITFALLS.md"
type: "rationale"
layer: "Research & Architecture"
community: "Requirements Traceability Matrix"
community_id: 13
degree: 2
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L68-L88"
rationale: "Static HTML cannot read user theme cookies server-side; applying theme only in useEffect flashes white while rendering theme-specific icons pre-mount causes hydration mismatches."
tags:
  - graphify/rationale
  - graphify/INFERRED
  - community/Requirements_Traceability_Matrix
  - layer/Research__Architecture
---

# Pitfall 3: Dark-Mode Hydration Mismatch & White Flash (FOUC)

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `2` · **Community:** [[_COMMUNITY_Requirements Traceability Matrix|Requirements Traceability Matrix]]

## Connections
- [[FOUND-03 Editorial LightDark Theme with Zero FOUC & WCAG AA]] - `semantically_similar_to` [INFERRED]
- [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] - `references` [EXTRACTED]

#graphify/rationale #graphify/INFERRED #community/Requirements_Traceability_Matrix