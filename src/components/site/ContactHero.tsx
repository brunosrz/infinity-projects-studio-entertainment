import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { siteWhatsappUrl } from './site-config';
import { ContactHeroVisual } from './ContactHeroVisual';

export function ContactHero() {
  return (
    <section className="border-line relative isolate flex min-h-[540px] items-center overflow-hidden border-b px-5 py-12 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_50%,rgba(51,153,255,.13),transparent_43%),radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:auto,22px_22px] opacity-70" />
      <div className="border-blue/15 after:border-blue/10 pointer-events-none absolute top-1/2 -right-48 -z-10 size-[min(76vw,720px)] -translate-y-1/2 rounded-full border after:absolute after:inset-[12%] after:rounded-full after:border" />
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-8 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,.95fr)]">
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
              href={siteWhatsappUrl}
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
        <div className="relative z-10">
          <ContactHeroVisual />
        </div>
      </div>
    </section>
  );
}
