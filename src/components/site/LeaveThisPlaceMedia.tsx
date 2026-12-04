import { m } from '../../paraglide/messages.js';
import {
  leaveThisPlaceVideoEmbedUrl,
  leaveThisPlaceVideoUrl,
} from './site-config';
import { GameDetailsCard } from './GameDetailsCard';

const galleryImages = [
  {
    src: '/images/leave-this-place-original.jpg',
    alt: () => m.game_leave_gallery_image_one_alt(),
  },
  {
    src: '/images/leave-this-place-gallery/vertical-platforms.jpg',
    alt: () => m.game_leave_gallery_image_two_alt(),
  },
  {
    src: '/images/leave-this-place-gallery/descending-platforms.jpg',
    alt: () => m.game_leave_gallery_image_three_alt(),
  },
  {
    src: '/images/leave-this-place-gallery/electric-barriers.jpg',
    alt: () => m.game_leave_gallery_image_four_alt(),
  },
  {
    src: '/images/leave-this-place-gallery/vertical-hazards.jpg',
    alt: () => m.game_leave_gallery_image_five_alt(),
  },
  {
    src: '/images/leave-this-place-gallery/spinning-corridor.jpg',
    alt: () => m.game_leave_gallery_image_six_alt(),
  },
] as const;

export function LeaveThisPlaceMedia() {
  return (
    <section className="border-line border-y bg-[#111a27]/45 px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(17rem,1fr)]">
          <div className="min-w-0">
            <p className="text-blue font-mono text-[10px] tracking-[.28em]">
              {m.game_leave_trailer_label()}
            </p>
            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-display text-3xl leading-tight font-bold sm:text-4xl">
                {m.game_leave_trailer_title()}
              </h2>
              <a
                href={leaveThisPlaceVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue hover:text-ink text-sm transition-colors"
              >
                {m.game_leave_trailer_open()}
              </a>
            </div>
            <div className="border-line mt-5 aspect-video overflow-hidden rounded-2xl border bg-black">
              <iframe
                title={m.game_leave_trailer_iframe_title()}
                src={leaveThisPlaceVideoEmbedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="size-full"
              />
            </div>
          </div>
          <GameDetailsCard game="leave" />
        </div>
        <div className="mt-12">
          <p className="text-blue font-mono text-[10px] tracking-[.28em]">
            {m.game_leave_gallery_label()}
          </p>
          <h2 className="font-display mt-4 text-4xl leading-none font-bold sm:text-6xl">
            {m.game_leave_gallery_title()}
          </h2>
          <ul
            aria-label={m.game_leave_gallery_title()}
            className="mt-7 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3"
          >
            {galleryImages.map((image) => (
              <li
                key={image.src}
                className="border-line bg-surface overflow-hidden rounded-2xl border"
              >
                <img
                  src={image.src}
                  alt={image.alt()}
                  loading="lazy"
                  decoding="async"
                  width="1230"
                  height="647"
                  className="aspect-video size-full object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
