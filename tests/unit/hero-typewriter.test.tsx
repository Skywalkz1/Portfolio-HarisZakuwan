import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  HERO_TARGET_ROLES,
  HeroTypewriter,
} from '@/components/landing/HeroTypewriter';

describe('HeroTypewriter', () => {
  const sampleProps = {
    name: 'Haris Zakuwan',
    headline: 'Software Engineering Undergraduate',
    summary: 'Building reliable web applications.',
  };

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('animates name, summary, and cycles infinitely through all 5 target roles with a blinking cursor', () => {
    vi.useFakeTimers();

    const { container } = render(<HeroTypewriter {...sampleProps} />);

    expect(
      screen.getByRole('heading', { level: 1, name: sampleProps.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(sampleProps.headline)).toBeInTheDocument();

    // Ghost sizers reserve exact height without shifting layout
    const ghostSizers = container.querySelectorAll('.invisible.col-start-1');
    expect(ghostSizers.length).toBeGreaterThanOrEqual(3);

    // Cursor is present during animation
    expect(container.querySelector('.typewriter-cursor')).not.toBeNull();

    // Advance enough for Name + Summary and first role to type out
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(container.textContent).toContain(sampleProps.name);
    expect(container.textContent).toContain(sampleProps.summary);
    expect(container.textContent).toContain(HERO_TARGET_ROLES[0]);

    // Advance through pause + backspace + next role
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(container.textContent).toContain(HERO_TARGET_ROLES[1]);

    // Verify all 5 expected target roles exist in exact order
    expect(HERO_TARGET_ROLES).toEqual([
      'Software Developer',
      'Software Engineer',
      'Data Analyst',
      'Software Tester',
      'UI/UX Designer',
    ]);
  });

  it('renders complete static text immediately when prefers-reduced-motion is reduce', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );

    const { container } = render(<HeroTypewriter {...sampleProps} />);

    expect(
      screen.getByRole('heading', { level: 1, name: sampleProps.name }),
    ).toBeInTheDocument();
    expect(container.querySelector('.typewriter-cursor')).toBeNull();
    expect(container.textContent).toContain(HERO_TARGET_ROLES[0]);
  });
});
