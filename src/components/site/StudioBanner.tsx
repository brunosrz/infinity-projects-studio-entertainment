import { ArrowRight, Infinity as InfinitySymbol } from 'lucide-react';

export function StudioBanner({
  before,
  middle,
  after,
  copy,
  label,
  link,
}: {
  before: string;
  middle: string;
  after: string;
  copy: string;
  label: string;
  link?: { href: string; text: string };
}) {
  return (
    <section className="border-line bg-page relative isolate overflow-hidden border-y px-5 py-12 sm:px-8 lg:px-12">
      <div
        aria-hidden="true"
        data-testid="studio-banner-atmosphere"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_14%_84%,rgba(111,76,164,.09),transparent_44%),radial-gradient(ellipse_at_77%_35%,rgba(51,153,255,.105),transparent_52%),radial-gradient(ellipse_at_96%_92%,rgba(0,201,255,.055),transparent_44%)]" />
        <div className="absolute top-1/2 right-[7%] size-[min(74vw,46rem)] -translate-y-1/2 rounded-full border border-[#7162ac]/10" />
        <div className="border-blue/10 absolute top-1/2 right-[14%] size-[min(58vw,36rem)] -translate-y-1/2 rounded-full border" />
        <div className="absolute top-1/2 right-[21%] size-[min(42vw,26rem)] -translate-y-1/2 rounded-full border border-[#45b6d0]/10" />
        <span
          data-testid="studio-banner-violet-point"
          className="absolute top-[12%] right-[9%] size-1 rounded-full bg-[#9c82e8]/80 shadow-[0_0_10px_2px_rgba(156,130,232,.42)]"
        />
        <span className="absolute top-[72%] left-[38%] size-0.5 rounded-full bg-[#6b9dff]/80 shadow-[0_0_9px_2px_rgba(107,157,255,.4)]" />
        <span className="absolute top-[27%] right-[25%] size-1 rounded-full bg-[#72c4ff]/80 shadow-[0_0_10px_2px_rgba(114,196,255,.42)]" />
        <span className="absolute right-[11%] bottom-[23%] size-0.5 rounded-full bg-[#59c5cf]/85 shadow-[0_0_9px_2px_rgba(89,197,207,.4)]" />
        <span className="absolute top-[83%] left-[73%] size-1 rounded-full bg-[#8b72cf]/75 shadow-[0_0_10px_2px_rgba(139,114,207,.38)]" />
      </div>
      <div className="border-blue/10 absolute -top-40 -right-16 -z-10 grid size-[34rem] place-items-center rounded-full border shadow-[0_0_100px_rgba(51,153,255,.035)]">
        <InfinitySymbol
          aria-hidden="true"
          className="infinity-watermark pointer-events-none h-auto w-3/4 text-[#00c9ff]/[0.055]"
          strokeWidth={2.5}
        />
      </div>
      <div className="mx-auto grid max-w-[1160px] items-end gap-10 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-blue font-mono text-[10px] tracking-[.3em]">
            {label}
          </p>
          <h2 className="font-display mt-6 text-5xl leading-[.95] font-bold sm:text-7xl">
            {before}
            <br />
            {middle && (
              <>
                <span className="text-blue">{middle}</span>
                <br />
              </>
            )}
            {after}
          </h2>
        </div>
        <div>
          <p className="text-muted max-w-lg text-sm leading-7">{copy}</p>
          {link && (
            <a
              href={link.href}
              className="bg-blue hover:bg-blue-hover text-page mt-7 inline-flex min-h-[46px] items-center gap-3 rounded-[.6rem] px-5 py-3 text-xs font-semibold transition"
            >
              {link.text}
              <ArrowRight size={15} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
