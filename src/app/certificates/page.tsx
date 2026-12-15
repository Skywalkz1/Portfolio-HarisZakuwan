import { ArrowUpRight, Award } from 'lucide-react';
import type { Metadata } from 'next';
import { getAllCertificates } from '@/lib/content';
import { CERT_DOMAIN_LABELS } from '@/lib/labels';

export const metadata: Metadata = {
  title: 'Certifications | Haris Zakuwan',
  description:
    'Verified technical training and professional certifications across software development, data & QA workflows, and applied AI.',
};

export default function CertificatesPage() {
  const certificates = getAllCertificates();

  return (
    <section
      aria-labelledby="certificates-page-heading"
      className="pt-12 pb-8 sm:pt-16"
    >
      <div className="border-b border-border pb-8">
        <h1
          id="certificates-page-heading"
          className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
        >
          Certifications &amp; Technical Training
        </h1>
        <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
          Completed technical coursework and professional certifications across
          software development, data &amp; QA workflows, and applied AI.
        </p>
        <div className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-md bg-verified-surface px-2 py-1 font-mono text-sm text-verified-ink tabular-nums">
            <Award className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>{certificates.length} Completed Certifications</span>
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-md border border-border bg-surface p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded border border-border bg-surface-muted px-2 py-1 text-sm font-semibold text-ink-muted">
                  {CERT_DOMAIN_LABELS[cert.domain]}
                </span>
                {cert.issuedDate ? (
                  <span className="font-mono text-sm text-ink-muted tabular-nums">
                    Issued {cert.issuedDate}
                  </span>
                ) : null}
              </div>

              <h2 className="mt-4 font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                {cert.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink-muted">
                {cert.issuer}
              </p>

              {cert.credentialId ? (
                <p className="mt-3 font-mono text-sm break-words text-ink-muted">
                  Credential ID: {cert.credentialId}
                </p>
              ) : null}

              <ul
                aria-label={`${cert.title} skills`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {cert.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-border bg-canvas px-2 py-1 font-mono text-sm text-ink-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-accent-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                >
                  <span>Verify Credential</span>{' '}
                  <span className="sr-only">for {cert.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="font-mono text-sm text-ink-muted">
                  Listed on PDF resume
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
