---
title: "Project Constraints & E2E Tooling"
type: community
community_id: 26
cohesion: 0.33
members: 6
layer: "Governance & Guides"
tags:
  - map/community
  - community/Project_Constraints__E2E_Tooling
---

# Project Constraints & E2E Tooling

**Cohesion:** 0.33 - loosely connected
**Members:** 6 nodes

## Members
- [[GSD Workflow Enforcement]] - rationale - GEMINI.md
- [[Next.js Static Export Architecture (output 'export')]] - rationale - GEMINI.md
- [[Playwright 1.66.0 & @axe-coreplaywright]] - concept - GEMINI.md
- [[USM Software Engineering Internship Portfolio]] - concept - GEMINI.md
- [[lucide-react 1.91.0]] - concept - GEMINI.md
- [[nextfontgoogle Self-Hosted Typography]] - concept - GEMINI.md

## Live Explorer (Obsidian Bases)

```base
filters:
  and:
    - 'community == "Project Constraints & E2E Tooling"'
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
    name: "Project Constraints & E2E Tooling Nodes"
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
- 1 edge to [[_COMMUNITY_Next.js Agent Rules & Core Versions]]
- 1 edge to [[_COMMUNITY_Gemini Project Rules & Stack]]
- 1 edge to [[_COMMUNITY_Candidate Resume & USM Leadership]]

## Top bridge nodes
- [[USM Software Engineering Internship Portfolio]] - degree 4, connects to 1 community
- [[Next.js Static Export Architecture (output 'export')]] - degree 4, connects to 1 community
- [[Playwright 1.66.0 & @axe-coreplaywright]] - degree 2, connects to 1 community