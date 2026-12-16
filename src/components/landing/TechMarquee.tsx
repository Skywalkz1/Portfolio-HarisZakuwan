'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Pause, Play } from 'lucide-react';

gsap.registerPlugin(useGSAP);

interface FrameworkLogoItem {
  name: string;
  track: string;
  symbol: React.ReactNode;
}

const FRAMEWORK_LOGOS: ReadonlyArray<FrameworkLogoItem> = [
  {
    name: 'React',
    track: 'Frontend',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    track: 'Frontend',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 16V8l7.5 9.5M15 8v5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    track: 'Language',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M7 10h5m-2.5 0v7M14 14.5c0-1.1.9-1.8 2-1.8 1 0 1.7.5 1.8 1.2m-3.8 1.6c.2.9.9 1.4 2 1.4 1.1 0 1.9-.6 1.9-1.5 0-.9-.7-1.3-1.9-1.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    track: 'UI/UX',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.4 10.8 14.5 12 17 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'GSAP',
    track: 'Motion',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M19 9a7 7 0 1 0-1.4 8.2L19 15h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    track: 'Mobile',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M14 3 5 12l2.8 2.8L19.6 3H14Zm0 8.5-4.5 4.5L14 20.5h5.5L15 16l4.5-4.5H14Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    track: 'Backend',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5v-5l5 5v-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    track: 'Backend',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1H6.5C4.6 10 3 11.4 3 13.8c0 2.4 1.5 3.7 3.5 3.7H8v-2.2c0-1.8 1.5-3.3 3.5-3.3h4.2c1.3 0 2.3-1 2.3-2.3V6.5C18 4.2 16 3 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12 21c3 0 4.5-1.2 4.5-3.5V15h-5v-1h6c1.9 0 3.5-1.4 3.5-3.8 0-2.4-1.5-3.7-3.5-3.7H16v2.2c0 1.8-1.5 3.3-3.5 3.3H8.3C7 12 6 13 6 14.3v3.2C6 19.8 8 21 12 21Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: 'Playwright',
    track: 'QA & Testing',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M4 5.5c2.5-1 5.5-1 8 0v7.2c0 3.2-1.8 5.6-4 6.8-2.2-1.2-4-3.6-4-6.8V5.5Zm8 1.2c2.5-1 5.5-1 8 0v6c0 3.2-1.8 5.6-4 6.8-1.2-.6-2.2-1.6-3-2.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Vitest',
    track: 'QA & Testing',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M4.5 6.5 12 20l7.5-13.5-4.5 2-3 5.5-3-5.5-4.5-2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Firebase',
    track: 'Cloud',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M6.5 18 9 4.5l4.2 5.2L16.5 7 18 18l-5.8 3L6.5 18Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    track: 'UI/UX',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3Zm0 6h3a3 3 0 1 1 0 6h-3V9ZM9 9h3v6H9a3 3 0 0 1 0-6Zm0 6h3v3a3 3 0 1 1-3-3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Zod',
    track: 'QA & Testing',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 9.5h7l-7 5h7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Git',
    track: 'Tooling',
    symbol: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle
          cx="7"
          cy="6.5"
          r="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="7"
          cy="17.5"
          r="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="17"
          cy="9.5"
          r="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M7 8.5v7m0-4c0-2 3-2 8-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function MarqueeChip({ item }: { item: FrameworkLogoItem }) {
  return (
    <div className="glass-pill inline-flex shrink-0 items-center gap-2 rounded-md border px-4 py-2 text-ink">
      <span className="text-accent-ink">{item.symbol}</span>
      <span className="font-mono text-sm whitespace-nowrap text-ink">
        {item.name}
      </span>
    </div>
  );
}

export function TechMarquee() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const tweenRef = React.useRef<gsap.core.Tween | null>(null);
  const isHoveredRef = React.useRef(false);
  const isFocusedRef = React.useRef(false);
  const isOnscreenRef = React.useRef(true);
  const [userPaused, setUserPaused] = React.useState(false);
  const userPausedRef = React.useRef(false);

  const syncPlayback = React.useCallback(() => {
    const tween = tweenRef.current;
    if (!tween) {
      return;
    }
    const shouldPause =
      userPausedRef.current ||
      isHoveredRef.current ||
      isFocusedRef.current ||
      !isOnscreenRef.current ||
      (typeof document !== 'undefined' && document.hidden);

    if (shouldPause) {
      tween.pause();
    } else {
      tween.play();
    }
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduceMotion = context.conditions?.reduceMotion ?? false;
          if (reduceMotion) {
            gsap.set(track, { xPercent: 0 });
            tweenRef.current = null;
            return;
          }

          const tween = gsap.to(track, {
            xPercent: -50,
            duration: 34,
            ease: 'none',
            repeat: -1,
            paused: true,
          });
          tweenRef.current = tween;
          syncPlayback();

          const observer =
            typeof IntersectionObserver !== 'undefined'
              ? new IntersectionObserver(([entry]) => {
                  isOnscreenRef.current = entry?.isIntersecting ?? true;
                  syncPlayback();
                })
              : null;
          observer?.observe(root);

          const onVisibility = () => syncPlayback();
          document.addEventListener('visibilitychange', onVisibility);

          return () => {
            document.removeEventListener('visibilitychange', onVisibility);
            observer?.disconnect();
            tween.kill();
            tweenRef.current = null;
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  function handleTogglePause() {
    const next = !userPaused;
    userPausedRef.current = next;
    setUserPaused(next);
    syncPlayback();
  }

  return (
    <div
      ref={rootRef}
      aria-label="Framework and tool logo showcase"
      className="glass-mirror mt-6 rounded-md border p-4"
      onPointerEnter={() => {
        isHoveredRef.current = true;
        syncPlayback();
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
        syncPlayback();
      }}
      onFocusCapture={() => {
        isFocusedRef.current = true;
        syncPlayback();
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          isFocusedRef.current = false;
          syncPlayback();
        }
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm text-ink-muted">
          Core frameworks &amp; tooling stream
        </p>
        <button
          type="button"
          onClick={handleTogglePause}
          aria-pressed={userPaused}
          className="glass-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 motion-reduce:hidden"
        >
          {userPaused ? (
            <>
              <Play
                className="h-4 w-4 text-accent-ink"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Resume stream</span>
            </>
          ) : (
            <>
              <Pause
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Pause stream</span>
            </>
          )}
        </button>
      </div>

      <div className="marquee-mask overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-2 will-change-transform motion-reduce:w-auto motion-reduce:flex-wrap"
        >
          <div className="flex items-center gap-2 motion-reduce:flex-wrap">
            {FRAMEWORK_LOGOS.map((item) => (
              <MarqueeChip key={item.name} item={item} />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex items-center gap-2 motion-reduce:hidden"
          >
            {FRAMEWORK_LOGOS.map((item) => (
              <MarqueeChip key={`${item.name}-dup`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
