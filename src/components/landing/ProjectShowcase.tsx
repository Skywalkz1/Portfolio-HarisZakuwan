'use client';

import * as React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderGit2,
  Layout,
  PenTool,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { GlitchText } from '@/components/motion/TextEffects';
import { MediaFrame } from '@/components/shared/MediaFrame';
import { MediaGallery } from '@/components/shared/MediaGallery';
import { collectMediaImages } from '@/lib/assets';
import { cn } from '@/lib/cn';
import type { ProjectItem, RoleTrack } from '@/types/portfolio';

gsap.registerPlugin(useGSAP);

type FilterValue = RoleTrack | 'all';

const ROLE_LABELS: Record<RoleTrack, string> = {
  'software-dev': 'Software Dev',
  'qa-testing': 'QA & Testing',
  'ui-ux': 'UI/UX',
};

const FILTER_OPTIONS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All Projects' },
  { value: 'software-dev', label: 'Software Dev' },
  { value: 'qa-testing', label: 'QA & Testing' },
  { value: 'ui-ux', label: 'UI/UX' },
];

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeRole, setActiveRole] = React.useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!selectedProject || !popupRef.current) {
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
    { dependencies: [selectedProject] },
  );

  const visibleProjects = React.useMemo(() => {
    if (activeRole === 'all') {
      return projects;
    }
    return projects.filter((project) => project.roles.includes(activeRole));
  }, [activeRole, projects]);

  function countForRole(role: FilterValue): number {
    if (role === 'all') {
      return projects.length;
    }
    return projects.filter((project) => project.roles.includes(role)).length;
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by role track"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeRole === option.value;
          const count = countForRole(option.value);

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveRole(option.value)}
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
        Showing {visibleProjects.length} of {projects.length}{' '}
        {projects.length === 1 ? 'project' : 'projects'}.
      </p>

      {visibleProjects.length === 0 ? (
        <div className="glass-mirror mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border p-6">
          <p className="text-sm text-ink-muted">
            No matching projects found for this role filter.
          </p>
          <button
            type="button"
            onClick={() => setActiveRole('all')}
            className="glass-control inline-flex min-h-11 cursor-pointer items-center rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const hasLinks = Boolean(
              project.links.repo || project.links.live || project.links.figma,
            );
            const screenshots = collectMediaImages(
              project.thumbnailPath,
              project.screenshots,
            );
            const coverScreenshot = screenshots[0];

            return (
              <article
                key={project.slug}
                data-glass-tilt=""
                className="glass-mirror glass-elevated flex flex-col justify-between rounded-xl border p-6"
              >
                <span className="glass-glare-layer" aria-hidden="true" />
                <span className="glass-sheen-layer" aria-hidden="true" />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.roles.map((role) => (
                        <span
                          key={role}
                          className="glass-pill inline-flex items-center rounded border px-2 py-0.5 text-sm font-semibold text-ink-muted"
                        >
                          {ROLE_LABELS[role]}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-sm text-ink-muted tabular-nums">
                      <GlitchText text={project.timeframe} />
                    </span>
                  </div>

                  <MediaFrame
                    src={coverScreenshot}
                    alt={`${project.title} webpage screenshot`}
                    aspect="landscape"
                    fallbackIcon="monitor"
                    fallbackTitle="Webpage screenshot"
                    fallbackSubtitle={project.roles
                      .map((r) => ROLE_LABELS[r])
                      .join(' · ')}
                    browserBar
                    browserLabel={
                      screenshots.length > 1
                        ? `${screenshots.length} screens`
                        : project.links.live
                          ? 'Live deployment'
                          : project.timeframe
                    }
                    imageFit={project.imageFit}
                    className="mt-4"
                  />

                  <h3 className="mt-4 font-display text-base leading-[1.3] font-semibold tracking-[-0.02em] text-balance text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex items-start gap-2.5 rounded-md border border-border bg-surface-muted/80 px-3.5 py-2.5">
                    <TrendingUp
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-[1.45] font-semibold text-ink">
                      {project.impactMetric}
                    </p>
                  </div>

                  {project.qaEvidence.ciStatus ? (
                    <div className="mt-3">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-verified-surface px-2.5 py-1 font-mono text-sm text-verified-ink">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <GlitchText text={project.qaEvidence.ciStatus} />
                      </span>
                    </div>
                  ) : null}

                  <ul
                    aria-label={`${project.title} technologies`}
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-border bg-canvas/80 px-2 py-0.5 font-mono text-sm text-ink-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="glass-control inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border px-3.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                  >
                    <span>Quick View Evidence</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>

                  {hasLinks ? (
                    <div className="flex flex-wrap items-center gap-1">
                      {project.links.repo ? (
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} repository on GitHub`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <FolderGit2
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live showcase`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <ArrowUpRight
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                      {project.links.figma ? (
                        <a
                          href={project.links.figma}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} Figma design`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <PenTool
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Figma</span>
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <span className="font-mono text-sm text-ink-muted">
                      Repo / live link pending
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Dialog.Root
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null);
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
              {selectedProject ? (
                <div>
                  <div className="glass-header sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm text-ink-muted tabular-nums">
                          {selectedProject.timeframe}
                        </span>
                        {selectedProject.qaEvidence.ciStatus ? (
                          <span className="inline-flex items-center gap-1 rounded bg-verified-surface px-2 py-0.5 font-mono text-sm text-verified-ink">
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            {selectedProject.qaEvidence.ciStatus}
                          </span>
                        ) : null}
                      </div>
                      <Dialog.Title className="mt-2 font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink">
                        {selectedProject.title}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1.5 text-sm leading-[1.55] text-ink-muted">
                        {selectedProject.summary}
                      </Dialog.Description>
                    </div>
                    <Dialog.Close
                      aria-label="Close project preview"
                      className="glass-control inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                    >
                      <X
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Dialog.Close>
                  </div>

                  <div className="space-y-6 px-6 py-6">
                    <MediaGallery
                      key={selectedProject.slug}
                      images={collectMediaImages(
                        selectedProject.thumbnailPath,
                        selectedProject.screenshots,
                      )}
                      altBase={`${selectedProject.title} webpage`}
                      aspect="landscape"
                      fallbackIcon="monitor"
                      fallbackTitle="Webpage screenshot"
                      fallbackSubtitle={selectedProject.roles
                        .map((r) => ROLE_LABELS[r])
                        .join(' · ')}
                      browserBar
                      browserLabel={
                        selectedProject.links.live ?? selectedProject.timeframe
                      }
                      imageFit={selectedProject.imageFit}
                      itemLabel="screenshot"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      {selectedProject.links.repo ? (
                        <a
                          href={selectedProject.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary-optical inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-fill px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-fill/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <FolderGit2
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          View GitHub Repository
                        </a>
                      ) : null}
                      {selectedProject.links.live ? (
                        <a
                          href={selectedProject.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <ArrowUpRight
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          Open Live Showcase
                        </a>
                      ) : null}
                      {selectedProject.links.figma ? (
                        <a
                          href={selectedProject.links.figma}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-control inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                        >
                          <PenTool
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          Figma Prototype
                        </a>
                      ) : null}
                      {!selectedProject.links.repo &&
                      !selectedProject.links.live &&
                      !selectedProject.links.figma ? (
                        <p className="font-mono text-sm text-ink-muted">
                          Repository / live deployment link pending —
                          architecture and test notes summarized below.
                        </p>
                      ) : null}
                    </div>

                    <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface-muted/80 p-4">
                      <TrendingUp
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink-muted">
                          Measured Impact
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink">
                          {selectedProject.impactMetric}
                        </p>
                      </div>
                    </div>

                    <section aria-labelledby="modal-engineering-heading">
                      <h3
                        id="modal-engineering-heading"
                        className="flex items-center gap-2 font-display text-base font-semibold text-ink"
                      >
                        <Code2
                          className="h-4 w-4 text-accent-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Engineering Architecture
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                        {selectedProject.engineering.architecture}
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-[1.55] text-ink">
                        {selectedProject.engineering.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section
                      aria-labelledby="modal-qa-heading"
                      className="border-t border-border pt-5"
                    >
                      <h3
                        id="modal-qa-heading"
                        className="flex items-center gap-2 font-display text-base font-semibold text-ink"
                      >
                        <ShieldCheck
                          className="h-4 w-4 text-verified"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        QA &amp; Testing Evidence
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                        {selectedProject.qaEvidence.strategy}
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-[1.55] text-ink">
                        {selectedProject.qaEvidence.coverageOrMetrics.map(
                          (metric) => (
                            <li key={metric}>{metric}</li>
                          ),
                        )}
                      </ul>
                      <p className="mt-3 rounded-md border border-border bg-canvas/80 px-3.5 py-2.5 text-sm leading-[1.55] text-ink-muted">
                        <strong className="text-ink">Edge case caught:</strong>{' '}
                        {selectedProject.qaEvidence.bugOrEdgeCaseNotes}
                      </p>
                    </section>

                    <section
                      aria-labelledby="modal-uiux-heading"
                      className="border-t border-border pt-5"
                    >
                      <h3
                        id="modal-uiux-heading"
                        className="flex items-center gap-2 font-display text-base font-semibold text-ink"
                      >
                        <Layout
                          className="h-4 w-4 text-accent-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        UI/UX &amp; Accessibility Artifacts
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                        <strong className="text-ink">Design goal:</strong>{' '}
                        {selectedProject.uiuxArtifacts.designGoal}
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.6] text-ink-muted">
                        {selectedProject.uiuxArtifacts.wireframeOrFlowSummary}
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-[1.55] text-ink">
                        {selectedProject.uiuxArtifacts.accessibilityNotes.map(
                          (note) => (
                            <li key={note}>{note}</li>
                          ),
                        )}
                      </ul>
                    </section>
                  </div>
                </div>
              ) : null}
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
