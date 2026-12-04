import type { ReactNode } from 'react';

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-blue mb-5 font-mono text-[9px] tracking-[.28em]">
      {children}
    </p>
  );
}
