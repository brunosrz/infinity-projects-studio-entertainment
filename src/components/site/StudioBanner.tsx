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
    <section className="border-line relative isolate overflow-hidden border-y bg-[#111a27] px-5 py-12 sm:px-8 lg:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_35%,rgba(51,153,255,.12),transparent_58%)]"
      />
      <div className="border-blue/10 absolute -top-40 -right-16 -z-10 grid size-[34rem] place-items-center rounded-full border shadow-[0_0_100px_rgba(51,153,255,.06)]">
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
