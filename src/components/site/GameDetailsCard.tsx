import { ExternalLink } from 'lucide-react';
import { m } from '../../paraglide/messages.js';

export function GameDetailsCard({ game }: { game: 'leave' | 'tank' }) {
  const leave = game === 'leave';
  const tags = leave
    ? [m.game_leave_tag_one(), m.game_leave_tag_two(), m.game_leave_tag_three()]
    : [m.game_tank_tag_one(), m.game_tank_tag_two(), m.game_tank_tag_three()];

  return (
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
