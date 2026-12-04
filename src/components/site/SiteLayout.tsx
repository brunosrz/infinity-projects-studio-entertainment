import type { ReactNode } from 'react';
import { m } from '../../paraglide/messages.js';
import type { SitePageKey } from './site-config';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function SiteLayout({
  active,
  children,
}: {
  active: SitePageKey;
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
