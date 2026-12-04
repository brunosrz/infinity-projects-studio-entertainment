export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      translate="no"
      className={`notranslate brand-wordmark ${compact ? 'brand-wordmark-compact' : ''}`}
    >
      <span className="brand-wordmark-line">INFINITY</span>
      <span className="brand-wordmark-line brand-wordmark-projects">
        PROJECTS
      </span>
      <span className="brand-wordmark-subtitle">STUDIO ENTERTAINMENT</span>
    </span>
  );
}
