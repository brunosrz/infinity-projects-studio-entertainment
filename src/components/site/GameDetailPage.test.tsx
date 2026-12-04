import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { GameDetailPage } from './GameDetailPage';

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
    expect(purchaseLinks).toHaveLength(2);
    purchaseLinks.forEach((link) =>
      expect(link).toHaveAttribute(
        'href',
        'https://infinity-projects-studio.itch.io/leave-this-place/purchase',
      ),
    );
  });

  it('marks Tank as cancelled without offering a purchase link', () => {
    render(<GameDetailPage game="tank" />);

    expect(screen.getAllByText(m.game_tank_status_value())).toHaveLength(4);
    expect(
      screen.queryByRole('link', { name: m.game_leave_purchase_cta() }),
    ).toBeNull();
    expect(
      screen.getByRole('img', { name: m.game_tank_image_alt() }),
    ).toBeTruthy();
  });
});
