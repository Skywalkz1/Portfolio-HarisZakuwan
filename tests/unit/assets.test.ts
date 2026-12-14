import { afterEach, describe, expect, it, vi } from 'vitest';
import { normalizeBasePath, withBasePath } from '@/lib/assets';

describe('normalizeBasePath', () => {
  it('returns empty string for empty and root inputs', () => {
    expect(normalizeBasePath(undefined)).toBe('');
    expect(normalizeBasePath('')).toBe('');
    expect(normalizeBasePath('   ')).toBe('');
    expect(normalizeBasePath('/')).toBe('');
  });

  it('normalizes leading and trailing slashes to a single leading slash', () => {
    expect(normalizeBasePath('PortfolioInternship')).toBe(
      '/PortfolioInternship',
    );
    expect(normalizeBasePath('/PortfolioInternship')).toBe(
      '/PortfolioInternship',
    );
    expect(normalizeBasePath('/PortfolioInternship///')).toBe(
      '/PortfolioInternship',
    );
  });
});

describe('withBasePath', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('resolves root and subpath asset URLs based on NEXT_PUBLIC_BASE_PATH', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined);
    expect(withBasePath('/resume/usm-swe-intern-resume.pdf')).toBe(
      '/resume/usm-swe-intern-resume.pdf',
    );

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    expect(withBasePath('/resume/usm-swe-intern-resume.pdf')).toBe(
      '/PortfolioInternship/resume/usm-swe-intern-resume.pdf',
    );
  });

  it('handles missing leading slashes, empty inputs, and already-prefixed paths without double-prefixing', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined);
    expect(withBasePath('resume/usm-swe-intern-resume.pdf')).toBe(
      '/resume/usm-swe-intern-resume.pdf',
    );
    expect(withBasePath('//evil.com/resume.pdf')).toBe('/evil.com/resume.pdf');
    expect(withBasePath('')).toBe('/');

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    expect(withBasePath('resume/usm-swe-intern-resume.pdf')).toBe(
      '/PortfolioInternship/resume/usm-swe-intern-resume.pdf',
    );
    expect(
      withBasePath('/PortfolioInternship/resume/usm-swe-intern-resume.pdf'),
    ).toBe('/PortfolioInternship/resume/usm-swe-intern-resume.pdf');
    expect(withBasePath('')).toBe('/PortfolioInternship/');
  });

  it('passes through external and special protocol URLs unmodified', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');

    expect(withBasePath('https://github.com/example')).toBe(
      'https://github.com/example',
    );
    expect(withBasePath('http://example.com')).toBe('http://example.com');
    expect(withBasePath('mailto:intern@example.edu.my')).toBe(
      'mailto:intern@example.edu.my',
    );
    expect(withBasePath('tel:+60123456789')).toBe('tel:+60123456789');
    expect(withBasePath('data:image/png;base64,AAA')).toBe(
      'data:image/png;base64,AAA',
    );
  });
});
