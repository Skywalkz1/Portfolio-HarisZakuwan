import { Briefcase, CheckCircle2 } from 'lucide-react';
import { GlitchText } from '@/components/motion/TextEffects';
import { MediaGallery } from '@/components/shared/MediaGallery';
import { cn } from '@/lib/cn';
import type { WorkExperienceItem } from '@/types/portfolio';

function ExperienceFigure({
  images,
  altBase,
  caption,
  aspect = 'landscape',
  imageFit = 'cover',
  browserBar = false,
  itemLabel = 'screenshot',
  fallbackTitle,
  organization,
  className,
}: {
  images: string[];
  altBase: string;
  caption?: string;
  aspect?: 'portrait' | 'landscape' | 'cert';
  imageFit?: 'cover' | 'contain';
  browserBar?: boolean;
  itemLabel?: string;
  fallbackTitle: string;
  organization: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <MediaGallery
        images={images}
        altBase={altBase}
        aspect={aspect}
        fallbackIcon="monitor"
        fallbackTitle={fallbackTitle}
        fallbackSubtitle={organization}
        browserBar={browserBar}
        imageFit={imageFit}
        itemLabel={itemLabel}
        expandable
      />
      {caption ? (
        <figcaption className="mt-2 text-center font-mono text-sm text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function WorkExperienceList({
  experience,
}: {
  experience: WorkExperienceItem[];
}) {
  return (
    <div className="mt-6 space-y-6">
      {experience.map((job) => (
        <article
          key={`${job.organization}-${job.timeframe}`}
          data-glass-tilt=""
          className="glass-mirror glass-elevated rounded-xl border p-6"
        >
          <span className="glass-glare-layer" aria-hidden="true" />
          <span className="glass-sheen-layer" aria-hidden="true" />
          {job.images?.length ? (
            job.secondaryImages?.length ? (
              <div className="mx-auto mb-6 grid max-w-4xl grid-cols-1 items-start gap-6 md:grid-cols-2">
                <ExperienceFigure
                  images={job.images}
                  altBase={
                    job.imageCaption ?? `${job.role} at ${job.organization}`
                  }
                  caption={job.imageCaption}
                  aspect={job.imageAspect ?? 'landscape'}
                  imageFit={job.imageFit ?? 'cover'}
                  browserBar={job.browserBar ?? false}
                  fallbackTitle="Work experience preview"
                  organization={job.organization}
                  className="mx-auto w-full max-w-md"
                />
                <ExperienceFigure
                  images={job.secondaryImages}
                  altBase={
                    job.secondaryImageCaption ??
                    `${job.role} POS system at ${job.organization}`
                  }
                  caption={job.secondaryImageCaption}
                  imageFit={job.secondaryImageFit ?? 'contain'}
                  browserBar={job.browserBar ?? false}
                  itemLabel="POS screen"
                  fallbackTitle="POS terminal preview"
                  organization={job.organization}
                  className="mx-auto w-full max-w-md"
                />
              </div>
            ) : (
              <ExperienceFigure
                images={job.images}
                altBase={
                  job.imageCaption ?? `${job.role} at ${job.organization}`
                }
                caption={job.imageCaption}
                aspect={job.imageAspect ?? 'landscape'}
                imageFit={job.imageFit ?? 'cover'}
                browserBar={job.browserBar ?? false}
                fallbackTitle="Work experience preview"
                organization={job.organization}
                className={cn(
                  'mx-auto mb-6',
                  job.imageAspect === 'portrait' ? 'max-w-sm' : 'max-w-md',
                )}
              />
            )
          ) : null}

          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base leading-[1.3] font-semibold text-ink">
                {job.role}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-accent-ink">
                <Briefcase
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{job.organization}</span>
              </p>
            </div>
            <span className="font-mono text-sm text-ink-muted tabular-nums">
              <GlitchText text={job.timeframe} />
            </span>
          </div>

          <ul className="mt-4 divide-y divide-border border-t border-border">
            {job.highlights.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2 py-4 last:pb-0"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-verified"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="max-w-[70ch] text-base leading-[1.6] text-ink">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
