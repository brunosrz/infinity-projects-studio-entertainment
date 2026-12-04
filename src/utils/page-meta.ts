import { m } from '../paraglide/messages.js';
import { getLocale } from '../paraglide/runtime.js';

export const siteUrl = 'https://infinity.brunosrz.com';

export function getPageMeta(path: string, title: string, description: string) {
  const locale = getLocale();
  const pageHref = localizePath(path, locale);
  const portugueseHref = path;
  const englishHref = localizePath(path, 'en');
  const canonicalUrl = new URL(pageHref, siteUrl).href;
  const socialCard = new URL(`/social-card-${locale}.png`, siteUrl).href;
  const socialImageAlt = m.social_image_alt();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: locale === 'en' ? 'en' : 'pt-BR',
    isPartOf: { '@id': `${siteUrl}/#website` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: socialCard,
      width: 1200,
      height: 630,
    },
  };

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:image', content: socialCard },
      { property: 'og:image:secure_url', content: socialCard },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: socialImageAlt },
      { property: 'og:locale', content: locale === 'en' ? 'en_US' : 'pt_BR' },
      {
        property: 'og:locale:alternate',
        content: locale === 'en' ? 'pt_BR' : 'en_US',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: socialCard },
      { name: 'twitter:image:alt', content: socialImageAlt },
    ],
    links: [
      { rel: 'canonical', href: canonicalUrl },
      {
        rel: 'alternate',
        hrefLang: 'pt-BR',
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
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(schema) },
    ],
  };
}

function localizePath(path: string, locale: 'pt' | 'en') {
  if (locale === 'pt') return path;
  return path === '/' ? '/en/' : `/en${path}`;
}
