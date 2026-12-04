import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { ContactHeroVisual } from './ContactHeroVisual';

describe('ContactHeroVisual', () => {
  it('renders three layered, high-contrast icon tiles', () => {
    const { container } = render(<ContactHeroVisual />);
    const tiles = screen.getAllByTestId('hero-symbol-tile');

    expect(
      screen.getByRole('img', { name: m.contact_hero_visual_aria() }),
    ).toBeTruthy();
    expect(tiles).toHaveLength(3);
    expect(tiles[0]).toHaveClass('size-[62%]', 'rotate-[-4deg]');
    expect(tiles[0]?.querySelector('svg')).toHaveAttribute(
      'stroke-width',
      '1.8',
    );
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(
      3,
    );
  });
});
