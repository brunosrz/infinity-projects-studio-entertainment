import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { m } from '../paraglide/messages.js';
import { localizeHref } from '../paraglide/runtime.js';
import { getPageMeta } from '../utils/page-meta';
import {
  GameCard,
  ScrollCue,
  SiteLayout,
  StudioBanner,
} from '../components/Site';

export const Route = createFileRoute('/')({
  head: () => getPageMeta('/', m.home_meta_title(), m.home_meta_description()),
  component: HomePage,
});

export function HomePage() {
  return (
    <SiteLayout active="home">
      <section className="relative isolate flex min-h-[calc(100svh-64px)] items-center overflow-hidden px-5 py-16 sm:min-h-[calc(100svh-72px)] sm:px-8 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,rgba(51,153,255,.12),transparent_48%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:22px_22px] opacity-[.12]" />
        <div className="border-blue/15 after:border-blue/10 before:border-blue/10 absolute top-1/2 -right-28 -z-10 aspect-square w-[min(75vw,760px)] -translate-y-1/2 rounded-full border before:absolute before:inset-[22%] before:rounded-full before:border before:content-[''] after:absolute after:inset-[10%] after:rounded-full after:border after:content-['']" />
        <div className="bg-blue absolute top-[23%] right-[17%] -z-10 size-2 rounded-full shadow-[0_0_24px_6px_rgba(51,153,255,.4)]" />
        <div className="mx-auto grid w-full max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10 max-w-3xl">
            <p className="text-blue font-mono text-[10px] tracking-[.32em]">
              {m.home_hero_label()}
            </p>
            <h1 className="font-display mt-7 text-[clamp(4rem,8.2vw,7.4rem)] leading-[.86] font-bold tracking-[-.035em]">
              {m.home_hero_title_imagine()}
              <br />
              <span className="text-blue">{m.home_hero_title_create()}</span>
              <br />
              {m.home_hero_title_experience()}
            </h1>
            <p className="text-muted mt-9 max-w-xl text-sm leading-7 sm:text-base">
              {m.home_hero_copy()}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={localizeHref('/games')}
                className="bg-blue hover:bg-blue-hover text-page inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] px-5 py-3 text-[10px] font-bold tracking-[.1em] transition"
              >
                {m.home_hero_primary()}
                <ArrowUpRight size={15} />
              </a>
              <a
                href={localizeHref('/sobre')}
                className="border-line text-ink hover:border-blue hover:text-blue inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] border px-5 py-3 text-[10px] font-bold tracking-[.1em] transition"
              >
                {m.home_hero_about()}
              </a>
            </div>
            <ScrollCue label={m.home_scroll()} />
          </div>
          <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center">
            <div className="border-blue/15 absolute inset-[8%] rounded-full border" />
            <div className="border-line absolute inset-[20%] rounded-full border border-dashed" />
            <div className="border-blue/20 absolute inset-[34%] rounded-full border shadow-[0_0_100px_rgba(51,153,255,.08)]" />
            <div className="border-line bg-surface/90 relative grid size-[48%] place-items-center rounded-[1.7rem] border shadow-[0_20px_90px_rgba(0,0,0,.45)] backdrop-blur">
              <div className="border-line absolute inset-3 rounded-[1.1rem] border" />
              <span className="font-display text-blue text-[clamp(5rem,12vw,8rem)] leading-none font-bold tracking-[-.1em]">
                IP
              </span>
              <span className="text-subtle absolute bottom-6 font-mono text-[8px] tracking-[.3em]">
                IP / STUDIO
              </span>
            </div>
            <span className="to-blue/50 absolute top-[33%] left-[5%] h-px w-[22%] bg-gradient-to-r from-transparent" />
            <span className="from-blue/50 absolute right-[3%] bottom-[23%] h-px w-[28%] bg-gradient-to-r to-transparent" />
            <span className="text-subtle absolute top-[19%] right-[11%] font-mono text-[8px] tracking-[.24em]">
              EST. 2021
            </span>
            <span className="text-subtle absolute bottom-[15%] left-[11%] font-mono text-[8px] tracking-[.24em]">
              CREATIVE STUDIO
            </span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1160px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-blue font-mono text-[10px] tracking-[.28em]">
              {m.home_section_games_label()}
            </p>
            <h2 className="font-display mt-4 text-5xl leading-none font-bold sm:text-7xl">
              {m.home_section_games_title()}
            </h2>
          </div>
          <p className="text-muted max-w-md text-sm leading-7">
            {m.home_section_games_copy()}
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <GameCard
            game="leave"
            index="01"
            category={m.game_category_leave()}
            description={m.game_description_leave_home()}
          />
          <GameCard
            game="tank"
            index="02"
            category={m.game_category_tank()}
            description={m.game_description_tank_home()}
          />
        </div>
      </section>
      <StudioBanner
        label={m.home_studio_label()}
        before={m.home_studio_title_before()}
        middle={m.home_studio_title_middle()}
        after={m.home_studio_title_after()}
        copy={m.home_studio_copy()}
        link={{
          href: localizeHref('/sobre'),
          text: m.home_studio_link(),
        }}
      />
    </SiteLayout>
  );
}
