import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TechMarquee } from '@/components/landing/TechMarquee';

describe('TechMarquee & Liquid Glass Mirror tokens', () => {
  it('renders framework logos with an aria-hidden duplicate loop and accessible pause/resume toggle', async () => {
    const user = userEvent.setup();
    const { container } = render(<TechMarquee />);

    expect(screen.getAllByText('React')).toHaveLength(2);
    expect(screen.getAllByText('Next.js')).toHaveLength(2);
    expect(screen.getAllByText('GSAP')).toHaveLength(2);
    expect(screen.getAllByText('Playwright')).toHaveLength(2);

    const hiddenDupTrack = container.querySelector(
      '[aria-hidden="true"] .glass-pill',
    );
    expect(hiddenDupTrack).not.toBeNull();

    const toggleBtn = screen.getByRole('button', { name: /Pause stream/i });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggleBtn);
    const resumeBtn = screen.getByRole('button', { name: /Resume stream/i });
    expect(resumeBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('defines Liquid Glass Mirror tokens and prefers-reduced-transparency fallback in globals.css', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/app/globals.css'),
      'utf8',
    );

    expect(css).toContain('--glass-bg:');
    expect(css).toContain('--glass-sheen:');
    expect(css).toContain('.glass-mirror');
    expect(css).toContain('.glass-header');
    expect(css).toContain('.glass-modal');
    expect(css).toContain('prefers-reduced-transparency: reduce');
  });
});
