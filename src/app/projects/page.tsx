import { Layers } from 'lucide-react';
import type { Metadata } from 'next';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { MirrorMotion } from '@/components/motion/MirrorMotion';
import {
  CountUp,
  FocusText,
  MarkerHighlight,
} from '@/components/motion/TextEffects';
import { getAllProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects | Haris Zakuwan',
  description:
    'Selected Software Development, QA & Testing, and UI/UX engineering projects by Haris Zakuwan (Universiti Sains Malaysia).',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <MirrorMotion>
      <section
        aria-labelledby="projects-page-heading"
        className="pt-12 pb-8 sm:pt-16"
      >
        <div className="border-b border-border pb-8">
          <FocusText
            as="h1"
            id="projects-page-heading"
            className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
          >
            Projects
          </FocusText>
          <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
            Selected engineering, QA &amp; testing, and UI/UX projects. Filter
            by internship track and open any card to inspect{' '}
            <MarkerHighlight>
              architecture, test proof, and accessibility notes
            </MarkerHighlight>
            .
          </p>
          <div className="mt-6">
            <span className="glass-pill inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-sm text-ink-muted tabular-nums">
              <Layers
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <CountUp
                value={projects.length}
                suffix=" Documented Case Studies"
              />
            </span>
          </div>
        </div>

        <div className="mt-8">
          <ProjectShowcase projects={projects} />
        </div>
      </section>
    </MirrorMotion>
  );
}
