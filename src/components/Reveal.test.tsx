import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Reveal from './Reveal';

describe('Reveal', () => {
  it('keeps its children available in the page', () => {
    render(
      <Reveal className="revealed-content">
        <p>Independent games</p>
      </Reveal>,
    );

    expect(screen.getByText('Independent games')).toBeInTheDocument();
    expect(screen.getByText('Independent games').parentElement).toHaveClass(
      'revealed-content',
    );
  });
});
