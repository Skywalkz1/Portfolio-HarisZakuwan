import type { LeadershipItem } from '@/types/portfolio';

export const leadership = [
  {
    id: 'usm-cs-society-tech-exco',
    role: 'Technical Committee Executive (Placeholder)',
    organization: 'USM Computer Science Society',
    timeframe: 'Oct 2025 – Present',
    summary:
      'Co-organized hands-on Git, TypeScript, and automated testing workshops for School of Computer Sciences undergraduates.',
    responsibilities: [
      'Prepared reproducible starter repositories and automated test checks for 3 student workshops.',
      'Coordinated speaker logistics, room setup, and post-event feedback forms with a 6-person committee.',
    ],
    impactMetrics: [
      'Delivered 3 technical workshops with 120+ total student attendees',
      'Achieved 92% post-session completion rate on workshop starter repos',
    ],
    isPlaceholder: true,
  },
  {
    id: 'varsity-hackathon-qa-logistics',
    role: 'Logistics & Demo QA Lead (Placeholder)',
    organization: 'USM Varsity Hackathon (VHack)',
    timeframe: 'Feb – Apr 2026',
    summary:
      'Managed judging-booth technical readiness, submission verification, and smooth live demo transitions across a 36-hour campus hackathon.',
    responsibilities: [
      'Audited team submission links and repository setup guidelines prior to preliminary judging rounds.',
      'Trained 14 student volunteers on check-in troubleshooting and accessibility seating protocols.',
    ],
    impactMetrics: [
      'Coordinated 180+ hackathon participants across 45 competing teams',
      'Zero judging-slot delays during final top-10 live pitch showcase',
    ],
    isPlaceholder: true,
  },
  {
    id: 'peer-code-testing-mentor',
    role: 'Peer Code & Testing Clinic Mentor (Placeholder)',
    organization: 'USM School of Computer Sciences Peer Mentoring',
    timeframe: 'Mar – Jul 2025',
    summary:
      'Guided first-year programming students on debugging strategies, unit test design, and clear Git commit hygiene during weekly lab clinics.',
    responsibilities: [
      'Reviewed student lab assignments for boundary-case bugs, null handling, and readable naming.',
      'Facilitated weekly 2-hour drop-in clinic sessions before coursework submission deadlines.',
    ],
    impactMetrics: [
      'Mentored 45+ first-year CS students across 10 weekly clinic sessions',
      'Helped 12 lab groups adopt repeatable unit test checklists',
    ],
    isPlaceholder: true,
  },
] satisfies LeadershipItem[];
