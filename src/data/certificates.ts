import type { CertificateItem } from '@/types/portfolio';

export const certificates: CertificateItem[] = [
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics',
    issuer: 'Google',
    domain: 'qa-testing',
    skills: ['Python', 'SQL', 'PowerBI', 'Spreadsheet'],
    isPlaceholder: false,
  },
  {
    id: 'google-git-github',
    title: 'Google Introduction to Git and Github',
    issuer: 'Google',
    domain: 'software-dev',
    skills: ['Git', 'GitHub', 'Version Control'],
    isPlaceholder: false,
  },
  {
    id: 'databases-sql-data-science-python',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'Professional Certification',
    domain: 'software-dev',
    skills: ['SQL', 'Relational Databases', 'Python'],
    isPlaceholder: false,
  },
  {
    id: 'ibm-genai-software-developers',
    title: 'IBM Generative AI for Software Developers',
    issuer: 'IBM',
    domain: 'software-dev',
    skills: ['Generative AI', 'Software Development'],
    isPlaceholder: false,
  },
  {
    id: 'genai-prompt-engineering-basics',
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'Professional Certification',
    domain: 'ui-ux-cloud',
    skills: ['Prompt Engineering', 'LLM Workflows'],
    isPlaceholder: false,
  },
  {
    id: 'genai-intro-applications',
    title: 'Generative AI: Introduction and Applications',
    issuer: 'Professional Certification',
    domain: 'ui-ux-cloud',
    skills: ['Generative AI', 'Applied AI'],
    isPlaceholder: false,
  },
];
