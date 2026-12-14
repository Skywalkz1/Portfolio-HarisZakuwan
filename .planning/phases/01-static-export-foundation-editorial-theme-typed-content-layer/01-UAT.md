---
status: testing
phase: 01-static-export-foundation-editorial-theme-typed-content-layer
source: [01-VERIFICATION.md]
started: 2026-12-14T21:18:30Z
updated: 2026-12-14T21:18:30Z
---

## Current Test

number: 1
name: Browser Light/Dark Theme Toggle, Persistence & Zero FOUC
expected: |
  Run `npx serve out -l 3000`, open `http://localhost:3000`, toggle ThemeToggle, reload, and tab through controls. Theme switches cleanly between Light (#FAF9F6) and Dark (#0C0C0E), persists across reloads via localStorage, respects OS prefers-color-scheme on first visit with zero light-to-dark flash on paint, and shows a crisp 2px focus ring on interactive controls with >= 4.5:1 text contrast.
awaiting: user response

## Tests

### 1. Browser Light/Dark Theme Toggle, Persistence & Zero FOUC
expected: Run `npx serve out -l 3000`, open `http://localhost:3000`, toggle ThemeToggle, reload, and tab through controls. Theme switches cleanly between Light (#FAF9F6) and Dark (#0C0C0E), persists across reloads via localStorage, respects OS prefers-color-scheme on first visit with zero light-to-dark flash on paint, and shows a crisp 2px focus ring on interactive controls with >= 4.5:1 text contrast.
result: [pending]

### 2. Responsive Verification Shell Layout (375px to 1440px)
expected: Resize the served Verification Shell (`http://localhost:3000`) across 375px, 768px, 1024px, and 1440px viewports. Header, ThemeToggle, token swatches, metadata counts, and Download Resume (PDF) CTA wrap cleanly with zero horizontal scrollbar or clipped controls.
result: [pending]

### 3. Filterable Collection UI Backstop Scope Sign-Off
expected: Confirm deferring visual 0 / 1 / many collection spacing and singular/plural UI verification to Phases 3-5 when `/projects` and `/certificates` routes are implemented (while `filterProjects()` and `filterCertificates()` selectors are unit-verified in `tests/unit/content.test.ts`).
result: [pending]

## Summary

total: 3
passed: 0
issues: 0
pending: 3
skipped: 0
blocked: 0

## Gaps
