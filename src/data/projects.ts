import type { ProjectItem } from '@/types/portfolio';

export const projects: ProjectItem[] = [
  {
    slug: 'bijak-ppdk',
    title: 'Bijak PPDK — Special-Needs Learning & Educator Platform',
    summary:
      'Multi-role frontend and sensory-safe UI kit with instant Calm Mode CSS tokens, reduced-motion GSAP animations, a First-Then visual schedule, and plugin-based activities.',
    impactMetric:
      'WCAG accessibility verification via Playwright + Axe and shared TypeScript/Zod plugin contracts',
    featured: true,
    timeframe: 'Academic Project',
    roles: ['software-dev', 'qa-testing', 'ui-ux'],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Router',
      'Zod',
      'GSAP',
      'Playwright',
      'Vitest',
    ],
    links: {},
    engineering: {
      architecture:
        'Multi-role React and TypeScript frontend hosting modular learning activity plugins connected by shared TypeScript and Zod boundary contracts.',
      highlights: [
        'Engineered a plugin-based activity host and sensory-safe UI kit backed by shared TypeScript/Zod contracts.',
        'Implemented instant Calm Mode CSS tokens and role-aware routes via React Router.',
        'Integrated latency probing alongside automated Vitest and Playwright verification.',
      ],
    },
    qaEvidence: {
      strategy:
        'Combined runtime Zod boundary validation, Vitest automated unit checks, latency probing, and Playwright + Axe WCAG browser verification.',
      coverageOrMetrics: [
        'Automated Playwright + Axe WCAG accessibility verification across multi-role screens',
        'Runtime contract enforcement with Zod between host shell and activity plugins',
        'Vitest test suite paired with UI latency probing checks',
      ],
      ciStatus: 'Playwright · Vitest · Axe WCAG',
      bugOrEdgeCaseNotes:
        'Protected sensory-sensitive learners with reduced-motion GSAP controls and strict Zod payload guards on dynamic plugin activity configs.',
    },
    uiuxArtifacts: {
      designGoal:
        'Deliver a predictable, sensory-safe special-needs learning and educator workspace that avoids jarring motion or visual clutter.',
      wireframeOrFlowSummary:
        'First-Then visual schedule paired with one-click Calm Mode token switching across learner and educator navigation flows.',
      accessibilityNotes: [
        'Instant Calm Mode CSS tokens lowering visual stimulation on demand',
        'Reduced-motion GSAP transitions safe for motion-sensitive users',
        'Verified against WCAG standards with automated Playwright and Axe checks',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'cs-careerprep',
    title: 'CS CareerPrep — Student Career & Opportunity Platform',
    summary:
      'Full-stack career readiness web application with multi-facet opportunity discovery, a deadline countdown tracker, career pathways, and a Firebase Cloud Functions ingestion CMS.',
    impactMetric:
      'Automated robots.txt-compliant Cheerio ingestion with multimodal LLM extraction & deduplication',
    featured: true,
    timeframe: 'Academic Project',
    roles: ['software-dev', 'qa-testing'],
    techStack: [
      'React',
      'TypeScript',
      'Firebase',
      'Cloud Functions',
      'Tailwind CSS',
      'Cheerio',
      'Zod',
    ],
    links: {},
    engineering: {
      architecture:
        'React + TypeScript web application backed by Firebase Cloud Functions, Firestore Security Rules, multimodal LLM extraction, and an Admin CMS pipeline.',
      highlights: [
        'Built multi-facet opportunity discovery, a deadline countdown tracker, career pathways, and a curated tech news and open-source directory.',
        'Engineered an automated Firebase Cloud Functions ingestion and Admin CMS pipeline with robots.txt-compliant Cheerio scrapers.',
        'Added multimodal LLM extraction for flyers and captions, URL/title deduplication, role-based Firestore Security Rules, and immutable audit logging.',
      ],
    },
    qaEvidence: {
      strategy:
        'Automated schema validation with Zod, ingestion deduplication across scraped URLs and titles, and role-enforced Firestore Security Rules with immutable audit logs.',
      coverageOrMetrics: [
        'robots.txt compliance verified prior to Cheerio scraping runs',
        'URL and title deduplication preventing repeat opportunity imports',
        'Role-based Firestore Security Rules with immutable admin audit trail',
      ],
      bugOrEdgeCaseNotes:
        'Handled noisy flyer images and varied caption formats using multimodal extraction and normalized URL/title deduplication before publishing to the live feed.',
    },
    uiuxArtifacts: {
      designGoal:
        'Help computer science students triage internship and event deadlines quickly without digging through scattered posters and group chats.',
      wireframeOrFlowSummary:
        'Multi-facet filter bar paired with prioritized deadline countdown cards, career pathway guides, and an Admin CMS verification flow.',
      accessibilityNotes: [
        'Clear visual hierarchy surfacing application deadlines and eligibility upfront',
        'Structured Tailwind CSS components supporting straightforward keyboard navigation',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'securewallet-evhwallet',
    title: 'SecureWallet (e-VHwallet) — Mobile E-Wallet & Fraud Shield',
    summary:
      'Cross-platform Flutter mobile e-wallet designed for unbanked users with multi-layer fraud flagging, QR scanning and validation, PIN authentication, and downloadable receipts.',
    impactMetric:
      'End-to-end QR payment validation, PIN shield & transaction receipts for Varsity Hackathon 2026',
    featured: true,
    timeframe: 'Varsity Hackathon 2026',
    roles: ['software-dev', 'ui-ux'],
    techStack: ['Flutter', 'Dart'],
    links: {
      live: 'https://canva.link/g5cwcqv80otfl5a',
    },
    engineering: {
      architecture:
        'Modular cross-platform Flutter and Dart mobile architecture using provider-based state management and local storage across wallet, bank, and expense modules.',
      highlights: [
        'Implemented end-to-end QR code scanning, parsing, validation, PIN authentication, payment review, and downloadable transaction receipts.',
        'Built multi-layer safety controls and fraud flagging tailored to protect unbanked wallet users.',
        'Structured modular wallet, bank account, expense tracking, and transaction history state with local storage persistence.',
      ],
    },
    qaEvidence: {
      strategy:
        'Multi-step payment state validation across QR parsing, fraud flagging prompts, PIN verification, and persistent receipt generation.',
      coverageOrMetrics: [
        'Pre-transfer QR code parsing and validation gate',
        'PIN authentication required prior to ledger update',
        'Local storage transaction history with downloadable receipts',
      ],
      bugOrEdgeCaseNotes:
        'Added explicit pre-transfer payment review and multi-layer fraud flagging alerts to intercept malformed or risky QR payment requests.',
    },
    uiuxArtifacts: {
      designGoal:
        'Provide a reassuring, easy-to-follow payment journey that empowers unbanked users to spot potential fraud before confirming transfers.',
      wireframeOrFlowSummary:
        'Guided transfer flow from QR scan -> fraud-shield check -> itemized payment review -> PIN entry -> downloadable receipt.',
      accessibilityNotes: [
        'Explicit confirmation checkpoints slowing down high-risk transfers safely',
        'Saved downloadable receipts supporting offline payment verification',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'hoodtechpc-ecommerce',
    title: 'Custom PCBuilder & E-Commerce (HoodTechPC)',
    summary:
      'Full-stack e-commerce storefront and custom PC builder built in Java Servlets and JSP with native MVC separation, real-time pricing logic, and warranty verification.',
    impactMetric:
      'Native MVC OOP architecture uniting custom PC pricing calculations & warranty workflows',
    featured: true,
    timeframe: 'Academic Project',
    roles: ['software-dev', 'ui-ux'],
    techStack: [
      'Java Servlets',
      'JSP',
      'MySQL',
      'Bootstrap',
      'Maven',
      'Oracle',
    ],
    links: {},
    engineering: {
      architecture:
        'Native Model-View-Controller (MVC) and Object-Oriented Programming web application using Java Servlets, JSP views, Maven, and MySQL/Oracle storage.',
      highlights: [
        'Developed dynamic product catalog modules backed by relational database records.',
        'Engineered real-time component pricing logic across custom PC builder configurations.',
        'Implemented end-to-end warranty verification workflows inside the MVC backend.',
      ],
    },
    qaEvidence: {
      strategy:
        'Server-side MVC request handling and database integrity verification across product catalog selections, live pricing totals, and warranty lookups.',
      coverageOrMetrics: [
        'MVC controller synchronization between catalog selection and live build price',
        'Relational MySQL/Oracle query validation for warranty status workflows',
      ],
      bugOrEdgeCaseNotes:
        'Kept component pricing calculation on the Servlet controller side so modified custom builds reflect consistent subtotals before checkout.',
    },
    uiuxArtifacts: {
      designGoal:
        'Keep part selection and total build pricing transparent for shoppers configuring compatible custom PCs.',
      wireframeOrFlowSummary:
        'Bootstrap storefront views pairing category filtering with real-time build price updates and warranty status checks.',
      accessibilityNotes: [
        'Structured Bootstrap form controls for hardware catalog filters and warranty checks',
        'Clear pricing summary separating individual component costs and total build cost',
      ],
    },
    isPlaceholder: false,
  },
];
