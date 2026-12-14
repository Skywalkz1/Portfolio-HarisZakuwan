import type { CertificateItem } from '@/types/portfolio';

export const certificates = [
  {
    id: 'cert-aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner (Placeholder)',
    issuer: 'Amazon Web Services (AWS)',
    issuedDate: '2026-02',
    credentialId: 'AWS-CLF-02-USM-2026-01',
    domain: 'ui-ux-cloud',
    verifyUrl: 'https://www.credly.com/badges/example-aws-cloud-practitioner',
    skills: [
      'Cloud Fundamentals',
      'Static Hosting',
      'IAM Basics',
      'CDN Delivery',
    ],
    isPlaceholder: true,
  },
  {
    id: 'cert-playwright-qa-automation',
    title: 'End-to-End Web Testing with Playwright (Placeholder)',
    issuer: 'Test Automation University',
    issuedDate: '2025-11',
    credentialId: 'TAU-PW-USM-2025-14',
    domain: 'qa-testing',
    verifyUrl:
      'https://testautomationu.applitools.com/certificate/example-playwright-qa',
    skills: [
      'Playwright',
      'E2E Testing',
      'Accessibility Assertions',
      'CI Pipelines',
    ],
    isPlaceholder: true,
  },
  {
    id: 'cert-google-ux-foundations',
    title: 'Foundations of User Experience (UX) Design (Placeholder)',
    issuer: 'Google (Coursera)',
    issuedDate: '2025-08',
    credentialId: 'COURSERA-UX-USM-2025-08',
    domain: 'ui-ux-cloud',
    verifyUrl: 'https://www.coursera.org/verify/example-google-ux-foundations',
    skills: [
      'Wireframing',
      'Usability Testing',
      'Information Architecture',
      'WCAG AA',
    ],
    isPlaceholder: true,
  },
  {
    id: 'cert-github-foundations',
    title: 'GitHub Foundations & CI/CD Workflows (Placeholder)',
    issuer: 'GitHub',
    issuedDate: '2025-05',
    credentialId: 'GH-FOUND-USM-2025-05',
    domain: 'software-dev',
    verifyUrl: 'https://www.credly.com/badges/example-github-foundations',
    skills: ['Git Workflows', 'Pull Requests', 'GitHub Actions', 'Code Review'],
    isPlaceholder: true,
  },
] satisfies CertificateItem[];
