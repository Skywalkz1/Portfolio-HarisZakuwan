---
title: "Gap: Resume Filename Plan Override (01-04-PLAN.md / ROADMAP.md)"
type: roadmap-item
phase: 1
status: gap
layer: "Verification & Gaps"
requirements: "FOUND-02, FOUND-04"
tags:
  - map/gap
  - phase/01
aliases:
  - Resume Filename Override Gap
---

# Gap — Resume Filename Plan Override

> [!warning] Plan-Contract Gap (`01-VERIFICATION.md`)
> Back to [[05 - Verification, Tests & Open Gaps|Verification Hub]] · [[Phase 01 Verification Report]]

- **What happened:** Placeholder `public/resume/usm-swe-intern-resume.pdf` was replaced by `public/resume/resume-haris-zakuwan.pdf` ([[Resume PDF Haris Zakuwan Bin Sa-udi]]) per [[Content Swap Guide|CONTENT_GUIDE.md]].
- **Impact:** Runtime code and [[content.test.ts]] pass (reading `profile.resumePath` dynamically), while legacy plan/roadmap references are tracked for override/sync.
- **Resolution:** Tracked in [[Phase 01 User Acceptance Testing]] & [[Phase 01 Verification Report]].
