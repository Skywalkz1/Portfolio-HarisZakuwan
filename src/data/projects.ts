import type { ProjectItem } from '@/types/portfolio';

export const projects: ProjectItem[] = [
  {
    slug: 'bijak-ppdk',
    title: 'Bijak PPDK — Special-Needs Learning & Educator Platform',
    summary:
      'Multi-role frontend and sensory-safe UI kit featuring Today’s Learning Board (First-Then schedule, Read My Board gentle audio, and star rewards), an Educator Notebook with PDF/CSV reporting, and an RBAC Admin Console with append-only audit logs.',
    impactMetric:
      'WCAG accessibility verification via Playwright + Axe, < 100 ms tap-response latency (15.3 ms p95), and Zod plugin contracts',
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
    thumbnailPath: '/projects/bijak-ppdk/screen-4.jpg',
    screenshots: [
      '/projects/bijak-ppdk/screen-1.jpg',
      '/projects/bijak-ppdk/screen-2.jpg',
      '/projects/bijak-ppdk/screen-3.jpg',
      '/projects/bijak-ppdk/screen-5.jpg',
    ],
    links: {
      repo: 'https://github.com/Skywalkz1/CSE341-G5-ASG2',
    },
    engineering: {
      architecture:
        'Multi-role React and TypeScript frontend separating Child Learner, Educator Notebook, and Admin Console workspaces with plugin-based activities and shared Zod boundary contracts.',
      highlights: [
        'Engineered Today’s Learning Board with First-Then visual schedules, Read My Board audio cues, star progress tracking, and modular activities (Face-to-Emotion Matching, Sound Matching, Colour & Shape Sorting).',
        'Built an Educator Notebook featuring Class Overview KPIs (accuracy, completion time, feedback p95 latency), student First-Then schedule management, Assignments, Rewards, and PDF/CSV exports.',
        'Implemented an Admin Console with RBAC User Directory (auto-initializing StudentProfile, LearningPreferences, and VisualSchedule on Child creation), Quick Demo Role Access, and append-only System Audit Logs.',
      ],
    },
    qaEvidence: {
      strategy:
        'Combined runtime Zod boundary validation, Vitest automated unit checks, tap-response latency probing (< 100 ms target), and Playwright + Axe WCAG browser verification.',
      coverageOrMetrics: [
        'Measured 15.3 ms p95 feedback latency against a < 100 ms tap-response target across interactive activities',
        'Automated Playwright + Axe WCAG accessibility verification across multi-role screens',
        'Append-only System Audit Logs tracking LOGIN_SUCCESS, LOGOUT, and ACCESS_DENIED events alongside Zod plugin contract guards',
      ],
      ciStatus: 'Playwright · Vitest · Axe WCAG',
      bugOrEdgeCaseNotes:
        'Protected sensory-sensitive learners with 1-tap Calm Mode CSS tokens, reduced-motion GSAP controls, and strict Zod payload validation on dynamic activity configs.',
    },
    uiuxArtifacts: {
      designGoal:
        'Deliver a predictable, sensory-safe special-needs learning and educator workspace that avoids jarring motion or visual clutter.',
      wireframeOrFlowSummary:
        'Split sign-in with Quick Demo Role Access leading into a First-Then learner board, 1-tap Calm Mode toggle, and scannable Educator/Admin workspaces.',
      accessibilityNotes: [
        'Instant Calm Mode CSS tokens lowering visual stimulation on demand across all roles',
        'Read My Board gentle audio guidance and reduced-motion GSAP transitions',
        'Verified against WCAG standards with automated Playwright and Axe checks',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'cs-careerprep',
    title: 'CS CareerPrep — Student Career & Opportunity Platform',
    summary:
      'Full-stack career readiness platform for USM Computer Science students with personalized YOUR SPACE tracking, a multi-facet opportunity directory with countdown badges, News & Open Source discovery, AI Assistant profile personalization, and an Admin CMS review queue.',
    impactMetric:
      'Automated robots.txt-compliant Cheerio ingestion with multimodal LLM extraction, deduplication & Admin review workflow',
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
    thumbnailPath: '/projects/cs-careerprep/screen-4.jpg',
    screenshots: [
      '/projects/cs-careerprep/screen-3.jpg',
      '/projects/cs-careerprep/screen-1.jpg',
      '/projects/cs-careerprep/screen-2.jpg',
      '/projects/cs-careerprep/screen-5.jpg',
    ],
    links: {
      repo: 'https://github.com/akaNazrul/CAT304-G35-Project',
    },
    engineering: {
      architecture:
        'React + TypeScript web application backed by Firebase Cloud Functions, Firestore Security Rules, multimodal LLM extraction, and an Admin CMS lifecycle pipeline (DRAFT -> PUBLISHED -> ARCHIVED).',
      highlights: [
        'Built a personalized student hub (YOUR SPACE) tracking Saved Items, Closing in 5 Days alerts, Roadmap Progress, and Planning to Apply counts alongside an AI Assistant and interest-driven profile settings.',
        'Developed a multi-facet Opportunities directory (Internships, Hackathons, CTFs, Conferences, Certifications) with deadline countdown badges and a News & Open Source module filtered by language and topic.',
        'Engineered a Firebase Cloud Functions ingestion and Admin CMS pipeline (Review queue, Content, Import, YouTube, Analytics, Audit log) with robots.txt-compliant Cheerio scrapers, multimodal flyer extraction, and URL/title deduplication.',
      ],
    },
    qaEvidence: {
      strategy:
        'Automated schema validation with Zod, ingestion deduplication across scraped URLs and titles, and role-enforced Firestore Security Rules with immutable admin audit logs.',
      coverageOrMetrics: [
        'robots.txt compliance verified prior to Cheerio scraping runs',
        'URL and title deduplication plus Admin Review Queue (Approve/Reject) preventing duplicate or noisy imports',
        'Role-based Firestore Security Rules with immutable admin audit log tracking',
      ],
      bugOrEdgeCaseNotes:
        'Handled noisy flyer images and varied caption formats using multimodal extraction, normalized URL/title deduplication, and explicit DRAFT/PUBLISHED/ARCHIVED moderation states.',
    },
    uiuxArtifacts: {
      designGoal:
        'Help computer science students triage internship and competition deadlines quickly without digging through scattered posters and group chats.',
      wireframeOrFlowSummary:
        'Personalized home dashboard and multi-facet filter sidebar paired with D-Day countdown badges, beginner open-source issue tags, and community event submission.',
      accessibilityNotes: [
        'Clear visual hierarchy surfacing application deadlines, eligibility, and difficulty upfront',
        'Structured Tailwind CSS components supporting straightforward keyboard navigation across filters and cards',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'securewallet-evhwallet',
    title: 'SecureWallet (e-VHwallet) — Mobile E-Wallet & Fraud Shield',
    summary:
      'Cross-platform Flutter mobile e-wallet built for Varsity Hackathon 2026 featuring DuitNow QR scan-to-pay, Send/Top Up/Pay/History quick actions, multi-layer fraud flagging, PIN protection, and period-filtered Expenses analytics with category breakdowns.',
    impactMetric:
      'End-to-end DuitNow QR validation, expense category analytics & fraud-shield workflow for Varsity Hackathon 2026',
    featured: true,
    timeframe: 'Varsity Hackathon 2026',
    roles: ['software-dev', 'ui-ux'],
    techStack: ['Flutter', 'Dart'],
    thumbnailPath: '/projects/vhwallet/screen-1.jpg',
    screenshots: [
      '/projects/vhwallet/screen-2.jpg',
      '/projects/vhwallet/screen-3.jpg',
      '/projects/vhwallet/screen-4.jpg',
    ],
    imageFit: 'contain',
    links: {
      live: 'https://canva.link/g5cwcqv80otfl5a',
    },
    engineering: {
      architecture:
        'Modular cross-platform Flutter and Dart mobile architecture using provider-based state management and local storage across Home, Wallet, QR Pay, Transaction History, and Expenses analytics tabs.',
      highlights: [
        'Built My Wallet dashboard with active balance cards, quick actions (Send, Top Up, Pay, History), floating DuitNow QR scan-to-pay launcher, and contact/bank/bill-pay shortcuts.',
        'Implemented end-to-end QR scanning, parsing, multi-layer fraud flagging, PIN authentication, itemized payment review, and downloadable transaction receipts.',
        'Created an Expenses analytics view with timeframe filters (Today, This Week, This Month, This Year), average transaction metrics, and category spending breakdowns (Transport, Shopping, Food, Entertainment).',
      ],
    },
    qaEvidence: {
      strategy:
        'Multi-step payment state validation across QR parsing, fraud flagging prompts, PIN verification, and persistent receipt and expense ledger updates.',
      coverageOrMetrics: [
        'Pre-transfer DuitNow QR code parsing and validation gate',
        'PIN authentication required prior to wallet balance and ledger updates',
        'Synchronized local transaction history with categorized expense breakdown totals',
      ],
      bugOrEdgeCaseNotes:
        'Added explicit pre-transfer payment review and multi-layer fraud flagging alerts to intercept malformed or high-risk QR payment requests.',
    },
    uiuxArtifacts: {
      designGoal:
        'Provide a reassuring, easy-to-follow payment and budgeting journey that helps unbanked users spot potential fraud and track daily spending clearly.',
      wireframeOrFlowSummary:
        '4-tab bottom navigation (Home, Wallet, Expenses, Settings) anchored by a central QR Pay action leading through scan -> fraud check -> PIN -> receipt.',
      accessibilityNotes: [
        'Explicit confirmation checkpoints slowing down high-risk transfers safely',
        'Clear debit/credit color coding, timeframe filters, and saved downloadable receipts for offline verification',
      ],
    },
    isPlaceholder: false,
  },
  {
    slug: 'hoodtechpc-ecommerce',
    title: 'Custom PCBuilder & E-Commerce (HoodTechPC)',
    summary:
      'Full-stack Java Servlets and JSP e-commerce storefront featuring custom-built PC showcase, Laptops Collection catalog with GPU/display spec filtering and MYR pricing, shopping cart state, customer authentication, and an Admin Panel with MVC architecture.',
    impactMetric:
      'Native MVC OOP architecture uniting custom PC pricing logic, laptop catalog & warranty workflows',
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
    thumbnailPath: '/projects/hoodtechpc/screen-1.png',
    screenshots: [
      '/projects/hoodtechpc/screen-2.png',
      '/projects/hoodtechpc/screen-3.png',
    ],
    links: {
      repo: 'https://github.com/Skywalkz1/CAT201-Assignment-2',
    },
    engineering: {
      architecture:
        'Native Model-View-Controller (MVC) and Object-Oriented Programming web application using Java Servlets, JSP views, Maven, and MySQL/Oracle relational storage.',
      highlights: [
        'Built a responsive storefront featuring custom-built PC landing flows, Laptops Collection catalog (MSI Vector, Stealth, Katana, Cyborg, Thin, Venture) with hardware spec badges, and MYR pricing.',
        'Engineered real-time component pricing logic for custom PC builds alongside shopping cart management and an Admin Panel role workflow.',
        'Implemented customer authentication (Sign In, Remember me, password recovery, account creation) and end-to-end warranty verification backed by MySQL/Oracle queries.',
      ],
    },
    qaEvidence: {
      strategy:
        'Server-side MVC request handling and database integrity verification across product catalog selections, live pricing totals, auth flows, and warranty lookups.',
      coverageOrMetrics: [
        'MVC controller synchronization between catalog selection, cart state, and live build pricing',
        'Relational MySQL/Oracle query validation for authentication and warranty status workflows',
      ],
      bugOrEdgeCaseNotes:
        'Kept component pricing calculation on the Servlet controller side so modified custom builds reflect consistent subtotals before checkout.',
    },
    uiuxArtifacts: {
      designGoal:
        'Keep hardware specs, custom build compatibility, and total MYR pricing transparent for shoppers configuring or comparing high-performance PCs and laptops.',
      wireframeOrFlowSummary:
        'High-contrast dark storefront pairing Shop Now and Customize Your Own entry points with spec-badged product grids and clean authentication views.',
      accessibilityNotes: [
        'Structured Bootstrap form controls for login, hardware catalog filters, and warranty checks',
        'Clear pricing summary separating individual component costs, spec highlights, and build totals',
      ],
    },
    isPlaceholder: false,
  },
];
