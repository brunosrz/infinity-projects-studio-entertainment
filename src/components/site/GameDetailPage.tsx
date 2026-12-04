import {
  ArrowUpRight,
  Crosshair,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { PageHero } from './PageHero';
import { SiteLayout } from './SiteLayout';
import { StudioBanner } from './StudioBanner';

type GameDetailPageProps = { game: 'leave' | 'tank' };

function GameHeroVisual({ game }: GameDetailPageProps) {
  const leave = game === 'leave';
  const image = leave
    ? '/images/leave-this-place-screenshot.png'
    : '/images/tank-title-screen.png';

  return (
    <div
      role="img"
      aria-label={leave ? m.game_leave_image_alt() : m.game_tank_image_alt()}
      className={`relative mx-auto flex aspect-[1.12] w-full max-w-[500px] items-center justify-center ${leave ? 'rotate-[-1deg]' : ''}`}
    >
      <div
        aria-hidden="true"
        className="border-blue/15 absolute inset-[6%] rounded-full border"
      />
      <div
        aria-hidden="true"
        className="border-blue/10 absolute inset-[18%] rounded-full border border-dashed"
      />
      <div
        className={`bg-surface border-line relative z-10 w-[88%] overflow-hidden rounded-2xl border p-2 shadow-2xl shadow-black/40 sm:p-3 ${leave ? 'rotate-[2deg]' : 'rotate-[-2deg]'}`}
      >
        <div className="bg-page relative overflow-hidden rounded-xl">
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className={`aspect-[1.62] w-full ${leave ? 'object-contain' : 'object-cover'}`}
          />
          <div className="from-page/90 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-4 pt-10 pb-4">
            <span className="font-mono text-[8px] tracking-[.25em] text-white/70 sm:text-[9px]">
              {leave
                ? m.game_leave_visual_caption()
                : m.game_tank_visual_caption()}
            </span>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-display text-xl font-semibold text-white sm:text-2xl">
                {leave ? m.game_title_leave() : m.game_title_tank()}
              </span>
              {leave ? (
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-blue"
                  size={19}
                />
              ) : (
                <Crosshair aria-hidden="true" className="text-blue" size={19} />
              )}
            </div>
          </div>
        </div>
      </div>
      {leave ? (
        <div className="bg-surface border-line absolute right-[1%] bottom-[7%] rounded-xl border px-3 py-2 shadow-xl sm:px-4 sm:py-3">
          <span className="font-mono text-[8px] tracking-[.2em] text-[#00c9ff]">
            {m.game_leave_tag_two()}
          </span>
        </div>
      ) : (
        <div className="bg-surface border-line absolute top-[7%] right-[1%] flex items-center gap-2 rounded-xl border px-3 py-2 shadow-xl sm:px-4 sm:py-3">
          <ShieldAlert aria-hidden="true" className="text-blue size-4" />
          <span className="font-mono text-[8px] tracking-[.16em] text-white/75">
            {m.game_tank_tag_three()}
          </span>
        </div>
      )}
    </div>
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
                {m.game_leave_about_body()}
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
              <a
                href="https://infinity-projects-studio.itch.io/leave-this-place/purchase"
                target="_blank"
                rel="noreferrer"
                className="bg-blue hover:bg-blue-hover text-page inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[.6rem] px-4 py-3 text-[10px] font-semibold tracking-[.12em] transition"
              >
                {m.game_leave_purchase_cta()}
                <ExternalLink aria-hidden="true" size={14} />
              </a>
            )}
          </div>
        </aside>
      </section>
      <StudioBanner
        label={leave ? m.game_leave_bottom_label() : m.game_tank_about_label()}
        before={
          leave ? m.game_leave_bottom_before() : m.game_tank_hero_before()
        }
        middle=""
        after={leave ? m.game_leave_bottom_after() : m.game_tank_hero_after()}
        copy={
          leave ? m.game_leave_purchase_label() : m.game_tank_status_value()
        }
        link={
          leave
            ? {
                href: 'https://infinity-projects-studio.itch.io/leave-this-place/purchase',
                text: m.game_leave_purchase_cta(),
              }
            : undefined
        }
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
