import { getLocale } from '../paraglide/runtime.js';

const siteUrl = 'https://infinity.brunosrz.com';

export function getPageMeta(path: string, title: string, description: string) {
  const locale = getLocale();
  const pageHref = localizePath(path, locale);
  const portugueseHref = `/pt${path === '/' ? '/' : path}`;
  const englishHref = localizePath(path, 'en');

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'author', content: 'Infinity Projects Studio Entertainment' },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:site_name',
        content: 'Infinity Projects Studio Entertainment',
      },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: new URL(pageHref, siteUrl).href },
      { property: 'og:locale', content: locale === 'en' ? 'en_US' : 'pt_BR' },
      {
        property: 'og:locale:alternate',
        content: locale === 'en' ? 'pt_BR' : 'en_US',
      },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [
      { rel: 'canonical', href: new URL(pageHref, siteUrl).href },
      {
        rel: 'alternate',
        hrefLang: 'pt',
        href: new URL(portugueseHref, siteUrl).href,
      },
      {
        rel: 'alternate',
        hrefLang: 'en',
        href: new URL(englishHref, siteUrl).href,
      },
      {
        rel: 'alternate',
        hrefLang: 'x-default',
        href: new URL(portugueseHref, siteUrl).href,
      },
    ],
  };
}

function localizePath(path: string, locale: 'pt' | 'en') {
  if (locale === 'pt') return path;
  return path === '/' ? '/en/' : `/en${path}`;
}
