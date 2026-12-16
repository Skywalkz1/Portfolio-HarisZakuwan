import { Award, FileText, Monitor, User, Users } from 'lucide-react';
import { withBasePath } from '@/lib/assets';
import { cn } from '@/lib/cn';

type FrameAspect = 'portrait' | 'landscape' | 'cert';
type FrameFallbackIcon = 'user' | 'monitor' | 'award' | 'users' | 'file';

const ASPECT_CLASSES: Record<FrameAspect, string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[16/10]',
  cert: 'aspect-[4/3]',
};

function FallbackGlyph({ icon }: { icon: FrameFallbackIcon }) {
  const iconClass = 'h-6 w-6 text-accent-ink';
  switch (icon) {
    case 'user':
      return (
        <User className={iconClass} strokeWidth={1.6} aria-hidden="true" />
      );
    case 'monitor':
      return (
        <Monitor className={iconClass} strokeWidth={1.6} aria-hidden="true" />
      );
    case 'award':
      return (
        <Award className={iconClass} strokeWidth={1.6} aria-hidden="true" />
      );
    case 'users':
      return (
        <Users className={iconClass} strokeWidth={1.6} aria-hidden="true" />
      );
    case 'file':
      return (
        <FileText className={iconClass} strokeWidth={1.6} aria-hidden="true" />
      );
  }
}

interface MediaFrameProps {
  src?: string;
  alt: string;
  aspect: FrameAspect;
  fallbackIcon: FrameFallbackIcon;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  browserBar?: boolean;
  browserLabel?: string;
  imageFit?: 'cover' | 'contain';
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  aspect,
  fallbackIcon,
  fallbackTitle,
  fallbackSubtitle,
  browserBar = false,
  browserLabel,
  imageFit = 'cover',
  priority = false,
  className,
  imageClassName,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-md border border-border bg-surface-muted/75',
        className,
      )}
    >
      {browserBar ? (
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-2 border-b border-border bg-surface/85 px-3 py-2"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          {browserLabel ? (
            <span className="truncate font-mono text-sm text-ink-muted">
              {browserLabel}
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        className={cn(
          'relative w-full overflow-hidden bg-canvas/60',
          ASPECT_CLASSES[aspect],
        )}
      >
        {src ? (
          // Static-export compatible <img> with basePath prefixing
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={withBasePath(src)}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={cn(
              'h-full w-full object-center',
              imageFit === 'contain' ? 'object-contain p-2' : 'object-cover',
              imageClassName,
            )}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[radial-gradient(circle_at_top,rgba(29,78,216,0.08),transparent_65%)] p-4 text-center dark:bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.12),transparent_65%)]"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface/90 text-accent-ink">
              <FallbackGlyph icon={fallbackIcon} />
            </span>
            <p className="font-display text-sm leading-[1.3] font-semibold text-balance text-ink">
              {fallbackTitle}
            </p>
            {fallbackSubtitle ? (
              <p className="font-mono text-sm leading-[1.3] text-ink-muted">
                {fallbackSubtitle}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
