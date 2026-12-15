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
