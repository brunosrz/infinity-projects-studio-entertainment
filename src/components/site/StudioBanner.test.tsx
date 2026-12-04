import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StudioBanner } from './StudioBanner';

describe('StudioBanner', () => {
  it('keeps 48px vertical padding and a neutral dark background', () => {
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

    expect(banner).toHaveClass('py-12', 'bg-page');
  });

  it('uses a soft, blue-spectrum atmosphere without the hero dot pattern', () => {
    const { container } = render(
      <StudioBanner
        before="Ideas"
        middle=""
        after="become games"
        copy="A studio description."
        label="STUDIO"
      />,
    );
    const atmosphere = container.querySelector(
      '[data-testid="studio-banner-atmosphere"]',
    );

    expect(atmosphere).toHaveAttribute('aria-hidden', 'true');
    expect(atmosphere?.querySelectorAll('span')).toHaveLength(5);
    expect(atmosphere?.querySelectorAll('.rounded-full.border')).toHaveLength(
      3,
    );
    expect(atmosphere?.firstElementChild).toHaveClass(
      'bg-[radial-gradient(ellipse_at_14%_84%,rgba(111,76,164,.09),transparent_44%),radial-gradient(ellipse_at_77%_35%,rgba(51,153,255,.105),transparent_52%),radial-gradient(ellipse_at_96%_92%,rgba(0,201,255,.055),transparent_44%)]',
    );
    expect(screen.getByTestId('studio-banner-violet-point')).toHaveClass(
      'top-[12%]',
      'right-[9%]',
    );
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
