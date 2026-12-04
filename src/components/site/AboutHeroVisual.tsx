import { m } from '../../paraglide/messages.js';
import { getLocale } from '../../paraglide/runtime.js';
import { PointerTilt } from './PointerTilt';

export function AboutHeroVisual() {
  const locale = getLocale();
  return (
    <PointerTilt className="relative mx-auto aspect-[1.08] w-full max-w-[500px]">
      <div
        role="img"
        aria-label={m.about_hero_visual_aria()}
        className="relative size-full"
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
          <img
            src={`/game-art/tank-${locale}.png`}
            alt=""
            aria-hidden="true"
            className="block w-full rounded-xl"
            width="1800"
            height="1280"
          />
        </div>
        <div className="bg-surface border-line absolute bottom-[11%] left-[1%] w-[62%] -rotate-[7deg] overflow-hidden rounded-2xl border p-2 shadow-2xl shadow-black/50 sm:p-3">
          <img
            src={`/game-art/leave-this-place-${locale}.png`}
            alt=""
            aria-hidden="true"
            className="block w-full rounded-xl"
            width="1800"
            height="1280"
          />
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
    </PointerTilt>
  );
}
