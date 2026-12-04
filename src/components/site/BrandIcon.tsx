import type { CSSProperties } from 'react';

export type BrandIconName = 'instagram' | 'whatsapp' | 'youtube' | 'itchio';

const iconPaths: Record<BrandIconName, string> = {
  instagram: '/brand-icons/instagram.svg',
  whatsapp: '/brand-icons/whatsapp.svg',
  youtube: '/brand-icons/youtube.svg',
  itchio: '/brand-icons/itchio.svg',
};

export function BrandIcon({
  name,
  size = 15,
}: {
  name: BrandIconName;
  size?: number;
}) {
  const style: CSSProperties = {
    width: size,
    height: size,
    WebkitMaskImage: `url("${iconPaths[name]}")`,
    maskImage: `url("${iconPaths[name]}")`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
  };

  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-current"
      style={style}
    />
  );
}
