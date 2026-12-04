import { createFileRoute } from '@tanstack/react-router';
import { m } from '../paraglide/messages.js';
import { PageHero, SiteLayout } from '../components/Site.js';
import { AboutHeroVisual } from '../components/site/AboutHeroVisual';
import { getPageMeta } from '../utils/page-meta.js';

export const Route = createFileRoute('/about')({
  head: () =>
    getPageMeta('/about', m.about_meta_title(), m.about_meta_description()),
  component: AboutPage,
});

export function AboutPage() {
  const sections = [
    {
      number: '01',
      label: '01 / INFINITY PROJECTS',
      title: m.about_who_title(),
      paragraphs: [m.about_who_body_one(), m.about_who_body_two()],
      color: 'bg-gradient-to-br from-[#174a8b] to-[#3985ce]',
    },
    {
      number: '02',
      label: m.about_section_craft(),
      title: m.about_what_title(),
      paragraphs: [m.about_what_body_one(), m.about_what_body_two()],
      color: 'bg-gradient-to-br from-[#174a8b] to-[#3985ce]',
    },
    {
      number: '03',
      label: m.about_section_future(),
      title: m.about_vision_title(),
      paragraphs: [m.about_vision_body_one(), m.about_vision_body_two()],
      color: 'bg-gradient-to-br from-[#174a8b] to-[#3985ce]',
    },
    {
      number: '04',
      label: m.about_section_promise(),
      title: m.about_commitment_title(),
      paragraphs: [m.about_commitment()],
      quote: m.about_quote(),
      color: 'bg-gradient-to-br from-[#174a8b] to-[#3985ce]',
    },
  ];

  return (
    <SiteLayout active="about">
      <PageHero
        label="INFINITY PROJECTS / STUDIO"
        before={m.about_title_before()}
        after={m.about_title_after()}
        copy={m.about_intro()}
        visual={<AboutHeroVisual />}
      />
      <div>
        {sections.map(
          ({ number, label, title, paragraphs, quote, color }, index) => {
            const reverse = index % 2 === 1;
            const columns = reverse
              ? 'lg:grid-cols-[minmax(0,.7fr)_minmax(17rem,.3fr)]'
              : 'lg:grid-cols-[minmax(17rem,.3fr)_minmax(0,.7fr)]';

            return (
              <section key={number} className="px-5 py-8 sm:px-8 sm:py-10">
                <article
                  className={`mx-auto grid max-w-[1160px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#1a1a1e] shadow-2xl shadow-black/20 ${columns}`}
                >
                  <div
                    className={`relative flex flex-col justify-between overflow-hidden p-7 text-white sm:p-10 ${color} ${reverse ? 'lg:order-2' : ''}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-12 size-64 rounded-full border border-[#a6d1ff]/35"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full border border-[#3399ff]/30"
                    />
                    <span className="relative font-mono text-[10px] tracking-[.3em] text-white/70 sm:text-xs">
                      {label}
                    </span>
                    <h2 className="font-display relative mt-12 text-5xl leading-none font-semibold tracking-[-.07em] sm:text-6xl">
                      {title}
                    </h2>
                  </div>
                  <div
                    className={`flex flex-col gap-5 p-7 sm:p-10 ${reverse ? 'lg:order-1' : ''}`}
                  >
                    <div className="flex flex-col gap-5">
                      {paragraphs[0] && (
                        <p className="text-lg leading-relaxed font-medium text-white sm:text-xl">
                          {paragraphs[0]}
                        </p>
                      )}
                      <div className="text-muted space-y-4 text-sm leading-7 sm:text-base sm:leading-8">
                        {paragraphs.slice(1).map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                    {quote && (
                      <blockquote className="border-blue/60 font-display mt-2 border-l-2 pl-4 text-lg leading-snug font-semibold sm:text-xl">
                        “{quote}”
                      </blockquote>
                    )}
                  </div>
                </article>
              </section>
            );
          },
        )}
      </div>
    </SiteLayout>
  );
}
