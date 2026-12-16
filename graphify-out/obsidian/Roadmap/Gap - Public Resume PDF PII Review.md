---
title: "Gap: Public Resume PDF & Markdown PII Exposure Review"
type: roadmap-item
phase: 1
status: gap
layer: "Verification & Gaps"
requirements: "FOUND-04"
tags:
  - map/gap
  - security/privacy
aliases:
  - Public PDF PII Gap
---

# Gap — Public Resume PDF PII Review

> [!warning] Privacy Guardrail Warning
> Back to [[05 - Verification, Tests & Open Gaps|Verification Hub]] · [[06 - Candidate Profile & Resume Map|Candidate Map]]

- **Finding:** While `src/data/*.ts` enforces zero IC/phone PII via [[content.test.ts]], `public/resume/resume-haris-zakuwan.pdf` ([[Resume PDF Haris Zakuwan Bin Sa-udi]]) and root [[Haris Zakuwan Bin Sa-udi (Resume Markdown)|ResumeInternship_HarisZakuwan.md]] should be checked against [[Public Bundle Privacy Guardrails]].
- **Risk:** `out/resume/resume-haris-zakuwan.pdf` is publicly downloadable on GitHub Pages / Vercel.
- **Action:** Confirm in [[Phase 01 User Acceptance Testing]] whether to redact contact details from the public PDF or accept intentionally.
