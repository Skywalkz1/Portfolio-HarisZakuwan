---
title: "Pattern 3: Zero-Flash Persistent Theme in Static Export"
source_file: ".planning/research/ARCHITECTURE.md"
type: "rationale"
layer: "Research & Architecture"
community: "Editorial Theme & GSAP Motion"
community_id: 1
degree: 4
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L203-L207"
rationale: "Pairs next-themes blocking inline pre-paint script with suppressHydrationWarning on <html> and a mounted guard in ThemeToggle to eliminate FOUC and hydration mismatches."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Editorial_Theme__GSAP_Motion
  - layer/Research__Architecture
---

# Pattern 3: Zero-Flash Persistent Theme in Static Export

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `4` · **Community:** [[_COMMUNITY_Editorial Theme & GSAP Motion|Editorial Theme & GSAP Motion]]

## Connections
- [[ARCHITECTURE.md — Static-Export Portfolio Architecture]] - `references` [EXTRACTED]
- [[ThemeProvider.tsx]] - `rationale_for` [EXTRACTED]
- [[layout.tsx]] - `references` [EXTRACTED]
- [[next-themes 0.4.6_1]] - `implements` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Editorial_Theme__GSAP_Motion