import type { ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Infinity as InfinitySymbol,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { m } from '../paraglide/messages.js';
import { getLocale, localizeHref } from '../paraglide/runtime.js';

const paths = {
  home: '/',
  about: '/about',
  contact: '/contact',
};
const instagramUrl = 'https://www.instagram.com/infinityprojectsstudio/';
const whatsappUrl = 'https://wa.me/5522988154291';

type PageKey = keyof typeof paths;

function InstagramMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      translate="no"
      className={`notranslate brand-wordmark ${compact ? 'brand-wordmark-compact' : ''}`}
    >
      <span className="brand-wordmark-line">INFINITY</span>
      <span className="brand-wordmark-line brand-wordmark-projects">
        PROJECTS
      </span>
      <span className="brand-wordmark-subtitle">STUDIO ENTERTAINMENT</span>
    </span>
  );
}

export function SiteHeader({ active }: { active: PageKey }) {
  const locale = getLocale();
  const otherLocale = locale === 'pt' ? 'en' : 'pt';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navItems: { id: string; key: PageKey; label: string; href: string }[] =
    [
      { id: 'home', key: 'home', label: m.nav_home(), href: localizeHref('/') },
      {
        id: 'projects',
        key: 'home',
        label: m.nav_projects(),
        href: localizeHref('/#projects'),
      },
      {
        id: 'about',
        key: 'about',
        label: m.nav_about(),
        href: localizeHref(paths.about),
      },
    ];

  useEffect(() => {
    if (!menuOpen) return;

    function closeMenuOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    window.addEventListener('keydown', closeMenuOnEscape);
    return () => window.removeEventListener('keydown', closeMenuOnEscape);
  }, [menuOpen]);

  return (
    <header className="border-line bg-page/80 sticky top-0 z-30 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-[calc(100%-2rem)] max-w-[1160px] items-center justify-between sm:h-[72px]">
        <a
          href={localizeHref('/')}
          aria-label={m.site_logo_aria()}
          className="flex items-center gap-2.5"
        >
          <BrandWordmark />
        </a>
        <nav
          aria-label={m.footer_navigation()}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={
                active === item.key && item.id !== 'projects'
                  ? 'page'
                  : undefined
              }
              className={`hover:text-ink rounded-[.55rem] px-3 py-2 text-xs font-medium transition-colors ${active === item.key ? 'text-ink' : 'text-muted'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={localizeHref(paths.contact)}
            aria-current={active === 'contact' ? 'page' : undefined}
            className="bg-blue hover:bg-blue-hover text-page hidden h-[38px] items-center gap-1 rounded-[.6rem] px-3 text-xs font-semibold transition md:inline-flex"
          >
            {m.nav_contact()}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={localizeHref(paths[active], { locale: otherLocale })}
            aria-label={m.language_switch_aria({
              current: locale === 'en' ? 'English' : 'Português',
              target: otherLocale === 'en' ? 'English' : 'Português',
            })}
            className="locale-toggle"
          >
            <span aria-hidden="true">{locale === 'pt' ? 'PT' : 'EN'}</span>
            <span className="locale-toggle-divider" aria-hidden="true">
              /
            </span>
            <span className="locale-toggle-next" aria-hidden="true">
              {otherLocale === 'pt' ? 'PT' : 'EN'}
            </span>
          </a>
          <button
            type="button"
            ref={menuToggleRef}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? m.nav_close_menu() : m.nav_open_menu()}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="border-line text-muted grid size-[38px] place-items-center rounded-[.6rem] border md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        hidden={!menuOpen}
        className="border-line bg-surface absolute inset-x-4 top-[calc(100%+.5rem)] grid gap-1 rounded-[.9rem] border p-2 shadow-2xl md:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className={`flex min-h-11 items-center rounded-[.55rem] px-4 py-3 text-sm ${active === item.key ? 'bg-card text-ink' : 'text-muted'}`}
          >
            {item.label}
          </a>
        ))}
        <a
          href={localizeHref(paths.contact)}
          onClick={() => setMenuOpen(false)}
          className="bg-blue hover:bg-blue-hover text-page mt-1 flex min-h-11 items-center justify-between rounded-[.6rem] px-4 py-3 text-sm font-semibold"
        >
          {m.nav_contact()}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1160px] flex-col items-start justify-between gap-5 py-6 sm:flex-row sm:items-center">
        <a href={localizeHref('/')} className="flex items-center gap-2.5">
          <BrandWordmark compact />
        </a>
        <p className="text-subtle text-xs">{m.footer_tagline()}</p>
        <div className="text-subtle flex flex-wrap items-center gap-4 text-xs">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <InstagramMark />
            {m.social_instagram()}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {m.social_whatsapp()}
          </a>
          <span>{m.footer_copyright()}</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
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
      <SiteFooter />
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
    <section className="border-line relative isolate flex min-h-[540px] items-center overflow-hidden border-b px-5 py-12 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:22px_22px] opacity-[.12]" />
      <div className="border-blue/10 after:border-blue/10 absolute -top-24 -right-20 -z-10 size-[32rem] rounded-full border after:absolute after:inset-10 after:rounded-full after:border" />
      <div className="mx-auto grid max-w-[1160px] gap-8 md:grid-cols-[1.05fr_.95fr] md:items-center md:gap-12">
        <p className="text-blue font-mono text-[10px] tracking-[.3em]">
          {label}
        </p>
        <h1 className="font-display mt-7 max-w-5xl text-6xl leading-[.92] font-bold tracking-tight sm:text-8xl lg:text-[clamp(5rem,9vw,8rem)]">
          {before}
          <br />
          <span className="text-blue">{after}</span>
        </h1>
        <div>
          <p className="text-muted max-w-2xl text-sm leading-7 sm:text-base">
            {copy}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContactHero() {
  return (
    <section className="border-line relative isolate flex min-h-[540px] items-center overflow-hidden border-b px-5 py-12 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_50%,rgba(51,153,255,.13),transparent_43%),radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:auto,22px_22px] opacity-70" />
      <div className="border-blue/15 after:border-blue/10 pointer-events-none absolute top-1/2 -right-48 -z-10 size-[min(76vw,720px)] -translate-y-1/2 rounded-full border after:absolute after:inset-[12%] after:rounded-full after:border" />
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-12 py-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div className="relative z-10 max-w-2xl">
          <p className="text-blue flex items-center gap-2.5 font-mono text-[10px] tracking-[.28em]">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#3399ff] shadow-[0_0_14px_rgba(51,153,255,.8)]"
            />
            {m.contact_hero_label()}
          </p>
          <h1 className="font-display mt-7 text-[clamp(4rem,8vw,7.5rem)] leading-[.88] font-bold tracking-[-.035em]">
            {m.contact_hero_title_before()}
            <br />
            <span className="text-blue">{m.contact_hero_title_after()}</span>
          </h1>
          <p className="text-muted mt-7 max-w-xl text-sm leading-7 sm:text-base">
            {m.contact_hero_copy()}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-blue hover:bg-blue-hover text-page inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] px-5 py-3 text-xs font-semibold transition"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {m.contact_open_whatsapp()}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
              className="border-line text-ink hover:border-blue inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] border px-5 py-3 text-xs font-medium transition"
            >
              <Mail size={16} aria-hidden="true" />
              {m.contact_send_email()}
            </a>
          </div>
        </div>
        <div className="border-line bg-surface/90 relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[1.1rem] border p-6 shadow-[0_24px_80px_rgba(0,0,0,.28)] sm:p-8">
          <div className="border-blue/15 absolute -top-16 -right-16 size-48 rounded-full border" />
          <p className="text-subtle font-mono text-[9px] tracking-[.28em]">
            {m.contact_card_label()}
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold">
            {m.contact_card_title()}
          </h2>
          <p className="text-muted mt-3 text-sm leading-7">
            {m.contact_card_description()}
          </p>
          <div className="border-line mt-6 grid gap-3 border-t pt-5">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-blue inline-flex min-h-11 items-center gap-3 text-sm transition-colors"
            >
              <InstagramMark size={17} />
              {m.social_instagram()}
              <ArrowUpRight className="ml-auto" size={15} aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-blue inline-flex min-h-11 items-center gap-3 text-sm transition-colors"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {m.social_whatsapp()}
              <ArrowUpRight className="ml-auto" size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GameCard({
  game,
  index,
  description,
  category,
}: {
  game: 'leave' | 'tank';
  index: string;
  description: string;
  category: string;
}) {
  const title = game === 'leave' ? m.game_title_leave() : m.game_title_tank();
  const image =
    game === 'leave'
      ? '/images/leave-this-place-screenshot.png'
      : '/images/tank-title-screen.png';
  return (
    <article
      id={game === 'leave' ? 'leave-this-place' : 'tank'}
      className="group border-line bg-surface hover:border-blue/50 from-card to-page overflow-hidden rounded-[.95rem] border bg-gradient-to-br transition duration-500 hover:-translate-y-1"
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
    <section className="border-line bg-surface relative isolate overflow-hidden border-y px-5 py-12 sm:px-8 lg:px-12">
      <div className="border-blue/10 absolute -top-40 -right-16 -z-10 grid size-[34rem] place-items-center rounded-full border shadow-[0_0_100px_rgba(51,153,255,.06)]">
        <InfinitySymbol
          aria-hidden="true"
          className="infinity-watermark pointer-events-none h-auto w-3/4 text-[#00c9ff]/[0.055]"
          strokeWidth={2.5}
        />
      </div>
      <div className="mx-auto grid max-w-[1160px] items-end gap-10 md:grid-cols-[1.1fr_.9fr]">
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
              className="bg-blue hover:bg-blue-hover text-page mt-7 inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] px-5 py-3 text-xs font-semibold transition"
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

export function ContactEmailCard() {
  return (
    <div className="border-line bg-surface rounded-[.95rem] border p-7 sm:p-9">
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
      <div className="border-line mt-7 divide-y border-y">
        <ContactValueRow
          label={m.contact_email_label()}
          value={m.contact_email()}
          href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
        />
        <ContactValueRow
          label={m.social_whatsapp()}
          value={m.contact_whatsapp_value()}
        />
        <ContactValueRow
          label={m.social_instagram()}
          value={m.contact_instagram_value()}
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
          className="bg-blue hover:bg-blue-hover text-page rounded-[.6rem] px-5 py-3 text-[10px] font-bold tracking-[.12em] transition"
        >
          {m.contact_send_email()}
        </a>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-5 py-3 text-[10px] font-bold tracking-[.12em] transition"
        >
          <InstagramMark size={14} />
          {m.social_instagram()}
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-5 py-3 text-[10px] font-bold tracking-[.12em] transition"
        >
          <MessageCircle size={14} aria-hidden="true" />
          {m.social_whatsapp()}
        </a>
      </div>
      <p className="text-subtle mt-5 text-xs">{m.contact_note()}</p>
    </div>
  );
}

function ContactValueRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex min-h-[58px] items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="text-subtle font-mono text-[9px] tracking-[.16em]">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="text-ink hover:text-blue mt-1 block text-sm break-all"
          >
            {value}
          </a>
        ) : (
          <p className="text-ink mt-1 text-sm break-all">{value}</p>
        )}
      </div>
      <CopyContactButton label={label} value={value} />
    </div>
  );
}

function CopyContactButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void copyValue()}
      aria-label={copied ? m.contact_copied() : m.contact_copy_label({ label })}
      className="border-line text-muted hover:border-blue hover:text-blue grid size-9 shrink-0 place-items-center rounded-[.55rem] border transition-colors"
    >
      {copied ? (
        <Check size={15} aria-hidden="true" />
      ) : (
        <Copy size={15} aria-hidden="true" />
      )}
    </button>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-blue mb-5 font-mono text-[9px] tracking-[.28em]">
      {children}
    </p>
  );
}
