import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Lightbulb, MessageCircle, Sparkles } from 'lucide-react';
import { m } from '../paraglide/messages.js';
import {
  ContactEmailCard,
  PageHero,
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
    <SiteLayout active="contact" compactFooter>
      <PageHero
        label={m.contact_hero_label()}
        before={m.contact_hero_title_before()}
        after={m.contact_hero_title_after()}
        copy={m.contact_hero_copy()}
      />
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 lg:px-12 lg:py-28">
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
              <div key={mark} className="flex gap-5 py-5">
                <span className="text-subtle font-mono text-[9px] tracking-widest">
                  {mark}
                </span>
                <span className="border-line text-blue grid size-10 shrink-0 place-items-center border">
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="text-muted mt-2 text-xs leading-6">{text}</p>
                </div>
                <ArrowUpRight
                  className="text-subtle ml-auto shrink-0"
                  size={15}
                />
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
