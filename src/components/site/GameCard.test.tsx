import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { GameCard } from './GameCard';

describe('GameCard', () => {
  it('links Leave This Place to its detail page', () => {
    render(
      <GameCard
        game="leave"
        index="01"
        category={m.game_category_leave()}
        description={m.game_description_leave_home()}
      />,
    );

    expect(
      screen.getByRole('link', { name: /Leave This Place/ }),
    ).toHaveAttribute('href', '/jogos/leave_this_place');
  });

  it('links Tank to its detail page', () => {
    render(
      <GameCard
        game="tank"
        index="02"
        category={m.game_category_tank()}
        description={m.game_description_tank_home()}
      />,
    );

    expect(screen.getByRole('link', { name: /Tank/ })).toHaveAttribute(
      'href',
      '/jogos/tank',
    );
  });
});
