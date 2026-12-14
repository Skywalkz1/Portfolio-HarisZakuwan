// Temporary Phase 1 Editorial Verification Shell (01-UI-SPEC.md:188); replaced in Phase 2 by the full recruiter hero.
import { Download } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { withBasePath } from '@/lib/assets';

const TOKEN_SWATCHES = [
  {
    name: 'Canvas',
    className: 'bg-canvas text-ink border-border',
    sample: 'Warm paper / charcoal base',
  },
  {
    name: 'Surface',
    className: 'bg-surface text-ink border-border',
    sample: 'Elevated card & modal panel',
  },
  {
    name: 'Surface Muted',
    className: 'bg-surface-muted text-ink-muted border-border',
    sample: 'Metadata & filter wells',
  },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink">
          USM Software Engineering Intern Portfolio
        </h1>
        <ThemeToggle />
      </header>

      <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
        Phase 1 editorial verification shell confirming self-hosted Archivo,
        Public Sans, and JetBrains Mono typography, flash-free Light/Dark theme
        tokens, and basePath-portable static export assets.
      </p>

      <section
        aria-labelledby="editorial-specimen-heading"
        className="mt-12 rounded-md border border-border bg-surface p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="editorial-specimen-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Editorial Token &amp; Contrast Specimen
          </h2>
          <span className="inline-flex items-center rounded-md bg-verified-surface px-2.5 py-1 text-sm font-semibold text-verified-ink">
            WCAG AA Verified
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TOKEN_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className={`min-w-48 flex-1 rounded-md border p-4 ${swatch.className}`}
            >
              <p className="text-sm leading-[1.4] font-semibold">
                {swatch.name}
              </p>
              <p className="mt-1 text-base leading-[1.6]">{swatch.sample}</p>
            </div>
          ))}
        </div>

        <dl className="mt-6 flex flex-wrap gap-4 rounded-md border border-border bg-surface-muted p-4">
          <div className="min-w-0 flex-1">
            <dt className="text-sm leading-[1.4] font-semibold text-ink-muted">
              Academic Metric
            </dt>
            <dd className="mt-1 font-mono text-sm text-ink tabular-nums">
              CGPA 3.85 / 4.00
            </dd>
          </div>
          <div className="min-w-0 flex-1">
            <dt className="text-sm leading-[1.4] font-semibold text-ink-muted">
              Credential Specimen
            </dt>
            <dd className="mt-1 font-mono text-sm break-words text-ink tabular-nums">
              USM-CS-SWE-2026-PORTFOLIO-FOUNDATION-01
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <a
            href={withBasePath('/resume/usm-swe-intern-resume.pdf')}
            download="USM_SWE_Intern_Resume_Placeholder.pdf"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150"
          >
            <Download
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            Download Resume (PDF)
          </a>
        </div>
      </section>
    </main>
  );
}
