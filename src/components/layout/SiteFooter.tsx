import {
  ArrowUpRight,
  Briefcase,
  Download,
  FolderGit2,
  Mail,
} from 'lucide-react';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { withBasePath } from '@/lib/assets';
import type { ProfileData } from '@/types/portfolio';

const TERTIARY_LINK_CLASS =
  'inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink';

export function SiteFooter({ profile }: { profile: ProfileData }) {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="mt-1 font-mono text-sm text-ink-muted">
              {profile.availability} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={withBasePath(profile.resumePath)}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <Download
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Download Resume (PDF)</span>
            </a>

            <CopyEmailButton email={profile.email} />

            <a href={`mailto:${profile.email}`} className={TERTIARY_LINK_CLASS}>
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Email directly</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={TERTIARY_LINK_CLASS}
            >
              <FolderGit2
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={TERTIARY_LINK_CLASS}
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
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 text-sm text-ink-muted">
          <p>
            {profile.university} · {profile.school}
          </p>
          <p className="font-mono break-words">{profile.email}</p>
        </div>
      </div>
    </footer>
  );
}
