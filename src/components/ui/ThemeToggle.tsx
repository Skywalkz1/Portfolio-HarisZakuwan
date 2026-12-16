'use client';

import * as React from 'react';
import { flushSync } from 'react-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

gsap.registerPlugin(useGSAP);

const emptySubscribe = () => () => {};

type ViewTransitionDoc = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function ThemeToggle() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme, setTheme } = useTheme();
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const enterIconRef = React.useRef<HTMLSpanElement>(null);
  const exitIconRef = React.useRef<HTMLSpanElement>(null);
  const sheenRef = React.useRef<HTMLSpanElement>(null);
  const ringRef = React.useRef<HTMLSpanElement>(null);
  const hasInteractedRef = React.useRef(false);
  const [exitingIcon, setExitingIcon] = React.useState<'sun' | 'moon' | null>(
    null,
  );
  const exitTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      if (!mounted || !hasInteractedRef.current) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (exitIconRef.current) {
          gsap.fromTo(
            exitIconRef.current,
            { y: 0, scale: 1, rotation: 0, autoAlpha: 1 },
            {
              y: 8,
              scale: 0.25,
              rotation: 90,
              autoAlpha: 0,
              duration: 0.16,
              ease: 'power2.in',
            },
          );
        }

        if (enterIconRef.current) {
          gsap.fromTo(
            enterIconRef.current,
            { y: -8, scale: 0.25, rotation: -75, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              rotation: 0,
              autoAlpha: 1,
              duration: 0.36,
              delay: 0.05,
              ease: 'back.out(2.2)',
              clearProps: 'transform,opacity,visibility',
            },
          );
        }

        if (buttonRef.current) {
          gsap.fromTo(
            buttonRef.current,
            { scale: 0.84 },
            {
              scale: 1,
              duration: 0.34,
              ease: 'back.out(2.4)',
              clearProps: 'transform',
            },
          );
        }

        if (ringRef.current) {
          gsap.fromTo(
            ringRef.current,
            { scale: 0.65, autoAlpha: 0.75 },
            {
              scale: 1.35,
              autoAlpha: 0,
              duration: 0.42,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
          );
        }

        if (sheenRef.current) {
          gsap.fromTo(
            sheenRef.current,
            { xPercent: -130, autoAlpha: 0.9 },
            {
              xPercent: 140,
              autoAlpha: 0,
              duration: 0.45,
              ease: 'power2.out',
            },
          );
        }
      });

      return () => mm.revert();
    },
    { dependencies: [resolvedTheme, mounted], scope: buttonRef },
  );

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle color theme"
        disabled
        className="glass-control inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border text-ink-muted"
      >
        <span className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  function handleToggle() {
    hasInteractedRef.current = true;
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    setExitingIcon(isDark ? 'sun' : 'moon');
    exitTimerRef.current = setTimeout(() => {
      setExitingIcon(null);
    }, 240);

    const nextTheme = isDark ? 'light' : 'dark';
    const doc = document as ViewTransitionDoc;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof doc.startViewTransition !== 'function' || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 24;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = doc.documentElement;
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${endRadius}px`);
    root.dataset.themeTransition = nextTheme === 'dark' ? 'pop-out' : 'pop-in';

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      root.classList.toggle('dark', nextTheme === 'dark');
    });

    void transition.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={label}
      className="glass-control inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border text-ink transition-colors duration-150 hover:border-ink-muted/40"
    >
      <span ref={sheenRef} className="glass-sheen-layer" aria-hidden="true" />
      <span
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded border border-accent-ink/50 opacity-0"
      />
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        {exitingIcon ? (
          <span
            ref={exitIconRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 inline-flex items-center justify-center"
          >
            {exitingIcon === 'sun' ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </span>
        ) : null}

        <span
          ref={enterIconRef}
          className="inline-flex items-center justify-center"
        >
          {isDark ? (
            <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          )}
        </span>
      </span>
    </button>
  );
}
