import { m } from '../../paraglide/messages.js';
import {
  leaveThisPlaceVideoEmbedUrl,
  leaveThisPlaceVideoUrl,
} from './site-config';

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
          <figure
            role="img"
            aria-label={m.game_leave_video_visual_alt()}
            className="border-line bg-surface relative m-0 flex aspect-[1.08] self-start overflow-hidden rounded-2xl border"
          >
            <div className="absolute inset-0 bg-[radial-gradient(rgba(250,250,250,.1)_1px,transparent_1px)] bg-[size:16px_16px] opacity-50" />
            <div
              aria-hidden="true"
              className="border-blue/10 absolute -top-[15%] -right-[22%] size-[75%] rounded-full border"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 440 410"
              fill="none"
              className="relative m-auto w-[88%] drop-shadow-[0_12px_24px_rgba(0,0,0,.4)]"
            >
              <path
                d="M22 302h66v-60h68v-62h72v62h68v-84h58v84h64"
                stroke="rgba(51,153,255,.72)"
                strokeWidth="3"
                strokeDasharray="5 9"
              />
              <path
                d="M18 340h90v-28h66v-28h66v28h62v-48h56v48h66"
                stroke="rgba(134,151,179,.72)"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              <path
                d="M18 350h90m0-10v-28h66v-28h66v28h62v-48h56v48h66"
                stroke="rgba(39,51,72,.9)"
                strokeWidth="3"
              />
              <path
                d="M40 132h86v22h62m32 0h56v-34h62m24 0h52"
                stroke="rgba(134,151,179,.6)"
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <path
                d="M40 142h86v22h62m32 0h56v-34h62m24 0h52"
                stroke="rgba(39,51,72,.9)"
                strokeWidth="3"
              />
              <circle cx="68" cy="302" r="8" fill="#3399ff" />
              <circle cx="68" cy="302" r="17" stroke="rgba(51,153,255,.35)" />
              <circle cx="396" cy="242" r="8" fill="#00c9ff" />
              <circle cx="396" cy="242" r="18" stroke="rgba(0,201,255,.35)" />
              <rect
                x="208"
                y="267"
                width="19"
                height="25"
                rx="2"
                fill="#ff526b"
              />
              <rect
                x="211"
                y="260"
                width="13"
                height="9"
                rx="2"
                fill="#ff9eaa"
              />
              <circle cx="216" cy="273" r="2" fill="#101116" />
              <circle cx="222" cy="273" r="2" fill="#101116" />
              <path
                d="M160 89h20m-10-10v20m132 68h18m-9-9v18"
                stroke="rgba(0,201,255,.65)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <figcaption className="from-page/90 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-5 pt-14 pb-5">
              <span className="text-ink font-mono text-[10px] tracking-[.2em]">
                {m.game_leave_video_visual_caption()}
              </span>
            </figcaption>
          </figure>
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
