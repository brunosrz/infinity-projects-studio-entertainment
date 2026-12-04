export const sitePaths = {
  home: '/',
  about: '/about',
  contact: '/contact',
} as const;

export type SitePageKey = keyof typeof sitePaths;

export const siteInstagramUrl =
  'https://www.instagram.com/infinityprojectsstudio/';
export const siteWhatsappUrl = 'https://wa.me/5522988154291';
