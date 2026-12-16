---
title: "Pitfall 1: Next.js output: 'export' Server-Runtime Traps"
source_file: ".planning/research/PITFALLS.md"
type: "rationale"
layer: "Research & Architecture"
community: "Static Export & A11y Pitfalls"
community_id: 16
degree: 2
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L11-L36"
rationale: "next dev masks static-export errors from default <Image>, missing generateStaticParams(), un-Suspensed useSearchParams(), and server APIs; mitigated by Day-1 output: 'export' and <Suspense> boundaries."
tags:
  - graphify/rationale
  - graphify/INFERRED
  - community/Static_Export__A11y_Pitfalls
  - layer/Research__Architecture
---

# Pitfall 1: Next.js output: 'export' Server-Runtime Traps

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `2` · **Community:** [[_COMMUNITY_Static Export & A11y Pitfalls|Static Export & A11y Pitfalls]]

## Connections
- [[Architecture Anti-Patterns (Intercepting Routes, Server APIs, Markup Drift, next-dev-Only Tests)]] - `semantically_similar_to` [INFERRED]
- [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] - `references` [EXTRACTED]

#graphify/rationale #graphify/INFERRED #community/Static_Export__A11y_Pitfalls