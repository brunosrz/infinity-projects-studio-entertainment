export function HeroAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      data-testid="hero-atmosphere"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_50%,rgba(51,153,255,.13),transparent_43%),radial-gradient(rgba(250,250,250,.07)_1px,transparent_1px)] bg-[size:auto,22px_22px] opacity-55" />
      <span className="absolute top-[18%] left-[12%] size-1 rounded-full bg-[#a6d9ff] opacity-80 shadow-[0_0_9px_2px_rgba(51,153,255,.56)]" />
      <span className="absolute top-[31%] left-[68%] size-0.5 rounded-full bg-[#d8edff] opacity-75 shadow-[0_0_8px_2px_rgba(112,189,255,.52)]" />
      <span className="absolute top-[72%] left-[24%] size-1 rounded-full bg-[#00c9ff] opacity-75 shadow-[0_0_10px_2px_rgba(0,201,255,.5)]" />
      <span className="absolute top-[64%] left-[84%] size-0.5 rounded-full bg-[#b7ddff] opacity-90 shadow-[0_0_8px_2px_rgba(51,153,255,.62)]" />
      <span className="absolute top-[45%] left-[43%] size-0.5 rounded-full bg-[#d8edff] opacity-75 shadow-[0_0_7px_2px_rgba(112,189,255,.45)]" />
      <span className="absolute top-[86%] left-[57%] size-1 rounded-full bg-[#79c5ff] opacity-70 shadow-[0_0_9px_2px_rgba(51,153,255,.5)]" />
    </div>
  );
}
