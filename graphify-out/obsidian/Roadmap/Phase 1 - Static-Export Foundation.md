---
title: "Phase 1: Static-Export Foundation, Editorial Theme & Typed Content Layer"
type: roadmap-item
phase: 1
status: done
layer: "Planning & Roadmap"
requirements: "FOUND-01, FOUND-02, FOUND-03, FOUND-04"
plans_done: "4/4"
tags:
  - map/roadmap
  - phase/01
aliases:
  - Phase 1
---

# Phase 1 — Static-Export Foundation, Editorial Theme & Typed Content Layer

> [!success] Status: `done` (4/4 Plans Executed)
> Back to [[04 - Roadmap, Phases & Requirements|Roadmap Hub]] · [[00 - Project Map|Project Map]]

## Goal & Delivered Architecture

Zero-server Next.js 16 App Router static-export pipeline (`output: 'export'`), flash-free editorial Light/Dark theme system (`next-themes` + Tailwind v4 `@theme inline`), and strongly typed USM portfolio data modules validated by Zod v4 and Vitest.

- **FOUND-01 (Static Export):** [[next.config.ts]], `public/.nojekyll`, [[deploy.yml]]
- **FOUND-02 (Dual-Host BasePath):** [[assets.ts]] ([[withBasePath()]], [[normalizeBasePath()]]) tested by [[assets.test.ts]]
- **FOUND-03 (Editorial Theme):** [[refstylesheetsrcappglobals.css|globals.css]], [[layout.tsx]], [[ThemeProvider.tsx]], [[ThemeToggle.tsx]] tested by [[theme-toggle.test.tsx]]
- **FOUND-04 (Typed Content & Swap Guide):** [[portfolio.ts]], [[schemas.ts]], [[content.ts]], [[profile.ts]], [[projects.ts]], [[certificates.ts]], [[leadership.ts]], [[Content Swap Guide|CONTENT_GUIDE.md]], [[Resume PDF Haris Zakuwan Bin Sa-udi]]

## Verification & Records

- [[Phase 01 Verification Report]] & [[Phase 01 User Acceptance Testing]]
