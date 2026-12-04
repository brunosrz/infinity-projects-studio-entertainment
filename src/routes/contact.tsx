import { createFileRoute } from '@tanstack/react-router';
import { Lightbulb, MessageCircle, Sparkles } from 'lucide-react';
import { m } from '../paraglide/messages.js';
import {
  ContactHero,
  ContactEmailCard,
  SectionLabel,
  SiteLayout,
  StudioBanner,
} from '../components/Site.js';
import { getPageMeta } from '../utils/page-meta.js';

export const Route = createFileRoute('/contact')({
  head: () =>
    getPageMeta(
      '/contact',
      m.contact_meta_title(),
      m.contact_meta_description(),
    ),
  component: ContactPage,
});

function ContactPage() {
  const features = [
    {
      icon: MessageCircle,
      title: m.contact_feature_one_title(),
      text: m.contact_feature_one_description(),
      mark: '01',
    },
    {
      icon: Lightbulb,
      title: m.contact_feature_two_title(),
      text: m.contact_feature_two_description(),
      mark: '02',
    },
    {
      icon: Sparkles,
      title: m.contact_feature_three_title(),
      text: m.contact_feature_three_description(),
      mark: '03',
    },
  ];
  return (
    <SiteLayout active="contact">
      <ContactHero />
      <section className="mx-auto grid max-w-[1160px] gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div>
          <SectionLabel>{m.contact_hero_label()}</SectionLabel>
          <h2 className="font-display max-w-xl text-5xl leading-[.95] font-bold sm:text-6xl">
            {m.contact_info_title_before()}{' '}
            <span className="text-blue">{m.contact_info_title_after()}</span>
          </h2>
          <p className="text-muted mt-6 max-w-lg text-sm leading-7">
            {m.contact_info_copy()}
          </p>
          <div className="divide-line border-line mt-10 divide-y border-y">
            {features.map(({ icon: Icon, title, text, mark }) => (
              <div
                key={mark}
                className="grid grid-cols-[1.5rem_2.75rem_minmax(0,1fr)] items-start gap-4 py-5 sm:gap-5"
              >
                <span className="text-subtle pt-1.5 font-mono text-[9px] tracking-widest">
                  {mark}
                </span>
                <span className="border-line bg-surface/70 text-blue grid size-11 shrink-0 place-items-center rounded-xl border">
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="text-muted mt-1.5 text-xs leading-6">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="self-center">
          <ContactEmailCard />
        </div>
      </section>
      <StudioBanner
        label={m.contact_bottom_copy()}
        before={m.contact_bottom_title_before()}
        middle=""
        after={m.contact_bottom_title_after()}
        copy={m.contact_bottom_copy()}
      />
    </SiteLayout>
  );
}
