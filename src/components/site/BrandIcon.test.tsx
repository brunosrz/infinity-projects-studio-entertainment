import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrandIcon } from './BrandIcon';

describe('BrandIcon', () => {
  it.each(['instagram', 'whatsapp', 'youtube', 'itchio'] as const)(
    'renders the local %s SVG as a current-color mask',
    (name) => {
      const { container } = render(<BrandIcon name={name} size={14} />);
      const icon = container.firstElementChild;

      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon).toHaveAttribute(
        'style',
        expect.stringContaining('width: 14px'),
      );
      expect(icon).toHaveAttribute(
        'style',
        expect.stringContaining(`url("/brand-icons/${name}.svg")`),
      );
    },
  );
});
