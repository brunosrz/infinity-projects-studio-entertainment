import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { AboutHeroVisual } from './AboutHeroVisual';

describe('AboutHeroVisual', () => {
  it('reuses the same high-resolution game artwork as the game pages', () => {
    render(<AboutHeroVisual />);

    const visual = screen.getByRole('img', {
      name: m.about_hero_visual_aria(),
    });
    const gameArt = Array.from(visual.querySelectorAll('img'));

    expect(gameArt.map((image) => image.getAttribute('src'))).toEqual([
      '/game-art/tank-pt.png',
      '/game-art/leave-this-place-pt.png',
    ]);
  });
});
