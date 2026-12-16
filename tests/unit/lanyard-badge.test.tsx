import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LanyardBadge } from '@/components/landing/LanyardBadge';
import { getProfile } from '@/lib/content';

describe('LanyardBadge interactive physics & two-sided image placeholders', () => {
  const baseProfile = getProfile();

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('layers .glass-mirror inside @layer components so Tailwind absolute utilities stack front/back faces cleanly', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/app/globals.css'),
      'utf8',
    );
    expect(css).toMatch(/@layer components\s*\{[\s\S]*\.glass-mirror\s*\{/);
  });

  it('renders front and back image placeholders when image paths are omitted and flips cleanly via button', async () => {
    const user = userEvent.setup();
    render(
      <LanyardBadge
        profile={{
          ...baseProfile,
          avatarPath: undefined,
          badgeBackImagePath: undefined,
        }}
      />,
    );

    expect(screen.getByText('Front Image Slot')).toBeInTheDocument();
    expect(screen.getByText('Back Image Slot')).toBeInTheDocument();

    const flipBtn = screen.getByRole('button', {
      name: /Flip card to back/i,
    });
    expect(flipBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(flipBtn);

    const showFrontBtn = screen.getByRole('button', {
      name: /Show front side/i,
    });
    expect(showFrontBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders both front and back images with withBasePath when avatarPath and badgeBackImagePath are provided', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/PortfolioInternship');
    render(
      <LanyardBadge
        profile={{
          ...baseProfile,
          avatarPath: '/images/profile-haris.jpg',
          badgeBackImagePath: '/images/badge-back.jpg',
        }}
      />,
    );

    const frontImg = screen.getByAltText(
      `${baseProfile.name} front badge photo`,
    );
    const backImg = screen.getByAltText(`${baseProfile.name} back badge image`);

    expect(frontImg).toHaveAttribute(
      'src',
      '/PortfolioInternship/images/profile-haris.jpg',
    );
    expect(backImg).toHaveAttribute(
      'src',
      '/PortfolioInternship/images/badge-back.jpg',
    );
  });

  it('handles pointer drag stretching without throwing and preserves touch-action none', () => {
    const { container } = render(<LanyardBadge profile={baseProfile} />);
    const draggable = container.querySelector('[style*="touch-action: none"]');
    expect(draggable).not.toBeNull();

    if (draggable) {
      Object.defineProperty(draggable, 'setPointerCapture', {
        value: vi.fn(),
        configurable: true,
      });
      fireEvent.pointerDown(draggable, {
        clientX: 100,
        clientY: 100,
        button: 0,
        pointerId: 1,
        pointerType: 'mouse',
      });
      fireEvent.pointerMove(draggable, {
        clientX: 130,
        clientY: 170,
        pointerId: 1,
      });
      fireEvent.pointerUp(draggable, { pointerId: 1 });
    }

    // Dragging beyond tap threshold must not toggle flipped state
    expect(
      screen.getByRole('button', { name: /Flip card to back/i }),
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
