import type { ProjectItem } from '@/types/portfolio';

export const projects = [
  {
    slug: 'usm-campus-clinic-queue',
    title: 'USM Campus Clinic Queue Tracker (Placeholder)',
    summary:
      'Real-time student clinic triage and estimated-wait dashboard reducing walk-in lobby congestion during peak semester hours.',
    impactMetric:
      'Cut simulated check-in lookup time by 42% across 300+ peak queue records',
    featured: true,
    timeframe: 'Jan – Apr 2026',
    roles: ['software-dev', 'qa-testing', 'ui-ux'],
    techStack: [
      'TypeScript',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Playwright',
      'Vitest',
    ],
    links: {
      repo: 'https://github.com/example-usm-swe/usm-campus-clinic-queue',
      live: 'https://example-usm-swe.github.io/usm-campus-clinic-queue',
      figma: 'https://www.figma.com/design/example-clinic-queue-flow',
    },
    engineering: {
      architecture:
        'Modular Next.js App Router frontend backed by typed queue state reducers and deterministic time-slot estimators.',
      highlights: [
        'Implemented idempotent ticket issuance and deterministic wait-time estimation with zero double-booking on rapid clicks.',
        'Structured queue state transitions as pure reducer functions for fast unit verification and predictable UI updates.',
      ],
    },
    qaEvidence: {
      strategy:
        'Unit-tested queue priority reducers with Vitest and automated end-to-end check-in flows plus axe-core accessibility assertions in Playwright.',
      coverageOrMetrics: [
        '94% line coverage across queue estimation & priority state modules',
        '18 Playwright E2E assertions covering mobile and desktop viewports',
      ],
      ciStatus: 'CI Passing · 42/42 checks',
      bugOrEdgeCaseNotes:
        'Caught and fixed an edge case where midnight UTC rollover reset clinic queue sequence numbers mid-shift.',
    },
    uiuxArtifacts: {
      designGoal:
        'Enable unwell students on mobile phones to check queue position and walk-in status in under 10 seconds.',
      wireframeOrFlowSummary:
        'Designed a 3-step triage flow (Select Visit Type -> Confirm Slot -> Live Ticket Status) with high-contrast queue number typography.',
      accessibilityNotes: [
        'Live queue updates announced politely via aria-live="polite" without stealing keyboard focus.',
        'Verified >= 4.5:1 text contrast and 44px minimum touch targets on all action buttons.',
      ],
    },
    isPlaceholder: true,
  },
  {
    slug: 'coursework-api-qa-harness',
    title: 'Coursework REST API & Contract QA Harness (Placeholder)',
    summary:
      'Automated schema contract and regression suite validating student team API submissions against OpenAPI specs and edge-case payloads.',
    impactMetric:
      'Caught 27 contract regressions before demo day across 6 student microservices',
    featured: true,
    timeframe: 'Sep – Dec 2025',
    roles: ['qa-testing', 'software-dev'],
    techStack: [
      'TypeScript',
      'Node.js',
      'Vitest',
      'Playwright',
      'GitHub Actions',
      'Postman',
    ],
    links: {
      repo: 'https://github.com/example-usm-swe/coursework-api-qa-harness',
    },
    engineering: {
      architecture:
        'CLI runner and GitHub Actions workflow executing schema assertions, boundary-value fixtures, and latency budgets against staging endpoints.',
      highlights: [
        'Built parameterized negative-test fixtures for malformed JSON, missing auth headers, and pagination boundary limits.',
        'Emitted machine-readable JUnit and Markdown summary artifacts for rapid triage in pull requests.',
      ],
    },
    qaEvidence: {
      strategy:
        'Risk-based API contract testing combining boundary-value analysis, status-code invariants, and concurrency race checks.',
      coverageOrMetrics: [
        '64 automated negative & boundary assertions across 14 REST endpoints',
        'Sub-12s full regression feedback loop in GitHub Actions',
      ],
      ciStatus: 'CI Passing · 64/64 assertions',
      bugOrEdgeCaseNotes:
        'Exposed an unhandled 500 error caused by negative page-size query parameters and added strict schema guards.',
    },
    uiuxArtifacts: {
      designGoal:
        'Make CI failure diagnostics immediately scannable for undergraduate developers reviewing pull requests.',
      wireframeOrFlowSummary:
        'Structured terminal and PR summary tables grouping endpoint, expected contract, actual payload diff, and reproduction curl command.',
      accessibilityNotes: [
        'CLI output pairs color status badges with explicit PASS/FAIL text labels for color-blind readability.',
        'Markdown report tables avoid merged cells so screen readers navigate rows cleanly.',
      ],
    },
    isPlaceholder: true,
  },
  {
    slug: 'usm-peer-review-portal',
    title: 'USM Coursework Peer-Review Portal Redesign (Placeholder)',
    summary:
      'UX research and accessible component redesign streamlining rubric grading and structured feedback for group software engineering labs.',
    impactMetric:
      'Reduced average rubric completion steps from 9 clicks to 4 in usability tests',
    featured: true,
    timeframe: 'May – Aug 2025',
    roles: ['ui-ux', 'software-dev'],
    techStack: [
      'Figma',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'WCAG 2.1 AA',
      'Vitest',
    ],
    links: {
      repo: 'https://github.com/example-usm-swe/usm-peer-review-portal',
      figma: 'https://www.figma.com/design/example-peer-review-portal',
    },
    engineering: {
      architecture:
        'Accessible React component library with keyboard-navigable rubric matrices, persistent draft state, and static validation.',
      highlights: [
        'Implemented roving tabindex keyboard navigation across rubric criteria rows.',
        'Extracted semantic Light/Dark design tokens enforcing WCAG 2.1 AA contrast across form states.',
      ],
    },
    qaEvidence: {
      strategy:
        'Component interaction testing with React Testing Library plus automated axe-core audits across keyboard-only submission flows.',
      coverageOrMetrics: [
        '22 RTL keyboard-navigation and draft-persistence tests passing',
        '0 serious or critical WCAG 2.1 AA axe-core violations',
      ],
      bugOrEdgeCaseNotes:
        'Resolved a focus-loss bug when deleting an optional comment block while tabbing backward through criteria.',
    },
    uiuxArtifacts: {
      designGoal:
        'Eliminate rubric fatigue and accidental unsubmitted drafts during end-of-sprint peer evaluations.',
      wireframeOrFlowSummary:
        'Iterated from low-fidelity paper flows to interactive Figma prototypes validated with 5 CS classmates using think-aloud tasks.',
      accessibilityNotes: [
        'Every rating radio group uses explicit fieldset/legend semantics and visible 2px focus outlines.',
        'Inline validation errors link directly via aria-describedby and never rely on color alone.',
      ],
    },
    isPlaceholder: true,
  },
  {
    slug: 'varsity-event-checkin-desk',
    title: 'Varsity Tech Event Check-In Desk (Placeholder)',
    summary:
      'Offline-resilient attendee check-in web console built for campus tech talks and hackathon registration booths.',
    impactMetric:
      'Processed 180+ simulated attendee check-ins under intermittent campus Wi-Fi',
    featured: false,
    timeframe: 'Feb – Apr 2025',
    roles: ['software-dev', 'qa-testing', 'ui-ux'],
    techStack: [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Vitest',
      'Git',
    ],
    links: {
      repo: 'https://github.com/example-usm-swe/varsity-event-checkin-desk',
      live: 'https://example-usm-swe.github.io/varsity-event-checkin-desk',
    },
    engineering: {
      architecture:
        'Static-first React console storing check-in diffs in localStorage with deterministic CSV export and conflict reconciliation.',
      highlights: [
        'Built prefix-indexed participant search keeping lookup under 16ms on low-power laptops.',
        'Designed idempotent check-in logs safe against duplicate browser tab refreshes.',
      ],
    },
    qaEvidence: {
      strategy:
        'State-machine unit tests simulating offline-to-online sync conflicts and malformed CSV roster imports.',
      coverageOrMetrics: [
        '15 Vitest unit tests covering duplicate check-ins and CSV escaping',
        'Manual keyboard-only smoke test completed across tablet and desktop widths',
      ],
      ciStatus: 'CI Passing · 15/15 checks',
      bugOrEdgeCaseNotes:
        'Fixed CSV formula-injection risk by escaping leading =, +, -, and @ characters on roster export.',
    },
    uiuxArtifacts: {
      designGoal:
        'Let registration volunteers verify attendees and flag dietary/track notes without leaving the search input.',
      wireframeOrFlowSummary:
        'Single-screen split layout pairing instant search results with a persistent recent check-in log.',
      accessibilityNotes: [
        'Search shortcut hints and confirmation banners remain screen-reader accessible via polite live regions.',
        'Maintains readable hierarchy at 1280px booth monitors and 375px mobile backups.',
      ],
    },
    isPlaceholder: true,
  },
] satisfies ProjectItem[];
