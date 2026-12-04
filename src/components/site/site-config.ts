export const sitePaths = {
  home: '/',
  about: '/about',
  contact: '/contact',
  leaveGame: '/jogos/leave_this_place',
  tankGame: '/jogos/tank',
} as const;

export type SitePageKey = keyof typeof sitePaths;

export const siteInstagramUrl =
  'https://www.instagram.com/infinityprojectsstudio/';
export const siteWhatsappUrl = 'https://wa.me/5522988154291';
export const siteYoutubeUrl =
  'https://www.youtube.com/@Studio_Intertainment/videos';
export const siteItchUrl = 'https://infinity-projects-studio.itch.io/';
export const siteThreadsUrl = 'https://www.threads.com/@infinityprojectsstudio';
export const leaveThisPlaceVideoUrl =
  'https://www.youtube.com/watch?v=O49sXyvO4YE';
export const leaveThisPlaceVideoEmbedUrl =
  'https://www.youtube-nocookie.com/embed/O49sXyvO4YE?rel=0';
