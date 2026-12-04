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
