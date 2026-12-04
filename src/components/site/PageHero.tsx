import type { ReactNode } from 'react';

export function PageHero({
  label,
  before,
  after,
  copy,
  visual,
}: {
  label: string;
  before: string;
  after: string;
  copy: string;
  visual: ReactNode;
}) {
  return (
    <section className="border-line relative isolate flex min-h-[540px] items-center overflow-hidden border-b px-5 py-12 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_50%,rgba(51,153,255,.13),transparent_43%),radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:auto,22px_22px] opacity-70" />
      <div className="border-blue/15 after:border-blue/10 pointer-events-none absolute top-1/2 -right-48 -z-10 size-[min(76vw,720px)] -translate-y-1/2 rounded-full border after:absolute after:inset-[12%] after:rounded-full after:border" />
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-8 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,.95fr)]">
        <div className="relative z-10 max-w-2xl">
          <p className="text-blue flex items-center gap-2.5 font-mono text-[10px] tracking-[.28em]">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#3399ff] shadow-[0_0_14px_rgba(51,153,255,.8)]"
            />
            {label}
          </p>
          <h1 className="font-display mt-7 text-[clamp(3.5rem,6.5vw,6.5rem)] leading-[.88] font-bold tracking-[-.035em]">
            {before}
            <br />
            <span className="text-blue">{after}</span>
          </h1>
          <p className="text-muted mt-7 max-w-2xl text-sm leading-7 sm:text-base">
            {copy}
          </p>
        </div>
        <div className="relative z-10">{visual}</div>
      </div>
    </section>
  );
}
