---
title: "05 - Verification, Tests & Open Gaps Map"
type: map-hub
layer: "Tests & QA"
status: verifying
phase: 1
tags:
  - map/hub
  - layer/verification
aliases:
  - Verification Hub
  - QA & Gaps Map
---

# 05 — Verification, Tests & Open Gaps Map

> [!abstract] Unit Test Coverage, Phase 1–2 Verification & Open Action Items
> Back to [[00 - Project Map|Project Map]] · Reports: [[Phase 01 Verification Report]] · [[Phase 02 Verification Report]] · [[Phase 01 User Acceptance Testing]] · [[Phase 02 User Acceptance Testing]]

## Automated Unit Test Suites (Vitest + RTL)

- [[assets.test.ts]] — `normalizeBasePath()` & `withBasePath()` root/subpath/protocol safety
- [[content.test.ts]] — `portfolioBundleSchema`, PII regex guards, PDF `%PDF-1.`/`%%EOF` check, selector immutability, `CONTENT_GUIDE.md` & zero-Zod hygiene
- [[theme-toggle.test.tsx]] — `ThemeToggle()` SSR placeholder + Light/Dark toggle, `globals.css` token contract
- [[landing.test.tsx]] — `ProjectShowcase()` filter/dialog/`Escape`/empty-state, `CopyEmailButton()` success + failure fallback
- Phase 2 suites: `app-shell.test.tsx`, `home-overview.test.tsx`, `motion-marquee.test.tsx`, `sub-routes.test.tsx` (indexed in [[Codebase Modules.base]])

## Open Action Gaps & UAT Items

![[Roadmap & Audit.base#Open Action Gaps]]
