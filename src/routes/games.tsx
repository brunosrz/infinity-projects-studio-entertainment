import { createFileRoute } from '@tanstack/react-router';
import { m } from '../paraglide/messages.js';
import { localizeHref } from '../paraglide/runtime.js';
import {
  GameCard,
  PageHero,
  SiteLayout,
  StudioBanner,
} from '../components/Site.js';
import { getPageMeta } from '../utils/page-meta.js';

export const Route = createFileRoute('/games')({
  head: () =>
    getPageMeta('/games', m.games_meta_title(), m.games_meta_description()),
  component: GamesPage,
});

function GamesPage() {
  return (
    <SiteLayout active="games">
      <PageHero
        label={m.games_hero_label()}
        before={m.games_hero_title_before()}
        after={m.games_hero_title_after()}
        copy={m.games_hero_copy()}
      />
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mb-10 max-w-2xl">
          <p className="text-blue font-mono text-[10px] tracking-[.28em]">
            {m.games_catalog_label()}
          </p>
          <h2 className="font-display mt-4 text-5xl font-bold sm:text-6xl">
            {m.games_catalog_title()}
          </h2>
          <p className="text-muted mt-5 text-sm leading-7">
            {m.games_catalog_copy()}
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <GameCard
            game="leave"
            index="01"
            category={m.game_category_leave()}
            description={m.game_description_leave_catalog()}
          />
          <GameCard
            game="tank"
            index="02"
            category={m.game_category_tank()}
            description={m.game_description_tank_catalog()}
          />
        </div>
      </section>
      <StudioBanner
        label={m.games_banner_label()}
        before={m.games_banner_title_before()}
        middle={m.games_banner_title_middle()}
        after={m.games_banner_title_after()}
        copy={m.games_banner_copy()}
        link={{
          href: localizeHref('/contact'),
          text: m.games_banner_link(),
        }}
      />
    </SiteLayout>
  );
}
