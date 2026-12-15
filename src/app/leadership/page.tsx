import { Briefcase, CheckCircle2, Users } from 'lucide-react';
import type { Metadata } from 'next';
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
    <>
      <section
        aria-labelledby="leadership-page-heading"
        className="border-b border-border pt-12 pb-8 sm:pt-16"
      >
        <h1
          id="leadership-page-heading"
          className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
        >
          Experience &amp; USM Campus Leadership
        </h1>
        <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
          Applied operational work experience alongside extracurricular
          leadership and multi-university event coordination at Universiti Sains
          Malaysia.
        </p>
      </section>

      {profile.experience?.length ? (
        <section
          aria-labelledby="work-experience-heading"
          className="border-b border-border py-12 sm:py-16"
        >
          <h2
            id="work-experience-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Work Experience
          </h2>

          <div className="mt-6 space-y-6">
            {profile.experience.map((job) => (
              <article
                key={`${job.organization}-${job.timeframe}`}
                className="rounded-md border border-border bg-surface p-6"
              >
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
        </section>
      ) : null}

      <section
        aria-labelledby="campus-leadership-heading"
        className="pt-12 sm:pt-16"
      >
        <h2
          id="campus-leadership-heading"
          className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
        >
          USM Campus Leadership
        </h2>

        <div className="mt-6 space-y-6">
          {leadership.map((item) => (
            <article
              key={item.id}
              className="rounded-md border border-border bg-surface p-6"
            >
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
                  {item.timeframe}
                </span>
              </div>

              <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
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
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
