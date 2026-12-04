import { Crosshair, Gamepad2, Sparkles } from 'lucide-react';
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
          aria-hidden="true"
          className="border-blue/20 absolute inset-[5%] rounded-full border"
        />
        <div
          aria-hidden="true"
          className="border-blue/10 absolute inset-[17%] rounded-full border border-dashed"
        />
        <div
          aria-hidden="true"
          className="border-blue/20 absolute inset-[29%] rounded-full border"
        />
        <div className="bg-surface border-line relative z-10 w-[68%] -rotate-3 rounded-2xl border p-4 shadow-2xl shadow-black/40 sm:p-6">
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
          <div className="relative grid aspect-square place-items-center overflow-hidden">
            <div
              aria-hidden="true"
              className="bg-blue/10 absolute inset-[15%] rotate-45 rounded-[1.6rem]"
            />
            <div
              data-testid="hero-symbol-tile"
              className="border-blue/20 relative z-10 grid size-[62%] rotate-[-4deg] place-items-center rounded-[1.8rem] border bg-[linear-gradient(145deg,rgba(51,153,255,.2),rgba(15,22,31,.94))] shadow-[0_16px_48px_rgba(0,0,0,.3),0_0_34px_rgba(51,153,255,.12)]"
            >
              <Gamepad2
                aria-hidden="true"
                className="h-[72%] w-[72%] text-[#83c2ff] drop-shadow-[0_0_14px_rgba(51,153,255,.18)]"
                strokeWidth={1.8}
              />
            </div>
            <span className="bg-blue absolute right-[15%] bottom-[20%] size-2 rounded-full shadow-[0_0_14px_rgba(51,153,255,.9)]" />
            <span className="absolute bottom-[8%] font-mono text-[7px] tracking-[.26em] text-white/55 sm:text-[8px]">
              {m.contact_hero_visual_title()}
            </span>
          </div>
        </div>
        <div
          data-testid="hero-symbol-tile"
          className="border-blue/20 absolute top-[13%] right-[2%] flex size-14 rotate-6 items-center justify-center rounded-2xl border bg-[linear-gradient(145deg,rgba(51,153,255,.16),rgba(22,24,30,.98))] shadow-[0_12px_32px_rgba(0,0,0,.3),0_0_22px_rgba(51,153,255,.08)] sm:size-16"
        >
          <Crosshair
            aria-hidden="true"
            className="size-7 text-[#83c2ff] drop-shadow-[0_0_10px_rgba(51,153,255,.24)] sm:size-8"
            strokeWidth={1.8}
          />
        </div>
        <div
          data-testid="hero-symbol-tile"
          className="border-blue/20 absolute bottom-[12%] left-[3%] flex size-12 -rotate-6 items-center justify-center rounded-2xl border bg-[linear-gradient(145deg,rgba(0,201,255,.14),rgba(22,24,30,.98))] shadow-[0_12px_32px_rgba(0,0,0,.3),0_0_22px_rgba(0,201,255,.08)] sm:size-14"
        >
          <Sparkles
            aria-hidden="true"
            className="size-6 text-[#69dfff] drop-shadow-[0_0_10px_rgba(0,201,255,.24)] sm:size-7"
            strokeWidth={1.8}
          />
        </div>
        <span
          aria-hidden="true"
          className="border-blue/40 absolute top-[24%] left-[12%] size-2 rounded-full border"
        />
        <span
          aria-hidden="true"
          className="bg-blue absolute right-[13%] bottom-[27%] size-1.5 rounded-full"
        />
      </div>
    </PointerTilt>
  );
}
