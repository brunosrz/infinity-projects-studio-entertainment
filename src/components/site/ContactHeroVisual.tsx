import { Crosshair, Gamepad2 } from 'lucide-react';
import { m } from '../../paraglide/messages.js';
import { PointerTilt } from './PointerTilt';

export function ContactHeroVisual() {
  return (
    <PointerTilt className="relative mx-auto aspect-[1.08] w-full max-w-[500px]">
      <div
        role="img"
        aria-label={m.contact_hero_visual_aria()}
        className="relative flex size-full items-center justify-center"
      >
        <div
          data-testid="hero-orbit"
          aria-hidden="true"
          className="border-blue/15 absolute inset-[8%] rounded-full border"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[21%] rounded-full bg-[radial-gradient(circle,rgba(51,153,255,.11),rgba(89,67,139,.07)_42%,transparent_72%)]"
        />
        <div className="bg-surface border-line relative z-10 w-[70%] -rotate-2 rounded-2xl border p-4 shadow-2xl shadow-black/30 sm:p-6">
          <div className="border-line flex items-center justify-between border-b pb-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#ff667f]" />
              <span className="size-2 rounded-full bg-[#ffd45e]" />
              <span className="size-2 rounded-full bg-[#50d6ad]" />
            </div>
            <span className="font-mono text-[7px] tracking-[.22em] text-white/50 sm:text-[8px]">
              {m.contact_hero_visual_label()}
            </span>
          </div>
          <div className="relative grid aspect-square place-items-center">
            <div
              data-testid="hero-symbol-tile"
              className="border-blue/20 grid size-[62%] rotate-[-3deg] place-items-center rounded-[1.5rem] border bg-[linear-gradient(145deg,rgba(51,153,255,.16),rgba(18,23,32,.96))] shadow-[0_12px_32px_rgba(0,0,0,.24)]"
            >
              <Gamepad2
                aria-hidden="true"
                className="h-[70%] w-[70%] text-[#83c2ff]"
                strokeWidth={1.8}
              />
            </div>
            <span className="absolute bottom-[7%] font-mono text-[7px] tracking-[.26em] text-white/55 sm:text-[8px]">
              {m.contact_hero_visual_title()}
            </span>
          </div>
        </div>
        <div
          data-testid="hero-symbol-tile"
          className="border-blue/20 bg-surface-raised absolute top-[13%] right-[3%] flex size-14 rotate-6 items-center justify-center rounded-2xl border shadow-xl sm:size-16"
        >
          <Crosshair
            aria-hidden="true"
            className="size-7 text-[#83c2ff] sm:size-8"
            strokeWidth={1.8}
          />
        </div>
        <div
          data-testid="hero-brand-badge"
          className="border-line bg-surface-raised absolute bottom-[11%] left-[3%] flex items-center gap-2.5 rounded-xl border px-3 py-2.5 shadow-lg"
        >
          <span className="flex -space-x-1.5" aria-hidden="true">
            <span className="size-4 rounded-full border border-[#17171b] bg-[#8871cf]" />
            <span className="size-4 rounded-full border border-[#17171b] bg-[#3985ce]" />
            <span className="size-4 rounded-full border border-[#17171b] bg-[#45b6d0]" />
          </span>
          <span className="font-mono text-[7px] tracking-[.16em] text-white/55">
            INFINITY PROJECTS
          </span>
        </div>
      </div>
    </PointerTilt>
  );
}
