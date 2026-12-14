import { withBasePath } from '@/lib/assets';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        USM Software Engineering Intern Portfolio
      </h1>
      <p className="mt-4 text-base">
        Static-export tracer shell for Software Development, QA &amp; Testing, and UI/UX
        internships.
      </p>
      <div className="mt-6">
        <a
          href={withBasePath('/resume/usm-swe-intern-resume.pdf')}
          download
          className="inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm font-semibold"
        >
          Download Resume (PDF)
        </a>
      </div>
    </main>
  );
}
