import { render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let mockPathname: string | null = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));

vi.mock('next-themes', () => ({
  useTheme: () => ({
    resolvedTheme: 'light',
    setTheme: vi.fn(),
  }),
}));

import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import {
  PRIMARY_NAV_LINKS,
  isNavHrefActive,
  normalizePathname,
} from '@/components/layout/SiteNav';
import { getProfile } from '@/lib/content';

describe('normalizePathname', () => {
  it('normalizes root, trailing slashes, and nullish values', () => {
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname('/projects/')).toBe('/projects');
    expect(normalizePathname('/certificates///')).toBe('/certificates');
    expect(normalizePathname(null)).toBe('/');
    expect(normalizePathname(undefined)).toBe('/');
  });
});

describe('isNavHrefActive', () => {
  it('matches root strictly and matches sub-routes including nested slugs', () => {
    expect(isNavHrefActive('/', '/')).toBe(true);
    expect(isNavHrefActive('/projects/', '/')).toBe(false);
    expect(isNavHrefActive('/projects/', '/projects')).toBe(true);
    expect(isNavHrefActive('/projects/bijak-ppdk/', '/projects')).toBe(true);
    expect(isNavHrefActive('/projects-archive', '/projects')).toBe(false);
  });
});

describe('SiteHeader', () => {
  const profile = getProfile();

  beforeEach(() => {
    mockPathname = '/';
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders desktop and mobile navigation landmarks with 4 route links and single active aria-current', () => {
    mockPathname = '/projects/';
    render(<SiteHeader profile={profile} />);

    const primaryNav = screen.getByRole('navigation', {
      name: 'Primary navigation',
    });
    const mobileNav = screen.getByRole('navigation', {
      name: 'Mobile navigation',
    });

    for (const nav of [primaryNav, mobileNav]) {
      const links = within(nav).getAllByRole('link');
      expect(links).toHaveLength(PRIMARY_NAV_LINKS.length);
      expect(links.map((link) => link.getAttribute('href'))).toEqual([
        '/',
        '/projects',
        '/certificates',
        '/leadership',
      ]);

      const activeLinks = links.filter(
        (link) => link.getAttribute('aria-current') === 'page',
      );
      expect(activeLinks).toHaveLength(1);
      expect(activeLinks[0]).toHaveTextContent('Projects');
    }

    expect(screen.getByRole('link', { name: profile.name })).toHaveAttribute(
      'href',
      '/',
    );

    expect(
      screen.getByRole('button', { name: 'Switch to dark mode' }),
    ).toBeInTheDocument();
  });

  it('resolves Resume download CTA with withBasePath under root and subpath builds', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined);
    const { unmount } = render(<SiteHeader profile={profile} />);

    const rootResume = screen.getByRole('link', {
      name: 'Download Resume (PDF)',
    });
    expect(rootResume).toHaveAttribute('href', profile.resumePath);
    expect(rootResume).toHaveAttribute(
      'download',
      profile.resumeDownloadFilename,
    );
    unmount();

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    render(<SiteHeader profile={profile} />);

    const subpathResume = screen.getByRole('link', {
      name: 'Download Resume (PDF)',
    });
    expect(subpathResume).toHaveAttribute(
      'href',
      `/PortfolioInternship${profile.resumePath}`,
    );
    expect(subpathResume).toHaveAttribute(
      'download',
      profile.resumeDownloadFilename,
    );
  });
});

describe('SiteFooter', () => {
  const profile = getProfile();

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders conversion controls with subpath-safe Resume link, CopyEmailButton, mailto:, and secure external links', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined);
    const { unmount } = render(<SiteFooter profile={profile} />);

    const footer = screen.getByRole('contentinfo');
    const resumeLink = within(footer).getByRole('link', {
      name: /Download Resume \(PDF\)/i,
    });
    expect(resumeLink).toHaveAttribute('href', profile.resumePath);
    expect(resumeLink).toHaveAttribute(
      'download',
      profile.resumeDownloadFilename,
    );

    expect(
      within(footer).getByRole('button', { name: /Copy email/i }),
    ).toBeInTheDocument();

    const mailtoLink = within(footer).getByRole('link', {
      name: /Email directly/i,
    });
    expect(mailtoLink).toHaveAttribute('href', `mailto:${profile.email}`);

    const githubLink = within(footer).getByRole('link', { name: /GitHub/i });
    expect(githubLink).toHaveAttribute('href', profile.githubUrl);
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedinLink = within(footer).getByRole('link', {
      name: /LinkedIn/i,
    });
    expect(linkedinLink).toHaveAttribute('href', profile.linkedinUrl);
    expect(linkedinLink).toHaveAttribute('target', '_blank');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

    unmount();

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    render(<SiteFooter profile={profile} />);

    const subpathResume = screen.getByRole('link', {
      name: /Download Resume \(PDF\)/i,
    });
    expect(subpathResume).toHaveAttribute(
      'href',
      `/PortfolioInternship${profile.resumePath}`,
    );
    expect(subpathResume).toHaveAttribute(
      'download',
      profile.resumeDownloadFilename,
    );
  });

  it('renders editorial colophon and identity metadata inside contentinfo landmark', () => {
    render(<SiteFooter profile={profile} />);

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText(profile.name)).toBeInTheDocument();
    expect(
      within(footer).getByText(`${profile.availability} · ${profile.location}`),
    ).toBeInTheDocument();
    expect(
      within(footer).getByText(`${profile.university} · ${profile.school}`),
    ).toBeInTheDocument();
    expect(within(footer).getByText(profile.email)).toBeInTheDocument();
  });
});
