import { createFileRoute } from '@tanstack/react-router';
import { m } from '../paraglide/messages.js';
import { PageHero, SiteLayout } from '../components/Site.js';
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
      color: 'bg-gradient-to-br from-[#174c77] to-[#2d88c9]',
    },
    {
      number: '02',
      label: m.about_section_craft(),
      title: m.about_what_title(),
      paragraphs: [m.about_what_body_one(), m.about_what_body_two()],
      color: 'bg-gradient-to-br from-[#0e5b70] to-[#178fa5]',
    },
    {
      number: '03',
      label: m.about_section_future(),
      title: m.about_vision_title(),
      paragraphs: [m.about_vision_body_one(), m.about_vision_body_two()],
      color: 'bg-gradient-to-br from-[#324b89] to-[#527bd0]',
    },
    {
      number: '04',
      label: m.about_section_promise(),
      title: m.about_commitment_title(),
      paragraphs: [m.about_commitment()],
      quote: m.about_quote(),
      color: 'bg-gradient-to-br from-[#164c8d] to-[#2f7ec2]',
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
                  className={`border-line bg-surface mx-auto grid max-w-[1160px] overflow-hidden rounded-[1.5rem] border shadow-2xl shadow-black/20 lg:min-h-[28rem] ${columns}`}
                >
                  <div
                    className={`relative flex min-h-72 flex-col justify-between overflow-hidden p-7 text-white sm:p-10 ${color} ${reverse ? 'lg:order-2' : ''}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-12 size-64 rounded-full border border-white/15"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full border border-white/10"
                    />
                    <span className="relative font-mono text-[10px] tracking-[.3em] text-white/70 sm:text-xs">
                      {label}
                    </span>
                    <h2 className="font-display relative mt-12 text-5xl leading-none font-semibold tracking-[-.04em] sm:text-6xl">
                      {title}
                    </h2>
                  </div>
                  <div
                    className={`flex flex-col justify-center gap-5 p-7 sm:p-10 lg:p-12 ${reverse ? 'lg:order-1' : ''}`}
                  >
                    <div className="text-muted space-y-4 text-sm leading-7 sm:text-base sm:leading-8">
                      {paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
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
