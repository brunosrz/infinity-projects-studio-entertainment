import { render } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { SiteLayout } from './SiteLayout';

describe('SiteLayout', () => {
  it('has no axe accessibility violations in the shared page shell', async () => {
    const { container } = render(
      <SiteLayout active="home">
        <h1>Studio</h1>
      </SiteLayout>,
    );
    // jsdom cannot resolve Tailwind styles; contrast is checked separately against CSS tokens.
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });

    expect(results.violations).toEqual([]);
  });
});
