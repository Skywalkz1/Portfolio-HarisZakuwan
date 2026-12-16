---
title: "Requirements Traceability Matrix"
type: community
community_id: 13
cohesion: 0.17
members: 12
layer: "Planning & Roadmap"
tags:
  - map/community
  - community/Requirements_Traceability_Matrix
---

# Requirements Traceability Matrix

**Cohesion:** 0.17 - loosely connected
**Members:** 12 nodes

## Members
- [[CERT-01..02 & LEAD-01 Verified Credentials & USM Leadership Routes]] - concept - .planning/REQUIREMENTS.md
- [[FOUND-01 Static Export Compilation (output export, .nojekyll)]] - concept - .planning/REQUIREMENTS.md
- [[FOUND-02 Subpath-Safe Asset Resolution (NEXT_PUBLIC_BASE_PATH)]] - concept - .planning/REQUIREMENTS.md
- [[FOUND-03 Editorial LightDark Theme with Zero FOUC & WCAG AA]] - concept - .planning/REQUIREMENTS.md
- [[FOUND-04 Zod & Vitest Validated Content Layer + CONTENT_GUIDE]] - concept - .planning/REQUIREMENTS.md
- [[HOME-01..05 30-Second Recruiter Overview & Conversion Flow ()]] - concept - .planning/REQUIREMENTS.md
- [[PROJ-01..04 Multi-Role Explorer, Quick-View Drawer & projectsslug]] - concept - .planning/REQUIREMENTS.md
- [[Pitfall 3 Dark-Mode Hydration Mismatch & White Flash (FOUC)]] - rationale - .planning/research/PITFALLS.md
- [[Pitfall 6 Unverified Credentials, Dead Links & Placeholder Leakage]] - rationale - .planning/research/PITFALLS.md
- [[QUAL-01..02 Responsive Accessibility, Custom 404 & Static-Bundle E2E]] - concept - .planning/REQUIREMENTS.md
- [[REQUIREMENTS.md — Portfolio v1 Requirements & Traceability]] - document - .planning/REQUIREMENTS.md
- [[v2 Deferred Requirements (NAVX-01, UXEV-01, PRNT-01, BLOG-01, ANLY-01)]] - concept - .planning/REQUIREMENTS.md

## Live Explorer (Obsidian Bases)

```base
filters:
  and:
    - 'community == "Requirements Traceability Matrix"'
    - 'type != "community"'
properties:
  note.layer:
    displayName: "Layer"
  note.type:
    displayName: "Type"
  note.degree:
    displayName: "Degree"
  note.source_file:
    displayName: "Source File"
views:
  - type: table
    name: "Requirements Traceability Matrix Nodes"
    sort:
      - property: degree
        direction: DESC
      - property: file.name
        direction: ASC
    order:
      - file.name
      - type
      - layer
      - degree
      - source_file
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_Static Export & A11y Pitfalls]]
- 1 edge to [[_COMMUNITY_Feature Landscape & Prioritization]]

## Top bridge nodes
- [[REQUIREMENTS.md — Portfolio v1 Requirements & Traceability]] - degree 10, connects to 1 community
- [[Pitfall 3 Dark-Mode Hydration Mismatch & White Flash (FOUC)]] - degree 2, connects to 1 community
- [[Pitfall 6 Unverified Credentials, Dead Links & Placeholder Leakage]] - degree 2, connects to 1 community