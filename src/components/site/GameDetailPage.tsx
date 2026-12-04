import { ExternalLink } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { getLocale } from '../../paraglide/runtime.js';
import { PageHero } from './PageHero';
import { SiteLayout } from './SiteLayout';
import { StudioBanner } from './StudioBanner';
import { LeaveThisPlaceMedia } from './LeaveThisPlaceMedia';
import { localizeHref } from '../../paraglide/runtime.js';
import { sitePaths } from './site-config';
import { PointerTilt } from './PointerTilt';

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
  const tags = leave
    ? [m.game_leave_tag_one(), m.game_leave_tag_two(), m.game_leave_tag_three()]
    : [m.game_tank_tag_one(), m.game_tank_tag_two(), m.game_tank_tag_three()];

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
        <div>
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
        <aside className="border-line bg-surface relative self-start overflow-hidden rounded-2xl border p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="border-blue/20 absolute -top-20 -right-20 size-56 rounded-full border"
          />
          <div className="relative space-y-5">
            {leave ? (
              <>
                <GameFact
                  label={m.game_leave_developer_label()}
                  value={m.game_leave_developer_value()}
                />
                <GameFact
                  label={m.game_leave_genre_label()}
                  value={m.game_leave_genre_value()}
                />
                <GameFact
                  label={m.game_leave_platform_label()}
                  value={m.game_leave_platform_value()}
                />
              </>
            ) : (
              <GameFact
                label={m.game_tank_status_label()}
                value={m.game_tank_status_value()}
              />
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="border-line text-muted rounded-full border px-3 py-1.5 font-mono text-[8px] tracking-[.16em]"
                >
                  {tag}
                </span>
              ))}
            </div>
            {leave && (
              <div className="space-y-3">
                <a
                  href="https://infinity-projects-studio.itch.io/leave-this-place/purchase"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue hover:bg-blue-hover text-page inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[.6rem] px-4 py-3 text-[10px] font-semibold tracking-[.12em] transition"
                >
                  {m.game_leave_purchase_cta()}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
                <p className="text-muted text-center text-xs">
                  {m.game_leave_purchase_note()}
                </p>
              </div>
            )}
          </div>
        </aside>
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

function GameFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-line flex items-start justify-between gap-4 border-b pb-4">
      <span className="text-subtle font-mono text-[9px] tracking-[.18em]">
        {label}
      </span>
      <span className="text-ink text-right text-sm font-medium">{value}</span>
    </div>
  );
}
