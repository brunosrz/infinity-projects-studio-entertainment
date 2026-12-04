import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { m } from '../../paraglide/messages.js';
import { LeaveThisPlaceMedia } from './LeaveThisPlaceMedia';

describe('LeaveThisPlaceMedia', () => {
  it('renders all six original gallery images with translated descriptions', () => {
    render(<LeaveThisPlaceMedia />);

    const gallery = screen.getByRole('list', {
      name: m.game_leave_gallery_title(),
    });
    expect(within(gallery).getAllByRole('listitem')).toHaveLength(6);
    expect(
      screen.getByRole('img', { name: m.game_leave_gallery_image_one_alt() }),
    ).toHaveAttribute('src', '/images/leave-this-place-original.jpg');
    expect(
      screen.getByRole('img', { name: m.game_leave_gallery_image_six_alt() }),
    ).toHaveAttribute(
      'src',
      '/images/leave-this-place-gallery/spinning-corridor.jpg',
    );
  });

  it('embeds the official presentation with an accessible title', () => {
    render(<LeaveThisPlaceMedia />);

    expect(
      screen.getByTitle(m.game_leave_trailer_iframe_title()),
    ).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/O49sXyvO4YE?rel=0',
    );
  });
});
