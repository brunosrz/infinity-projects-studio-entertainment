import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StudioBanner } from './StudioBanner';

describe('StudioBanner', () => {
  it('keeps 48px vertical padding and its dark blue background', () => {
    const { container } = render(
      <StudioBanner
        before="Ideas"
        middle=""
        after="become games"
        copy="A studio description."
        label="STUDIO"
      />,
    );
    const banner = container.querySelector('section');

    expect(banner).toHaveClass('py-12', 'bg-[#111a27]');
  });

  it('renders a subtle infinity symbol behind the banner content', () => {
    const { container } = render(
      <StudioBanner
        before="Ideas"
        middle=""
        after="become games"
        copy="A studio description."
        label="STUDIO"
      />,
    );
    const infinity = container.querySelector('svg[aria-hidden="true"]');

    expect(infinity).toHaveClass('infinity-watermark', 'pointer-events-none');
    expect(infinity).toHaveClass('text-[#00c9ff]/[0.055]');
    expect(infinity?.parentElement).toHaveClass('grid', 'place-items-center');
  });
});
