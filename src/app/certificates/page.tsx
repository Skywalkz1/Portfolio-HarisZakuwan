import { Award } from 'lucide-react';
import type { Metadata } from 'next';
import { CertificateGallery } from '@/components/certificates/CertificateGallery';
import { MirrorMotion } from '@/components/motion/MirrorMotion';
import {
  CountUp,
  FocusText,
  MarkerHighlight,
} from '@/components/motion/TextEffects';
import { getAllCertificates } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Certifications | Haris Zakuwan',
  description:
    'Verified technical training and professional certifications across software development, data & QA workflows, and applied AI.',
};

export default function CertificatesPage() {
  const certificates = getAllCertificates();

  return (
    <MirrorMotion>
      <section
        aria-labelledby="certificates-page-heading"
        className="pt-12 pb-8 sm:pt-16"
      >
        <div className="border-b border-border pb-8">
          <FocusText
            as="h1"
            id="certificates-page-heading"
            className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
          >
            Certifications &amp; Technical Training
          </FocusText>
          <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
            Completed technical coursework and professional certifications
            across{' '}
            <MarkerHighlight>
              software development, data &amp; QA workflows, and applied AI
            </MarkerHighlight>
            .
          </p>
          <div className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-md bg-verified-surface px-2.5 py-1 font-mono text-sm text-verified-ink tabular-nums">
              <Award className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <CountUp
                value={certificates.length}
                suffix=" Completed Certifications"
              />
            </span>
          </div>
        </div>

        <CertificateGallery certificates={certificates} />
      </section>
    </MirrorMotion>
  );
}
