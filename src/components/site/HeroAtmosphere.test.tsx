import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroAtmosphere } from './HeroAtmosphere';

describe('HeroAtmosphere', () => {
  it('uses a muted dotted field with a few brighter star points', () => {
    const { getByTestId } = render(<HeroAtmosphere />);
    const atmosphere = getByTestId('hero-atmosphere');

    expect(atmosphere).toHaveAttribute('aria-hidden', 'true');
    expect(atmosphere.querySelectorAll('span')).toHaveLength(6);
    expect(atmosphere.querySelector('div')).toHaveClass('opacity-55');
  });
});
