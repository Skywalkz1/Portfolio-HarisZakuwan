---
title: "Pitfall 2: GitHub Pages Subpath (basePath), .nojekyll & Case-Sensitivity 404s"
source_file: ".planning/research/PITFALLS.md"
type: "rationale"
layer: "Research & Architecture"
community: "Static Export & A11y Pitfalls"
community_id: 16
degree: 2
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L39-L65"
rationale: "Jekyll strips _next/ without public/.nojekyll, raw public/ paths bypass basePath, and Windows NTFS hides casing bugs that 404 on Linux CDN; mitigated by NEXT_PUBLIC_BASE_PATH, withBasePath(), trailingSlash: true, and lowercase kebab-case files."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Static_Export__A11y_Pitfalls
  - layer/Research__Architecture
---

# Pitfall 2: GitHub Pages Subpath (basePath), .nojekyll & Case-Sensitivity 404s

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `2` · **Community:** [[_COMMUNITY_Static Export & A11y Pitfalls|Static Export & A11y Pitfalls]]

## Connections
- [[GitHub Pages Documentation (.nojekyll & actionsdeploy-pages)]] - `references` [EXTRACTED]
- [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Static_Export__A11y_Pitfalls