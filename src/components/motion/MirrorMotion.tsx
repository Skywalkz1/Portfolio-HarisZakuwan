'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARD_SELECTOR = '[data-glass-tilt], .glass-mirror, .glass-elevated';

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
        // 1. Section reveal
        const revealSections = gsap.utils.toArray<HTMLElement>(
          '[data-reveal]',
          root,
        );
        for (const section of revealSections) {
          gsap.from(section, {
            y: 16,
            opacity: 0.2,
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              once: true,
            },
          });
        }

        // 2. Fade-Up typography reveals
        const fadeUpNodes = gsap.utils.toArray<HTMLElement>(
          '[data-fade-up]',
          root,
        );
        for (const node of fadeUpNodes) {
          gsap.from(node, {
            y: 18,
            opacity: 0.15,
            duration: 0.56,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: node,
              start: 'top 94%',
              once: true,
            },
          });
        }

        // 3. Optical Focus (blur-to-sharp) display reveals
        const focusNodes = gsap.utils.toArray<HTMLElement>(
          '[data-focus-reveal]',
          root,
        );
        for (const node of focusNodes) {
          gsap.from(node, {
            y: 8,
            opacity: 0.25,
            filter: 'blur(7px)',
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'filter,transform,opacity',
            scrollTrigger: {
              trigger: node,
              start: 'top 95%',
              once: true,
            },
          });
        }

        // 4. Marker Highlight horizontal sweep
        const markerNodes = gsap.utils.toArray<HTMLElement>(
          '[data-marker-highlight]',
          root,
        );
        for (const node of markerNodes) {
          gsap.fromTo(
            node,
            { '--marker-progress': '0%' },
            {
              '--marker-progress': '100%',
              duration: 0.72,
              delay: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 94%',
                once: true,
              },
            },
          );
        }

        // 5. Delegated glass sheen sweep + 3D perspective tilt & specular glare
        const isFinePointer =
          typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(pointer: fine)').matches;

        let activeCard: HTMLElement | null = null;

        const resetCard = (card: HTMLElement) => {
          card.style.setProperty('--glare-opacity', '0');
          if (
            card.hasAttribute('data-glass-tilt') ||
            card.hasAttribute('data-glass-lift')
          ) {
            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              duration: 0.34,
              ease: 'power2.out',
              overwrite: 'auto',
              clearProps: 'transform',
            });
          }
        };

        const enterCard = (card: HTMLElement) => {
          const sheen = card.querySelector<HTMLElement>('.glass-sheen-layer');
          if (sheen) {
            gsap.fromTo(
              sheen,
              { xPercent: -130, autoAlpha: 0.85 },
              {
                xPercent: 140,
                autoAlpha: 0,
                duration: 0.65,
                ease: 'power2.out',
                overwrite: 'auto',
              },
            );
          }

          if (
            !card.hasAttribute('data-glass-tilt') &&
            card.hasAttribute('data-glass-lift')
          ) {
            gsap.to(card, {
              y: -2,
              duration: 0.22,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          }
        };

        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType === 'touch') {
            return;
          }

          const target = event.target as HTMLElement | null;
          const card = target?.closest<HTMLElement>(CARD_SELECTOR) ?? null;

          if (card !== activeCard) {
            if (activeCard) {
              resetCard(activeCard);
            }
            activeCard = card;
            if (activeCard) {
              enterCard(activeCard);
            }
          }

          if (!activeCard || !isFinePointer) {
            return;
          }

          if (activeCard.hasAttribute('data-glass-tilt')) {
            const rect = activeCard.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              const px = (event.clientX - rect.left) / rect.width;
              const py = (event.clientY - rect.top) / rect.height;
              const rotateY = (px - 0.5) * 7.5;
              const rotateX = (0.5 - py) * 6;

              activeCard.style.setProperty(
                '--glare-x',
                `${(px * 100).toFixed(1)}%`,
              );
              activeCard.style.setProperty(
                '--glare-y',
                `${(py * 100).toFixed(1)}%`,
              );
              activeCard.style.setProperty('--glare-opacity', '1');

              gsap.to(activeCard, {
                transformPerspective: 1000,
                rotateX,
                rotateY,
                y: -3,
                duration: 0.28,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
          }
        };

        const handlePointerLeave = () => {
          if (activeCard) {
            resetCard(activeCard);
            activeCard = null;
          }
        };

        root.addEventListener('pointermove', handlePointerMove, {
          passive: true,
        });
        root.addEventListener('pointerleave', handlePointerLeave);

        return () => {
          root.removeEventListener('pointermove', handlePointerMove);
          root.removeEventListener('pointerleave', handlePointerLeave);
          if (activeCard) {
            resetCard(activeCard);
            activeCard = null;
          }
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef}>{children}</div>;
}
