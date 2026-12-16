---
title: "Pattern 2: Client Quick-View Modal Without App Router Intercepting Routes"
source_file: ".planning/research/ARCHITECTURE.md"
type: "rationale"
layer: "Research & Architecture"
community: "Next.js Static Export Architecture"
community_id: 12
degree: 3
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L156-L201"
rationale: "Avoids Next.js parallel/intercepting routes (@modal/(.)projects/[slug]) that 404 on static refresh; keeps client modal state rendering shared ProjectCaseStudy alongside pre-rendered /projects/[slug]."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Nextjs_Static_Export_Architecture
  - layer/Research__Architecture
---

# Pattern 2: Client Quick-View Modal Without App Router Intercepting Routes

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `3` · **Community:** [[_COMMUNITY_Next.js Static Export Architecture|Next.js Static Export Architecture]]

## Connections
- [[ARCHITECTURE.md — Static-Export Portfolio Architecture]] - `references` [EXTRACTED]
- [[Home Quick-View Drawers Paired with Dedicated Deep-Dive Routes]] - `semantically_similar_to` [INFERRED]
- [[Shared Domain Components (ProjectCaseStudy, CertificateCard, LeadershipCard)]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Nextjs_Static_Export_Architecture