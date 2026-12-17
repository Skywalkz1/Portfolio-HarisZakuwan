import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import {
  getAllCertificates,
  getAllLeadership,
  getFeaturedProjects,
  getProfile,
} from '@/lib/content';
import { CERT_DOMAIN_LABELS } from '@/lib/labels';

describe('HomePage 30-second recruiter overview', () => {
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects();
  const certificates = getAllCertificates();
  const leadership = getAllLeadership();

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders candidate identity, Quick-Facts strip, and zero duplicate landmarks (HOME-01)', () => {
    const { container } = render(<HomePage />);

    expect(
      screen.getByRole('heading', { level: 1, name: profile.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(profile.headline)).toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(`Available for Internship · ${profile.availability}`),
      ),
    ).toBeInTheDocument();

    const quickFacts = container.querySelector(
      'dl[aria-label="Recruiter quick facts"]',
    );
    expect(quickFacts).not.toBeNull();
    const qf = within(quickFacts as HTMLElement);
    expect(qf.getByText(profile.university)).toBeInTheDocument();
    expect(qf.getByText(profile.school)).toBeInTheDocument();
    expect(qf.getByText(profile.degree)).toBeInTheDocument();
    expect(
      qf.getByText(`Expected ${profile.expectedGraduation}`),
    ).toBeInTheDocument();
    if (profile.cgpa) {
      expect(qf.getByText(profile.cgpa)).toBeInTheDocument();
    }

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('renders basePath-safe Resume CTAs, Copy email buttons, mailto:, and secure external links (HOME-02, HOME-03)', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined);
    const { unmount } = render(<HomePage />);

    const resumeLinks = screen.getAllByRole('link', {
      name: /Download Resume \(PDF\)/i,
    });
    expect(resumeLinks).toHaveLength(2);
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', profile.resumePath);
      expect(link).toHaveAttribute('download', profile.resumeDownloadFilename);
    }

    expect(screen.getAllByRole('button', { name: /Copy email/i })).toHaveLength(
      2,
    );

    const directEmailLink = screen.getByRole('link', {
      name: /Email directly/i,
    });
    expect(directEmailLink).toHaveAttribute('href', `mailto:${profile.email}`);

    const githubLink = screen.getByRole('link', { name: 'GitHub' });
    expect(githubLink).toHaveAttribute('href', profile.githubUrl);
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedinLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedinLinks).toHaveLength(2);
    for (const link of linkedinLinks) {
      expect(link).toHaveAttribute('href', profile.linkedinUrl);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    unmount();

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    render(<HomePage />);
    for (const link of screen.getAllByRole('link', {
      name: /Download Resume \(PDF\)/i,
    })) {
      expect(link).toHaveAttribute(
        'href',
        `/PortfolioInternship${profile.resumePath}`,
      );
      expect(link).toHaveAttribute('download', profile.resumeDownloadFilename);
    }
  });

  it('renders 3 categorized Tech Stack groups as tool pills with zero progressbar elements (HOME-04)', () => {
    render(<HomePage />);

    for (const group of profile.techStack) {
      expect(
        screen.getByRole('heading', { level: 3, name: group.category }),
      ).toBeInTheDocument();
      for (const tool of group.items) {
        expect(screen.getAllByText(tool).length).toBeGreaterThanOrEqual(1);
      }
    }

    expect(screen.queryAllByRole('progressbar')).toHaveLength(0);
  });

  it('renders featured projects, Work Experience, and 2-item Certifications and Leadership teasers (HOME-05)', () => {
    render(<HomePage />);

    const projectsRegion = screen.getByRole('region', {
      name: 'Featured Projects',
    });
    expect(within(projectsRegion).getAllByRole('article')).toHaveLength(
      featuredProjects.length,
    );
    expect(
      within(projectsRegion).getByRole('link', { name: /View all projects/i }),
    ).toHaveAttribute('href', '/projects');

    const experienceRegion = screen.getByRole('region', {
      name: 'Work Experience',
    });
    expect(
      within(experienceRegion).getByText("Sri Ranting Classic's Restaurant"),
    ).toBeInTheDocument();
    expect(
      within(experienceRegion).getByRole('img', {
        name: /Sri Ranting Classic back-office/i,
      }),
    ).toHaveAttribute('src', '/work-experience/sri-ranting-classic-1.jpg');
    expect(
      within(experienceRegion).getByRole('img', {
        name: /Sri Ranting Classic POS cashier terminal/i,
      }),
    ).toHaveAttribute('src', '/work-experience/pos-system-1.jpg');
    expect(
      within(experienceRegion).getByText('Private SPM Tutoring'),
    ).toBeInTheDocument();
    expect(
      within(experienceRegion).getByRole('img', {
        name: /SPM Mathematics & Additional Mathematics tutoring notes/i,
      }),
    ).toHaveAttribute('src', '/work-experience/tutor-math-1.jpg');
    expect(
      within(experienceRegion).getByRole('link', {
        name: /Full experience & leadership/i,
      }),
    ).toHaveAttribute('href', '/leadership');

    expect(screen.getByText(certificates[0].title)).toBeInTheDocument();
    expect(screen.getByText(certificates[1].title)).toBeInTheDocument();
    expect(
      screen.getAllByText(CERT_DOMAIN_LABELS[certificates[0].domain]).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(certificates[2].title)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: new RegExp(`View all ${certificates.length} certifications`, 'i'),
      }),
    ).toHaveAttribute('href', '/certificates');

    expect(screen.getByText(leadership[0].role)).toBeInTheDocument();
    expect(screen.getByText(leadership[1].role)).toBeInTheDocument();
    expect(screen.queryByText(leadership[2].role)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: new RegExp(`View all ${leadership.length} leadership roles`, 'i'),
      }),
    ).toHaveAttribute('href', '/leadership');
  });

  it('enforces UI-SPEC 4-size typography ceiling, craft floor bans, and bundle hygiene in src/app/page.tsx', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/app/page.tsx'),
      'utf8',
    );

    expect(source).not.toMatch(
      /\b(text-xs|text-lg|text-xl|sm:text-3xl|font-bold|backdrop-blur)\b/,
    );
    expect(source).not.toMatch(/[→↗←✓]/);
    expect(source).not.toMatch(/from ['"]zod['"]/);
    expect(source).not.toMatch(/node:fs|from ['"]fs['"]/);
  });
});
