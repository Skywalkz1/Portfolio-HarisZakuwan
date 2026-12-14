import type { ProfileData } from '@/types/portfolio';

export const profile = {
  name: 'Aisyah Rahman (Placeholder)',
  headline: 'Software Engineering Undergraduate · USM',
  tagline:
    'Building accessible web applications, automated QA pipelines, and clear user interfaces across Software Development, QA & Testing, and UI/UX.',
  location: 'Penang, Malaysia',
  university: 'Universiti Sains Malaysia (USM)',
  school: 'School of Computer Sciences',
  degree: 'B.Sc. Computer Science (Hons) — Software Engineering',
  expectedGraduation: 'Aug 2027',
  cgpa: '3.78 / 4.00 (Placeholder)',
  availability: 'May – Aug 2026 (12–16 Weeks)',
  email: 'aisyah.rahman.swe@example.edu.my',
  githubUrl: 'https://github.com/example-usm-swe',
  linkedinUrl: 'https://www.linkedin.com/in/example-usm-swe',
  resumePath: '/resume/usm-swe-intern-resume.pdf',
  resumeDownloadFilename: 'USM_SWE_Intern_Resume_Placeholder.pdf',
  techStack: [
    {
      category: 'Development',
      items: [
        'TypeScript',
        'Next.js',
        'React',
        'Node.js',
        'PostgreSQL',
        'REST APIs',
      ],
    },
    {
      category: 'QA & Testing',
      items: [
        'Playwright',
        'Vitest',
        'Jest',
        'axe-core',
        'GitHub Actions',
        'Postman',
      ],
    },
    {
      category: 'UI/UX & Tooling',
      items: [
        'Figma',
        'Tailwind CSS',
        'WCAG 2.1 AA',
        'Design Tokens',
        'Git',
        'Docker',
      ],
    },
  ],
  isPlaceholder: true,
} satisfies ProfileData;
