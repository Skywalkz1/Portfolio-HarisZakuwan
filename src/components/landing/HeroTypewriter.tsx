'use client';

import * as React from 'react';

export const HERO_TARGET_ROLES = [
  'Software Developer',
  'Software Engineer',
  'Data Analyst',
  'Software Tester',
  'UI/UX Designer',
] as const;

const LONGEST_ROLE = HERO_TARGET_ROLES.reduce((longest, role) =>
  role.length > longest.length ? role : longest,
);

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface HeroTypewriterProps {
  name: string;
  headline: string;
  summary: string;
}

type IntroPhase = 'name' | 'summary' | 'done';

export function HeroTypewriter({
  name,
  headline,
  summary,
}: HeroTypewriterProps) {
  const reducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [nameCount, setNameCount] = React.useState(0);
  const [summaryCount, setSummaryCount] = React.useState(0);
  const [introPhase, setIntroPhase] = React.useState<IntroPhase>('name');
  const [roleText, setRoleText] = React.useState<string>('');

  React.useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let timerId: number | undefined;
    let cancelled = false;
    let currentName = 0;
    let currentSummary = 0;

    const stepSummary = () => {
      if (cancelled) return;
      currentSummary = Math.min(summary.length, currentSummary + 3);
      setSummaryCount(currentSummary);
      if (currentSummary < summary.length) {
        timerId = window.setTimeout(stepSummary, 16);
      } else {
        setIntroPhase('done');
      }
    };

    const stepName = () => {
      if (cancelled) return;
      currentName += 1;
      setNameCount(currentName);
      if (currentName < name.length) {
        timerId = window.setTimeout(stepName, 20);
      } else {
        setIntroPhase('summary');
        timerId = window.setTimeout(stepSummary, 80);
      }
    };

    timerId = window.setTimeout(() => {
      if (cancelled) return;
      setNameCount(0);
      setSummaryCount(0);
      setIntroPhase('name');
      stepName();
    }, 20);

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [name, reducedMotion, summary]);

  React.useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let timerId: number | undefined;
    let cancelled = false;
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tickRole = () => {
      if (cancelled) return;
      const target = HERO_TARGET_ROLES[roleIndex];

      if (!isDeleting) {
        charIndex += 1;
        setRoleText(target.slice(0, charIndex));
        if (charIndex < target.length) {
          timerId = window.setTimeout(tickRole, 48);
        } else {
          isDeleting = true;
          timerId = window.setTimeout(tickRole, 1300);
        }
      } else {
        charIndex -= 1;
        setRoleText(target.slice(0, Math.max(0, charIndex)));
        if (charIndex > 0) {
          timerId = window.setTimeout(tickRole, 28);
        } else {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % HERO_TARGET_ROLES.length;
          timerId = window.setTimeout(tickRole, 240);
        }
      }
    };

    timerId = window.setTimeout(tickRole, 120);

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [reducedMotion]);

  const typedName = reducedMotion ? name : name.slice(0, nameCount);
  const typedSummary = reducedMotion ? summary : summary.slice(0, summaryCount);
  const displayedRole = reducedMotion ? HERO_TARGET_ROLES[0] : roleText;

  return (
    <>
      <h1
        id="hero-heading"
        className="grid font-display text-[clamp(2rem,1.5rem+2.5vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink"
      >
        <span className="sr-only">{name}</span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 select-none"
        >
          {name}
        </span>
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {typedName}
          {!reducedMotion && introPhase === 'name' ? (
            <span className="typewriter-cursor">|</span>
          ) : null}
        </span>
      </h1>

      <p
        data-focus-reveal=""
        className="mt-4 font-display text-base leading-[1.3] font-semibold text-accent-ink"
      >
        {headline}
      </p>

      <div
        aria-label="Target roles"
        className="mt-3 flex min-h-7 flex-wrap items-center gap-x-2 gap-y-1"
      >
        <span className="font-mono text-sm text-ink-muted">Target role:</span>
        <span
          data-marker-highlight=""
          className="marker-highlight inline-grid items-center font-display text-base leading-[1.4] font-semibold text-ink"
        >
          <span className="sr-only">{HERO_TARGET_ROLES.join(', ')}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
          >
            {LONGEST_ROLE}|
          </span>
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 whitespace-nowrap"
          >
            {displayedRole}
            {!reducedMotion ? (
              <span className="typewriter-cursor">|</span>
            ) : null}
          </span>
        </span>
      </div>

      <p className="mt-4 grid max-w-[70ch] text-base leading-[1.6] text-ink-muted">
        <span className="sr-only">{summary}</span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 select-none"
        >
          {summary}
        </span>
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {typedSummary}
          {!reducedMotion && introPhase === 'summary' ? (
            <span className="typewriter-cursor">|</span>
          ) : null}
        </span>
      </p>
    </>
  );
}
