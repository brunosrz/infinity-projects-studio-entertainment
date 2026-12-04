import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Globe2, Sparkles } from 'lucide-react';
import { m } from '../paraglide/messages.js';
import { localizeHref } from '../paraglide/runtime.js';
import { getPageMeta } from '../utils/page-meta';
import {
  GameCard,
  BrandMark,
  ScrollCue,
  SiteLayout,
  StudioBanner,
} from '../components/Site';
import Reveal from '../components/Reveal';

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
              <span className="text-blue">{m.home_hero_title_create()}</span>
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
                href={localizeHref('/contact')}
                className="border-line text-ink hover:border-blue hover:text-ink inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] border px-4 py-3 text-xs font-medium transition"
              >
                {m.home_hero_secondary()}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="text-subtle mt-7 flex items-center gap-2 font-mono text-[9px] tracking-[.12em]">
              <Globe2 size={14} aria-hidden="true" />
              {m.home_hero_location()}
            </p>
          </div>

          <Reveal className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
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
            <BrandMark className="hero-brand-mark" />
            <div className="border-line bg-surface/95 absolute right-0 bottom-[12%] left-0 overflow-hidden rounded-[1rem] border shadow-[0_24px_80px_rgba(0,0,0,.48)] backdrop-blur-xl">
              <div className="border-line flex h-10 items-center gap-1.5 border-b px-4">
                <span className="size-2 rounded-full bg-[#f87171]" />
                <span className="size-2 rounded-full bg-[#fbbf24]" />
                <span className="size-2 rounded-full bg-[#77d6a2]" />
                <span className="text-subtle ml-2 font-mono text-[9px] tracking-[.08em]">
                  ~/infinity/projects
                </span>
              </div>
              <div className="space-y-3 p-5 font-mono text-[10px] leading-relaxed sm:p-6 sm:text-xs">
                <p className="text-muted">
                  <span className="text-blue">$</span>{' '}
                  {m.home_hero_terminal_command()}
                </p>
                <p className="text-ink">{m.home_hero_terminal_label()}</p>
                <p className="text-subtle">
                  <span className="text-blue">01</span> /{' '}
                  {m.home_hero_terminal_line1()}
                </p>
                <p className="text-subtle">
                  <span className="text-blue">02</span> /{' '}
                  {m.home_hero_terminal_line2()}
                </p>
                <p className="text-subtle">
                  <span className="text-blue">03</span> /{' '}
                  {m.home_hero_terminal_line3()}
                  <span
                    aria-hidden="true"
                    className="bg-blue ml-1 inline-block h-3 w-1 animate-pulse align-middle"
                  />
                </p>
              </div>
            </div>
            <div className="border-line bg-surface text-muted absolute top-[12%] right-[-2%] flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[9px] tracking-[.08em] shadow-lg sm:right-[-4%] sm:px-4 sm:text-[10px]">
              <Sparkles size={13} className="text-blue" aria-hidden="true" />
              {m.home_hero_status()}
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-4 w-[calc(100%-2rem)] max-w-[1160px] lg:mt-0">
          <ScrollCue label={m.home_scroll()} />
        </div>
      </section>
      <section
        aria-label={m.home_proof_aria()}
        className="border-line border-y"
      >
        <div className="divide-line mx-auto grid w-[calc(100%-2rem)] max-w-[1160px] divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-center gap-4 py-5 md:px-6 md:first:pl-0">
            <span className="font-display text-blue text-3xl font-semibold">
              02
            </span>
            <span className="text-subtle font-mono text-[9px] tracking-[.12em]">
              {m.home_proof_projects_label()}
            </span>
          </div>
          <div className="flex items-center gap-4 py-5 md:px-6">
            <span className="font-display text-blue text-3xl font-semibold">
              IP
            </span>
            <span className="text-subtle font-mono text-[9px] tracking-[.12em]">
              {m.home_proof_studio_label()}
            </span>
          </div>
          <div className="flex items-center gap-4 py-5 md:justify-end md:py-5 md:pr-0 md:pl-6">
            <span className="font-display text-blue text-3xl font-semibold">
              ∞
            </span>
            <span className="text-subtle font-mono text-[9px] tracking-[.12em]">
              {m.home_proof_worlds_label()}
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
