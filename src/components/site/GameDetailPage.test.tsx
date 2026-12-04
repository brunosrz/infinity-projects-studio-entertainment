import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { GameDetailPage } from './GameDetailPage';

afterEach(() => window.history.replaceState({}, '', '/'));

describe('GameDetailPage', () => {
  it('shows Leave This Place information and the itch.io purchase link', () => {
    render(<GameDetailPage game="leave" />);

    expect(
      screen.getByRole('heading', { name: /LEAVE THISPLACE\./ }),
    ).toBeTruthy();
    expect(screen.getByText(m.game_leave_about_question())).toBeTruthy();
    const purchaseLinks = screen.getAllByRole('link', {
      name: m.game_leave_purchase_cta(),
    });
    expect(purchaseLinks).toHaveLength(1);
    purchaseLinks.forEach((link) =>
      expect(link).toHaveAttribute(
        'href',
        'https://infinity-projects-studio.itch.io/leave-this-place/purchase',
      ),
    );
  });

  it('marks Tank as cancelled without offering a purchase link', () => {
    render(<GameDetailPage game="tank" />);

    expect(screen.getAllByText(m.game_tank_status_value())).toHaveLength(3);
    expect(
      screen.queryByRole('link', { name: m.game_leave_purchase_cta() }),
    ).toBeNull();
    expect(
      screen.getByRole('img', { name: m.game_tank_image_alt() }),
    ).toHaveAttribute('src', '/game-art/tank-pt.svg');
  });

  it('renders the English Leave This Place page and its English artwork', () => {
    window.history.replaceState({}, '', '/en/jogos/leave_this_place');
    render(<GameDetailPage game="leave" />);

    expect(screen.getByText('ADVENTURE')).toBeTruthy();
    expect(screen.getByText('Available through itch.io')).toBeTruthy();
    expect(
      screen.getByRole('img', {
        name: 'Pixel art underground scene from Leave This Place',
      }),
    ).toHaveAttribute('src', '/game-art/leave-this-place-en.svg');
  });

  it('renders the English Tank cancellation status and English artwork', () => {
    window.history.replaceState({}, '', '/en/jogos/tank');
    render(<GameDetailPage game="tank" />);

    expect(screen.getAllByText('CANCELLED PROJECT')).toHaveLength(3);
    expect(
      screen.getByRole('img', {
        name: "Tank title screen with the game's pixel art environment",
      }),
    ).toHaveAttribute('src', '/game-art/tank-en.svg');
  });
});
