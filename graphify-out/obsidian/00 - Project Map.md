---
title: "00 - Project Map (MOC): USM SWE Internship Portfolio"
type: map-hub
layer: "Overview"
status: verifying
phase: 1
tags:
  - map/hub
  - portfolio/usm
aliases:
  - Project Map
  - MOC
  - Home
cssclasses:
  - wide-page
---

# 🗺️ USM Software Engineering Internship Portfolio — Enhanced Project Map

> [!abstract] Executive Snapshot
> **Corpus:** `95` files (`50` updated/new, `1` deleted) mapped into **`507` nodes**, **`792` edges**, and **`54` communities** (`95%` EXTRACTED, `5%` INFERRED, `0%` AMBIGUOUS) with **`20.8x` query token reduction** via `/graphify`.
> **Current State:** Phase 1 (`4/4` plans) is **complete**; Phase 2 (`3/3` plans: App Shell, 30-Second Home Overview, `/projects`, `/certificates`, `/leadership` + Liquid Glass Mirror & GSAP motion) is in **verification**.

## System Architecture Overview

```mermaid
flowchart TB
    subgraph Hubs["Curated Map Hubs"]
        M1["01 - Architecture & Runtime"]
        M2["02 - Data Layer, Zod & Privacy"]
        M3["03 - Editorial Theme & UI System"]
        M4["04 - Roadmap, Phases & Requirements"]
        M5["05 - Verification, Tests & Open Gaps"]
        M6["06 - Candidate Profile & Resume Map"]
    end

    subgraph Runtime["Next.js 16 Static Export App"]
        LAYOUT["layout.tsx"] --> HEADER["SiteHeader.tsx"]
        LAYOUT --> PAGE["apppage.tsx"]
        LAYOUT --> PROJ["projectspage.tsx"]
        LAYOUT --> CERT["certificatespage.tsx"]
        LAYOUT --> LEADP["leadershippage.tsx"]
        LAYOUT --> FOOTER["SiteFooter.tsx"]
        PAGE --> MARQUEE["TechMarquee.tsx"]
        PAGE --> SHOWCASE["ProjectShowcase.tsx"]
        PAGE --> COPY["CopyEmailButton.tsx"]
        HEADER --> TOGGLE["ThemeToggle.tsx"]
        CONTENT["content.ts"] --> PAGE
        ASSETS["assets.ts"] --> PAGE
    end

    M1 -.-> ASSETS
    M2 -.-> CONTENT
    M3 -.-> SHOWCASE
    M4 -.-> PAGE
    M5 -.-> CONTENT

    class M1 internal-link;
    class M2 internal-link;
    class M3 internal-link;
    class M4 internal-link;
    class M5 internal-link;
    class M6 internal-link;
    class LAYOUT internal-link;
    class HEADER internal-link;
    class FOOTER internal-link;
    class PAGE internal-link;
    class PROJ internal-link;
    class CERT internal-link;
    class LEADP internal-link;
    class MARQUEE internal-link;
    class SHOWCASE internal-link;
    class COPY internal-link;
    class TOGGLE internal-link;
    class CONTENT internal-link;
    class ASSETS internal-link;
```

## Navigation Hubs & Views

| Area | Entry Note | Base / Canvas Companion |
| --- | --- | --- |
| Architecture, Static Export & CI | [[01 - Architecture & Runtime]] | [[Codebase Modules.base]] · [[Architecture & Roadmap Map.canvas]] |
| Typed Data, Zod Schemas & Privacy | [[02 - Data Layer, Zod & Privacy]] | [[Project Explorer.base]] |
| Editorial Theme, Fonts & Components | [[03 - Editorial Theme & UI System]] | [[Codebase Modules.base#Core Code Hubs\|Core Code Hubs]] |
| 5-Phase Roadmap & 18 Requirements | [[04 - Roadmap, Phases & Requirements]] | [[Roadmap & Audit.base]] |
| Vitest Suites, Verification & Open Gaps | [[05 - Verification, Tests & Open Gaps]] | [[Roadmap & Audit.base#Open Action Gaps\|Open Action Gaps]] |
| Candidate Resume & Cross-Doc Links | [[06 - Candidate Profile & Resume Map]] | [[Project Knowledge Graph.canvas]] |

## Top 10 God Nodes (Architectural Gravity)

| # | Node | Degree | Community | Source File |
| --- | --- | --- | --- | --- |
| 1 | [[compilerOptions]] | `17` | TypeScript Compiler Configuration | `tsconfig.json` |
| 2 | [[Haris Zakuwan Bin Sa-udi (Resume Markdown)]] | `16` | Candidate Resume & USM Leadership | `ResumeInternship_HarisZakuwan.md` |
| 3 | [[ARCHITECTURE.md — Static-Export Portfolio Architecture]] | `13` | Next.js Static Export Architecture | `.planning/research/ARCHITECTURE.md` |
| 4 | [[lucide-react]] | `12` | App Routes, Layout & Data | `package.json` |
| 5 | [[vitest]] | `12` | Vitest & Testing Library Stack | `package.json` |
| 6 | [[PITFALLS.md — Static Export, Accessibility & UX Risk Catalog]] | `11` | Static Export & A11y Pitfalls | `.planning/research/PITFALLS.md` |
| 7 | [[Bijak PPDK — Special-Needs Learning & Educator Platform]] | `10` | Gemini Project Rules & Stack | `ResumeInternship_HarisZakuwan.md` |
| 8 | [[Phase 1 Technical Research Document]] | `10` | Phase 1 Plans & Verification | `.planning/phases/01-static-export-foundation-editorial-theme-typed-content-layer/01-RESEARCH.md` |
| 9 | [[REQUIREMENTS.md — Portfolio v1 Requirements & Traceability]] | `10` | Requirements Traceability Matrix | `.planning/REQUIREMENTS.md` |
| 10 | [[next]] | `10` | App Routes, Layout & Data | `package.json` |

## Community Clusters (Obsidian Bases)

![[Communities.base#Community Topology]]

## Roadmap & Open Gaps Board

![[Roadmap & Audit.base#Phase & Gap Board]]

> [!tip]- How to Navigate This Vault & Obsidian CLI Status
> - **Obsidian Bases:** Open [[Project Explorer.base]], [[Codebase Modules.base]], [[Communities.base]], or [[Roadmap & Audit.base]] directly in Obsidian (requires core **Bases** plugin enabled in Settings → Core plugins; Kanban view requires Obsidian `1.14+`).
> - **Graph View:** Community colors and `#map/*` hub colors are preconfigured in `.obsidian/graph.json`.
> - **Canvases:** Open [[Architecture & Roadmap Map.canvas]] for the curated architecture/roadmap view, or [[Project Knowledge Graph.canvas]] for all `507` nodes.
> - **Obsidian CLI:** `obsidian` CLI was not detected on `PATH` or standard Windows install folders on this machine; enable Obsidian's built-in CLI via Settings → General → CLI (`https://help.obsidian.md/cli`) and keep Obsidian desktop running to query or modify this vault from the terminal.
