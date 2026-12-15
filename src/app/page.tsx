import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  FolderGit2,
  GraduationCap,
  Layout,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { withBasePath } from '@/lib/assets';
import {
  getAllCertificates,
  getAllLeadership,
  getAllProjects,
  getFeaturedProjects,
  getProfile,
} from '@/lib/content';
import { CERT_DOMAIN_LABELS } from '@/lib/labels';
import type { TechStackCategory } from '@/types/portfolio';

const SECTION_LINK_CLASS =
  'inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-accent-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink';

function StackCategoryIcon({ category }: { category: TechStackCategory }) {
  switch (category) {
    case 'Development':
      return (
        <Code2
          className="h-4 w-4 text-accent-ink"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case 'QA & Testing':
      return (
        <ShieldCheck
          className="h-4 w-4 text-verified"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case 'UI/UX & Tooling':
      return (
        <Layout
          className="h-4 w-4 text-accent-ink"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
  }
}

export default function HomePage() {
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects();
  const totalProjectCount = getAllProjects().length;
  const certificates = getAllCertificates();
  const leadership = getAllLeadership();

  return (
    <>
      {/* Band 1: Hero & Recruiter Quick-Facts */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-border pt-12 pb-12 sm:pt-16 sm:pb-16"
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-md bg-verified-surface px-2 py-1 text-sm font-semibold text-verified-ink">
            <span
              className="h-2 w-2 rounded-full bg-verified"
              aria-hidden="true"
            />
            Available for Internship · {profile.availability}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-sm text-ink-muted">
            <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <h1
          id="hero-heading"
          className="mt-6 font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
        >
          {profile.name}
        </h1>

        <p className="mt-4 font-display text-base leading-[1.3] font-semibold text-accent-ink">
          {profile.headline}
        </p>

        <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <a
            href={withBasePath(profile.resumePath)}
            download={profile.resumeDownloadFilename}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <Download
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            Download Resume (PDF)
          </a>

          <CopyEmailButton email={profile.email} />

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <FolderGit2
              className="h-4 w-4 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <Briefcase
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>LinkedIn</span>
            <ArrowUpRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>

        <dl
          aria-label="Recruiter quick facts"
          className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="bg-surface p-4">
            <dt className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
              <GraduationCap
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Institution
            </dt>
            <dd className="mt-2 text-sm leading-[1.4] font-semibold text-ink">
              {profile.university}
            </dd>
            <dd className="mt-1 text-sm text-ink-muted">{profile.school}</dd>
          </div>

          <div className="bg-surface p-4">
            <dt className="text-sm font-semibold text-ink-muted">
              Degree &amp; Graduation
            </dt>
            <dd className="mt-2 text-sm leading-[1.4] font-semibold text-ink">
              {profile.degree}
            </dd>
            <dd className="mt-1 font-mono text-sm text-ink-muted tabular-nums">
              Expected {profile.expectedGraduation}
            </dd>
          </div>

          <div className="bg-surface p-4">
            <dt className="text-sm font-semibold text-ink-muted">
              Academic Standing
            </dt>
            <dd className="mt-2 font-mono text-sm leading-[1.4] text-ink tabular-nums">
              {profile.cgpa || profile.expectedGraduation}
            </dd>
            <dd className="mt-1 font-mono text-sm text-ink-muted tabular-nums">
              {totalProjectCount} projects · {certificates.length} certs ·{' '}
              {leadership.length} roles
            </dd>
          </div>

          <div className="bg-surface p-4">
            <dt className="text-sm font-semibold text-ink-muted">
              Target Tracks
            </dt>
            <dd className="mt-2 text-sm leading-[1.4] font-semibold text-ink">
              Software Dev · QA · UI/UX
            </dd>
            <dd className="mt-1 text-sm text-ink-muted">
              Full-stack, E2E automation &amp; a11y
            </dd>
          </div>
        </dl>
      </section>

      {/* Band 2: Featured Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-b border-border py-12 sm:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="projects-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Featured Projects
          </h2>
          <Link href="/projects" className={SECTION_LINK_CLASS}>
            <span>View all projects</span>
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-8">
          <ProjectShowcase projects={featuredProjects} />
        </div>
      </section>

      {/* Band 3: Categorized Technical Stack */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="border-b border-border py-12 sm:py-16"
      >
        <h2
          id="capabilities-heading"
          className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
        >
          Technical Stack &amp; Engineering Practices
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profile.techStack.map((group) => (
            <div
              key={group.category}
              className="rounded-md border border-border bg-surface p-6"
            >
              <h3 className="flex items-center gap-2 font-display text-base leading-[1.3] font-semibold text-ink">
                <StackCategoryIcon category={group.category} />
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-surface-muted px-2 py-1 font-mono text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Band 4: Compact Work Experience */}
      {profile.experience?.length ? (
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-b border-border py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="experience-heading"
              className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
            >
              Work Experience
            </h2>
            <Link href="/leadership" className={SECTION_LINK_CLASS}>
              <span>Full experience &amp; leadership</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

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
                      {job.organization}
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

      {/* Band 5: Compact 2-Item Summary Teasers */}
      <section
        id="credentials"
        aria-label="Certifications and USM Leadership highlights"
        className="border-b border-border py-12 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-md border border-border bg-surface p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink">
                  Certifications
                </h2>
                <span className="inline-flex items-center rounded-md bg-verified-surface px-2 py-1 font-mono text-sm text-verified-ink tabular-nums">
                  {certificates.length} completed
                </span>
              </div>

              <ul className="mt-4 divide-y divide-border">
                {certificates.slice(0, 2).map((cert) => (
                  <li key={cert.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 rounded border border-border bg-surface-muted px-2 py-1 text-sm font-semibold text-ink-muted">
                        {CERT_DOMAIN_LABELS[cert.domain]}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <Link href="/certificates" className={SECTION_LINK_CLASS}>
                <span>View all {certificates.length} certifications</span>
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-border bg-surface p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink">
                  USM Leadership
                </h2>
                <span className="inline-flex items-center rounded-md border border-border bg-surface-muted px-2 py-1 font-mono text-sm text-ink-muted tabular-nums">
                  {leadership.length} roles
                </span>
              </div>

              <ul className="mt-4 divide-y divide-border">
                {leadership.slice(0, 2).map((item) => (
                  <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-accent-ink">
                      {item.organization}
                    </p>
                    {item.impactMetrics[0] ? (
                      <p className="mt-1 text-sm text-ink-muted">
                        {item.impactMetrics[0]}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <Link href="/leadership" className={SECTION_LINK_CLASS}>
                <span>View all {leadership.length} leadership roles</span>
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Contact CTA Card */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="pt-12 sm:pt-16"
      >
        <div className="rounded-md border border-border bg-surface p-6 sm:p-8">
          <h2
            id="contact-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Ready to contribute to your engineering, QA, or UI/UX team
          </h2>
          <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
            Seeking a {profile.availability} software engineering internship in
            Malaysia or remote. Reach out directly at{' '}
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm break-words text-ink underline decoration-border hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              {profile.email}
            </a>
            .
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={withBasePath(profile.resumePath)}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Download
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Download Resume (PDF)
            </a>

            <CopyEmailButton email={profile.email} />

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-canvas px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Mail
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Email directly
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-canvas px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Briefcase
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
