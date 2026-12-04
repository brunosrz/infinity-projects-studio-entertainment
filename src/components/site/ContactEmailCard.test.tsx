import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { siteItchUrl, siteYoutubeUrl } from './site-config';
import { ContactEmailCard } from './ContactEmailCard';

describe('ContactEmailCard', () => {
  it('provides direct Instagram and WhatsApp links', () => {
    render(<ContactEmailCard />);

    expect(
      screen.getByRole('link', { name: m.social_instagram() }),
    ).toHaveAttribute(
      'href',
      'https://www.instagram.com/infinityprojectsstudio/',
    );
    expect(
      screen.getByRole('link', { name: m.social_whatsapp() }),
    ).toHaveAttribute('href', 'https://wa.me/5522988154291');
    expect(
      screen.getByRole('link', { name: m.social_youtube() }),
    ).toHaveAttribute('href', siteYoutubeUrl);
    expect(screen.getByRole('link', { name: m.social_itch() })).toHaveAttribute(
      'href',
      siteItchUrl,
    );
    expect(
      screen.queryByRole('link', { name: m.social_threads() }),
    ).not.toBeInTheDocument();
  });

  it('places itch.io immediately after Instagram in the action order', () => {
    render(<ContactEmailCard />);
    const actions = screen.getAllByRole('link');
    const instagramIndex = actions.findIndex(
      (link) => link.textContent?.trim() === m.social_instagram(),
    );

    expect(actions[instagramIndex + 1]).toHaveTextContent(m.social_itch());
  });

  it('renders readable actions and copyable contact details', () => {
    const { container } = render(<ContactEmailCard />);
    const primary = screen.getByRole('link', { name: m.contact_email_cta() });
    const whatsapp = screen.getByRole('link', { name: m.social_whatsapp() });

    expect(primary).toHaveClass('bg-blue', 'text-page', 'rounded-[.6rem]');
    expect(primary).toHaveClass('inline-flex', 'items-center', 'gap-2');
    expect(primary).toHaveClass('px-3.5', 'py-3');
    expect(primary.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(primary).toHaveAttribute('href', expect.stringContaining('mailto:'));
    expect(whatsapp).toHaveClass('rounded-[.6rem]');
    expect(whatsapp).toHaveClass('px-3.5', 'py-3');
    expect(whatsapp).toHaveAttribute('href', 'https://wa.me/5522988154291');
    expect(
      screen.queryByRole('link', { name: /abrir no gmail|open gmail/i }),
    ).toBeNull();
    expect(screen.getByText(m.contact_whatsapp_value())).toBeInTheDocument();
    expect(screen.getByText(m.contact_instagram_value())).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('p-6');
    expect(container.querySelector('.divide-y')).toHaveClass(
      'divide-white/[0.06]',
    );
    expect(container.querySelector('.divide-y')).not.toHaveClass('border-y');
    expect(
      screen.getByRole('button', {
        name: m.contact_copy_label({ label: m.social_whatsapp() }),
      }),
    ).toBeInTheDocument();
  });

  it('exposes an accessible name for the email address link', () => {
    render(<ContactEmailCard />);
    const emailLinks = screen.getAllByRole('link', {
      name: m.contact_email(),
    });

    expect(emailLinks).toHaveLength(1);
    expect(emailLinks[0]).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:'),
    );
  });

  it('places the circular corner detail on the contact channel card', () => {
    const { container } = render(<ContactEmailCard />);

    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
      'absolute',
      '-top-16',
      '-right-16',
      'rounded-full',
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <main>
        <h1>{m.contact_card_title()}</h1>
        <h2>{m.contact_info_title_before()}</h2>
        <ContactEmailCard />
      </main>,
    );
    // jsdom cannot resolve Tailwind styles; contrast is checked separately against CSS tokens.
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });

    expect(results.violations).toEqual([]);
  });
});
