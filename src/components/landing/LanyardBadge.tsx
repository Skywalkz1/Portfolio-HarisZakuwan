'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { RotateCw } from 'lucide-react';
import { GlitchText } from '@/components/motion/TextEffects';
import { MediaFrame } from '@/components/shared/MediaFrame';
import type { ProfileData } from '@/types/portfolio';

gsap.registerPlugin(useGSAP);

const STAGE_WIDTH = 296;
const ANCHOR_X = STAGE_WIDTH / 2;
const ANCHOR_Y = 4;
const REST_Y = 148;
const REST_LENGTH = REST_Y - ANCHOR_Y;
const MAX_PULL_X = 96;
const MAX_PULL_Y = 118;
const BASE_RIBBON_WIDTH = 32;
const LANYARD_STRAP_COPY =
  'HARIS ZAKUWAN · USM SWE      ·      HARIS ZAKUWAN · USM SWE      ·      HARIS ZAKUWAN · USM SWE';

function softClamp(value: number, limit: number): number {
  const abs = Math.abs(value);
  if (abs <= limit * 0.5) {
    return value;
  }
  const excess = abs - limit * 0.5;
  const damped = limit * 0.5 + (limit * 0.5 * excess) / (excess + limit * 0.5);
  return Math.sign(value) * damped;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getChordNormal(
  ax: number,
  ay: number,
  bx: number,
  by: number,
): { nx: number; ny: number } {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.max(1, Math.hypot(dx, dy));
  return { nx: -dy / len, ny: dx / len };
}

function buildOffsetCurve(
  ax: number,
  ay: number,
  cx: number,
  cy: number,
  bx: number,
  by: number,
  offset: number,
): string {
  const { nx, ny } = getChordNormal(ax, ay, bx, by);
  return `M ${(ax + nx * offset).toFixed(1)} ${(ay + ny * offset).toFixed(1)} Q ${(cx + nx * offset).toFixed(1)} ${(cy + ny * offset).toFixed(1)} ${(bx + nx * offset).toFixed(1)} ${(by + ny * offset).toFixed(1)}`;
}

function buildRibbonPolygon(
  ax: number,
  ay: number,
  cx: number,
  cy: number,
  bx: number,
  by: number,
  halfWidth: number,
): string {
  const { nx, ny } = getChordNormal(ax, ay, bx, by);
  const lx0 = (ax - nx * halfWidth).toFixed(1);
  const ly0 = (ay - ny * halfWidth).toFixed(1);
  const lcx = (cx - nx * halfWidth).toFixed(1);
  const lcy = (cy - ny * halfWidth).toFixed(1);
  const lx1 = (bx - nx * halfWidth).toFixed(1);
  const ly1 = (by - ny * halfWidth).toFixed(1);

  const rx1 = (bx + nx * halfWidth).toFixed(1);
  const ry1 = (by + ny * halfWidth).toFixed(1);
  const rcx = (cx + nx * halfWidth).toFixed(1);
  const rcy = (cy + ny * halfWidth).toFixed(1);
  const rx0 = (ax + nx * halfWidth).toFixed(1);
  const ry0 = (ay + ny * halfWidth).toFixed(1);

  return `M ${lx0} ${ly0} Q ${lcx} ${lcy} ${lx1} ${ly1} L ${rx1} ${ry1} Q ${rcx} ${rcy} ${rx0} ${ry0} Z`;
}

export function LanyardBadge({ profile }: { profile: ProfileData }) {
  const rawId = React.useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const ribbonGradId = `lanyard-ribbon-grad-${uid}`;
  const weavePatternId = `lanyard-weave-${uid}`;
  const metalGradId = `lanyard-metal-${uid}`;
  const textPathId = `lanyard-text-path-${uid}`;
  const textClipId = `lanyard-text-clip-${uid}`;

  const containerRef = React.useRef<HTMLDivElement>(null);
  const cardPivotRef = React.useRef<HTMLDivElement>(null);
  const cardTiltRef = React.useRef<HTMLDivElement>(null);
  const cardFlipRef = React.useRef<HTMLDivElement>(null);

  const ribbonBaseRef = React.useRef<SVGPathElement>(null);
  const ribbonWeaveRef = React.useRef<SVGPathElement>(null);
  const ribbonClipPathRef = React.useRef<SVGPathElement>(null);
  const ribbonBorderLeftRef = React.useRef<SVGPathElement>(null);
  const ribbonBorderRightRef = React.useRef<SVGPathElement>(null);
  const stripeLeftRef = React.useRef<SVGPathElement>(null);
  const stripeRightRef = React.useRef<SVGPathElement>(null);
  const stripeInnerLeftRef = React.useRef<SVGPathElement>(null);
  const stripeInnerRightRef = React.useRef<SVGPathElement>(null);
  const textCurveRef = React.useRef<SVGPathElement>(null);
  const claspGroupRef = React.useRef<SVGGElement>(null);
  const sheenFrontRef = React.useRef<HTMLSpanElement>(null);
  const sheenBackRef = React.useRef<HTMLSpanElement>(null);

  const [isFlipped, setIsFlipped] = React.useState(false);
  const [isDraggingState, setIsDraggingState] = React.useState(false);
  const hasInteractedFlipRef = React.useRef(false);
  const prefersReducedMotionRef = React.useRef(false);

  const physicsRef = React.useRef({
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    angVel: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    baseDx: 0,
    baseDy: 0,
    movedDist: 0,
    lastMoveX: 0,
    lastMoveY: 0,
    rafId: 0,
    running: false,
  });

  const renderPhysicsFrame = React.useCallback(() => {
    const p = physicsRef.current;
    const claspX = ANCHOR_X + p.dx;
    const claspY = REST_Y + p.dy;

    const deltaX = claspX - ANCHOR_X;
    const deltaY = claspY - ANCHOR_Y;
    const length = Math.hypot(deltaX, deltaY);
    const stretch = Math.max(0, (length - REST_LENGTH) / 100);

    const ctrlX = ANCHOR_X + deltaX * 0.36 - p.vx * 1.15;
    const ctrlY = ANCHOR_Y + deltaY * 0.54;

    // Slight elastic narrowing when stretched while remaining a flat wide ribbon
    const ribbonWidth = Math.max(26, BASE_RIBBON_WIDTH - stretch * 3.5);
    const halfWidth = ribbonWidth * 0.5;
    const edgeOffset = ribbonWidth * 0.48;
    const outerStripeOffset = ribbonWidth * 0.36;
    const innerStripeOffset = ribbonWidth * 0.26;

    const ribbonPolyD = buildRibbonPolygon(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      halfWidth,
    );

    // Clip typography strictly inside the ribbon region above the metal crimp clamp
    const safeTopT = 6 / Math.max(24, deltaY);
    const safeBotT = Math.max(0.25, (deltaY - 15) / Math.max(24, deltaY));
    const textStartX = ANCHOR_X + deltaX * safeTopT;
    const textStartY = ANCHOR_Y + deltaY * safeTopT;
    const textEndX = ANCHOR_X + deltaX * safeBotT;
    const textEndY = ANCHOR_Y + deltaY * safeBotT;

    const textClipD = buildRibbonPolygon(
      textStartX,
      textStartY,
      ctrlX,
      ctrlY,
      textEndX,
      textEndY,
      ribbonWidth * 0.24,
    );
    const textPathD = `M ${textStartX.toFixed(1)} ${textStartY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${textEndX.toFixed(1)} ${textEndY.toFixed(1)}`;

    const leftBorderD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      -edgeOffset,
    );
    const rightBorderD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      edgeOffset,
    );
    const leftStripeD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      -outerStripeOffset,
    );
    const rightStripeD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      outerStripeOffset,
    );
    const leftInnerD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      -innerStripeOffset,
    );
    const rightInnerD = buildOffsetCurve(
      ANCHOR_X,
      ANCHOR_Y,
      ctrlX,
      ctrlY,
      claspX,
      claspY,
      innerStripeOffset,
    );

    ribbonBaseRef.current?.setAttribute('d', ribbonPolyD);
    ribbonWeaveRef.current?.setAttribute('d', ribbonPolyD);
    ribbonClipPathRef.current?.setAttribute('d', textClipD);
    ribbonBorderLeftRef.current?.setAttribute('d', leftBorderD);
    ribbonBorderRightRef.current?.setAttribute('d', rightBorderD);
    stripeLeftRef.current?.setAttribute('d', leftStripeD);
    stripeRightRef.current?.setAttribute('d', rightStripeD);
    stripeInnerLeftRef.current?.setAttribute('d', leftInnerD);
    stripeInnerRightRef.current?.setAttribute('d', rightInnerD);
    textCurveRef.current?.setAttribute('d', textPathD);

    if (claspGroupRef.current) {
      claspGroupRef.current.setAttribute(
        'transform',
        `translate(${claspX.toFixed(1)}, ${claspY.toFixed(1)}) rotate(${(p.angle * 0.58).toFixed(2)})`,
      );
    }

    if (cardPivotRef.current) {
      const bankY = clamp(p.vx * 1.15, -16, 16);
      const bankX = clamp(-p.vy * 0.7, -10, 10);
      cardPivotRef.current.style.transform = `translate3d(${p.dx.toFixed(2)}px, ${p.dy.toFixed(2)}px, 0) rotate(${p.angle.toFixed(2)}deg) rotateY(${bankY.toFixed(2)}deg) rotateX(${bankX.toFixed(2)}deg)`;
    }
  }, []);

  const startLoop = React.useCallback(() => {
    const p = physicsRef.current;
    if (prefersReducedMotionRef.current) {
      p.dx = 0;
      p.dy = 0;
      p.vx = 0;
      p.vy = 0;
      p.angle = 0;
      p.angVel = 0;
      p.running = false;
      renderPhysicsFrame();
      return;
    }
    if (p.running) {
      return;
    }

    const step = () => {
      if (!p.isDragging) {
        const stiffnessX = 0.085;
        const stiffnessY = 0.115;
        const damping = 0.86;

        const ax = -p.dx * stiffnessX;
        const ay = -p.dy * stiffnessY;

        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;
        p.dx += p.vx;
        p.dy += p.vy;
      }

      const targetAngle = clamp(-p.dx * 0.2 - p.vx * 0.65, -24, 24);
      p.angVel = (p.angVel + (targetAngle - p.angle) * 0.16) * 0.82;
      p.angle += p.angVel;

      renderPhysicsFrame();

      const settled =
        !p.isDragging &&
        Math.abs(p.dx) < 0.05 &&
        Math.abs(p.dy) < 0.05 &&
        Math.abs(p.vx) < 0.05 &&
        Math.abs(p.vy) < 0.05 &&
        Math.abs(p.angle) < 0.05 &&
        Math.abs(p.angVel) < 0.05;

      if (settled) {
        p.dx = 0;
        p.dy = 0;
        p.vx = 0;
        p.vy = 0;
        p.angle = 0;
        p.angVel = 0;
        p.running = false;
        renderPhysicsFrame();
        return;
      }

      p.rafId = window.requestAnimationFrame(step);
    };

    p.running = true;
    p.rafId = window.requestAnimationFrame(step);
  }, [renderPhysicsFrame]);

  React.useEffect(() => {
    const p = physicsRef.current;
    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const syncMotion = () => {
      prefersReducedMotionRef.current = mq?.matches ?? false;
      if (prefersReducedMotionRef.current && p.rafId) {
        window.cancelAnimationFrame(p.rafId);
        p.running = false;
        p.dx = 0;
        p.dy = 0;
        p.angle = 0;
        renderPhysicsFrame();
      }
    };

    syncMotion();
    mq?.addEventListener('change', syncMotion);

    if (!prefersReducedMotionRef.current) {
      p.dx = -11;
      p.dy = 8;
      p.vx = 1.5;
      startLoop();
    } else {
      renderPhysicsFrame();
    }

    return () => {
      mq?.removeEventListener('change', syncMotion);
      if (p.rafId) {
        window.cancelAnimationFrame(p.rafId);
      }
      p.running = false;
    };
  }, [renderPhysicsFrame, startLoop]);

  useGSAP(
    () => {
      if (!cardFlipRef.current) {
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
          const targetY = isFlipped ? 180 : 0;

          if (!hasInteractedFlipRef.current || reduceMotion) {
            gsap.set(cardFlipRef.current, { rotationY: targetY });
            return;
          }

          gsap.to(cardFlipRef.current, {
            rotationY: targetY,
            duration: 0.68,
            ease: 'power3.inOut',
          });

          const activeSheen = isFlipped
            ? sheenBackRef.current
            : sheenFrontRef.current;
          if (activeSheen) {
            gsap.fromTo(
              activeSheen,
              { xPercent: -130, autoAlpha: 0.92 },
              {
                xPercent: 140,
                autoAlpha: 0,
                duration: 0.68,
                delay: 0.16,
                ease: 'power2.out',
              },
            );
          }
        },
      );

      return () => mm.revert();
    },
    { dependencies: [isFlipped], scope: containerRef },
  );

  function triggerFlip() {
    hasInteractedFlipRef.current = true;
    setIsFlipped((prev) => !prev);
  }

  function handleCardHoverMove(event: React.PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType === 'touch' ||
      physicsRef.current.isDragging ||
      prefersReducedMotionRef.current ||
      !cardTiltRef.current
    ) {
      return;
    }

    const rect = cardTiltRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 14;
    const rotX = (0.5 - py) * 11;

    cardTiltRef.current.style.setProperty(
      '--card-glare-x',
      `${(px * 100).toFixed(1)}%`,
    );
    cardTiltRef.current.style.setProperty(
      '--card-glare-y',
      `${(py * 100).toFixed(1)}%`,
    );
    cardTiltRef.current.style.setProperty('--card-holo-opacity', '0.78');

    gsap.to(cardTiltRef.current, {
      rotateX: rotX,
      rotateY: rotY,
      duration: 0.28,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }

  function resetCardHoverTilt() {
    if (!cardTiltRef.current) {
      return;
    }
    cardTiltRef.current.style.setProperty('--card-holo-opacity', '0.28');
    gsap.to(cardTiltRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.42,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }
    resetCardHoverTilt();
    const p = physicsRef.current;
    p.isDragging = true;
    p.startX = event.clientX;
    p.startY = event.clientY;
    p.baseDx = p.dx;
    p.baseDy = p.dy;
    p.movedDist = 0;
    p.lastMoveX = event.clientX;
    p.lastMoveY = event.clientY;
    setIsDraggingState(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    startLoop();
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const p = physicsRef.current;
    if (!p.isDragging) {
      handleCardHoverMove(event);
      return;
    }
    if (prefersReducedMotionRef.current) {
      return;
    }

    const rawDx = p.baseDx + (event.clientX - p.startX);
    const rawDy = p.baseDy + (event.clientY - p.startY);
    p.movedDist = Math.max(
      p.movedDist,
      Math.hypot(event.clientX - p.startX, event.clientY - p.startY),
    );

    const stepVx = event.clientX - p.lastMoveX;
    const stepVy = event.clientY - p.lastMoveY;
    p.lastMoveX = event.clientX;
    p.lastMoveY = event.clientY;

    p.dx = softClamp(rawDx, MAX_PULL_X);
    p.dy = softClamp(Math.max(-24, rawDy), MAX_PULL_Y);
    p.vx = clamp(stepVx * 0.55, -18, 18);
    p.vy = clamp(stepVy * 0.55, -18, 18);
  }

  function releaseDrag(shouldConsiderTap: boolean) {
    const p = physicsRef.current;
    if (!p.isDragging) {
      return;
    }
    const wasTap = shouldConsiderTap && p.movedDist < 6;
    p.isDragging = false;
    setIsDraggingState(false);

    if (wasTap) {
      triggerFlip();
    }
    startLoop();
  }

  const frontAlt = `${profile.name} front badge photo`;
  const backAlt = `${profile.name} back badge image`;

  const restMidY = (ANCHOR_Y + REST_Y) / 2;
  const restRibbonPolyD = buildRibbonPolygon(
    ANCHOR_X,
    ANCHOR_Y,
    ANCHOR_X,
    restMidY,
    ANCHOR_X,
    REST_Y,
    BASE_RIBBON_WIDTH * 0.5,
  );
  const restTextClipD = buildRibbonPolygon(
    ANCHOR_X,
    ANCHOR_Y + 6,
    ANCHOR_X,
    restMidY,
    ANCHOR_X,
    REST_Y - 15,
    BASE_RIBBON_WIDTH * 0.24,
  );
  const restTextD = `M ${ANCHOR_X} ${ANCHOR_Y + 6} Q ${ANCHOR_X} ${restMidY} ${ANCHOR_X} ${REST_Y - 15}`;

  return (
    <div
      ref={containerRef}
      data-cursor="interactive"
      className="relative mx-auto flex w-full max-w-[296px] flex-col items-center select-none"
    >
      {/* Top Lanyard Collar Mount */}
      <div
        aria-hidden="true"
        className="glass-control z-10 flex h-6 w-20 items-center justify-center gap-1.5 rounded-full border px-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ink-muted/60" />
        <span className="h-1.5 w-7 rounded-full bg-accent-fill/85" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-muted/60" />
      </div>

      {/* Interactive Physics Stage */}
      <div className="relative flex w-full justify-center pt-[138px]">
        {/* Wide Flat Woven Striped Lanyard Ribbon + Metallic Swivel Clasp */}
        <svg
          role="img"
          aria-label="Striped woven lanyard strap printed with HARIS ZAKUWAN · USM SWE"
          viewBox={`0 0 ${STAGE_WIDTH} 276`}
          className="pointer-events-none absolute top-0 left-1/2 z-0 h-[276px] w-[296px] -translate-x-1/2 overflow-visible"
        >
          <defs>
            {/* Satin/nylon ribbon lighting gradient across the filled ribbon width */}
            <linearGradient id={ribbonGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f2361" />
              <stop offset="22%" stopColor="#1d4ed8" />
              <stop offset="50%" stopColor="#1e3a8a" />
              <stop offset="78%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0c1b4d" />
            </linearGradient>

            {/* Diagonal woven twill fabric micro-texture */}
            <pattern
              id={weavePatternId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="rgba(255,255,255,0.13)"
                strokeWidth="1"
              />
              <line
                x1="3"
                y1="0"
                x2="3"
                y2="6"
                stroke="rgba(12,12,14,0.18)"
                strokeWidth="1"
              />
            </pattern>

            {/* Brushed steel metallic hardware gradient */}
            <linearGradient
              id={metalGradId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#e4e4e7" />
              <stop offset="35%" stopColor="#a1a1aa" />
              <stop offset="65%" stopColor="#f4f4f5" />
              <stop offset="100%" stopColor="#52525b" />
            </linearGradient>

            {/* Live centerline curve carrying printed ribbon typography */}
            <path ref={textCurveRef} id={textPathId} d={restTextD} />

            {/* Live clip region keeping printed lettering clear of the metal crimp */}
            <clipPath id={textClipId}>
              <path ref={ribbonClipPathRef} d={restTextClipD} />
            </clipPath>
          </defs>

          {/* Back loop fold behind top mount for true two-sided neck strap depth */}
          <path
            d={`M ${ANCHOR_X - 19} 0 L ${ANCHOR_X - 10} 28 L ${ANCHOR_X + 10} 28 L ${ANCHOR_X + 19} 0 Z`}
            fill="#0c1b4d"
            opacity="0.72"
          />

          {/* Wide Flat Woven Ribbon Filled Polygon (always non-zero bbox at every angle) */}
          <path
            ref={ribbonBaseRef}
            data-lanyard-ribbon="true"
            data-ribbon-width={String(BASE_RIBBON_WIDTH)}
            d={restRibbonPolyD}
            fill={`url(#${ribbonGradId})`}
          />

          {/* Woven Twill Fabric Sheen Overlay */}
          <path
            ref={ribbonWeaveRef}
            d={restRibbonPolyD}
            fill={`url(#${weavePatternId})`}
          />

          {/* Crisp Outer Fabric Selvedge Edges */}
          <path
            ref={ribbonBorderLeftRef}
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              -BASE_RIBBON_WIDTH * 0.48,
            )}
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
          <path
            ref={ribbonBorderRightRef}
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              BASE_RIBBON_WIDTH * 0.48,
            )}
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />

          {/* Dual Accent Edge Stripes (Left & Right Cobalt/Ice Stripes) */}
          <path
            ref={stripeLeftRef}
            data-lanyard-stripe="left"
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              -BASE_RIBBON_WIDTH * 0.36,
            )}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2.4"
            strokeLinecap="butt"
          />
          <path
            ref={stripeRightRef}
            data-lanyard-stripe="right"
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              BASE_RIBBON_WIDTH * 0.36,
            )}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2.4"
            strokeLinecap="butt"
          />

          {/* Secondary Hairline Emerald Contrast Pin-Stripes */}
          <path
            ref={stripeInnerLeftRef}
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              -BASE_RIBBON_WIDTH * 0.26,
            )}
            fill="none"
            stroke="rgba(74, 222, 128, 0.85)"
            strokeWidth="1"
            strokeLinecap="butt"
          />
          <path
            ref={stripeInnerRightRef}
            d={buildOffsetCurve(
              ANCHOR_X,
              ANCHOR_Y,
              ANCHOR_X,
              restMidY,
              ANCHOR_X,
              REST_Y,
              BASE_RIBBON_WIDTH * 0.26,
            )}
            fill="none"
            stroke="rgba(74, 222, 128, 0.85)"
            strokeWidth="1"
            strokeLinecap="butt"
          />

          {/* Printed Repeating Name Typography Clipped Cleanly Inside the Strap */}
          <g clipPath={`url(#${textClipId})`}>
            <text
              fill="#f8fafc"
              fontSize="5.9"
              fontWeight="700"
              letterSpacing="0.8"
              dominantBaseline="central"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <textPath
                href={`#${textPathId}`}
                startOffset="50%"
                textAnchor="middle"
              >
                {LANYARD_STRAP_COPY}
              </textPath>
            </text>
          </g>

          {/* Realistic Brushed Metallic Crimp Clamp + Swivel Ring + J-Hook Clasp */}
          <g
            ref={claspGroupRef}
            transform={`translate(${ANCHOR_X}, ${REST_Y})`}
          >
            {/* Wide Metal Ribbon Crimp Clamp */}
            <rect
              x="-18"
              y="-11"
              width="36"
              height="11"
              rx="2.5"
              fill={`url(#${metalGradId})`}
              stroke="#3f3f46"
              strokeWidth="1"
            />
            <line
              x1="-15"
              y1="-7.5"
              x2="15"
              y2="-7.5"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="0.9"
            />
            <circle cx="-11" cy="-4.5" r="1.4" fill="#3f3f46" />
            <circle cx="11" cy="-4.5" r="1.4" fill="#3f3f46" />

            {/* Swivel Barrel + D-Ring Link */}
            <rect
              x="-6"
              y="0"
              width="12"
              height="5"
              rx="2"
              fill={`url(#${metalGradId})`}
              stroke="#3f3f46"
              strokeWidth="1"
            />
            <ellipse
              cx="0"
              cy="9"
              rx="6.5"
              ry="4.2"
              fill="none"
              stroke={`url(#${metalGradId})`}
              strokeWidth="2.4"
            />

            {/* Trigger J-Hook Clasp Clipping into Card Slot */}
            <path
              d="M -3.5 11.5 L -3.5 19.5 C -3.5 23.5 3.5 23.5 3.5 19.5 L 3.5 14"
              fill="none"
              stroke={`url(#${metalGradId})`}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="0" cy="14" r="1.8" fill="#52525b" />
          </g>
        </svg>

        {/* Draggable Card Pivot with 3D Perspective */}
        <div
          ref={cardPivotRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => releaseDrag(true)}
          onPointerCancel={() => releaseDrag(false)}
          onLostPointerCapture={() => releaseDrag(false)}
          onPointerLeave={resetCardHoverTilt}
          style={{
            transformOrigin: '50% 0%',
            touchAction: 'none',
            perspective: '1200px',
            transformStyle: 'preserve-3d',
          }}
          className={
            isDraggingState
              ? 'relative z-10 mt-3 cursor-grabbing'
              : 'relative z-10 mt-3 cursor-grab'
          }
        >
          {/* Pointer-reactive 3D hover tilt container */}
          <div
            ref={cardTiltRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative"
          >
            {/* 3D Two-Sided Glassmorphic Card Holder with Physical Edge Depth */}
            <div
              ref={cardFlipRef}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-[332px] w-[236px]"
            >
              {/* Physical 3D Extruded Glass Rim Thickness Layers */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-1.5px)' }}
                className="pointer-events-none absolute inset-0 rounded-xl border border-accent-ink/35 bg-surface/65"
              />
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(1.5px)' }}
                className="pointer-events-none absolute inset-0 rounded-xl border border-white/35"
              />

              {/* FRONT FACE */}
              <div
                aria-hidden={isFlipped}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translateZ(2.5px) rotateY(0deg)',
                }}
                className={`glass-mirror glass-elevated absolute inset-0 flex flex-col justify-between rounded-xl border p-3.5 ${
                  isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <span className="lanyard-holo-layer" aria-hidden="true" />
                <span
                  ref={sheenFrontRef}
                  className="glass-sheen-layer"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Reinforced Metallic-Rimmed Card Holder Slot Punch */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-3 flex h-3 w-12 items-center justify-center rounded-full border border-ink-muted/35 bg-canvas/85 shadow-inner"
                  >
                    <span className="h-1 w-7 rounded-full bg-border" />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <GlitchText
                      text="USM · SWE"
                      className="font-mono text-sm font-semibold text-ink-muted"
                    />
                    <span className="inline-flex items-center gap-1.5 rounded bg-verified-surface px-2 py-0.5 font-mono text-sm text-verified-ink">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-verified"
                        aria-hidden="true"
                      />
                      FRONT
                    </span>
                  </div>

                  {/* Front Portrait Slot */}
                  <MediaFrame
                    src={profile.avatarPath}
                    alt={frontAlt}
                    aspect="cert"
                    fallbackIcon="user"
                    fallbackTitle="Front Image Slot"
                    fallbackSubtitle="avatarPath"
                    priority
                    className="mt-3 border-dashed border-ink-muted/35"
                  />
                </div>

                <div className="relative z-10 border-t border-border/80 pt-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base leading-[1.2] font-semibold text-ink">
                      Haris Zakuwan
                    </p>
                    {/* Optical Security Pass Emblem */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 text-accent-ink/75"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="mt-1 font-mono text-sm text-ink-muted">
                    Drag to stretch · Tap to flip
                  </p>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                aria-hidden={!isFlipped}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translateZ(-2.5px) rotateY(180deg)',
                }}
                className={`glass-mirror glass-elevated absolute inset-0 flex flex-col justify-between rounded-xl border p-3.5 ${
                  !isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <span className="lanyard-holo-layer" aria-hidden="true" />
                <span
                  ref={sheenBackRef}
                  className="glass-sheen-layer"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Reinforced Slot Punch */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-3 flex h-3 w-12 items-center justify-center rounded-full border border-ink-muted/35 bg-canvas/85 shadow-inner"
                  >
                    <span className="h-1 w-7 rounded-full bg-border" />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <GlitchText
                      text="PASS · 2027"
                      className="font-mono text-sm font-semibold text-ink-muted"
                    />
                    <span className="glass-pill rounded border px-2 py-0.5 font-mono text-sm text-ink-muted">
                      BACK
                    </span>
                  </div>

                  {/* Back Secondary Image Slot */}
                  <MediaFrame
                    src={profile.badgeBackImagePath}
                    alt={backAlt}
                    aspect="cert"
                    fallbackIcon="award"
                    fallbackTitle="Back Image Slot"
                    fallbackSubtitle="badgeBackImagePath"
                    className="mt-3 border-dashed border-ink-muted/35"
                  />
                </div>

                <div className="relative z-10 border-t border-border/80 pt-2.5">
                  <p className="text-sm font-semibold text-ink">
                    Dev · QA &amp; Testing · UI/UX
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="font-mono text-sm text-ink-muted tabular-nums">
                      {profile.availability}
                    </p>
                    {/* Minimalist Optical Pass Barcode Graphic */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 14"
                      className="h-3.5 w-9 shrink-0 text-ink-muted/65"
                    >
                      <rect
                        x="0"
                        y="1"
                        width="2"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="4"
                        y="1"
                        width="1"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="7"
                        y="1"
                        width="3"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="12"
                        y="1"
                        width="1.5"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="15"
                        y="1"
                        width="2"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="19"
                        y="1"
                        width="1"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="22"
                        y="1"
                        width="3"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="27"
                        y="1"
                        width="1.5"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="30"
                        y="1"
                        width="2"
                        height="12"
                        fill="currentColor"
                      />
                      <rect
                        x="34"
                        y="1"
                        width="2"
                        height="12"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Keyboard & Explicit Flip Control */}
      <button
        type="button"
        onClick={triggerFlip}
        aria-pressed={isFlipped}
        className="glass-control mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
      >
        <RotateCw
          className="h-4 w-4 text-accent-ink"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>{isFlipped ? 'Show front side' : 'Flip card to back'}</span>
      </button>
    </div>
  );
}
