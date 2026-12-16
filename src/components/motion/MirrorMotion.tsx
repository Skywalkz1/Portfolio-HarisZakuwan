'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MirrorMotion({ children }: { children: React.ReactNode }) {
  const scopeRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const revealSections = gsap.utils.toArray<HTMLElement>(
          '[data-reveal]',
          root,
        );

        for (const section of revealSections) {
          gsap.from(section, {
            y: 16,
            opacity: 0.2,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const cleanups: Array<() => void> = [];
        const mirrorCards = gsap.utils.toArray<HTMLElement>(
          '.glass-mirror',
          root,
        );

        for (const card of mirrorCards) {
          const sheen = card.querySelector<HTMLElement>('.glass-sheen-layer');
          const shouldLift = card.hasAttribute('data-glass-lift');

          const onEnter = () => {
            if (shouldLift) {
              gsap.to(card, {
                y: -2,
                duration: 0.22,
                ease: 'power2.out',
              });
            }
            if (sheen) {
              gsap.fromTo(
                sheen,
                { xPercent: -130, autoAlpha: 0.85 },
                {
                  xPercent: 140,
                  autoAlpha: 0,
                  duration: 0.65,
                  ease: 'power2.out',
                },
              );
            }
          };

          const onLeave = () => {
            if (shouldLift) {
              gsap.to(card, {
                y: 0,
                duration: 0.24,
                ease: 'power2.out',
                clearProps: 'transform',
              });
            }
          };

          card.addEventListener('pointerenter', onEnter);
          card.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            card.removeEventListener('pointerenter', onEnter);
            card.removeEventListener('pointerleave', onLeave);
          });
        }

        return () => {
          for (const cleanup of cleanups) {
            cleanup();
          }
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef}>{children}</div>;
}
