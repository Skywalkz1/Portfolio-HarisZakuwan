import type { Metadata } from 'next';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { MirrorMotion } from '@/components/motion/MirrorMotion';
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
          <h1
            id="projects-page-heading"
            className="font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
          >
            Projects
          </h1>
          <p className="mt-4 max-w-[70ch] text-base leading-[1.6] text-ink-muted">
            Selected engineering, QA &amp; testing, and UI/UX projects. Filter
            by internship track and open any card to inspect architecture, test
            proof, and accessibility notes.
          </p>
        </div>

        <div className="mt-8">
          <ProjectShowcase projects={projects} />
        </div>
      </section>
    </MirrorMotion>
  );
}
