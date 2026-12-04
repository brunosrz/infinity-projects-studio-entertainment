export function PageHero({
  label,
  before,
  after,
  copy,
}: {
  label: string;
  before: string;
  after: string;
  copy: string;
}) {
  return (
    <section className="border-line relative isolate flex min-h-[540px] items-center overflow-hidden border-b px-5 py-12 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(250,250,250,.15)_1px,transparent_1px)] bg-[size:22px_22px] opacity-[.12]" />
      <div className="border-blue/10 after:border-blue/10 absolute -top-24 -right-20 -z-10 size-[32rem] rounded-full border after:absolute after:inset-10 after:rounded-full after:border" />
      <div className="mx-auto grid max-w-[1160px] gap-8 md:grid-cols-[1.05fr_.95fr] md:items-center md:gap-12">
        <p className="text-blue font-mono text-[10px] tracking-[.3em]">
          {label}
        </p>
        <h1 className="font-display mt-7 max-w-5xl text-6xl leading-[.92] font-bold tracking-tight sm:text-8xl lg:text-[clamp(5rem,9vw,8rem)]">
          {before}
          <br />
          <span className="text-blue">{after}</span>
        </h1>
        <div>
          <p className="text-muted max-w-2xl text-sm leading-7 sm:text-base">
            {copy}
          </p>
        </div>
      </div>
    </section>
  );
}
