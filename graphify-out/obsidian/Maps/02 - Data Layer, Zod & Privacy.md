---
title: "02 - Data Layer, Zod & Privacy Map"
type: map-hub
layer: "Data & Domain"
status: verifying
phase: 1
tags:
  - map/hub
  - layer/data
aliases:
  - Data Layer Hub
  - Content & Zod Map
---

# 02 — Data Layer, Zod & Privacy Map

> [!abstract] Strongly Typed Content & Zero-Runtime-Bloat Validation
> Back to [[00 - Project Map|Project Map]] · Related: [[06 - Candidate Profile & Resume Map|Candidate Map]]

All portfolio content lives in 4 TypeScript modules typed against [[portfolio.ts]], deep-copied through pure selectors in [[content.ts]], and strictly validated at test time via Zod v4 in [[schemas.ts]] + [[content.test.ts]].

## Domain Modules & Key Contracts

| Module | Exports | Contract & Purpose |
| --- | --- | --- |
| [[portfolio.ts]] | [[ProfileData]], [[ProjectItem]], [[CertificateItem]], [[LeadershipItem]], [[RoleTrack]] | Canonical domain interfaces & unions |
| [[profile.ts]] | [[profile]] (`satisfies ProfileData`) | Candidate identity, USM academic standing, 3-group stack, work experience |
| [[projects.ts]] | [[projects]] (4 items, all `featured: true`) | `Bijak PPDK`, `CS CareerPrep`, `SecureWallet (e-VHwallet)`, `HoodTechPC` |
| [[certificates.ts]] | [[certificates]] (6 items) | Google & IBM certs across `software-dev`, `qa-testing`, `ui-ux-cloud` |
| [[leadership.ts]] | [[leadership]] (4 items) | PMI USM, USM Esport Club, GAPP, Kelab Rekreasi Unisains |
| [[content.ts]] | [[getProfile()]], [[getAllProjects()]], [[filterProjects()]], [[filterCertificates()]], [[getAllLeadership()]] | Defensive deep copies with zero `zod` or `node:fs` imports |
| [[schemas.ts]] | [[portfolioBundleSchema]], [[profileSchema]], [[projectSchema]], [[certificateSchema]], [[leadershipSchema]] | Enforces `https://`, `z.email()`, lowercase kebab-case `public/` paths, 3–4 featured projects |

> [!warning] Privacy & Asset Naming Rules (`CONTENT_GUIDE.md`)
> - [[Lowercase Kebab-Case Public Asset Naming Rule]]: Every `public/` asset must match `^/[a-z0-9-]+(?:/[a-z0-9-]+)*\.[a-z0-9]+$` so Linux hosts (GitHub Pages / Vercel) never 404 on case mismatches.
> - [[Public Bundle Privacy Guardrails]]: Never store MyKad/IC, matrix numbers, home addresses, or phone numbers in `src/data/*.ts` (enforced by [[content.test.ts]]). Review public PDF exposure in [[Gap - Public Resume PDF PII Review]].

## Data, Types & Validation Base

```base
filters:
  and:
    - 'file.ext == "md"'
    - or:
        - 'layer == "Data & Domain"'
        - 'layer == "Lib & Validation"'
properties:
  note.layer:
    displayName: "Layer"
  note.degree:
    displayName: "Degree"
  note.source_file:
    displayName: "Source File"
  note.location:
    displayName: "Line"
views:
  - type: table
    name: "Data & Lib Symbols"
    sort:
      - property: degree
        direction: DESC
      - property: file.name
        direction: ASC
    order:
      - file.name
      - layer
      - degree
      - location
      - source_file
```
