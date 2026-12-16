import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockSetTheme = vi.fn();
let mockResolvedTheme: string | undefined = 'light';

vi.mock('next-themes', () => ({
  useTheme: () => ({
    resolvedTheme: mockResolvedTheme,
    setTheme: mockSetTheme,
  }),
}));

import { ThemeToggle } from '@/components/ui/ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    mockSetTheme.mockReset();
    mockResolvedTheme = 'light';
  });

  it('renders a fixed 44px x 44px disabled placeholder button on SSR without icon paths', () => {
    const html = renderToString(<ThemeToggle />);

    expect(html).toContain('<button');
    expect(html).toContain('type="button"');
    expect(html).toContain('disabled');
    expect(html).toContain('aria-label="Toggle color theme"');
    expect(html).toContain('min-h-11');
    expect(html).toContain('min-w-11');
    expect(html).not.toContain('<svg');
  });

  it('hydrates to Moon icon with Switch to dark mode label and calls setTheme("dark") when resolvedTheme is light', async () => {
    mockResolvedTheme = 'light';
    const user = userEvent.setup();

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: 'Switch to dark mode' });
    expect(button).toBeEnabled();
    expect(button).toHaveClass('min-h-11', 'min-w-11');

    const svg = button.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');

    await user.click(button);
    expect(mockSetTheme).toHaveBeenCalledTimes(1);
    expect(mockSetTheme).toHaveBeenCalledWith('dark');
  });

  it('renders Sun icon with Switch to light mode label and calls setTheme("light") when resolvedTheme is dark', async () => {
    mockResolvedTheme = 'dark';
    const user = userEvent.setup();

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: 'Switch to light mode' });
    expect(button).toBeEnabled();

    const svg = button.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');

    await user.click(button);
    expect(mockSetTheme).toHaveBeenCalledTimes(1);
    expect(mockSetTheme).toHaveBeenCalledWith('light');
  });
});

describe('globals.css editorial theme contract', () => {
  it('defines dark custom-variant, non-circular @theme inline tokens, craft rules, reduced-motion, and print override', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/app/globals.css'),
      'utf8',
    );

    expect(css).toContain('@custom-variant dark (&:where(.dark, .dark *));');
    expect(css).toContain('@theme inline');
    expect(css).toContain('--color-canvas: var(--canvas);');
    expect(css).not.toContain('--color-canvas: var(--color-canvas)');
    expect(css).toContain('scroll-padding-top: 5rem;');
    expect(css).toContain(':focus-visible');
    expect(css).toContain('prefers-reduced-motion: reduce');
    expect(css).toContain('theme-pop-out');
    expect(css).toContain('theme-pop-in');
    expect(css).toContain('@media print');
  });
});
