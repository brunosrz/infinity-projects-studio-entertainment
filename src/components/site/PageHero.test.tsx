import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageHero } from './PageHero';

describe('PageHero', () => {
  it('keeps a minimum height of 540px and 48px vertical padding', () => {
    const { container } = render(
      <PageHero
        label="STUDIO"
        before="Build"
        after="worlds"
        copy="Intro"
        visual={<span aria-hidden="true" />}
      />,
    );
    const hero = container.querySelector('section');

    expect(hero).toHaveClass('min-h-[540px]', 'py-12');
    expect(
      container.querySelector('[data-testid="hero-atmosphere"]'),
    ).toBeTruthy();
    expect(container.querySelector('.mx-auto.w-full')).not.toHaveClass(
      'min-h-[min(72svh,760px)]',
    );
  });
});
