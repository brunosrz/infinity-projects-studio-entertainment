import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { getLocale } from '../paraglide/runtime.js';
import { m } from '../paraglide/messages.js';
import '../styles.css';

const siteUrl = 'https://infinity.brunosrz.com';

export const Route = createRootRoute({
  head: () => {
    const locale = getLocale();
    const isEnglish = locale === 'en';
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Infinity Projects Studio Entertainment' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'theme-color', content: '#111113' },
        {
          name: 'application-name',
          content: 'Infinity Projects Studio Entertainment',
        },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { property: 'og:type', content: 'website' },
        {
          property: 'og:site_name',
          content: 'Infinity Projects Studio Entertainment',
        },
        { property: 'og:locale', content: isEnglish ? 'en_US' : 'pt_BR' },
        {
          property: 'og:locale:alternate',
          content: isEnglish ? 'pt_BR' : 'en_US',
        },
        {
          property: 'og:locale:alternate',
          content: isEnglish ? 'pt_BR' : 'en_US',
        },
        { name: 'twitter:card', content: 'summary' },
      ],
      links: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: `/site-${locale}.webmanifest` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossOrigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap',
        },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                url: `${siteUrl}/`,
                name: 'Infinity Projects Studio Entertainment',
                description: m.home_meta_description(),
                inLanguage: isEnglish ? 'en' : 'pt-BR',
              },
            ],
          }),
        },
      ],
    };
  },
  component: () => <RootDocument />,
});

function RootDocument() {
  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
