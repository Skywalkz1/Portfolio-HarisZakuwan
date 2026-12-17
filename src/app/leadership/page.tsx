import { CheckCircle2, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { MirrorMotion } from '@/components/motion/MirrorMotion';
import {
  CountUp,
  FadeUpText,
  FocusText,
  GlitchText,
  MarkerHighlight,
} from '@/components/motion/TextEffects';
import { MediaGallery } from '@/components/shared/MediaGallery';
import { WorkExperienceList } from '@/components/shared/WorkExperienceList';
import { collectMediaImages } from '@/lib/assets';
import { getAllLeadership, getProfile } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Experience & Leadership | Haris Zakuwan',
  description:
    'Applied operational work experience and Universiti Sains Malaysia (USM) campus leadership roles with measurable impact.',
};

export default function LeadershipPage() {
  const profile = getProfile();
  const leadership = getAllLeadership();

  return (
    <MirrorMotion>
      <section
        aria-labelledby="leadership-page-heading"
        className="border-b border-border pt-12 pb-8 sm:pt-16"
      >
        <FocusText
          as="h1"
          id="leadership-page-heading"
          className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
        >
          Experience &amp; USM Campus Leadership
        </FocusText>
        <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
          Applied operational work experience alongside extracurricular
          leadership and{' '}
          <MarkerHighlight>multi-university event coordination</MarkerHighlight>{' '}
          at Universiti Sains Malaysia.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {profile.experience?.length ? (
            <span className="glass-pill inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-sm text-ink-muted tabular-nums">
              <CountUp value={profile.experience.length} suffix=" work roles" />
            </span>
          ) : null}
          <span className="inline-flex items-center rounded-md bg-verified-surface px-2.5 py-1 font-mono text-sm text-verified-ink tabular-nums">
            <CountUp
              value={leadership.length}
              suffix=" campus leadership roles"
            />
          </span>
        </div>
      </section>

      {profile.experience?.length ? (
        <section
          data-reveal=""
          aria-labelledby="work-experience-heading"
          className="border-b border-border py-12 sm:py-16"
        >
          <FadeUpText
            as="h2"
            id="work-experience-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Work Experience
          </FadeUpText>

          <WorkExperienceList experience={profile.experience} />
        </section>
      ) : null}

      <section
        data-reveal=""
        aria-labelledby="campus-leadership-heading"
        className="pt-12 sm:pt-16"
      >
        <FadeUpText
          as="h2"
          id="campus-leadership-heading"
          className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
        >
          USM Campus Leadership
        </FadeUpText>

        <div className="mt-6 space-y-6">
          {leadership.map((item) => (
            <article
              key={item.id}
              data-glass-tilt=""
              className="glass-mirror glass-elevated rounded-xl border p-6"
            >
              <span className="glass-glare-layer" aria-hidden="true" />
              <span className="glass-sheen-layer" aria-hidden="true" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-base leading-[1.3] font-semibold text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-accent-ink">
                    <Users
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item.organization}</span>
                  </p>
                </div>
                <span className="font-mono text-sm text-ink-muted tabular-nums">
                  <GlitchText text={item.timeframe} />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 items-start gap-6 md:grid-cols-[18rem_minmax(0,1fr)]">
                <figure>
                  <MediaGallery
                    images={collectMediaImages(item.imagePath, item.images)}
                    altBase={
                      item.imageCaption ??
                      `${item.role} contribution at ${item.organization}`
                    }
                    aspect="landscape"
                    fallbackIcon="users"
                    fallbackTitle="Contribution photo"
                    fallbackSubtitle="USM Campus Activity"
                    itemLabel="photo"
                    expandable
                  />
                  {item.imageCaption ? (
                    <figcaption className="mt-2 font-mono text-sm text-ink-muted">
                      {item.imageCaption}
                    </figcaption>
                  ) : null}
                </figure>

                <div>
                  <p className="max-w-[70ch] text-base leading-[1.6] text-ink-muted">
                    {item.summary}
                  </p>

                  <ul
                    aria-label={`${item.role} responsibilities`}
                    className="mt-4 list-disc space-y-2 pl-5"
                  >
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="max-w-[70ch] text-base leading-[1.6] text-ink"
                      >
                        {resp}
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${item.role} impact metrics`}
                    className="mt-4 divide-y divide-border border-t border-border"
                  >
                    {item.impactMetrics.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2 py-4 last:pb-0"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="max-w-[70ch] text-sm text-ink">
                          {metric}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </MirrorMotion>
  );
}
