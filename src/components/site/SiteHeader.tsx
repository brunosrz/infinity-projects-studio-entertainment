import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { m } from '../../paraglide/messages.js';
import { getLocale, localizeHref } from '../../paraglide/runtime.js';
import { sitePaths as paths, type SitePageKey } from './site-config';
import { BrandWordmark } from './BrandWordmark';

export function SiteHeader({ active }: { active: SitePageKey }) {
  const locale = getLocale();
  const otherLocale = locale === 'pt' ? 'en' : 'pt';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navItems: {
    id: string;
    key: SitePageKey;
    label: string;
    href: string;
  }[] = [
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
