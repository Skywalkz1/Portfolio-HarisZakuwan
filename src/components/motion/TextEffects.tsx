'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cn } from '@/lib/cn';

gsap.registerPlugin(useGSAP);

type TextElementTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';

interface TextMotionProps {
  as?: TextElementTag;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function FadeUpText({
  as = 'span',
  id,
  className,
  children,
}: TextMotionProps) {
  const Tag = as;
  return (
    <Tag id={id} data-fade-up="" className={className}>
      {children}
    </Tag>
  );
}

export function FocusText({
  as = 'span',
  id,
  className,
  children,
}: TextMotionProps) {
  const Tag = as;
  return (
    <Tag id={id} data-focus-reveal="" className={className}>
      {children}
    </Tag>
  );
}

export function MarkerHighlight({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      data-marker-highlight=""
      className={cn('marker-highlight', className)}
    >
      {children}
    </span>
  );
}

export function GlitchText({
  text,
  triggerOnMount = false,
  className,
}: {
  text: string;
  triggerOnMount?: boolean;
  className?: string;
}) {
  const [active, setActive] = React.useState(false);

  React.useEffect(() => {
    if (
      !triggerOnMount ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const startTimer = window.setTimeout(() => setActive(true), 180);
    const stopTimer = window.setTimeout(() => setActive(false), 480);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [triggerOnMount]);

  return (
    <span
      data-text={text}
      data-glitch-active={active ? 'true' : undefined}
      className={cn('glitch-text', className)}
    >
      {text}
    </span>
  );
}

export function formatCountValue(
  value: number,
  decimals = 0,
  prefix = '',
  suffix = '',
): string {
  const formatted =
    decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  return `${prefix}${formatted}${suffix}`;
}

export function interpolateNumericText(text: string, progress: number): string {
  const clamped = Math.min(1, Math.max(0, progress));
  return text.replace(/\d+\.\d+|\d+/g, (match) => {
    const target = Number(match);
    const current = target * clamped;
    const dotIndex = match.indexOf('.');
    if (dotIndex !== -1) {
      const decimals = match.length - dotIndex - 1;
      return current.toFixed(decimals);
    }
    return String(Math.round(current));
  });
}

function useViewportCountAnimation(
  ref: React.RefObject<HTMLSpanElement | null>,
  finalLabel: string,
  duration: number,
  renderAtProgress: (progress: number) => string,
) {
  useGSAP(
    () => {
      const node = ref.current;
      if (
        !node ||
        typeof window === 'undefined' ||
        typeof window.matchMedia !== 'function' ||
        typeof IntersectionObserver === 'undefined'
      ) {
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        node.textContent = finalLabel;
        return;
      }

      let tween: gsap.core.Tween | null = null;
      let started = false;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting || started) {
            return;
          }
          started = true;
          observer.disconnect();

          const state = { progress: 0 };
          node.textContent = renderAtProgress(0);
          tween = gsap.to(state, {
            progress: 1,
            duration,
            ease: 'power3.out',
            onUpdate: () => {
              node.textContent = renderAtProgress(state.progress);
            },
            onComplete: () => {
              node.textContent = finalLabel;
            },
          });
        },
        { threshold: 0.1 },
      );

      observer.observe(node);

      return () => {
        observer.disconnect();
        tween?.kill();
        node.textContent = finalLabel;
      };
    },
    { dependencies: [finalLabel, duration] },
  );
}

export function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.05,
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const spanRef = React.useRef<HTMLSpanElement>(null);
  const finalLabel = formatCountValue(value, decimals, prefix, suffix);

  useViewportCountAnimation(spanRef, finalLabel, duration, (progress) =>
    formatCountValue(value * progress, decimals, prefix, suffix),
  );

  return (
    <span
      ref={spanRef}
      data-count-up={String(value)}
      className={cn('tabular-nums', className)}
    >
      {finalLabel}
    </span>
  );
}

export function CountUpText({
  text,
  duration = 1.05,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const spanRef = React.useRef<HTMLSpanElement>(null);

  useViewportCountAnimation(spanRef, text, duration, (progress) =>
    interpolateNumericText(text, progress),
  );

  return (
    <span
      ref={spanRef}
      data-count-up-text=""
      className={cn('tabular-nums', className)}
    >
      {text}
    </span>
  );
}
