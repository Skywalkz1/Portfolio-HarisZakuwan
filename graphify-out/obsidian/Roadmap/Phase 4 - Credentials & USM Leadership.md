---
title: "Phase 4: Verified Credentials & USM Campus Leadership"
type: roadmap-item
phase: 4
status: planned
layer: "Planning & Roadmap"
requirements: "CERT-01, CERT-02, LEAD-01"
plans_done: "0/TBD"
tags:
  - map/roadmap
  - phase/04
aliases:
  - Phase 4
---

# Phase 4 — Verified Credentials & USM Campus Leadership

> [!todo] Status: `planned` (Depends on [[Phase 2 - 30-Second Home Overview|Phase 2]])
> Back to [[04 - Roadmap, Phases & Requirements|Roadmap Hub]] · [[00 - Project Map|Project Map]]

## Planned Deliverables

- **CERT-01:** Dedicated `/certificates` route filterable by role domain (`All`, `Software Dev`, `QA & Testing`, `UI/UX & Cloud`) using [[filterCertificates()]].
- **CERT-02:** Issuer, Issue Date, Credential ID, role badge, and working external `Verify Credential ↗` links (`rel="noopener noreferrer"`).
- **LEAD-01:** Dedicated `/leadership` route presenting USM society, protocol, sponsorship, and esports tournament impact via [[getAllLeadership()]].

> [!warning] Content Prerequisite
> See [[Gap - Pending Certificate Verify Links]] — all 6 entries in [[certificates.ts]] currently omit `verifyUrl`, `credentialId`, and `issuedDate` pending real verification links.
