import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { GameDetailPage } from './GameDetailPage';
import { sitePaths } from './site-config';

afterEach(() => {
  window.history.replaceState({}, '', '/');
});

describe('GameDetailPage', () => {
  it('shows Leave This Place information and the itch.io purchase link', () => {
    render(<GameDetailPage game="leave" />);

    expect(
      screen.getByRole('heading', { name: /LEAVE THISPLACE\./ }),
    ).toBeTruthy();
    expect(
      screen.getByRole('img', { name: m.game_leave_image_alt() }),
    ).toHaveAttribute('src', '/game-art/leave-this-place-pt.png');
    expect(screen.getByText(m.game_leave_about_question())).toBeTruthy();
    expect(
      screen.getByRole('list', { name: m.game_leave_gallery_title() }),
    ).toBeTruthy();
    expect(screen.getByTitle(m.game_leave_trailer_iframe_title())).toBeTruthy();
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
    const detailsCard = screen
      .getByText(m.game_leave_genre_value())
      .closest('aside');
    const aboutSection = screen
      .getByRole('heading', { name: m.game_leave_about_title() })
      .closest('section');
    expect(detailsCard?.closest('section')).toBe(aboutSection);
    expect(detailsCard).toHaveClass('p-6', 'sm:p-8');
    expect(
      screen.getByRole('heading', {
        name: new RegExp(
          `${m.home_studio_title_before()}.*${m.home_studio_title_after()}`,
          's',
        ),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('link', { name: m.home_studio_contact() }),
    ).toHaveAttribute('href', sitePaths.contact);
    expect(screen.queryByText(m.game_leave_bottom_label())).toBeNull();
  });

  it('marks Tank as cancelled without offering a purchase link', () => {
    render(<GameDetailPage game="tank" />);

    expect(screen.getAllByText(m.game_tank_status_value())).toHaveLength(2);
    expect(
      screen.queryByRole('list', { name: m.game_leave_gallery_title() }),
    ).toBeNull();
    expect(screen.queryByTitle(m.game_leave_trailer_iframe_title())).toBeNull();
    expect(
      screen.getByRole('heading', {
        name: new RegExp(
          `${m.home_studio_title_before()}.*${m.home_studio_title_after()}`,
          's',
        ),
      }),
    ).toBeTruthy();
    expect(
      screen.queryByRole('link', { name: m.game_leave_purchase_cta() }),
    ).toBeNull();
    expect(
      screen.getByRole('img', { name: m.game_tank_image_alt() }),
    ).toHaveAttribute('src', '/game-art/tank-pt.png');
  });

  it('renders the English Leave This Place page and its English artwork', () => {
    window.history.replaceState({}, '', '/en/jogos/leave_this_place');
    render(<GameDetailPage game="leave" />);

    expect(
      screen.getByRole('list', { name: m.game_leave_gallery_title() }),
    ).toBeTruthy();
    expect(screen.getByTitle(m.game_leave_trailer_iframe_title())).toBeTruthy();
    expect(
      screen.getByRole('img', {
        name: 'Pixel art underground scene from Leave This Place',
      }),
    ).toHaveAttribute('src', '/game-art/leave-this-place-en.png');
  });

  it('renders the English Tank cancellation status and English artwork', () => {
    window.history.replaceState({}, '', '/en/jogos/tank');
    render(<GameDetailPage game="tank" />);

    expect(screen.getAllByText(m.game_tank_status_value())).toHaveLength(2);
    expect(
      screen.getByRole('img', {
        name: "Tank title screen with the game's pixel art environment",
      }),
    ).toHaveAttribute('src', '/game-art/tank-en.png');
  });
});
