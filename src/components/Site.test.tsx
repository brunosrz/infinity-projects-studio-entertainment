import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { m } from '../paraglide/messages.js';
import { AboutPage } from '../routes/about.js';
import { HomePage } from '../routes/index';
import {
  ContactHero,
  ContactEmailCard,
  PageHero,
  SiteFooter,
  SiteHeader,
  SiteLayout,
  StudioBanner,
} from './Site';

describe('site header', () => {
  it('renders the original three-line wordmark without translating it', () => {
    render(<SiteHeader active="home" />);

    const wordmark = screen.getByRole('link', { name: m.site_logo_aria() });
    expect(wordmark).toHaveAttribute('href', '/');
    expect(wordmark).toHaveClass('cursor-pointer');
    const brandLines = Array.from(
      wordmark.querySelectorAll('.brand-wordmark > span'),
    ).map((line) => line.textContent);

    expect(brandLines).toEqual([
      'INFINITY',
      'PROJECTS',
      'STUDIO ENTERTAINMENT',
    ]);
    expect(wordmark.querySelector('.brand-wordmark')).toHaveAttribute(
      'translate',
      'no',
    );
    expect(screen.getByRole('link', { name: m.nav_contact() })).toHaveClass(
      'rounded-[.55rem]',
      'px-3',
      'py-2',
    );
    expect(screen.getByRole('link', { name: m.nav_contact() })).not.toHaveClass(
      'bg-blue',
    );
  });

  it('keeps the navigation focused on home, about and contact', () => {
    render(<SiteHeader active="home" />);

    const desktopLinks = document.querySelectorAll('header > nav a');
    expect(desktopLinks).toHaveLength(3);
    expect(screen.getByRole('link', { name: m.nav_contact() })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(document.querySelector('a[href="/games"]')).toBeNull();
  });

  it('reuses the original three-line wordmark in the footer', () => {
    const { container } = render(<SiteFooter />);
    const wordmark = container.querySelector('.brand-wordmark');

    expect(wordmark).toHaveClass('brand-wordmark-compact');
    expect(wordmark).toHaveTextContent('INFINITYPROJECTSSTUDIO ENTERTAINMENT');
    expect(container).not.toHaveTextContent('Voltar ao topo');
    expect(container).toHaveTextContent(m.footer_copyright());
  });

  it('provides the PT / EN switch and preserves the current route', () => {
    window.history.replaceState({}, '', '/contact');
    render(<SiteHeader active="contact" />);

    const languageLink = screen.getByRole('link', {
      name: /mudar idioma|change language/i,
    });
    expect(languageLink).toHaveTextContent('PT/EN');
    expect(languageLink).toHaveAttribute('href', '/en/contact');
  });

  it('announces whether the mobile navigation is expanded', async () => {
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
      screen.getByRole('button', { name: m.nav_close_menu() }),
    ).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes mobile navigation with Escape and restores focus to the toggle', async () => {
    const user = userEvent.setup();
    render(<SiteHeader active="home" />);
    const toggle = screen.getByRole('button', { name: m.nav_open_menu() });

    await user.click(toggle);
    await user.keyboard('{Escape}');

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  it('has no axe accessibility violations in the shared page shell', async () => {
    const { container } = render(
      <SiteLayout active="home">
        <h1>Studio</h1>
      </SiteLayout>,
    );
    // jsdom cannot resolve Tailwind styles; contrast is measured against the CSS tokens separately.
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });

    expect(results.violations).toEqual([]);
  });
});

describe('home hero actions', () => {
  it('uses the Bruno blue, dark readable button text and rounded shape', () => {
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

  it('keeps the campaign line in English and excludes added studio metrics', () => {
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

  it('limits hero-to-projects spacing to 48px per section', () => {
    render(<HomePage />);

    const hero = document.getElementById('inicio');
    const projects = hero?.nextElementSibling;

    expect(hero).toHaveClass('py-12');
    expect(projects).toHaveClass('py-12');
  });
});

describe('studio social links', () => {
  it('provides direct Instagram and WhatsApp links on the contact card', () => {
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
  });

  it('gives the contact hero a WhatsApp action and keeps every page hero at least 540px tall', () => {
    const { container, rerender } = render(
      <PageHero label="STUDIO" before="Build" after="worlds" copy="Intro" />,
    );
    expect(container.querySelector('section')).toHaveClass('min-h-[540px]');

    rerender(<ContactHero />);
    expect(container.querySelector('section')).toHaveClass('min-h-[540px]');
    expect(screen.queryByText(m.contact_card_label())).toBeNull();
    expect(
      screen.getByRole('link', { name: m.contact_open_whatsapp() }),
    ).toHaveAttribute('href', 'https://wa.me/5522988154291');
  });
});

describe('studio banner identity', () => {
  it('keeps shared route sections within 48px vertical padding', () => {
    const { container, rerender } = render(
      <PageHero
        label="STUDIO"
        before="Build"
        after="worlds"
        copy="Studio description."
      />,
    );

    expect(container.querySelector('section')).toHaveClass('py-12');
    expect(container.querySelector('.mx-auto.grid')).not.toHaveClass(
      'min-h-[min(72svh,760px)]',
    );

    rerender(
      <StudioBanner
        before="Ideas"
        middle=""
        after="become games"
        copy="A studio description."
        label="STUDIO"
      />,
    );
    expect(container.querySelector('section')).toHaveClass('py-12');
    expect(container.querySelector('section')).toHaveClass('bg-[#111a27]');
  });

  it('renders a subtle infinity symbol behind the banner content', () => {
    const { container } = render(
      <StudioBanner
        before="Ideas"
        middle=""
        after="become games"
        copy="A studio description."
        label="STUDIO"
      />,
    );

    const infinity = container.querySelector('svg[aria-hidden="true"]');
    expect(infinity).toHaveClass('infinity-watermark', 'pointer-events-none');
    expect(infinity).toHaveClass('text-[#00c9ff]/[0.055]');
    expect(infinity?.parentElement).toHaveClass('grid', 'place-items-center');
  });
});

describe('about page sections', () => {
  it('stacks wide profile cards vertically and alternates the color panel', () => {
    const { container } = render(<AboutPage />);
    const cards = container.querySelectorAll('article');

    expect(cards).toHaveLength(4);
    expect(cards[0]?.parentElement?.tagName).toBe('SECTION');
    expect(cards[1]?.parentElement?.tagName).toBe('SECTION');
    expect(cards[0]).toHaveClass(
      'lg:grid-cols-[minmax(17rem,.3fr)_minmax(0,.7fr)]',
    );
    expect(cards[1]).toHaveClass(
      'lg:grid-cols-[minmax(0,.7fr)_minmax(17rem,.3fr)]',
    );
    expect(cards[0]?.children[0]).not.toHaveClass('lg:order-2');
    expect(cards[1]?.children[0]).toHaveClass('lg:order-2');
    expect(cards[0]).not.toHaveClass('lg:min-h-[28rem]');
    expect(cards[0]?.children[0]).toHaveClass('p-7', 'sm:p-10');
    expect(cards[0]?.children[1]).toHaveClass('p-7', 'sm:p-10');
    expect(cards[0]?.children[0]).toHaveClass('from-[#174a8b]', 'to-[#3985ce]');
    expect(
      cards[0]?.children[0]?.querySelector('[aria-hidden="true"]'),
    ).toHaveClass('border-[#a6d1ff]/35');
    expect(
      cards[0]?.children[1]?.firstElementChild?.firstElementChild,
    ).toHaveClass('text-white', 'text-base', 'sm:text-lg');
    expect(
      cards[0]?.children[1]?.firstElementChild?.lastElementChild,
    ).toHaveClass('text-xs', 'sm:text-sm');
  });
});

describe('contact actions', () => {
  it('renders readable, rounded primary and secondary contact links', () => {
    const { container } = render(<ContactEmailCard />);

    const primary = screen.getByRole('link', { name: m.contact_send_email() });
    const whatsapp = screen.getByRole('link', { name: m.social_whatsapp() });

    expect(primary).toHaveClass('bg-blue', 'text-page', 'rounded-[.6rem]');
    expect(primary).toHaveClass('inline-flex', 'items-center', 'gap-2');
    expect(primary.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(primary).toHaveAttribute('href', expect.stringContaining('mailto:'));
    expect(whatsapp).toHaveClass('rounded-[.6rem]');
    expect(whatsapp).toHaveAttribute('href', 'https://wa.me/5522988154291');
    expect(screen.queryByRole('link', { name: /gmail/i })).toBeNull();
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

  it('has no axe accessibility violations in its contact card', async () => {
    const { container } = render(
      <main>
        <h1>{m.contact_card_title()}</h1>
        <h2>{m.contact_info_title_before()}</h2>
        <ContactEmailCard />
      </main>,
    );
    // jsdom cannot resolve Tailwind styles; contrast is measured against the CSS tokens separately.
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });

    expect(results.violations).toEqual([]);
  });
});
