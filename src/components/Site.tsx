import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  MoveUpRight,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { m } from '../paraglide/messages.js';
import { getLocale, localizeHref } from '../paraglide/runtime.js';

const paths = {
  home: '/',
  games: '/games',
  about: '/about',
  contact: '/contact',
};

type PageKey = keyof typeof paths;

export function SiteHeader({ active }: { active: PageKey }) {
  const locale = getLocale();
  const otherLocale = locale === 'pt' ? 'en' : 'pt';
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems: { key: PageKey; label: string }[] = [
    { key: 'home', label: m.nav_home() },
    { key: 'games', label: m.nav_games() },
    { key: 'about', label: m.nav_about() },
    { key: 'contact', label: m.nav_contact() },
  ];

  return (
    <header className="border-line bg-page/90 relative z-30 border-b backdrop-blur-xl">
      <div className="mx-auto flex min-h-[84px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href={localizeHref('/')}
          aria-label={m.site_logo_aria()}
          className="flex items-center gap-3"
        >
          <img src="/favicon.svg" alt="" className="size-10" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-[.06em]">
              INFINITY PROJECTS
            </span>
            <span className="text-muted mt-1 text-[9px] tracking-[.28em]">
              STUDIO ENTERTAINMENT
            </span>
          </span>
        </a>
        <nav
          aria-label={m.footer_navigation()}
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={localizeHref(paths[item.key])}
              aria-current={active === item.key ? 'page' : undefined}
              className={`hover:text-blue text-xs font-semibold tracking-[.12em] transition-colors ${active === item.key ? 'text-blue' : 'text-muted'}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={localizeHref(paths[active], { locale: otherLocale })}
            aria-label={m.language_switch_aria({
              current: locale,
              target: otherLocale,
            })}
            className="border-line text-muted hover:border-blue hover:text-blue rounded-full border px-3 py-2 font-mono text-[10px] tracking-widest transition"
          >
            {otherLocale.toUpperCase()}
          </a>
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={localizeHref(paths[active], { locale: otherLocale })}
            aria-label={m.language_switch_aria({
              current: locale,
              target: otherLocale,
            })}
            className="border-line text-muted rounded-full border px-3 py-2 font-mono text-[10px] tracking-widest"
          >
            {otherLocale.toUpperCase()}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="border-line text-muted grid size-10 place-items-center rounded-full border"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-line bg-surface absolute inset-x-0 top-full grid gap-1 border-b px-5 py-4 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={localizeHref(paths[item.key])}
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm tracking-widest ${active === item.key ? 'bg-card text-blue' : 'text-muted'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <footer className="border-line text-subtle border-t px-5 py-8 text-center font-mono text-[9px] tracking-[.22em]">
        © {new Date().getFullYear()} INFINITY PROJECTS STUDIO ENTERTAINMENT.{' '}
        {m.all_rights_reserved()}
      </footer>
    );
  return (
    <footer className="border-line bg-surface border-t">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-12">
        <div>
          <a href={localizeHref('/')} className="flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="size-10" />
            <span className="font-display text-xl font-bold tracking-wider">
              INFINITY PROJECTS
            </span>
          </a>
          <p className="text-muted mt-5 max-w-sm text-sm leading-7">
            {m.footer_tagline()}
          </p>
        </div>
        <div>
          <h2 className="text-subtle font-mono text-[10px] tracking-[.24em]">
            {m.footer_navigation()}
          </h2>
          <div className="text-muted mt-5 grid gap-3 text-sm">
            {(['home', 'games', 'about', 'contact'] as const).map((key) => (
              <a
                key={key}
                href={localizeHref(paths[key])}
                className="hover:text-blue w-fit transition"
              >
                {
                  {
                    home: m.nav_home(),
                    games: m.nav_games(),
                    about: m.nav_about(),
                    contact: m.nav_contact(),
                  }[key]
                }
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-subtle font-mono text-[10px] tracking-[.24em]">
            {m.footer_contact()}
          </h2>
          <a
            href="mailto:projects.entertainment01@gmail.com"
            className="text-muted hover:text-blue mt-5 inline-flex items-center gap-2 text-sm transition"
          >
            projects.entertainment01@gmail.com <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="border-line text-subtle border-t px-5 py-5 text-center font-mono text-[9px] tracking-[.22em]">
        © {new Date().getFullYear()} INFINITY PROJECTS STUDIO ENTERTAINMENT.{' '}
        {m.all_rights_reserved()}
      </div>
    </footer>
  );
}

export function SiteLayout({
  active,
  children,
  compactFooter = false,
}: {
  active: PageKey;
  children: ReactNode;
  compactFooter?: boolean;
}) {
  return (
    <>
      <a
        href="#main"
        className="focus:bg-blue focus:text-page sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3"
      >
        {m.skip_link()}
      </a>
      <SiteHeader active={active} />
      <main id="main">{children}</main>
      <SiteFooter compact={compactFooter} />
    </>
  );
}

export function PageHero({
  label,
  before,
  after,
  copy,
}: {
  label: string;
  before: string;
  after: string;
  copy: string;
}) {
  return (
    <section className="border-line relative isolate overflow-hidden border-b px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,transparent_49.9%,rgba(170,182,197,.07)_50%,transparent_50.1%),linear-gradient(rgba(170,182,197,.045)_1px,transparent_1px)] bg-[size:100%_100%,100%_56px] opacity-60" />
      <div className="border-blue/10 after:border-blue/10 absolute top-0 -right-20 -z-10 size-[32rem] rounded-full border after:absolute after:inset-10 after:rounded-full after:border" />
      <div className="mx-auto max-w-[1440px]">
        <p className="text-blue font-mono text-[10px] tracking-[.3em]">
          {label}
        </p>
        <h1 className="font-display mt-7 max-w-5xl text-6xl leading-[.92] font-bold tracking-tight sm:text-8xl lg:text-[clamp(6rem,12vw,11rem)]">
          {before}
          <br />
          <span className="text-blue">{after}</span>
        </h1>
        <p className="text-muted mt-8 max-w-2xl text-sm leading-7 sm:text-base">
          {copy}
        </p>
      </div>
    </section>
  );
}

export function GameCard({
  game,
  index,
  description,
  category,
  variant = 'catalog',
}: {
  game: 'leave' | 'tank';
  index: string;
  description: string;
  category: string;
  variant?: 'home' | 'catalog';
}) {
  void variant;
  const title = game === 'leave' ? m.game_title_leave() : m.game_title_tank();
  const image =
    game === 'leave'
      ? '/images/leave-this-place-screenshot.png'
      : '/images/tank-title-screen.png';
  return (
    <article
      id={game === 'leave' ? 'leave-this-place' : 'tank'}
      className="group border-line bg-surface hover:border-blue/50 overflow-hidden rounded-sm border transition duration-500 hover:-translate-y-1"
    >
      <div className="bg-surface-raised relative aspect-[1.78] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-[1.035]"
        />
        <div className="from-page/75 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
        <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[.22em] text-white/75">
          {m.game_number_label()} // {index}
        </span>
        <span className="bg-page/50 absolute bottom-5 left-5 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[9px] tracking-[.18em] text-white backdrop-blur">
          {category}
        </span>
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl font-bold sm:text-4xl">
            {title}
          </h3>
          <ArrowUpRight
            className="text-blue mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            size={20}
          />
        </div>
        <p className="text-muted mt-4 max-w-xl text-sm leading-7">
          {description}
        </p>
      </div>
    </article>
  );
}

export function StudioBanner({
  before,
  middle,
  after,
  copy,
  label,
  link,
}: {
  before: string;
  middle: string;
  after: string;
  copy: string;
  label: string;
  link?: { href: string; text: string };
}) {
  return (
    <section className="border-line bg-surface relative isolate overflow-hidden border-y px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="border-blue/10 absolute -top-40 -right-16 -z-10 size-[34rem] rounded-full border shadow-[0_0_100px_rgba(0,201,255,.08)]" />
      <div className="mx-auto grid max-w-[1440px] items-end gap-10 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-blue font-mono text-[10px] tracking-[.3em]">
            {label}
          </p>
          <h2 className="font-display mt-6 text-5xl leading-[.95] font-bold sm:text-7xl">
            {before}
            <br />
            {middle && (
              <>
                <span className="text-blue">{middle}</span>
                <br />
              </>
            )}
            {after}
          </h2>
        </div>
        <div>
          <p className="text-muted max-w-lg text-sm leading-7">{copy}</p>
          {link && (
            <a
              href={link.href}
              className="border-blue/50 text-blue hover:border-blue mt-7 inline-flex items-center gap-3 border-b pb-2 text-xs font-semibold tracking-[.14em] transition"
            >
              {link.text}
              <ArrowRight size={15} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function ScrollCue({ label }: { label: string }) {
  return (
    <div className="text-subtle mt-14 flex items-center gap-3 font-mono text-[9px] tracking-[.26em]">
      <span className="border-line text-blue grid size-9 place-items-center rounded-full border">
        <ArrowDown size={14} />
      </span>
      {label}
    </div>
  );
}

export function ContactEmailCard() {
  return (
    <div className="border-line bg-surface border p-7 sm:p-9">
      <div className="flex items-center justify-between gap-5">
        <span className="text-blue font-mono text-[9px] tracking-[.25em]">
          {m.contact_card_label()}
        </span>
        <Mail className="text-blue" size={18} />
      </div>
      <h3 className="font-display mt-7 text-3xl font-bold">
        {m.contact_card_title()}
      </h3>
      <p className="text-muted mt-3 text-sm leading-7">
        {m.contact_card_description()}
      </p>
      <a
        href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
        className="border-line mt-7 flex flex-wrap items-center justify-between gap-3 border-y py-4 text-sm"
      >
        <span className="break-all">{m.contact_email()}</span>
        <MoveUpRight size={16} className="text-blue shrink-0" />
      </a>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
          className="bg-blue text-page hover:bg-blue-strong px-5 py-3 text-[10px] font-bold tracking-[.12em] transition"
        >
          {m.contact_send_email()}
        </a>
        <a
          href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(m.contact_email())}`}
          target="_blank"
          rel="noreferrer"
          className="border-line text-muted hover:border-blue hover:text-blue border px-5 py-3 text-[10px] font-bold tracking-[.12em] transition"
        >
          {m.contact_open_gmail()}
        </a>
      </div>
      <p className="text-subtle mt-5 text-xs">{m.contact_note()}</p>
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-blue mb-5 font-mono text-[9px] tracking-[.28em]">
      {children}
    </p>
  );
}
