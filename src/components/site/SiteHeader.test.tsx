import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { SiteHeader } from './SiteHeader';

describe('SiteHeader', () => {
  it('renders the original three-line wordmark linked to home', () => {
    render(<SiteHeader active="home" />);

    const wordmark = screen.getByRole('link', { name: m.site_logo_aria() });
    expect(wordmark).toHaveAttribute('href', '/');
    expect(wordmark).toHaveClass('cursor-pointer');
    expect(
      Array.from(wordmark.querySelectorAll('.brand-wordmark > span')).map(
        (line) => line.textContent,
      ),
    ).toEqual(['INFINITY', 'PROJECTS', 'STUDIO ENTERTAINMENT']);
    expect(wordmark.querySelector('.brand-wordmark')).toHaveAttribute(
      'translate',
      'no',
    );
  });

  it('keeps navigation focused on home, about and contact', () => {
    render(<SiteHeader active="home" />);

    expect(document.querySelectorAll('header > nav a')).toHaveLength(3);
    expect(screen.getByRole('link', { name: m.nav_contact() })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(document.querySelector('a[href="/games"]')).toBeNull();
  });

  it('styles contact as a standard navigation link', () => {
    render(<SiteHeader active="home" />);
    const contact = screen.getByRole('link', { name: m.nav_contact() });

    expect(contact).toHaveClass('rounded-[.55rem]', 'px-3', 'py-2');
    expect(contact).not.toHaveClass('text-blue');
  });

  it('marks the current desktop navigation link in blue', () => {
    render(<SiteHeader active="contact" />);
    const contact = screen.getByRole('link', { name: m.nav_contact() });

    expect(contact).toHaveAttribute('aria-current', 'page');
    expect(contact).toHaveClass('text-blue');
    expect(contact.style.color).toBe('var(--blue)');
  });

  it('switches language while preserving the current route', () => {
    window.history.replaceState({}, '', '/contact');
    render(<SiteHeader active="contact" />);

    const languageLink = screen.getByRole('link', {
      name: /mudar idioma|change language/i,
    });
    expect(languageLink).toHaveTextContent('PT/EN');
    expect(languageLink).toHaveAttribute('href', '/en/contact');
  });

  it('announces whether mobile navigation is expanded', async () => {
    const user = userEvent.setup();
    render(<SiteHeader active="home" />);
    const toggle = screen.getByRole('button', { name: m.nav_open_menu() });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    const navigationId = toggle.getAttribute('aria-controls');
    expect(navigationId).toBeTruthy();
    expect(document.getElementById(navigationId!)).toHaveAttribute('hidden');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById(navigationId!)).not.toHaveAttribute(
      'hidden',
    );
    expect(
      document.querySelector<HTMLAnchorElement>(
        '#mobile-navigation a[aria-current="page"]',
      )?.style.color,
    ).toBe('var(--blue)');
    expect(
      screen.getByRole('button', { name: m.nav_close_menu() }),
    ).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes mobile navigation with Escape and restores focus', async () => {
    const user = userEvent.setup();
    render(<SiteHeader active="home" />);
    const toggle = screen.getByRole('button', { name: m.nav_open_menu() });

    await user.click(toggle);
    await user.keyboard('{Escape}');

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
