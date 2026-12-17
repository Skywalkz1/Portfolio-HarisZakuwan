import { Briefcase, CheckCircle2 } from 'lucide-react';
import { MediaGallery } from '@/components/shared/MediaGallery';
import { cn } from '@/lib/cn';
import type { WorkExperienceItem } from '@/types/portfolio';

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
          className="rounded-md border border-border bg-surface p-6"
        >
          {job.images?.length ? (
            <figure
              className={cn(
                'mx-auto mb-6',
                job.imageAspect === 'portrait' ? 'max-w-sm' : 'max-w-md',
              )}
            >
              <MediaGallery
                images={job.images}
                altBase={
                  job.imageCaption ?? `${job.role} at ${job.organization}`
                }
                aspect={job.imageAspect ?? 'landscape'}
                fallbackIcon="monitor"
                fallbackTitle="Work experience preview"
                fallbackSubtitle={job.organization}
                browserBar={job.browserBar ?? false}
                imageFit={job.imageFit ?? 'cover'}
                itemLabel="screenshot"
                expandable
              />
              {job.imageCaption ? (
                <figcaption className="mt-2 text-center font-mono text-sm text-ink-muted">
                  {job.imageCaption}
                </figcaption>
              ) : null}
            </figure>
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
              {job.timeframe}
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
