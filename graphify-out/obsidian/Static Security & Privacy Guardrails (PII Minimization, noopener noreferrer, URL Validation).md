---
title: "Static Security & Privacy Guardrails (PII Minimization, noopener noreferrer, URL Validation)"
source_file: ".planning/research/PITFALLS.md"
type: "rationale"
layer: "Research & Architecture"
community: "Static Export & A11y Pitfalls"
community_id: 16
degree: 1
is_god_node: false
hub_note: "[[01 - Architecture & Runtime]]"
location: "L208-L218"
rationale: "Omits IC numbers, street addresses, and personal phones from JSON/PDFs, enforces rel='noopener noreferrer' against reverse tabnabbing, and validates https:///mailto: URLs against XSS."
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/Static_Export__A11y_Pitfalls
  - layer/Research__Architecture
---

# Static Security & Privacy Guardrails (PII Minimization, noopener noreferrer, URL Validation)

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[01 - Architecture & Runtime]] · **Layer:** `Research & Architecture` · **Degree:** `1` · **Community:** [[_COMMUNITY_Static Export & A11y Pitfalls|Static Export & A11y Pitfalls]]

## Connections
- [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] - `references` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/Static_Export__A11y_Pitfalls