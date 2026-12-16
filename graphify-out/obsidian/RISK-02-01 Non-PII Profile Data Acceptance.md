---
title: "RISK-02-01 Non-PII Profile Data Acceptance"
source_file: ".planning/phases/02-app-shell-zero-friction-conversion-30-second-home-overview/02-SECURITY.md"
type: "concept"
layer: "Planning & Roadmap"
community: "Resume Swap & PII Risk Acceptance"
community_id: 30
degree: 1
is_god_node: false
hub_note: "[[04 - Roadmap, Phases & Requirements]]"
location: "L34"
rationale: "Layout and App Shell components read only public non-PII candidate fields from getProfile() without importing zod or node:fs, inheriting Phase 1 RISK-01-02 posture."
tags:
  - graphify/concept
  - graphify/EXTRACTED
  - community/Resume_Swap__PII_Risk_Acceptance
  - layer/Planning__Roadmap
---

# RISK-02-01 Non-PII Profile Data Acceptance

> [!info]- Map Context
> **Map:** [[00 - Project Map|Project Map]] · **Hub:** [[04 - Roadmap, Phases & Requirements]] · **Layer:** `Planning & Roadmap` · **Degree:** `1` · **Community:** [[_COMMUNITY_Resume Swap & PII Risk Acceptance|Resume Swap & PII Risk Acceptance]]

## Connections
- [[RISK-01-02 Public Resume PDF Contact Acceptance]] - `references` [EXTRACTED]

#graphify/concept #graphify/EXTRACTED #community/Resume_Swap__PII_Risk_Acceptance