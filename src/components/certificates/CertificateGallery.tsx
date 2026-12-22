'use client';

import * as React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowUpRight, Expand, FileText, X } from 'lucide-react';
import { IssuerLogo } from '@/components/certificates/IssuerLogo';
import {
  CountUp,
  FadeUpText,
  GlitchText,
} from '@/components/motion/TextEffects';
import { MediaFrame } from '@/components/shared/MediaFrame';
import { withBasePath } from '@/lib/assets';
import { cn } from '@/lib/cn';
import { CERT_DOMAIN_LABELS } from '@/lib/labels';
import type { CertDomain, CertificateItem } from '@/types/portfolio';

gsap.registerPlugin(useGSAP);

type CertFilterValue = CertDomain | 'all';

const DOMAIN_ORDER: readonly CertDomain[] = [
  'software-dev',
  'qa-testing',
  'ui-ux-cloud',
];

const FILTER_OPTIONS: ReadonlyArray<{ value: CertFilterValue; label: string }> =
  [
    { value: 'all', label: 'All Tracks' },
    { value: 'software-dev', label: CERT_DOMAIN_LABELS['software-dev'] },
    { value: 'qa-testing', label: CERT_DOMAIN_LABELS['qa-testing'] },
    { value: 'ui-ux-cloud', label: CERT_DOMAIN_LABELS['ui-ux-cloud'] },
  ];

interface CertificateGalleryProps {
  certificates: CertificateItem[];
}

export function CertificateGallery({ certificates }: CertificateGalleryProps) {
  const [activeDomain, setActiveDomain] =
    React.useState<CertFilterValue>('all');
  const [selectedCert, setSelectedCert] =
    React.useState<CertificateItem | null>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!selectedCert || !popupRef.current) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          popupRef.current,
          { y: 12, scale: 0.97, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.24,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
        );
      });

      return () => mm.revert();
    },
    { dependencies: [selectedCert] },
  );

  const visibleCertificates = React.useMemo(() => {
    if (activeDomain === 'all') {
      return certificates;
    }
    return certificates.filter((cert) => cert.domain === activeDomain);
  }, [activeDomain, certificates]);

  const groupedSections = React.useMemo(() => {
    const domains = activeDomain === 'all' ? DOMAIN_ORDER : [activeDomain];
    return domains
      .map((domain) => ({
        domain,
        label: CERT_DOMAIN_LABELS[domain],
        items: visibleCertificates.filter((cert) => cert.domain === domain),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeDomain, visibleCertificates]);

  function countForDomain(domain: CertFilterValue): number {
    if (domain === 'all') {
      return certificates.length;
    }
    return certificates.filter((cert) => cert.domain === domain).length;
  }

  return (
    <>
      <div className="mt-8">
        <div
          role="group"
          aria-label="Filter certifications by track"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeDomain === option.value;
            const count = countForDomain(option.value);

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveDomain(option.value)}
                className={cn(
                  'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink',
                  isActive
                    ? 'btn-primary-optical border-accent-fill bg-accent-fill text-white'
                    : 'glass-control text-ink hover:border-ink-muted/40',
                )}
              >
                <span>{option.label}</span>
                <span
                  className={cn(
                    'rounded px-1.5 py-0.5 font-mono text-sm tabular-nums',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-muted text-ink-muted',
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleCertificates.length} of {certificates.length}{' '}
          {certificates.length === 1 ? 'certification' : 'certifications'}.
        </p>

        {groupedSections.length === 0 ? (
          <div className="glass-mirror mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border p-6">
            <p className="text-sm text-ink-muted">
              No certifications listed in this track yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveDomain('all')}
              className="glass-control inline-flex min-h-11 cursor-pointer items-center rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              Show all tracks
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {groupedSections.map((section) => (
              <section
                key={section.domain}
                aria-labelledby={`cert-group-${section.domain}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                  <FadeUpText
                    as="h2"
                    id={`cert-group-${section.domain}`}
                    className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-ink"
                  >
                    {section.label}
                  </FadeUpText>
                  <span className="font-mono text-sm text-ink-muted tabular-nums">
                    <CountUp
                      value={section.items.length}
                      suffix={
                        section.items.length === 1
                          ? ' certificate'
                          : ' certificates'
                      }
                    />
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {section.items.map((cert) => (
                    <article
                      key={cert.id}
                      data-glass-tilt=""
                      className="glass-mirror glass-elevated flex flex-col justify-between rounded-xl border p-6"
                    >
                      <span className="glass-glare-layer" aria-hidden="true" />
                      <span className="glass-sheen-layer" aria-hidden="true" />
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="glass-pill rounded border px-2 py-1 text-sm font-semibold text-ink-muted">
                            {CERT_DOMAIN_LABELS[cert.domain]}
                          </span>
                          {cert.issuedDate ? (
                            <span className="font-mono text-sm text-ink-muted tabular-nums">
                              <GlitchText text={`Issued ${cert.issuedDate}`} />
                            </span>
                          ) : null}
                        </div>

                        {cert.imagePath ? (
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            aria-label={`Preview ${cert.title} certificate`}
                            className="group mt-4 block w-full cursor-pointer rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                          >
                            <MediaFrame
                              src={cert.imagePath}
                              alt={`${cert.title} certificate preview`}
                              aspect="landscape"
                              fallbackIcon="award"
                              fallbackTitle="Certificate preview"
                              className="transition-colors duration-150 group-hover:border-ink-muted/50"
                            />
                          </button>
                        ) : cert.pdfPath ? (
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            aria-label={`Preview ${cert.title} certificate`}
                            className="mt-4 flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-md border border-border bg-surface-muted/75 px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-ink-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                          >
                            <span className="flex items-center gap-3">
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border bg-surface text-accent-ink">
                                <FileText
                                  className="h-4 w-4"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              </span>
                              <span>
                                <span className="block font-display text-sm font-semibold text-ink">
                                  PDF Certificate
                                </span>
                                <span className="block font-mono text-sm text-ink-muted">
                                  Click to preview document
                                </span>
                              </span>
                            </span>
                            <Expand
                              className="h-4 w-4 shrink-0 text-ink-muted"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}

                        <h3 className="mt-4 font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-ink-muted">
                          <IssuerLogo issuer={cert.issuer} />
                          <span>{cert.issuer}</span>
                        </p>

                        {cert.summary ? (
                          <p className="mt-2 text-sm leading-[1.55] text-ink-muted">
                            {cert.summary}
                          </p>
                        ) : null}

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
                              className="rounded border border-border bg-canvas/80 px-2 py-1 font-mono text-sm text-ink-muted"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                        <div className="flex flex-wrap items-center gap-3">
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

                          {cert.pdfPath ? (
                            <a
                              href={withBasePath(cert.pdfPath)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                            >
                              <FileText
                                className="h-4 w-4"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>PDF</span>
                            </a>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="glass-control inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <Expand
                            className="h-4 w-4 text-ink-muted"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Preview</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <Dialog.Root
        open={selectedCert !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCert(null);
          }
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-40 bg-[rgba(9,9,11,0.55)] transition-opacity duration-150 dark:bg-[rgba(0,0,0,0.72)]" />
          <Dialog.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
            <Dialog.Popup
              ref={popupRef}
              className="glass-modal max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-xl border text-ink sm:max-h-[85dvh] sm:rounded-md"
            >
              {selectedCert ? (
                <div>
                  <div className="glass-header sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-5">
                    <div>
                      <span className="glass-pill inline-flex items-center rounded border px-2 py-0.5 text-sm font-semibold text-ink-muted">
                        {CERT_DOMAIN_LABELS[selectedCert.domain]}
                      </span>
                      <Dialog.Title className="mt-2 font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink">
                        {selectedCert.title}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-ink-muted">
                        <IssuerLogo issuer={selectedCert.issuer} />
                        <span>
                          {selectedCert.issuer}
                          {selectedCert.issuedDate
                            ? ` · Issued ${selectedCert.issuedDate}`
                            : ''}
                        </span>
                      </Dialog.Description>
                    </div>
                    <Dialog.Close
                      aria-label="Close certificate preview"
                      className="glass-control inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                    >
                      <X
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Dialog.Close>
                  </div>

                  <div className="space-y-5 px-6 py-6">
                    {!selectedCert.imagePath && selectedCert.pdfPath ? (
                      <iframe
                        src={withBasePath(selectedCert.pdfPath)}
                        title={`${selectedCert.title} PDF preview`}
                        className="aspect-[4/3] w-full rounded-md border border-border bg-surface"
                      />
                    ) : (
                      <MediaFrame
                        src={selectedCert.imagePath}
                        alt={`${selectedCert.title} certificate`}
                        aspect="cert"
                        fallbackIcon="award"
                        fallbackTitle="Certificate preview"
                      />
                    )}

                    {selectedCert.credentialId ? (
                      <p className="font-mono text-sm break-words text-ink-muted">
                        Credential ID: {selectedCert.credentialId}
                      </p>
                    ) : null}

                    {selectedCert.summary ? (
                      <p className="text-sm leading-[1.6] text-ink-muted">
                        {selectedCert.summary}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-2">
                      {selectedCert.verifyUrl ? (
                        <a
                          href={selectedCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary-optical inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <span>Verify Credential</span>
                          <ArrowUpRight
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}

                      {selectedCert.pdfPath ? (
                        <a
                          href={withBasePath(selectedCert.pdfPath)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <FileText
                            className="h-4 w-4 text-ink-muted"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Open Certificate PDF</span>
                        </a>
                      ) : null}

                      {!selectedCert.verifyUrl && !selectedCert.pdfPath ? (
                        <p className="font-mono text-sm text-ink-muted">
                          Verification link &amp; certificate file pending —
                          listed on PDF resume.
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
