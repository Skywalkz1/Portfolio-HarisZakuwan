import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  FileText,
  FolderGit2,
  GraduationCap,
  Layout,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { IssuerLogo } from '@/components/certificates/IssuerLogo';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { HeroTypewriter } from '@/components/landing/HeroTypewriter';
import { LanyardBadge } from '@/components/landing/LanyardBadge';
import { LeadershipTeaser } from '@/components/landing/LeadershipTeaser';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { TechMarquee } from '@/components/landing/TechMarquee';
import { MirrorMotion } from '@/components/motion/MirrorMotion';
import {
  CountUp,
  CountUpText,
  FadeUpText,
  FocusText,
  GlitchText,
  MarkerHighlight,
} from '@/components/motion/TextEffects';
import { WorkExperienceList } from '@/components/shared/WorkExperienceList';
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
    <MirrorMotion>
      {/* Band 1: Hero & Recruiter Quick-Facts */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-border pt-12 pb-12 sm:pt-16 sm:pb-16"
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-md bg-verified-surface px-2.5 py-1 text-sm font-semibold text-verified-ink">
            <span
              className="h-2 w-2 rounded-full bg-verified"
              aria-hidden="true"
            />
            <GlitchText
              text={`Available for Internship · ${profile.availability}`}
              triggerOnMount
            />
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-sm text-ink-muted">
            <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <GlitchText text={profile.location} />
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_18.5rem]">
          <div>
            <HeroTypewriter
              name={profile.name}
              headline={profile.headline}
              summary={profile.tagline}
            />

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <a
                href={withBasePath(profile.resumePath)}
                download={profile.resumeDownloadFilename}
                className="btn-primary-optical inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
                className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
                className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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

          <LanyardBadge profile={profile} />
        </div>

        <dl
          aria-label="Recruiter quick facts"
          className="glass-mirror glass-elevated mt-8 grid grid-cols-1 gap-px rounded-xl border bg-border/50 sm:grid-cols-2 lg:grid-cols-4"
        >
          <span className="glass-sheen-layer" aria-hidden="true" />
          <div className="bg-surface/45 p-4">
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

          <div className="bg-surface/45 p-4">
            <dt className="text-sm font-semibold text-ink-muted">
              Degree &amp; Graduation
            </dt>
            <dd className="mt-2 text-sm leading-[1.4] font-semibold text-ink">
              {profile.degree}
            </dd>
            <dd className="mt-1 font-mono text-sm text-ink-muted tabular-nums">
              <CountUpText text={`Expected ${profile.expectedGraduation}`} />
            </dd>
          </div>

          <div className="bg-surface/45 p-4">
            <dt className="text-sm font-semibold text-ink-muted">
              Academic Standing
            </dt>
            {profile.cgpa ? (
              <dd className="mt-2 font-mono text-sm leading-[1.4] text-ink tabular-nums">
                <CountUpText text={profile.cgpa} />
              </dd>
            ) : null}
            <dd
              className={
                profile.cgpa
                  ? 'mt-1 font-mono text-sm text-ink-muted tabular-nums'
                  : 'mt-2 font-mono text-sm text-ink-muted tabular-nums'
              }
            >
              <CountUpText
                text={`${totalProjectCount} projects · ${certificates.length} certs · ${leadership.length} roles`}
              />
            </dd>
          </div>

          <div className="bg-surface/45 p-4">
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
        data-reveal=""
        aria-labelledby="projects-heading"
        className="border-b border-border py-12 sm:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <FocusText
            as="h2"
            id="projects-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Featured Projects
          </FocusText>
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

      {/* Band 3: Categorized Technical Stack + Right-to-Left Framework Marquee */}
      <section
        id="capabilities"
        data-reveal=""
        aria-labelledby="capabilities-heading"
        className="border-b border-border py-12 sm:py-16"
      >
        <FadeUpText
          as="h2"
          id="capabilities-heading"
          className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
        >
          Technical Stack &amp; Engineering Practices
        </FadeUpText>

        <TechMarquee />

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profile.techStack.map((group) => (
            <div
              key={group.category}
              data-glass-tilt=""
              className="glass-mirror glass-elevated rounded-xl border p-6"
            >
              <span className="glass-glare-layer" aria-hidden="true" />
              <span className="glass-sheen-layer" aria-hidden="true" />
              <h3 className="flex items-center gap-2 font-display text-base leading-[1.3] font-semibold text-ink">
                <StackCategoryIcon category={group.category} />
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="glass-pill rounded-md border px-2 py-1 font-mono text-sm text-ink"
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
          data-reveal=""
          aria-labelledby="experience-heading"
          className="border-b border-border py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <FadeUpText
              as="h2"
              id="experience-heading"
              className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
            >
              Work Experience
            </FadeUpText>
            <Link href="/leadership" className={SECTION_LINK_CLASS}>
              <span>Full experience &amp; leadership</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <WorkExperienceList experience={profile.experience} />
        </section>
      ) : null}

      {/* Band 5: Compact 2-Item Summary Teasers */}
      <section
        id="credentials"
        data-reveal=""
        aria-label="Certifications and USM Leadership highlights"
        className="border-b border-border py-12 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div
            data-glass-tilt=""
            className="glass-mirror glass-elevated flex flex-col justify-between rounded-xl border p-6"
          >
            <span className="glass-glare-layer" aria-hidden="true" />
            <span className="glass-sheen-layer" aria-hidden="true" />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <FadeUpText
                  as="h2"
                  className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
                >
                  Certifications
                </FadeUpText>
                <span className="inline-flex items-center rounded-md bg-verified-surface px-2.5 py-1 font-mono text-sm text-verified-ink tabular-nums">
                  <CountUp value={certificates.length} suffix=" completed" />
                </span>
              </div>

              <ul className="mt-4 divide-y divide-border">
                {certificates.slice(0, 2).map((cert) => (
                  <li key={cert.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      {cert.imagePath ? (
                        <div className="aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-md border border-border bg-surface-muted sm:w-28">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={withBasePath(cert.imagePath)}
                            alt={`${cert.title} certificate thumbnail`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : cert.pdfPath ? (
                        <div
                          aria-hidden="true"
                          className="flex aspect-[16/10] w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-md border border-border bg-surface-muted/80 text-accent-ink sm:w-28"
                        >
                          <FileText className="h-4 w-4" strokeWidth={1.75} />
                          <span className="font-mono text-sm text-ink-muted">
                            PDF
                          </span>
                        </div>
                      ) : null}

                      <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                            {cert.title}
                          </h3>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                            <IssuerLogo
                              issuer={cert.issuer}
                              className="h-4 w-4 shrink-0"
                            />
                            <span>
                              {cert.issuer}
                              {cert.issuedDate ? ` · ${cert.issuedDate}` : ''}
                            </span>
                          </p>
                        </div>
                        <span className="shrink-0 rounded border border-border bg-surface-muted px-2 py-1 text-sm font-semibold text-ink-muted">
                          {CERT_DOMAIN_LABELS[cert.domain]}
                        </span>
                      </div>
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

          <div
            data-glass-tilt=""
            className="glass-mirror glass-elevated flex flex-col justify-between rounded-xl border p-6"
          >
            <span className="glass-glare-layer" aria-hidden="true" />
            <span className="glass-sheen-layer" aria-hidden="true" />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <FadeUpText
                  as="h2"
                  className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
                >
                  USM Leadership
                </FadeUpText>
                <span className="glass-pill inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-sm text-ink-muted tabular-nums">
                  <CountUp value={leadership.length} suffix=" roles" />
                </span>
              </div>

              <LeadershipTeaser items={leadership.slice(0, 2)} />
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
        data-reveal=""
        aria-labelledby="contact-heading"
        className="pt-12 sm:pt-16"
      >
        <div
          data-glass-tilt=""
          className="glass-mirror glass-elevated rounded-xl border p-6 sm:p-8"
        >
          <span className="glass-glare-layer" aria-hidden="true" />
          <span className="glass-sheen-layer" aria-hidden="true" />
          <FocusText
            as="h2"
            id="contact-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink"
          >
            Ready to contribute to your{' '}
            <MarkerHighlight>engineering, QA, or UI/UX team</MarkerHighlight>
          </FocusText>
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
              className="btn-primary-optical inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
              className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
              className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
    </MirrorMotion>
  );
}
