import { m } from '../../paraglide/messages.js';
import { PointerTilt } from './PointerTilt';

export function ContactHeroVisual() {
  return (
    <PointerTilt className="relative mx-auto aspect-[1.08] w-full max-w-[500px]">
      <div
        role="img"
        aria-label={m.contact_hero_visual_aria()}
        className="relative size-full overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-[14%] right-[11%] size-[74%] rounded-full bg-[radial-gradient(circle,rgba(67,111,177,.14),rgba(91,65,133,.08)_48%,transparent_74%)]"
        />

        <div
          data-testid="contact-message-bubble"
          className="border-line bg-surface absolute top-[16%] left-[9%] w-[72%] -rotate-3 rounded-[1.6rem] rounded-bl-[.35rem] border p-5 shadow-2xl shadow-black/25 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-8 rounded-full bg-[linear-gradient(145deg,#7562aa,#3985ce)] ring-4 ring-[#7562aa]/10"
            />
            <div className="flex-1 space-y-2">
              <span className="block h-2 w-[42%] rounded-full bg-white/45" />
              <span className="block h-1.5 w-[28%] rounded-full bg-white/15" />
            </div>
          </div>
          <div className="mt-5 space-y-2.5 rounded-2xl rounded-tl-sm border border-white/[0.06] bg-black/15 p-4">
            <span className="block h-2 w-[88%] rounded-full bg-white/20" />
            <span className="block h-2 w-[70%] rounded-full bg-white/15" />
          </div>
        </div>

        <div
          data-testid="contact-message-bubble"
          className="border-blue/20 absolute right-[8%] bottom-[15%] w-[57%] rotate-2 rounded-[1.5rem] rounded-br-[.35rem] border bg-[linear-gradient(145deg,rgba(38,91,148,.72),rgba(31,54,89,.88))] p-4 shadow-xl shadow-black/20 sm:p-5"
        >
          <span className="mb-3 block h-1.5 w-[34%] rounded-full bg-[#9c82e8]/55" />
          <span className="mb-2 block h-2 w-[82%] rounded-full bg-[#d8e7ff]/70" />
          <span className="block h-2 w-[58%] rounded-full bg-[#d8e7ff]/40" />
        </div>

        <div
          data-testid="contact-typing-indicator"
          aria-hidden="true"
          className="border-line bg-surface-raised absolute bottom-[14%] left-[9%] flex items-center gap-1.5 rounded-full border px-3.5 py-3 shadow-lg shadow-black/20"
        >
          <span className="size-1.5 rounded-full bg-[#9c82e8]/80" />
          <span className="size-1.5 rounded-full bg-[#6699e6]/80" />
          <span className="size-1.5 rounded-full bg-[#59b9d0]/80" />
        </div>
      </div>
    </PointerTilt>
  );
}
