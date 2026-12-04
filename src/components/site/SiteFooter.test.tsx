import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('reuses the original compact wordmark and copyright', () => {
    const { container } = render(<SiteFooter />);
    const wordmark = container.querySelector('.brand-wordmark');

    expect(wordmark).toHaveClass('brand-wordmark-compact');
    expect(wordmark).toHaveTextContent('INFINITYPROJECTSSTUDIO ENTERTAINMENT');
    expect(container).not.toHaveTextContent('Voltar ao topo');
    expect(container).toHaveTextContent(m.footer_copyright());
  });

  it('links to the studio social channels', () => {
    render(<SiteFooter />);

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
    ).toHaveAttribute(
      'href',
      'https://www.youtube.com/@Studio_Intertainment/videos',
    );
    expect(screen.getByRole('link', { name: m.social_itch() })).toHaveAttribute(
      'href',
      'https://infinity-projects-studio.itch.io/',
    );
    expect(
      screen.getByRole('link', { name: m.social_threads() }),
    ).toHaveAttribute(
      'href',
      'https://www.threads.com/@infinityprojectsstudio',
    );
  });
});
