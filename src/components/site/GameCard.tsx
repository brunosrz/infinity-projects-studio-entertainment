import { ArrowUpRight } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { localizeHref } from '../../paraglide/runtime.js';
import { sitePaths } from './site-config';

export function GameCard({
  game,
  index,
  description,
  category,
}: {
  game: 'leave' | 'tank';
  index: string;
  description: string;
  category: string;
}) {
  const title = game === 'leave' ? m.game_title_leave() : m.game_title_tank();
  const image =
    game === 'leave'
      ? '/images/leave-this-place-screenshot.png'
      : '/images/tank-title-screen.png';
  return (
    <a
      href={localizeHref(
        game === 'leave' ? sitePaths.leaveGame : sitePaths.tankGame,
      )}
      id={game === 'leave' ? 'leave-this-place' : 'tank'}
      className="group border-line bg-surface hover:border-blue/50 from-card to-page block overflow-hidden rounded-[.95rem] border bg-gradient-to-br transition duration-500 hover:-translate-y-1"
      aria-label={`${title} — ${m.game_link_details()}`}
    >
      <div className="bg-surface-raised relative aspect-[1.78] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-[1.035]"
        />
        <div className="from-page/75 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
        <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[.22em] text-white/75">
          {m.game_number_label()} // {index}
        </span>
        <span className="bg-page/50 absolute bottom-5 left-5 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[9px] tracking-[.18em] text-white backdrop-blur">
          {category}
        </span>
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl font-bold sm:text-4xl">
            {title}
          </h3>
          <ArrowUpRight
            className="text-blue mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            size={20}
          />
        </div>
        <p className="text-muted mt-4 max-w-xl text-sm leading-7">
          {description}
        </p>
      </div>
    </a>
  );
}
