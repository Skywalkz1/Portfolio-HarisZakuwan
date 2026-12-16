'use client';

import * as React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { RotateCw } from 'lucide-react';
import { MediaFrame } from '@/components/shared/MediaFrame';
import type { ProfileData } from '@/types/portfolio';

gsap.registerPlugin(useGSAP);

const STAGE_WIDTH = 280;
const ANCHOR_X = STAGE_WIDTH / 2;
const ANCHOR_Y = 12;
const REST_Y = 76;
const REST_LENGTH = REST_Y - ANCHOR_Y;
const MAX_PULL_X = 92;
const MAX_PULL_Y = 112;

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

export function LanyardBadge({ profile }: { profile: ProfileData }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const cardPivotRef = React.useRef<HTMLDivElement>(null);
  const cardFlipRef = React.useRef<HTMLDivElement>(null);
  const strapPathRef = React.useRef<SVGPathElement>(null);
  const strapStitchRef = React.useRef<SVGPathElement>(null);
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
    const stretch = Math.max(0, (length - REST_LENGTH) / 72);

    const ctrlX = ANCHOR_X + deltaX * 0.36 - p.vx * 1.1;
    const ctrlY = ANCHOR_Y + deltaY * 0.54;
    const pathD = `M ${ANCHOR_X} ${ANCHOR_Y} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${claspX.toFixed(1)} ${claspY.toFixed(1)}`;
    const strapWidth = Math.max(5.5, 11 - stretch * 3.8).toFixed(2);

    if (strapPathRef.current) {
      strapPathRef.current.setAttribute('d', pathD);
      strapPathRef.current.setAttribute('stroke-width', strapWidth);
    }
    if (strapStitchRef.current) {
      strapStitchRef.current.setAttribute('d', pathD);
    }
    if (claspGroupRef.current) {
      claspGroupRef.current.setAttribute(
        'transform',
        `translate(${claspX.toFixed(1)}, ${claspY.toFixed(1)}) rotate(${(p.angle * 0.55).toFixed(2)})`,
      );
    }
    if (cardPivotRef.current) {
      cardPivotRef.current.style.transform = `translate3d(${p.dx.toFixed(2)}px, ${p.dy.toFixed(2)}px, 0) rotate(${p.angle.toFixed(2)}deg)`;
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

    // Subtle initial physical settle on mount
    if (!prefersReducedMotionRef.current) {
      p.dx = -10;
      p.dy = 8;
      p.vx = 1.4;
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
            duration: 0.62,
            ease: 'power3.inOut',
          });

          const activeSheen = isFlipped
            ? sheenBackRef.current
            : sheenFrontRef.current;
          if (activeSheen) {
            gsap.fromTo(
              activeSheen,
              { xPercent: -130, autoAlpha: 0.9 },
              {
                xPercent: 140,
                autoAlpha: 0,
                duration: 0.65,
                delay: 0.14,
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

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }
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
    if (!p.isDragging || prefersReducedMotionRef.current) {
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

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex w-full max-w-[280px] flex-col items-center select-none"
    >
      {/* Top Lanyard Anchor Hardware */}
      <div
        aria-hidden="true"
        className="glass-control z-10 flex h-5 w-16 items-center justify-center rounded-full border"
      >
        <span className="h-2 w-2 rounded-full bg-accent-fill" />
      </div>

      {/* Interactive Physics Stage */}
      <div className="relative flex w-full justify-center pt-[64px]">
        {/* Dynamic Elastic Lanyard SVG Strap */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${STAGE_WIDTH} 220`}
          className="pointer-events-none absolute top-0 left-1/2 z-0 h-[220px] w-[280px] -translate-x-1/2 overflow-visible"
        >
          <path
            ref={strapPathRef}
            d={`M ${ANCHOR_X} ${ANCHOR_Y} Q ${ANCHOR_X} ${(ANCHOR_Y + REST_Y) / 2} ${ANCHOR_X} ${REST_Y}`}
            fill="none"
            stroke="var(--accent-fill)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            ref={strapStitchRef}
            d={`M ${ANCHOR_X} ${ANCHOR_Y} Q ${ANCHOR_X} ${(ANCHOR_Y + REST_Y) / 2} ${ANCHOR_X} ${REST_Y}`}
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <g
            ref={claspGroupRef}
            transform={`translate(${ANCHOR_X}, ${REST_Y})`}
          >
            <circle
              cx="0"
              cy="0"
              r="5.5"
              fill="var(--surface)"
              stroke="var(--ink-muted)"
              strokeWidth="1.75"
            />
            <rect
              x="-7"
              y="3"
              width="14"
              height="10"
              rx="2.5"
              fill="var(--surface-muted)"
              stroke="var(--ink-muted)"
              strokeWidth="1.5"
            />
          </g>
        </svg>

        {/* Draggable Card Pivot */}
        <div
          ref={cardPivotRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => releaseDrag(true)}
          onPointerCancel={() => releaseDrag(false)}
          onLostPointerCapture={() => releaseDrag(false)}
          style={{
            transformOrigin: '50% 0%',
            touchAction: 'none',
            perspective: '1100px',
          }}
          className={
            isDraggingState
              ? 'relative z-10 mt-2 cursor-grabbing'
              : 'relative z-10 mt-2 cursor-grab'
          }
        >
          {/* 3D Two-Sided Liquid Glass Mirror Card Holder */}
          <div
            ref={cardFlipRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-[324px] w-[228px]"
          >
            {/* FRONT FACE */}
            <div
              aria-hidden={isFlipped}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
              }}
              className={`glass-mirror absolute inset-0 flex flex-col justify-between rounded-xl border p-3.5 ${
                isFlipped ? 'pointer-events-none' : ''
              }`}
            >
              <span
                ref={sheenFrontRef}
                className="glass-sheen-layer"
                aria-hidden="true"
              />

              <div>
                {/* Card Holder Slot Punch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 h-2.5 w-11 rounded-full border border-border bg-canvas/80"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm text-ink-muted">
                    USM · SWE
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded bg-verified-surface px-2 py-0.5 font-mono text-sm text-verified-ink">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-verified"
                      aria-hidden="true"
                    />
                    FRONT
                  </span>
                </div>

                {/* Front Image Placeholder / Portrait Slot */}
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

              <div className="border-t border-border pt-2.5">
                <p className="font-display text-base leading-[1.2] font-semibold text-ink">
                  Haris Zakuwan
                </p>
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
                transform: 'rotateY(180deg)',
              }}
              className={`glass-mirror absolute inset-0 flex flex-col justify-between rounded-xl border p-3.5 ${
                !isFlipped ? 'pointer-events-none' : ''
              }`}
            >
              <span
                ref={sheenBackRef}
                className="glass-sheen-layer"
                aria-hidden="true"
              />

              <div>
                {/* Card Holder Slot Punch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 h-2.5 w-11 rounded-full border border-border bg-canvas/80"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm text-ink-muted">
                    PASS · 2027
                  </span>
                  <span className="glass-pill rounded border px-2 py-0.5 font-mono text-sm text-ink-muted">
                    BACK
                  </span>
                </div>

                {/* Back Image Placeholder / Secondary Image Slot */}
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

              <div className="border-t border-border pt-2.5">
                <p className="text-sm font-semibold text-ink">
                  Dev · QA &amp; Testing · UI/UX
                </p>
                <p className="mt-1 font-mono text-sm text-ink-muted tabular-nums">
                  {profile.availability}
                </p>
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
