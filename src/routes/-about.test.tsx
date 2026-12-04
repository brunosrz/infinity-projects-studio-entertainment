import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './about';

describe('AboutPage', () => {
  it('stacks wide cards and alternates the color panel', () => {
    const { container } = render(<AboutPage />);
    const cards = container.querySelectorAll('article');

    expect(cards).toHaveLength(4);
    expect(cards[0]?.parentElement?.tagName).toBe('SECTION');
    expect(cards[1]?.parentElement?.tagName).toBe('SECTION');
    expect(cards[0]).toHaveClass(
      'lg:grid-cols-[minmax(17rem,.3fr)_minmax(0,.7fr)]',
    );
    expect(cards[1]).toHaveClass(
      'lg:grid-cols-[minmax(0,.7fr)_minmax(17rem,.3fr)]',
    );
    expect(cards[0]?.children[0]).not.toHaveClass('lg:order-2');
    expect(cards[1]?.children[0]).toHaveClass('lg:order-2');
    expect(cards[0]).not.toHaveClass('lg:min-h-[28rem]');
  });

  it('uses consistent padding and the Infinity blue panels', () => {
    const { container } = render(<AboutPage />);
    const firstCard = container.querySelector('article');
    const identityPanel = firstCard?.children[0];
    const textPanel = firstCard?.children[1];

    expect(identityPanel).toHaveClass('p-7', 'sm:p-10');
    expect(textPanel).toHaveClass('p-7', 'sm:p-10');
    expect(identityPanel).toHaveClass('from-[#174a8b]', 'to-[#3985ce]');
    expect(identityPanel?.querySelector('[aria-hidden="true"]')).toHaveClass(
      'border-[#a6d1ff]/35',
    );
    expect(textPanel?.firstElementChild?.firstElementChild).toHaveClass(
      'text-white',
      'text-lg',
      'sm:text-xl',
    );
    expect(textPanel?.firstElementChild?.lastElementChild).toHaveClass(
      'text-sm',
      'sm:text-base',
    );
  });
});
