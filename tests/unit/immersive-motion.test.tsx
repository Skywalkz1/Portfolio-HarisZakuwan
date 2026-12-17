import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LanyardBadge } from '@/components/landing/LanyardBadge';
import { AmbientAtmosphere } from '@/components/motion/AmbientAtmosphere';
import { CursorTrail } from '@/components/motion/CursorTrail';
import {
  CountUp,
  CountUpText,
  FadeUpText,
  FocusText,
  GlitchText,
  MarkerHighlight,
  formatCountValue,
  interpolateNumericText,
} from '@/components/motion/TextEffects';
import { getProfile } from '@/lib/content';

describe('Immersive glassmorphism, text effects, striped lanyard & atmosphere', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders LanyardBadge with a wide dual-striped woven ribbon carrying HARIS ZAKUWAN · USM SWE', () => {
    const profile = getProfile();
    const { container } = render(<LanyardBadge profile={profile} />);

    const ribbon = container.querySelector('[data-lanyard-ribbon="true"]');
    expect(ribbon).not.toBeNull();
    expect(
      Number(ribbon?.getAttribute('data-ribbon-width')),
    ).toBeGreaterThanOrEqual(26);
    expect(ribbon?.getAttribute('d')).toMatch(/Z$/);

    expect(
      container.querySelector('[data-lanyard-stripe="left"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-lanyard-stripe="right"]'),
    ).not.toBeNull();

    const textPath = container.querySelector('textPath');
    expect(textPath).not.toBeNull();
    expect(textPath?.textContent).toContain('HARIS ZAKUWAN · USM SWE');
  });

  it('formats CountUp and CountUpText values cleanly and renders exact static DOM text immediately', () => {
    expect(formatCountValue(6)).toBe('6');
    expect(formatCountValue(3.31, 2)).toBe('3.31');
    expect(formatCountValue(100, 0, '+', '%')).toBe('+100%');
    expect(interpolateNumericText('CGPA 3.31 (USM) · 4.00 (PMC)', 0)).toBe(
      'CGPA 0.00 (USM) · 0.00 (PMC)',
    );
    expect(interpolateNumericText('CGPA 3.31 (USM) · 4.00 (PMC)', 1)).toBe(
      'CGPA 3.31 (USM) · 4.00 (PMC)',
    );

    render(
      <div>
        <CountUp value={3.31} decimals={2} />
        <CountUp value={6} suffix=" certs" />
        <CountUpText text="Expected 2028" />
      </div>,
    );

    expect(screen.getByText('3.31')).toBeInTheDocument();
    expect(screen.getByText('6 certs')).toBeInTheDocument();
    expect(screen.getByText('Expected 2028')).toBeInTheDocument();
  });

  it('renders FadeUpText, FocusText, MarkerHighlight, and GlitchText with accessible single text nodes', () => {
    const { container } = render(
      <div>
        <FocusText as="h2">Optical Focus Heading</FocusText>
        <FadeUpText as="h3">Fade Up Section</FadeUpText>
        <p>
          Inspect <MarkerHighlight>test proof</MarkerHighlight> live.
        </p>
        <GlitchText text="USM · SWE" />
      </div>,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Optical Focus Heading' }),
    ).toHaveAttribute('data-focus-reveal');
    expect(
      screen.getByRole('heading', { level: 3, name: 'Fade Up Section' }),
    ).toHaveAttribute('data-fade-up');
    expect(
      container.querySelector('[data-marker-highlight]'),
    ).toHaveTextContent('test proof');

    const glitchNode = screen.getByText('USM · SWE');
    expect(glitchNode).toHaveAttribute('data-text', 'USM · SWE');
    expect(glitchNode).toHaveClass('glitch-text');
  });

  it('mounts AmbientAtmosphere grain layer and non-blocking CursorTrail canvas safely', () => {
    const { container } = render(
      <>
        <AmbientAtmosphere />
        <CursorTrail />
      </>,
    );

    expect(container.querySelector('.ambient-grain-layer')).not.toBeNull();

    const canvas = screen.getByTestId('cursor-trail-canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas).toHaveClass('pointer-events-none');
    expect(canvas).toHaveClass('motion-reduce:hidden');
  });

  it('keeps animated grain, elevated glass, glitch, and reduced-motion fallbacks in globals.css', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/app/globals.css'),
      'utf8',
    );

    expect(css).toContain('@keyframes grain-shift');
    expect(css).toContain('.ambient-grain-layer');
    expect(css).toContain('.glass-elevated');
    expect(css).toContain('.glass-glare-layer');
    expect(css).toContain('.marker-highlight');
    expect(css).toContain('.glitch-text');
    expect(css).toContain('prefers-reduced-motion: reduce');
    expect(css).toContain('prefers-reduced-transparency: reduce');
  });
});
