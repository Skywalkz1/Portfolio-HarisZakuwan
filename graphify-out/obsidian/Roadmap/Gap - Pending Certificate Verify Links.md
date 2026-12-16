---
title: "Gap: Pending Certificate Verification URLs & Public Project Repos"
type: roadmap-item
phase: 4
status: gap
layer: "Verification & Gaps"
requirements: "CERT-02, PROJ-04"
tags:
  - map/gap
  - phase/04
aliases:
  - Pending Cert Links Gap
---

# Gap — Pending Certificate Verify Links & Private Repos

> [!info] Candidate Content Gap (Required for Phase 4 `CERT-02`)
> Back to [[05 - Verification, Tests & Open Gaps|Verification Hub]] · [[02 - Data Layer, Zod & Privacy]]

- **Certificates ([[certificates.ts]]):** All 6 certificates currently omit `verifyUrl`, `credentialId`, and `issuedDate` (falling back to `"Listed on PDF resume"` in [[apppage.tsx|page.tsx]] and [[certificatespage.tsx]]). Phase 4 `CERT-02` requires working `Verify Credential ↗` links.
- **Projects ([[projects.ts]]):** 3 academic projects (`bijak-ppdk`, `cs-careerprep`, `hoodtechpc-ecommerce`) leave `links.repo` `undefined`, displaying `"Repository private — architecture and test notes summarized above."` in [[ProjectShowcase.tsx]].
