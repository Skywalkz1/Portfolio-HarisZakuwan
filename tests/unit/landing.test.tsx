import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CopyEmailButton } from '@/components/landing/CopyEmailButton';
import { ProjectShowcase } from '@/components/landing/ProjectShowcase';
import { getAllProjects } from '@/lib/content';

describe('ProjectShowcase', () => {
  const projects = getAllProjects();

  it('filters projects by role track and updates aria-pressed state', async () => {
    const user = userEvent.setup();
    render(<ProjectShowcase projects={projects} />);

    const allBtn = screen.getByRole('button', { name: /All Projects/i });
    const uiuxBtn = screen.getByRole('button', { name: /UI\/UX/i });

    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);

    await user.click(uiuxBtn);

    const expectedUiuxCount = projects.filter((p) =>
      p.roles.includes('ui-ux'),
    ).length;
    expect(uiuxBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(expectedUiuxCount);
  });

  it('opens the accessible Quick View dialog with Engineering, QA, and UI/UX evidence and closes it', async () => {
    const user = userEvent.setup();
    render(<ProjectShowcase projects={projects} />);

    const quickViewButtons = screen.getAllByRole('button', {
      name: /Quick View Evidence/i,
    });
    await user.click(quickViewButtons[0]);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(projects[0].title)).toBeInTheDocument();
    expect(
      within(dialog).getByRole('img', {
        name: new RegExp(`${projects[0].title} webpage screenshot`),
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText('Engineering Architecture'),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText('QA & Testing Evidence'),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText('UI/UX & Accessibility Artifacts'),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(quickViewButtons[0]);
    const reopenedDialog = await screen.findByRole('dialog');
    await user.click(
      within(reopenedDialog).getByRole('button', {
        name: /Close project preview/i,
      }),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows empty filter state and resets cleanly when no projects match', async () => {
    const user = userEvent.setup();
    render(<ProjectShowcase projects={[]} />);

    expect(screen.getByText(/No matching projects found/i)).toBeInTheDocument();
    const resetButton = screen.getByRole('button', { name: /Reset filters/i });
    await user.click(resetButton);
    expect(resetButton).toBeInTheDocument();
  });

  it('renders available external links without emitting blank or placeholder hrefs', () => {
    render(<ProjectShowcase projects={projects} />);
    const allLinks = screen.getAllByRole('link');
    for (const link of allLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });

  it('cycles through multiple project screenshots inside the Quick View Evidence modal', async () => {
    const user = userEvent.setup();
    const multiShotProject = {
      ...projects[0],
      thumbnailPath: '/projects/shot-1.png',
      screenshots: ['/projects/shot-2.png', '/projects/shot-3.png'],
    };
    render(<ProjectShowcase projects={[multiShotProject]} />);

    expect(screen.getByText('3 screens')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /Quick View Evidence/i }),
    );
    const dialog = await screen.findByRole('dialog');

    expect(within(dialog).getByText('1 / 3')).toBeInTheDocument();
    expect(
      within(dialog).getByRole('img', {
        name: `${multiShotProject.title} webpage screenshot 1 of 3`,
      }),
    ).toHaveAttribute('src', '/projects/shot-1.png');

    await user.click(
      within(dialog).getByRole('button', { name: 'Next screenshot' }),
    );
    expect(within(dialog).getByText('2 / 3')).toBeInTheDocument();
    expect(
      within(dialog).getByRole('img', {
        name: `${multiShotProject.title} webpage screenshot 2 of 3`,
      }),
    ).toHaveAttribute('src', '/projects/shot-2.png');

    await user.click(
      within(dialog).getByRole('button', { name: 'View screenshot 3 of 3' }),
    );
    expect(within(dialog).getByText('3 / 3')).toBeInTheDocument();
    expect(
      within(dialog).getByRole('img', {
        name: `${multiShotProject.title} webpage screenshot 3 of 3`,
      }),
    ).toHaveAttribute('src', '/projects/shot-3.png');
  });
});

describe('CopyEmailButton', () => {
  it('copies the email to the clipboard and shows confirmation text', async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);

    render(<CopyEmailButton email="test@example.edu.my" />);

    const button = screen.getByRole('button', { name: /Copy email/i });
    await user.click(button);

    expect(writeText).toHaveBeenCalledWith('test@example.edu.my');
    expect(
      screen.getByRole('button', { name: /Email copied/i }),
    ).toBeInTheDocument();
  });

  it('shows accessible fallback guidance if clipboard access fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
      new Error('Clipboard unavailable'),
    );

    render(<CopyEmailButton email="test@example.edu.my" />);

    await user.click(screen.getByRole('button', { name: /Copy email/i }));

    expect(
      screen.getByRole('button', { name: /Copy failed/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Could not copy automatically — use mailto: or copy/i),
    ).toBeInTheDocument();
  });
});
