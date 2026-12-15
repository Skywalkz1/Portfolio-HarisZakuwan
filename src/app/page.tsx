import {
  ArrowUpRight,
  Award,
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
  Users,
} from 'lucide-react';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { withBasePath } from '@/lib/assets';
import {
  getAllCertificates,
  getAllLeadership,
  getAllProjects,
  getProfile,
} from '@/lib/content';
import type { CertDomain, TechStackCategory } from '@/types/portfolio';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#contact', label: 'Contact' },
] as const;

const CERT_DOMAIN_LABELS: Record<CertDomain, string> = {
  'software-dev': 'Software Dev',
  'qa-testing': 'QA & Testing',
  'ui-ux-cloud': 'UI/UX & Cloud',
};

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
  const projects = getAllProjects();
  const certificates = getAllCertificates();
  const leadership = getAllLeadership();
  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-accent-fill focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-border bg-canvas">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-surface font-mono text-xs text-ink">
              {initials}
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={withBasePath(profile.resumePath)}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Download
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
            <ThemeToggle />
          </div>
        </div>

        <nav
          aria-label="Mobile section navigation"
          className="border-t border-border px-4 py-1 md:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-2 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-6 pb-20">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-border pt-12 pb-12 sm:pt-16 sm:pb-16"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-md bg-verified-surface px-3 py-1 text-xs font-semibold text-verified-ink">
              <span
                className="h-2 w-2 rounded-full bg-verified"
                aria-hidden="true"
              />
              Available for Internship · {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <MapPin
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {profile.location}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-ink"
          >
            {profile.name}
          </h1>

          <p className="mt-3 font-display text-lg leading-[1.35] font-semibold text-accent-ink sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-4 max-w-[66ch] text-base leading-[1.65] text-ink-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={withBasePath(profile.resumePath)}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <FolderGit2
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Briefcase
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Recruiter Quick-Facts Strip */}
          <dl
            aria-label="Recruiter quick facts"
            className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="bg-surface p-4">
              <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                <GraduationCap
                  className="h-3.5 w-3.5 text-accent-ink"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Institution
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.4] font-semibold text-ink">
                {profile.university}
              </dd>
              <dd className="mt-0.5 text-xs text-ink-muted">
                {profile.school}
              </dd>
            </div>

            <div className="bg-surface p-4">
              <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Degree &amp; Graduation
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.4] font-semibold text-ink">
                {profile.degree}
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                Expected {profile.expectedGraduation}
              </dd>
            </div>

            <div className="bg-surface p-4">
              <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Academic Standing
              </dt>
              <dd className="mt-1.5 font-mono text-sm leading-[1.4] text-ink tabular-nums">
                {profile.cgpa ?? profile.expectedGraduation}
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                {projects.length} projects · {certificates.length} certs ·{' '}
                {leadership.length} roles
              </dd>
            </div>

            <div className="bg-surface p-4">
              <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Target Tracks
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.4] font-semibold text-ink">
                Software Dev · QA · UI/UX
              </dd>
              <dd className="mt-0.5 text-xs text-ink-muted">
                Full-stack, E2E automation &amp; a11y
              </dd>
            </div>
          </dl>
        </section>

        {/* Projects Showcase */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="border-b border-border py-14 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="projects-heading"
              className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-3xl"
            >
              Engineering, QA &amp; UI/UX Projects
            </h2>
            <p className="max-w-[46ch] text-sm leading-[1.6] text-ink-muted">
              Filter by internship track and open any project to inspect its
              architecture, automated test evidence, and accessibility notes.
            </p>
          </div>

          <div className="mt-8">
            <ProjectShowcase projects={projects} />
          </div>
        </section>

        {/* Core Capabilities & Tech Stack */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className="border-b border-border py-14 sm:py-16"
        >
          <h2
            id="capabilities-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-3xl"
          >
            Technical Stack &amp; Engineering Practices
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.techStack.map((group) => (
              <div
                key={group.category}
                className="rounded-md border border-border bg-surface p-6"
              >
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <StackCategoryIcon category={group.category} />
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Credentials */}
        <section
          id="credentials"
          aria-labelledby="credentials-heading"
          className="border-b border-border py-14 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="credentials-heading"
              className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-3xl"
            >
              Certifications &amp; Technical Training
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-verified-surface px-3 py-1 font-mono text-xs text-verified-ink">
              <Award
                className="h-3.5 w-3.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              {certificates.length} Completed Certifications
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-md border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-border bg-surface-muted px-2 py-0.5 text-xs font-semibold text-ink-muted">
                      {CERT_DOMAIN_LABELS[cert.domain]}
                    </span>
                    {cert.issuedDate ? (
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        Issued {cert.issuedDate}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-display text-lg leading-[1.3] font-semibold text-balance text-ink">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-ink-muted">
                    {cert.issuer}
                  </p>

                  {cert.credentialId ? (
                    <p className="mt-3 font-mono text-xs break-words text-ink-muted">
                      ID: <span className="text-ink">{cert.credentialId}</span>
                    </p>
                  ) : null}

                  <ul
                    aria-label={`${cert.title} skills`}
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {cert.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-xs text-ink-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <p className="font-mono text-xs text-ink-muted">
                      Listed on PDF resume
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Campus Leadership */}
        <section
          id="leadership"
          aria-labelledby="leadership-heading"
          className="border-b border-border py-14 sm:py-16"
        >
          <h2
            id="leadership-heading"
            className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-3xl"
          >
            Work Experience &amp; Campus Leadership
          </h2>

          {profile.experience?.length ? (
            <div className="mt-8 space-y-5">
              {profile.experience.map((job) => (
                <article
                  key={`${job.organization}-${job.timeframe}`}
                  className="rounded-md border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg leading-[1.3] font-semibold text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                        <Briefcase
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {job.organization}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {job.timeframe}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-[1.6] text-ink">
                    {job.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 rounded-md border border-border bg-surface-muted px-3 py-2"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : null}

          <div className="mt-5 space-y-5">
            {leadership.map((item) => (
              <article
                key={item.id}
                className="rounded-md border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg leading-[1.3] font-semibold text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                      <Users
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      {item.organization}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.timeframe}
                  </span>
                </div>

                <p className="mt-3 max-w-[70ch] text-sm leading-[1.6] text-ink-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.impactMetrics.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-start gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Contact CTA Footer */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="pt-14 sm:pt-16"
        >
          <div className="rounded-md border border-border bg-surface p-6 sm:p-10">
            <h2
              id="contact-heading"
              className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-3xl"
            >
              Ready to contribute to your engineering, QA, or UI/UX team
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-[1.6] text-ink-muted sm:text-base">
              Seeking a {profile.availability} software engineering internship
              in Malaysia or remote. Reach out directly at{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-mono break-words text-ink underline decoration-border hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                {profile.email}
              </a>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={withBasePath(profile.resumePath)}
                download={profile.resumeDownloadFilename}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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
                Email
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
                LinkedIn
              </a>
            </div>
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p>
              {profile.name} · {profile.university}
            </p>
            <p className="font-mono">
              Static Next.js Export · WCAG 2.1 AA Editorial Tokens
            </p>
          </footer>
        </section>
      </main>
    </div>
  );
}
