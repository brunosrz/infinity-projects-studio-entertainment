import { AtSign, ExternalLink, MessageCircle } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { localizeHref } from '../../paraglide/runtime.js';
import {
  siteInstagramUrl,
  siteItchUrl,
  siteThreadsUrl,
  siteWhatsappUrl,
  siteYoutubeUrl,
} from './site-config';
import { BrandWordmark } from './BrandWordmark';
import { InstagramMark } from './InstagramMark';

function YoutubeMark() {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12s0-3.4-.44-5.02a2.8 2.8 0 0 0-1.97-1.97C18 4.56 12 4.56 12 4.56s-6 0-7.59.45a2.8 2.8 0 0 0-1.97 1.97C2 8.6 2 12 2 12s0 3.4.44 5.02a2.8 2.8 0 0 0 1.97 1.97c1.59.45 7.59.45 7.59.45s6 0 7.59-.45a2.8 2.8 0 0 0 1.97-1.97C22 15.4 22 12 22 12Z" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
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
          <a
            href={siteYoutubeUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <YoutubeMark />
            {m.social_youtube()}
          </a>
          <a
            href={siteItchUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <ExternalLink size={14} aria-hidden="true" />
            {m.social_itch()}
          </a>
          <a
            href={siteThreadsUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue inline-flex items-center gap-2 transition-colors"
          >
            <AtSign size={14} aria-hidden="true" />
            {m.social_threads()}
          </a>
          <span>{m.footer_copyright()}</span>
        </div>
      </div>
    </footer>
  );
}
