import { Download } from 'lucide-react';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { withBasePath } from '@/lib/assets';
import type { ProfileData } from '@/types/portfolio';

export function SiteHeader({ profile }: { profile: ProfileData }) {
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-canvas">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-border bg-surface font-mono text-sm text-ink"
          >
            {initials}
          </span>
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
        </Link>

        <SiteNav variant="desktop" />

        <div className="flex items-center gap-2">
          <a
            href={withBasePath(profile.resumePath)}
            download={profile.resumeDownloadFilename}
            aria-label="Download Resume (PDF)"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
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

      <SiteNav variant="mobile" />
    </header>
  );
}
