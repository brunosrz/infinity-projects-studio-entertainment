import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { ContactHeroVisual } from './ContactHeroVisual';

describe('ContactHeroVisual', () => {
  it('shows a new conversation graphic with no mission or game symbols', () => {
    const { container } = render(<ContactHeroVisual />);

    expect(
      screen.getByRole('img', { name: m.contact_hero_visual_aria() }),
    ).toBeInTheDocument();
    expect(screen.getAllByTestId('contact-message-bubble')).toHaveLength(2);
    expect(screen.getByTestId('contact-typing-indicator')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
    expect(container).not.toHaveTextContent(/missão|mission|gamepad/i);
  });
});
