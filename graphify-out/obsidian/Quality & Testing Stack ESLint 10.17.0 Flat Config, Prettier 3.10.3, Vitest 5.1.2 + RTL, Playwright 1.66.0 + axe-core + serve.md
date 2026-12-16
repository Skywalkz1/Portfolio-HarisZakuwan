---
title: "Quality & Testing Stack: ESLint 10.17.0 Flat Config, Prettier 3.10.3, Vitest 5.1.2 + RTL, Playwright 1.66.0 + axe-core + serve"
source_file: ".planning/research/STACK.md"
type: "concept"
layer: "Research & Architecture"
community: "ESLint Config & Stack Matrix"
community_id: 18
degree: 2
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L34-L75"
rationale: "Uses eslint.config.mjs (since next lint and .eslintrc were removed), Vitest jsdom unit tests for client interactions, and serve out for Playwright E2E/WCAG checks since next start cannot run with output: 'export'."
tags:
  - graphify/concept
  - graphify/EXTRACTED
  - community/ESLint_Config__Stack_Matrix
  - layer/Research__Architecture
---

# Quality & Testing Stack: ESLint 10.17.0 Flat Config, Prettier 3.10.3, Vitest 5.1.2 + RTL, Playwright 1.66.0 + axe-core + serve

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `2` · **Community:** [[_COMMUNITY_ESLint Config & Stack Matrix|ESLint Config & Stack Matrix]]

## Connections
- [[STACK.md — Verified Technology Stack & Compatibility]] - `references` [EXTRACTED]
- [[eslint.config.mjs]] - `references` [EXTRACTED]

#graphify/concept #graphify/EXTRACTED #community/ESLint_Config__Stack_Matrix