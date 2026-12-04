import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../paraglide/messages.js';
import { HomePage } from './index';

describe('HomePage', () => {
  it('uses the brand blue and readable rounded hero actions', () => {
    render(<HomePage />);
    const primary = screen.getByRole('link', {
      name: m.home_hero_primary(),
    });
    const secondary = screen.getByRole('link', {
      name: m.home_hero_about(),
    });

    expect(primary).toHaveClass('bg-blue', 'text-page', 'rounded-[.6rem]');
    expect(primary).toHaveAttribute('href', '/#projects');
    expect(secondary).toHaveClass('rounded-[.6rem]');
  });

  it('links the closing studio banner to contact', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('link', { name: m.home_studio_contact() }),
    ).toHaveAttribute('href', '/contact');
  });

  it('keeps the campaign in English and excludes removed metrics', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'IMAGINE.CREATE.EXPERIENCE.',
    );
    expect(screen.getByText(m.home_hero_title_create())).toHaveClass(
      'bg-gradient-to-r',
      'bg-clip-text',
      'text-transparent',
    );
    expect(screen.getByText('IP')).toHaveClass(
      'font-sans',
      'font-extrabold',
      'tracking-[.045em]',
    );
    expect(screen.getByText('IP').parentElement).not.toHaveClass(
      'border',
      'bg-surface/90',
    );
    expect(document.body).toHaveTextContent(m.home_hero_art_caption());
    expect(document.body).not.toHaveTextContent(
      'DO CONCEITO À EXPERIÊNCIA JOGÁVEL',
    );
    expect(document.body).not.toHaveTextContent('JOGOS NO PORTFÓLIO');
    expect(document.body).not.toHaveTextContent('MUNDOS PARA EXPLORAR');
    expect(document.body).not.toHaveTextContent('IPESTÚDIO INDEPENDENTE');
    expect(document.body).not.toHaveTextContent('ROLE PARA EXPLORAR');
    expect(
      screen
        .getByText(m.home_hero_label())
        .querySelector('span[aria-hidden="true"]'),
    ).toHaveClass('bg-[#00c9ff]', 'shadow-[0_0_14px_rgba(0,201,255,.75)]');
  });

  it('keeps hero-to-projects spacing at 48px per section', () => {
    render(<HomePage />);

    const hero = document.getElementById('inicio');
    const projects = hero?.nextElementSibling;

    expect(hero).toHaveClass('py-12');
    expect(projects).toHaveClass('py-12');
  });
});
