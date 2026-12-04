import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { GameDetailsCard } from './GameDetailsCard';

describe('GameDetailsCard', () => {
  it('shows Leave This Place facts, purchase link, and contribution note', () => {
    render(<GameDetailsCard game="leave" />);

    expect(screen.getByText(m.game_leave_genre_value())).toBeInTheDocument();
    expect(screen.getByText(m.game_leave_platform_value())).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: m.game_leave_purchase_cta() }),
    ).toHaveAttribute(
      'href',
      'https://infinity-projects-studio.itch.io/leave-this-place/purchase',
    );
    expect(screen.getByText(m.game_leave_purchase_note())).toBeInTheDocument();
  });

  it('shows Tank status without a purchase action', () => {
    render(<GameDetailsCard game="tank" />);

    expect(screen.getAllByText(m.game_tank_status_value())).toHaveLength(2);
    expect(
      screen.queryByRole('link', { name: m.game_leave_purchase_cta() }),
    ).not.toBeInTheDocument();
  });
});
