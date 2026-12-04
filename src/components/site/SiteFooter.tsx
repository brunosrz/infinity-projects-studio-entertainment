import { MessageCircle } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { localizeHref } from '../../paraglide/runtime.js';
import { siteInstagramUrl, siteWhatsappUrl } from './site-config';
import { BrandWordmark } from './BrandWordmark';
import { InstagramMark } from './InstagramMark';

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
            href={siteInstagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <InstagramMark />
            {m.social_instagram()}
          </a>
          <a
            href={siteWhatsappUrl}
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
