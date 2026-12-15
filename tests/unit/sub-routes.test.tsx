import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CertificatesPage from '@/app/certificates/page';
import LeadershipPage from '@/app/leadership/page';
import ProjectsPage from '@/app/projects/page';
import * as content from '@/lib/content';
import { CERT_DOMAIN_LABELS } from '@/lib/labels';

describe('Phase 2 static sub-routes', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders ProjectsPage (/projects) with Display h1, all project cards, and zero duplicate landmarks', () => {
    const allProjects = content.getAllProjects();
    render(<ProjectsPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Projects' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(allProjects.length);
    for (const project of allProjects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('renders CertificatesPage (/certificates) with all 6 certs, domain badges, honest fallback, and zero href="#"', () => {
    const certificates = content.getAllCertificates();
    render(<CertificatesPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Certifications & Technical Training/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`${certificates.length} Completed Certifications`),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(certificates.length);

    for (const cert of certificates) {
      expect(screen.getByText(cert.title)).toBeInTheDocument();
      expect(
        screen.getAllByText(CERT_DOMAIN_LABELS[cert.domain]).length,
      ).toBeGreaterThanOrEqual(1);
    }

    const expectedFallbacks = certificates.filter((c) => !c.verifyUrl).length;
    expect(screen.getAllByText('Listed on PDF resume')).toHaveLength(
      expectedFallbacks,
    );

    for (const link of screen.queryAllByRole('link')) {
      expect(link.getAttribute('href')).not.toBe('#');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('renders Verify Credential external link with rel="noopener noreferrer" when verifyUrl is present', () => {
    const baseCert = content.getAllCertificates()[0];
    vi.spyOn(content, 'getAllCertificates').mockReturnValueOnce([
      {
        ...baseCert,
        issuedDate: '2025-11',
        credentialId: 'CRED-USM-001',
        verifyUrl: 'https://coursera.org/verify/CRED-USM-001',
      },
    ]);

    render(<CertificatesPage />);

    expect(screen.getByText('Issued 2025-11')).toBeInTheDocument();
    expect(screen.getByText('Credential ID: CRED-USM-001')).toBeInTheDocument();
    const verifyLink = screen.getByRole('link', {
      name: `Verify ${baseCert.title} credential`,
    });
    expect(verifyLink).toHaveAttribute(
      'href',
      'https://coursera.org/verify/CRED-USM-001',
    );
    expect(verifyLink).toHaveAttribute('target', '_blank');
    expect(verifyLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('Listed on PDF resume')).not.toBeInTheDocument();
  });

  it('renders LeadershipPage (/leadership) with Sri Ranting work experience and all 4 USM roles', () => {
    const profile = content.getProfile();
    const leadership = content.getAllLeadership();
    render(<LeadershipPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Experience & USM Campus Leadership/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Work Experience' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'USM Campus Leadership' }),
    ).toBeInTheDocument();

    for (const job of profile.experience ?? []) {
      expect(screen.getByText(job.role)).toBeInTheDocument();
      expect(screen.getByText(job.organization)).toBeInTheDocument();
      for (const highlight of job.highlights) {
        expect(screen.getByText(highlight)).toBeInTheDocument();
      }
    }

    for (const item of leadership) {
      expect(screen.getByText(item.role)).toBeInTheDocument();
      expect(screen.getByText(item.organization)).toBeInTheDocument();
      expect(screen.getByText(item.summary)).toBeInTheDocument();
      for (const resp of item.responsibilities) {
        expect(screen.getByText(resp)).toBeInTheDocument();
      }
      for (const metric of item.impactMetrics) {
        expect(screen.getByText(metric)).toBeInTheDocument();
      }
    }

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });
});
