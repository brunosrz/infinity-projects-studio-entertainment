import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PointerTilt } from './PointerTilt';

describe('PointerTilt', () => {
  it('tilts toward a mouse pointer and eases back when it leaves', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    render(
      <PointerTilt>
        <span>Hero artwork</span>
      </PointerTilt>,
    );
    const artwork = screen.getByText('Hero artwork').parentElement;
    if (!artwork) throw new Error('Tilt container was not rendered');
    vi.spyOn(artwork, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 100,
      bottom: 100,
      width: 100,
      height: 100,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(artwork, {
      pointerType: 'mouse',
      clientX: 100,
      clientY: 0,
    });
    expect(artwork).toHaveAttribute('data-tilt-active', 'true');

    fireEvent.pointerLeave(artwork);
    expect(artwork).toHaveAttribute('data-tilt-active', 'false');
  });

  it('does not add tilt for touch input', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    render(
      <PointerTilt>
        <span>Hero artwork</span>
      </PointerTilt>,
    );
    const artwork = screen.getByText('Hero artwork').parentElement;
    if (!artwork) throw new Error('Tilt container was not rendered');

    fireEvent.pointerMove(artwork, {
      pointerType: 'touch',
      clientX: 100,
      clientY: 0,
    });
    expect(artwork).toHaveAttribute('data-tilt-active', 'false');
  });
});
