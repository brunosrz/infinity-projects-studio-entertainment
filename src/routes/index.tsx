import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
      <section
        id="inicio"
        className="relative isolate flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden py-14 sm:min-h-[calc(100svh-72px)] sm:py-16"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_12%,rgba(51,153,255,.1),transparent_42%),radial-gradient(ellipse_at_12%_56%,rgba(51,153,255,.045),transparent_45%)]" />
        <div className="border-blue/10 after:border-blue/10 pointer-events-none absolute top-1/2 -right-60 -z-10 size-[min(80vw,900px)] -translate-y-1/2 rounded-full border after:absolute after:inset-[12%] after:rounded-full after:border" />
        <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="relative z-10 max-w-2xl">
            <p className="text-blue flex items-center gap-2.5 font-mono text-[10px] tracking-[.24em]">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-[#77d6a2] shadow-[0_0_14px_rgba(119,214,162,.7)]"
              />
              {m.home_hero_label()}
            </p>
            <h1 className="font-display mt-6 text-[clamp(3.8rem,7.4vw,6.8rem)] leading-[.86] font-bold tracking-[-.035em]">
              {m.home_hero_title_imagine()}
              <br />
              <span className="bg-gradient-to-r from-[#00c9ff] to-[#3399ff] bg-clip-text text-transparent">
                {m.home_hero_title_create()}
              </span>
              <br />
              {m.home_hero_title_experience()}
            </h1>
            <p className="text-muted mt-7 max-w-xl text-sm leading-7 sm:text-base">
              {m.home_hero_copy()}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={localizeHref('/games')}
                className="bg-blue hover:bg-blue-hover text-page inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] px-5 py-3 text-xs font-semibold transition"
              >
                {m.home_hero_primary()}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={localizeHref('/sobre')}
                className="border-line text-ink hover:border-blue hover:text-ink inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] border px-4 py-3 text-xs font-medium transition"
              >
                {m.home_hero_about()}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
            <div
              aria-hidden="true"
              className="border-blue/15 absolute inset-[6%] rounded-full border"
            />
            <div
              aria-hidden="true"
              className="border-line absolute inset-[18%] rounded-full border border-dashed"
            />
            <div
              aria-hidden="true"
              className="border-blue/20 absolute inset-[29%] rounded-full border"
            />
            <div className="border-blue/20 bg-surface/90 relative grid size-[48%] place-items-center border shadow-[0_20px_90px_rgba(0,0,0,.45)] backdrop-blur">
              <div className="border-line absolute inset-3 border" />
              <span
                aria-hidden="true"
                className="text-blue-strong/10 font-sans text-[clamp(7rem,20vw,11rem)] leading-[.8] font-black tracking-[-.12em]"
              >
                IP
              </span>
              <span
                aria-hidden="true"
                className="from-blue/0 via-blue/40 to-blue/0 absolute bottom-[18%] h-px w-[42%] bg-gradient-to-r"
              />
              <span className="text-subtle absolute bottom-6 font-mono text-[8px] tracking-[.3em]">
                {m.home_hero_art_caption()}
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
        <div className="mx-auto mt-4 w-[calc(100%-2rem)] max-w-[1160px] lg:mt-0">
          <ScrollCue label={m.home_scroll()} />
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
