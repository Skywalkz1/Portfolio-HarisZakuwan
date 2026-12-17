import type { ProfileData } from '@/types/portfolio';

export const profile = {
  name: 'Haris Zakuwan Bin Sa-udi',
  headline: 'Software Engineering Undergraduate · Full-Stack, QA & UI/UX',
  tagline:
    'Software Engineering (Hons) undergraduate at Universiti Sains Malaysia building full-stack web apps, Flutter mobile wallets, and WCAG-verified React interfaces. Seeking a Software Engineering Internship (15 Feb – 1 Aug 2027).',
  location: 'Penang, Malaysia',
  university: 'Universiti Sains Malaysia (USM)',
  school: 'School of Computer Sciences',
  degree: 'Bachelor of Software Engineering (Hons)',
  expectedGraduation: '2028',
  cgpa: 'CGPA 3.31 (USM) · 4.00 (PMC)',
  availability: '15 Feb – 1 Aug 2027',
  email: 'hzhariszakuwan@gmail.com',
  githubUrl: 'https://github.com/Skywalkz1',
  linkedinUrl: 'https://www.linkedin.com/in/hrszkwnn/',
  resumePath: '/resume/resume-haris-zakuwan.pdf',
  resumeDownloadFilename: 'ResumeInternshipUSM_HarisZakuwan.pdf',
  avatarPath: '/images/profile-haris.jpg',
  badgeBackImagePath: '/images/haris-zakuwan.jpg',
  techStack: [
    {
      category: 'Development',
      items: [
        'React',
        'TypeScript',
        'Node.js',
        'Flutter',
        'Dart',
        'Java Servlets',
        'JSP',
        'Python',
        'C / C++',
        'SQL / MySQL',
        'Firebase',
        'Oracle APEX',
      ],
    },
    {
      category: 'QA & Testing',
      items: [
        'Vitest',
        'Playwright',
        'Axe WCAG Checks',
        'Zod Validation',
        'Latency Probing',
        'Git & GitHub',
      ],
    },
    {
      category: 'UI/UX & Tooling',
      items: [
        'Figma',
        'Tailwind CSS',
        'GSAP',
        'Calm Mode Tokens',
        'POS & Menu UX',
        'PowerBI',
      ],
    },
  ],
  experience: [
    {
      role: 'Accounting Manager & POS Interface Redesign',
      organization: "Sri Ranting Classic's Restaurant",
      timeframe: 'Mar 2023 – Jun 2024',
      highlights: [
        'Oversaw financial reporting, budgeting, and accounting operations within the restaurant.',
        'Reconstructed and reorganized the Point-of-Sale (POS) interface to improve visual clarity and streamline daily order handling.',
        'Simplified menu layouts and screen navigation so staff could learn and operate orders efficiently during peak hours.',
      ],
      images: [
        '/work-experience/sri-ranting-classic-1.jpg',
        '/work-experience/sri-ranting-classic-2.jpg',
        '/work-experience/sri-ranting-classic-3.jpg',
        '/work-experience/sri-ranting-classic-4.jpg',
      ],
      imageCaption:
        'Sri Ranting Classic back-office sales summary, dashboard, QR ordering & menu catalog',
      browserBar: true,
      secondaryImages: [
        '/work-experience/pos-system-1.jpg',
        '/work-experience/pos-system-2.jpg',
        '/work-experience/pos-system-3.jpg',
      ],
      secondaryImageCaption:
        'Sri Ranting Classic POS cashier terminal: open receipts, table service area & past receipts',
      secondaryImageFit: 'contain',
    },
    {
      role: 'Mathematics & Additional Mathematics Tutor (SPM)',
      organization: 'Private SPM Tutoring',
      timeframe: 'Post-SPM · Matriculation · Year 1',
      highlights: [
        'Taught SPM Mathematics and Additional Mathematics to secondary school students across post-SPM, matriculation, and first-year university.',
        'Prepared step-by-step worked solutions and digital whiteboard notes covering functions, probability, calculus, and matrices.',
        'Guided students through past-year SPM exam questions to build problem-solving confidence and conceptual clarity.',
      ],
      images: [
        '/work-experience/tutor-math-1.jpg',
        '/work-experience/tutor-math-2.jpg',
        '/work-experience/tutor-math-3.jpg',
        '/work-experience/tutor-math-4.jpg',
      ],
      imageCaption:
        'SPM Mathematics & Additional Mathematics tutoring notes and worked solutions',
      imageAspect: 'portrait',
      imageFit: 'contain',
      browserBar: false,
    },
  ],
  isPlaceholder: false,
} satisfies ProfileData;
