import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

    const expectedLinks =
      certificates.filter((c) => Boolean(c.verifyUrl)).length +
      certificates.filter((c) => Boolean(c.pdfPath)).length;
    expect(screen.queryAllByRole('link')).toHaveLength(expectedLinks);

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('renders issuer logos for Google, Google Cloud, IBM, Microsoft, Scrimba, and USM on certificate cards', () => {
    const { container } = render(<CertificatesPage />);

    expect(
      container.querySelectorAll('[data-issuer-logo="google"]').length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      container.querySelectorAll('[data-issuer-logo="google-cloud"]').length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      container.querySelectorAll('[data-issuer-logo="ibm"]').length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      container.querySelectorAll('[data-issuer-logo="microsoft"]').length,
    ).toBeGreaterThanOrEqual(5);
    expect(
      container.querySelectorAll('[data-issuer-logo="scrimba"]').length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      container.querySelectorAll('[data-issuer-logo="usm"]').length,
    ).toBeGreaterThanOrEqual(1);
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
      name: `Verify Credential for ${baseCert.title}`,
    });
    expect(verifyLink).toHaveAttribute(
      'href',
      'https://coursera.org/verify/CRED-USM-001',
    );
    expect(verifyLink).toHaveAttribute('target', '_blank');
    expect(verifyLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('Listed on PDF resume')).not.toBeInTheDocument();
  });

  it('opens the certificate preview modal when clicking Preview and shows verify + PDF actions when configured', async () => {
    const user = userEvent.setup();
    const baseCert = content.getAllCertificates()[0];
    vi.spyOn(content, 'getAllCertificates').mockReturnValueOnce([
      {
        ...baseCert,
        credentialId: 'COURSERA-999',
        verifyUrl: 'https://coursera.org/verify/COURSERA-999',
        pdfPath: '/certificates/sample-cert.pdf',
      },
    ]);

    render(<CertificatesPage />);

    await user.click(screen.getByRole('button', { name: 'Preview' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(baseCert.title)).toBeInTheDocument();
    expect(
      within(dialog).getByRole('link', { name: /Verify Credential/i }),
    ).toHaveAttribute('href', 'https://coursera.org/verify/COURSERA-999');
    expect(
      within(dialog).getByRole('link', { name: /Open Certificate PDF/i }),
    ).toHaveAttribute('href', '/certificates/sample-cert.pdf');

    await user.click(
      within(dialog).getByRole('button', {
        name: /Close certificate preview/i,
      }),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('filters CertificatesPage (/certificates) by track and groups sections by domain', async () => {
    const user = userEvent.setup();
    const certificates = content.getAllCertificates();
    render(<CertificatesPage />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Software Dev' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'QA & Testing' }),
    ).toBeInTheDocument();

    const qaFilter = screen.getByRole('button', { name: /QA & Testing/i });
    await user.click(qaFilter);

    const expectedQaCount = certificates.filter(
      (c) => c.domain === 'qa-testing',
    ).length;
    expect(qaFilter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(expectedQaCount);
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Software Dev' }),
    ).not.toBeInTheDocument();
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

  it('cycles through multiple USM leadership contribution photos when images are configured', async () => {
    const user = userEvent.setup();
    const baseRole = content.getAllLeadership()[0];
    vi.spyOn(content, 'getAllLeadership').mockReturnValueOnce([
      {
        ...baseRole,
        imagePath: '/leadership/pmi-1.jpg',
        images: ['/leadership/pmi-2.jpg', '/leadership/pmi-3.jpg'],
        imageCaption: 'PMI USM technical & protocol team',
      },
    ]);

    render(<LeadershipPage />);

    const leadershipSection = within(
      screen.getByRole('region', { name: 'USM Campus Leadership' }),
    );

    expect(leadershipSection.getByText('1 / 3')).toBeInTheDocument();
    expect(
      leadershipSection.getByRole('img', {
        name: 'PMI USM technical & protocol team photo 1 of 3',
      }),
    ).toHaveAttribute('src', '/leadership/pmi-1.jpg');

    await user.click(
      leadershipSection.getByRole('button', { name: 'Next photo' }),
    );
    expect(leadershipSection.getByText('2 / 3')).toBeInTheDocument();
    expect(
      leadershipSection.getByRole('img', {
        name: 'PMI USM technical & protocol team photo 2 of 3',
      }),
    ).toHaveAttribute('src', '/leadership/pmi-2.jpg');

    await user.click(
      leadershipSection.getByRole('button', { name: 'View photo 3 of 3' }),
    );
    expect(leadershipSection.getByText('3 / 3')).toBeInTheDocument();
    expect(
      leadershipSection.getByRole('img', {
        name: 'PMI USM technical & protocol team photo 3 of 3',
      }),
    ).toHaveAttribute('src', '/leadership/pmi-3.jpg');
  });
});
