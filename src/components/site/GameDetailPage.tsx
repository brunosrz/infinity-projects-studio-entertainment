import { m } from '../../paraglide/messages.js';
import { getLocale } from '../../paraglide/runtime.js';
import { PageHero } from './PageHero';
import { SiteLayout } from './SiteLayout';
import { StudioBanner } from './StudioBanner';
import { LeaveThisPlaceMedia } from './LeaveThisPlaceMedia';
import { localizeHref } from '../../paraglide/runtime.js';
import { sitePaths } from './site-config';
import { PointerTilt } from './PointerTilt';
import { GameDetailsCard } from './GameDetailsCard';

type GameDetailPageProps = { game: 'leave' | 'tank' };

function GameHeroVisual({ game }: GameDetailPageProps) {
  const leave = game === 'leave';
  const locale = getLocale();
  const artwork = leave ? 'leave-this-place' : 'tank';
  const image = `/game-art/${artwork}-${locale}.svg`;

  return (
    <PointerTilt className="relative mx-auto w-full max-w-[520px]">
      <img
        src={image}
        alt={leave ? m.game_leave_image_alt() : m.game_tank_image_alt()}
        className="aspect-[1.40625] w-full drop-shadow-[0_24px_48px_rgba(0,0,0,.42)]"
        width="900"
        height="640"
      />
    </PointerTilt>
  );
}

export function GameDetailPage({ game }: GameDetailPageProps) {
  const leave = game === 'leave';

  return (
    <SiteLayout active={leave ? 'leaveGame' : 'tankGame'}>
      <PageHero
        label={leave ? m.game_leave_hero_label() : m.game_tank_hero_label()}
        before={leave ? m.game_leave_hero_before() : m.game_tank_hero_before()}
        after={leave ? m.game_leave_hero_after() : m.game_tank_hero_after()}
        copy={leave ? m.game_leave_hero_copy() : m.game_tank_hero_copy()}
        visual={<GameHeroVisual game={game} />}
      />
      <section className="mx-auto grid max-w-[1160px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,.38fr)] lg:gap-14">
        <div className={leave ? 'lg:col-span-2' : undefined}>
          <p className="text-blue font-mono text-[10px] tracking-[.28em]">
            {leave ? m.game_leave_about_label() : m.game_tank_about_label()}
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[.95] font-bold sm:text-6xl">
            {leave ? m.game_leave_about_title() : m.game_tank_about_title()}
          </h2>
          <p className="text-ink mt-6 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
            {leave ? m.game_leave_about_intro() : m.game_tank_about_copy()}
          </p>
          {leave && (
            <>
              <p className="text-muted mt-5 max-w-3xl text-sm leading-7 sm:text-base sm:leading-8">
                {m.game_leave_about_body_one()}
              </p>
              <p className="text-muted mt-4 max-w-3xl text-sm leading-7 sm:text-base sm:leading-8">
                {m.game_leave_about_body_two()}
              </p>
              <p className="text-muted mt-4 max-w-3xl text-sm leading-7 sm:text-base sm:leading-8">
                {m.game_leave_about_body_three()}
              </p>
              <p className="font-display text-blue mt-6 text-xl font-semibold sm:text-2xl">
                {m.game_leave_about_question()}
              </p>
            </>
          )}
        </div>
        {!leave && <GameDetailsCard game="tank" />}
      </section>
      {leave && <LeaveThisPlaceMedia />}
      <StudioBanner
        label={m.home_studio_label()}
        before={m.home_studio_title_before()}
        middle={m.home_studio_title_middle()}
        after={m.home_studio_title_after()}
        copy={m.home_studio_copy()}
        link={{
          href: localizeHref(sitePaths.contact),
          text: m.home_studio_contact(),
        }}
      />
    </SiteLayout>
  );
}
