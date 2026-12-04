import { m } from '../../paraglide/messages.js';

export function AboutHeroVisual() {
  return (
    <div
      role="img"
      aria-label={m.about_hero_visual_aria()}
      className="relative mx-auto aspect-[1.08] w-full max-w-[500px]"
    >
      <div
        aria-hidden="true"
        className="border-blue/20 absolute inset-[7%] rounded-full border"
      />
      <div
        aria-hidden="true"
        className="border-blue/10 absolute inset-[19%] rounded-full border border-dashed"
      />
      <div className="bg-surface border-line absolute top-[10%] right-[2%] w-[76%] rotate-[5deg] overflow-hidden rounded-2xl border p-2 shadow-2xl shadow-black/40 sm:p-3">
        <div className="bg-page relative overflow-hidden rounded-xl">
          <img
            src="/images/tank-title-screen.png"
            alt=""
            aria-hidden="true"
            className="aspect-[1.6] w-full object-cover"
          />
          <div className="from-page/80 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-3 pt-8 pb-3 sm:px-4 sm:pb-4">
            <span className="font-mono text-[8px] tracking-[.22em] text-white/65 sm:text-[9px]">
              {m.game_number_label()} // 02
            </span>
            <p className="font-display mt-1 text-xl font-semibold text-white sm:text-2xl">
              {m.game_title_tank()}
            </p>
          </div>
        </div>
      </div>
      <div className="bg-surface border-line absolute bottom-[11%] left-[1%] w-[62%] -rotate-[7deg] overflow-hidden rounded-2xl border p-2 shadow-2xl shadow-black/50 sm:p-3">
        <div className="bg-page relative overflow-hidden rounded-xl">
          <img
            src="/images/leave-this-place-screenshot.png"
            alt=""
            aria-hidden="true"
            className="aspect-[1.75] w-full object-contain"
          />
          <div className="from-page/90 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-3 pt-7 pb-2.5 sm:px-4 sm:pb-3">
            <span className="font-mono text-[7px] tracking-[.2em] text-white/65 sm:text-[8px]">
              {m.game_number_label()} // 01
            </span>
            <p className="font-display mt-1 text-base font-semibold text-white sm:text-xl">
              {m.game_title_leave()}
            </p>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="bg-blue absolute top-[47%] right-[5%] size-3 rounded-sm shadow-[0_0_24px_rgba(51,153,255,.8)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[12%] left-[8%] size-2 rounded-full bg-[#00c9ff] shadow-[0_0_16px_rgba(0,201,255,.8)]"
      />
    </div>
  );
}
