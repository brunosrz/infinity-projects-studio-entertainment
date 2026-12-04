import { createFileRoute } from '@tanstack/react-router';
import { m } from '../paraglide/messages.js';
import { PageHero, SiteLayout } from '../components/Site.js';
import { getPageMeta } from '../utils/page-meta.js';

export const Route = createFileRoute('/about')({
  head: () =>
    getPageMeta('/about', m.about_meta_title(), m.about_meta_description()),
  component: AboutPage,
});

function AboutPage() {
  const sections = [
    {
      label: '01 / INFINITY PROJECTS',
      title: m.about_who_title(),
      paragraphs: [m.about_who_body_one(), m.about_who_body_two()],
    },
    {
      label: m.about_section_craft(),
      title: m.about_what_title(),
      paragraphs: [m.about_what_body_one(), m.about_what_body_two()],
    },
    {
      label: m.about_section_future(),
      title: m.about_vision_title(),
      paragraphs: [m.about_vision_body_one(), m.about_vision_body_two()],
    },
    {
      label: m.about_section_promise(),
      title: m.about_commitment_title(),
      paragraphs: [m.about_commitment()],
      quote: m.about_quote(),
    },
  ];

  return (
    <SiteLayout active="about">
      <PageHero
        label="INFINITY PROJECTS / STUDIO"
        before={m.about_title_before()}
        after={m.about_title_after()}
        copy={m.about_intro()}
      />
      <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {sections.map(({ label, title, paragraphs, quote }) => (
            <article
              key={label}
              className="border-line bg-surface relative isolate overflow-hidden rounded-[1rem] border p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="border-blue/10 pointer-events-none absolute -top-16 -right-16 size-48 rounded-full border"
              />
              <div className="relative z-10">
                <p className="text-blue font-mono text-[9px] tracking-[.28em]">
                  {label}
                </p>
                <h2 className="font-display mt-4 text-3xl leading-tight font-bold sm:text-4xl">
                  {title}
                </h2>
                <div className="border-line text-muted mt-5 space-y-4 border-t pt-5 text-sm leading-7 sm:text-base">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {quote && (
                  <blockquote className="border-blue/60 font-display mt-5 border-l-2 pl-4 text-lg leading-snug font-semibold sm:text-xl">
                    “{quote}”
                  </blockquote>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
