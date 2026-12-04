import { createFileRoute } from '@tanstack/react-router';
import { m } from '../paraglide/messages.js';
import { PageHero, SectionLabel, SiteLayout } from '../components/Site.js';
import { getPageMeta } from '../utils/page-meta.js';

export const Route = createFileRoute('/about')({
  head: () =>
    getPageMeta('/about', m.about_meta_title(), m.about_meta_description()),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout active="about">
      <PageHero
        label="INFINITY PROJECTS / STUDIO"
        before={m.about_title_before()}
        after={m.about_title_after()}
        copy={m.about_intro()}
      />
      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 lg:py-16">
        <section className="border-line grid gap-10 border-b py-12 md:grid-cols-[.7fr_1.3fr] md:gap-16 md:py-20">
          <div>
            <SectionLabel>01 / INFINITY PROJECTS</SectionLabel>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {m.about_who_title()}
            </h2>
          </div>
          <div className="text-muted space-y-6 text-sm leading-8 sm:text-base">
            <p>{m.about_who_body_one()}</p>
            <p>{m.about_who_body_two()}</p>
          </div>
        </section>
        <section className="border-line grid gap-10 border-b py-12 md:grid-cols-[.7fr_1.3fr] md:gap-16 md:py-20">
          <div>
            <SectionLabel>{m.about_section_craft()}</SectionLabel>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {m.about_what_title()}
            </h2>
          </div>
          <div className="text-muted space-y-6 text-sm leading-8 sm:text-base">
            <p>{m.about_what_body_one()}</p>
            <p>{m.about_what_body_two()}</p>
          </div>
        </section>
        <section className="border-line grid gap-10 border-b py-12 md:grid-cols-[.7fr_1.3fr] md:gap-16 md:py-20">
          <div>
            <SectionLabel>{m.about_section_future()}</SectionLabel>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {m.about_vision_title()}
            </h2>
          </div>
          <div className="text-muted space-y-6 text-sm leading-8 sm:text-base">
            <p>{m.about_vision_body_one()}</p>
            <p>{m.about_vision_body_two()}</p>
          </div>
        </section>
        <section className="grid gap-10 py-12 md:grid-cols-[.7fr_1.3fr] md:gap-16 md:py-20">
          <div>
            <SectionLabel>{m.about_section_promise()}</SectionLabel>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {m.about_commitment_title()}
            </h2>
          </div>
          <div>
            <p className="text-muted text-sm leading-8 sm:text-base">
              {m.about_commitment()}
            </p>
            <blockquote className="border-blue font-display mt-12 border-l-2 pl-6 text-2xl leading-snug font-semibold sm:text-3xl">
              “{m.about_quote()}”
            </blockquote>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
