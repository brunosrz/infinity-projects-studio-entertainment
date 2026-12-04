import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { ContactHero } from './ContactHero';

describe('ContactHero', () => {
  it('offers WhatsApp contact without duplicating the contact card', () => {
    const { container } = render(<ContactHero />);

    expect(container.querySelector('section')).toHaveClass('min-h-[540px]');
    expect(
      container.querySelector('[data-testid="hero-atmosphere"]'),
    ).toBeTruthy();
    expect(screen.queryByText(m.contact_card_label())).toBeNull();
    expect(
      screen.getByRole('link', { name: m.contact_open_whatsapp() }),
    ).toHaveAttribute('href', 'https://wa.me/5522988154291');
  });
});
