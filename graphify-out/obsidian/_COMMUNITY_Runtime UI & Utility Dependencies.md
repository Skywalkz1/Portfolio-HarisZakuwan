---
title: "Runtime UI & Utility Dependencies"
type: community
community_id: 14
cohesion: 0.18
members: 11
layer: "Config & CI"
tags:
  - map/community
  - community/Runtime_UI__Utility_Dependencies
---

# Runtime UI & Utility Dependencies

**Cohesion:** 0.18 - loosely connected
**Members:** 11 nodes

## Members
- [[@base-uireact]] - concept - package.json
- [[@base-uireact@1.9.0]] - code - package.json
- [[clsx]] - concept - package.json
- [[clsx@2.1.1]] - code - package.json
- [[dependencies]] - code - package.json
- [[lucide-react@1.91.0]] - code - package.json
- [[next@16.5.1]] - code - package.json
- [[react-dom]] - concept - package.json
- [[react-dom@19.3.1]] - code - package.json
- [[tailwind-merge]] - concept - package.json
- [[tailwind-merge@3.7.3]] - code - package.json

## Live Explorer (Obsidian Bases)

```base
filters:
  and:
    - 'community == "Runtime UI & Utility Dependencies"'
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
    name: "Runtime UI & Utility Dependencies Nodes"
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
- 5 edges to [[_COMMUNITY_Dev Tooling & Build Packages]]
- 4 edges to [[_COMMUNITY_Editorial Theme & GSAP Motion]]
- 3 edges to [[_COMMUNITY_App Routes, Layout & Data]]
- 2 edges to [[_COMMUNITY_GSAP TechMarquee & Framework Logos]]
- 1 edge to [[_COMMUNITY_Vitest & Testing Library Stack]]

## Top bridge nodes
- [[dependencies]] - degree 11, connects to 3 communities
- [[@base-uireact]] - degree 3, connects to 2 communities
- [[clsx]] - degree 3, connects to 2 communities
- [[react-dom]] - degree 3, connects to 2 communities
- [[tailwind-merge]] - degree 3, connects to 2 communities