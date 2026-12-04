import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { m } from '../../paraglide/messages.js';
import {
  siteInstagramUrl,
  siteItchUrl,
  siteWhatsappUrl,
  siteYoutubeUrl,
} from './site-config';
import { BrandIcon } from './BrandIcon';

export function ContactEmailCard() {
  return (
    <div className="border-line bg-surface relative isolate overflow-hidden rounded-[.95rem] border p-6">
      <div
        aria-hidden="true"
        className="border-blue/15 after:border-blue/10 pointer-events-none absolute -top-16 -right-16 size-48 rounded-full border after:absolute after:inset-7 after:rounded-full after:border"
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="text-blue font-mono text-[9px] tracking-[.25em]">
            {m.contact_card_label()}
          </span>
          <Mail className="text-blue" size={18} />
        </div>
        <h3 className="font-display mt-6 text-3xl font-bold">
          {m.contact_card_title()}
        </h3>
        <p className="text-muted mt-3 text-sm leading-7">
          {m.contact_card_description()}
        </p>
        <div className="mt-6 divide-y divide-white/[0.06]">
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
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`mailto:${m.contact_email()}?subject=${encodeURIComponent(m.contact_email_subject())}`}
            className="bg-blue hover:bg-blue-hover text-page inline-flex items-center gap-2 rounded-[.6rem] px-3.5 py-3 text-[10px] font-bold tracking-[.12em] transition"
          >
            <Mail size={14} aria-hidden="true" />
            {m.contact_email_cta()}
          </a>
          <a
            href={siteInstagramUrl}
            target="_blank"
            rel="noreferrer"
            className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-3.5 py-3 text-[10px] font-bold tracking-[.12em] transition"
          >
            <BrandIcon name="instagram" size={14} />
            {m.social_instagram()}
          </a>
          <a
            href={siteItchUrl}
            target="_blank"
            rel="noreferrer"
            className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-3.5 py-3 text-[10px] font-bold tracking-[.12em] transition"
          >
            <BrandIcon name="itchio" size={14} />
            {m.social_itch()}
          </a>
          <a
            href={siteWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-3.5 py-3 text-[10px] font-bold tracking-[.12em] transition"
          >
            <BrandIcon name="whatsapp" size={14} />
            {m.social_whatsapp()}
          </a>
          <a
            href={siteYoutubeUrl}
            target="_blank"
            rel="noreferrer"
            className="border-line text-muted hover:border-blue hover:text-blue inline-flex items-center gap-2 rounded-[.6rem] border px-3.5 py-3 text-[10px] font-bold tracking-[.12em] transition"
          >
            <BrandIcon name="youtube" size={14} />
            {m.social_youtube()}
          </a>
        </div>
        <p className="text-subtle mt-4 text-xs">{m.contact_note()}</p>
      </div>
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
