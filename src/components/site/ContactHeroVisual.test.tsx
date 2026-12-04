import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { ContactHeroVisual } from './ContactHeroVisual';

describe('ContactHeroVisual', () => {
  it('uses the studio panel, one floating icon, and a compact brand badge', () => {
    const { container } = render(<ContactHeroVisual />);
    const tiles = screen.getAllByTestId('hero-symbol-tile');

    expect(
      screen.getByRole('img', { name: m.contact_hero_visual_aria() }),
    ).toBeTruthy();
    expect(tiles).toHaveLength(2);
    expect(tiles[0]).toHaveClass('size-[62%]', 'rotate-[-3deg]');
    expect(tiles[0]?.querySelector('svg')).toHaveAttribute(
      'stroke-width',
      '1.8',
    );
    expect(screen.getByTestId('hero-brand-badge')).toHaveTextContent(
      'INFINITY PROJECTS',
    );
    expect(screen.getAllByTestId('hero-orbit')).toHaveLength(1);
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(
      2,
    );
  });
});
