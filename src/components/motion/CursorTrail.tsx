'use client';

import * as React from 'react';

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

const TRAIL_LIFETIME_MS = 320;
const MAX_TRAIL_POINTS = 24;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"]';

export function CursorTrail() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const fineQuery = window.matchMedia('(pointer: fine)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isEnabled = () => fineQuery.matches && !reducedQuery.matches;

    let ctx: CanvasRenderingContext2D | null = null;
    const ensureContext = () => {
      if (ctx) {
        return ctx;
      }
      if (!isEnabled()) {
        return null;
      }
      try {
        ctx = canvas.getContext('2d');
      } catch {
        ctx = null;
      }
      return ctx;
    };

    const points: TrailPoint[] = [];
    let rafId = 0;
    let running = false;
    let pointerInside = false;
    let isInteractive = false;
    let targetX = -100;
    let targetY = -100;
    let orbX = -100;
    let orbY = -100;
    let orbAlpha = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const resize = () => {
      const activeCtx = ensureContext();
      if (!activeCtx) {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      activeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      running = false;
      ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    const draw = (now: number) => {
      const activeCtx = ensureContext();
      if (!activeCtx || !isEnabled()) {
        stopLoop();
        return;
      }
      ctx = activeCtx;

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Prune expired points from the tail
      while (points.length > 0 && now - points[0].time > TRAIL_LIFETIME_MS) {
        points.shift();
      }

      // Smoothly ease orb toward pointer
      orbX += (targetX - orbX) * 0.24;
      orbY += (targetY - orbY) * 0.24;
      const targetAlpha = pointerInside ? 1 : 0;
      orbAlpha += (targetAlpha - orbAlpha) * 0.16;

      // 1. Sleek tapering luminous comet ribbon
      if (points.length >= 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < points.length; i += 1) {
          const prev = points[i - 1];
          const curr = points[i];
          const ageRatio = 1 - (now - curr.time) / TRAIL_LIFETIME_MS;
          const posRatio = i / (points.length - 1);
          const alpha = Math.max(0, ageRatio * posRatio);
          if (alpha <= 0.01) {
            continue;
          }

          const midX = (prev.x + curr.x) * 0.5;
          const midY = (prev.y + curr.y) * 0.5;

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
          ctx.lineTo(curr.x, curr.y);

          ctx.strokeStyle = isDark
            ? `rgba(96, 165, 250, ${(alpha * 0.42).toFixed(3)})`
            : `rgba(29, 78, 216, ${(alpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = Math.max(
            0.75,
            posRatio * (isInteractive ? 5.2 : 3.8),
          );
          ctx.stroke();

          // Inner specular filament along the brightest half of the comet
          if (posRatio > 0.45) {
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.strokeStyle = isDark
              ? `rgba(224, 242, 254, ${(alpha * 0.34).toFixed(3)})`
              : `rgba(255, 255, 255, ${(alpha * 0.46).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.5, posRatio * 1.4);
            ctx.stroke();
          }
        }
      }

      // 2. Soft refractive glass orb around the live pointer
      if (orbAlpha > 0.015) {
        const radius = isInteractive ? 26 : 19;
        const glow = ctx.createRadialGradient(
          orbX,
          orbY,
          1,
          orbX,
          orbY,
          radius,
        );

        if (isDark) {
          glow.addColorStop(
            0,
            `rgba(191, 219, 254, ${(0.22 * orbAlpha).toFixed(3)})`,
          );
          glow.addColorStop(
            0.45,
            `rgba(96, 165, 250, ${(0.14 * orbAlpha).toFixed(3)})`,
          );
          glow.addColorStop(1, 'rgba(96, 165, 250, 0)');
        } else {
          glow.addColorStop(
            0,
            `rgba(255, 255, 255, ${(0.42 * orbAlpha).toFixed(3)})`,
          );
          glow.addColorStop(
            0.45,
            `rgba(29, 78, 216, ${(0.12 * orbAlpha).toFixed(3)})`,
          );
          glow.addColorStop(1, 'rgba(29, 78, 216, 0)');
        }

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(orbX, orbY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle refractive rim ring that expands slightly on interactive targets
        const ringRadius = isInteractive ? 12 : 7;
        ctx.beginPath();
        ctx.arc(orbX, orbY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(147, 197, 253, ${((isInteractive ? 0.48 : 0.28) * orbAlpha).toFixed(3)})`
          : `rgba(29, 78, 216, ${((isInteractive ? 0.36 : 0.22) * orbAlpha).toFixed(3)})`;
        ctx.lineWidth = isInteractive ? 1.25 : 1;
        ctx.stroke();
      }

      // Auto-sleep once pointer has left and trail fully decayed, or orb settled
      const dist = Math.hypot(targetX - orbX, targetY - orbY);
      const shouldContinue =
        points.length > 0 ||
        (pointerInside && (dist > 0.35 || orbAlpha < 0.98)) ||
        (!pointerInside && orbAlpha > 0.015);

      if (shouldContinue) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        running = false;
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!running && isEnabled()) {
        running = true;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !isEnabled()) {
        return;
      }

      const now = performance.now();
      targetX = event.clientX;
      targetY = event.clientY;
      if (!pointerInside) {
        orbX = targetX;
        orbY = targetY;
      }
      pointerInside = true;

      const target = event.target as HTMLElement | null;
      isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));

      const last = points[points.length - 1];
      if (!last || Math.hypot(targetX - last.x, targetY - last.y) >= 2.5) {
        points.push({ x: targetX, y: targetY, time: now });
        if (points.length > MAX_TRAIL_POINTS) {
          points.shift();
        }
      }

      ensureLoop();
    };

    const handlePointerLeave = () => {
      pointerInside = false;
      isInteractive = false;
      ensureLoop();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        points.length = 0;
        pointerInside = false;
        stopLoop();
      }
    };

    const handleMediaChange = () => {
      if (!isEnabled()) {
        points.length = 0;
        pointerInside = false;
        stopLoop();
      } else {
        resize();
      }
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    fineQuery.addEventListener('change', handleMediaChange);
    reducedQuery.addEventListener('change', handleMediaChange);

    return () => {
      stopLoop();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      fineQuery.removeEventListener('change', handleMediaChange);
      reducedQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="cursor-trail-canvas"
      className="pointer-events-none fixed inset-0 z-[60] motion-reduce:hidden"
    />
  );
}
