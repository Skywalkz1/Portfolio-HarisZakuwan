---
title: "01 - Architecture & Runtime Map"
type: map-hub
layer: "App & UI"
status: verifying
phase: 1
tags:
  - map/hub
  - layer/architecture
aliases:
  - Architecture Hub
  - Runtime Map
---

# 01 — Architecture & Runtime Map

> [!abstract] Zero-Server Static Export Architecture
> Back to [[00 - Project Map|Project Map]] · Open [[Codebase Modules.base]] · Open [[Architecture & Roadmap Map.canvas]]

The portfolio compiles to a fully static `out/` bundle (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`) deployable identically to **Vercel** (root `/`) and **GitHub Pages** (`/PortfolioInternship/` subpath via `NEXT_PUBLIC_BASE_PATH`).

## Dual-Host Build, Data & Deployment Flow

```mermaid
flowchart LR
    DATA["projects.ts"] --> CONTENT["content.ts"]
    TYPES["portfolio.ts"] -.-> DATA
    TYPES -.-> CONTENT
    SCHEMAS["schemas.ts"] -.->|"Dev/Test Only"| CONTENT_TEST["content.test.ts"]
    CONTENT --> PAGE["apppage.tsx"]
    ASSETS["assets.ts"] --> PAGE
    NEXTCFG["next.config.ts"] -->|"NEXT_PUBLIC_BASE_PATH"| OUT["Static out/ Bundle"]
    PAGE --> OUT
    DEPLOY["deploy.yml"] -->|"CI Gate + Pages Deploy"| OUT

    class DATA internal-link;
    class CONTENT internal-link;
    class TYPES internal-link;
    class SCHEMAS internal-link;
    class CONTENT_TEST internal-link;
    class PAGE internal-link;
    class ASSETS internal-link;
    class NEXTCFG internal-link;
    class DEPLOY internal-link;
```

## Core Architecture Decisions

| Decision | Implementation | Verification |
| --- | --- | --- |
| Synchronized `basePath` | [[next.config.ts]] & [[assets.ts]] ([[normalizeBasePath()]], [[withBasePath()]]) | [[assets.test.ts]] (5/5 pass) |
| Zero-runtime Zod isolation | [[schemas.ts]] imported only by [[content.test.ts]], never [[content.ts]] or [[apppage.tsx|page.tsx]] | `ZOD_IN_CHUNKS=False` |
| GitHub Pages CI pipeline | [[deploy.yml]] (`type-check`, `lint`, `test`, `configure-pages`, `build`, `deploy-pages`, `curl`) | [[_COMMUNITY_GitHub Actions CI & Pages Deploy\|CI & Pages Deploy]] |
| TypeScript 6.0.2 compiler pin | [[tsconfig.json]] ([[compilerOptions]]) pinned `<6.1.0` for `eslint-config-next` | [[eslint.config.mjs]] |

## Codebase Explorer

![[Codebase Modules.base#All Code Symbols]]
