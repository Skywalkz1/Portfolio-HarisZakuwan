import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LeadershipPage from '@/app/leadership/page';
import { LeadershipTeaser } from '@/components/landing/LeadershipTeaser';
import { getAllLeadership } from '@/lib/content';

describe('USM Leadership clickable image lightbox', () => {
  const leadership = getAllLeadership();

  it('opens a full-resolution lightbox from the landing page USM Leadership teaser and closes via button, outside click, and Escape', async () => {
    const user = userEvent.setup();
    render(<LeadershipTeaser items={leadership.slice(0, 2)} />);

    const expandButton = screen.getByRole('button', {
      name: `Expand ${leadership[0].organization} leadership photo`,
    });
    expect(expandButton).toHaveClass('cursor-pointer');

    await user.click(expandButton);

    const dialog = await screen.findByRole('dialog');
    const img = within(dialog).getByRole('img');
    expect(img).toHaveClass('object-contain');
    expect(img).toHaveAttribute('src', leadership[0].imagePath);

    // Close via close (×) button
    await user.click(
      within(dialog).getByRole('button', { name: /Close image lightbox/i }),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Reopen and close via Escape key
    await user.click(expandButton);
    await screen.findByRole('dialog');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Reopen and close by clicking outside the image (on popup container outside img/button)
    await user.click(expandButton);
    const reopenedDialog = await screen.findByRole('dialog');
    fireEvent.click(reopenedDialog);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the lightbox when clicking the main photo on the USM Leadership page', async () => {
    const user = userEvent.setup();
    render(<LeadershipPage />);

    const expandButtons = screen.getAllByRole('button', {
      name: /in lightbox$/i,
    });
    expect(expandButtons.length).toBeGreaterThanOrEqual(1);
    expect(expandButtons[0]).toHaveClass('cursor-pointer');

    await user.click(expandButtons[0]);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('img')).toHaveClass('object-contain');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
