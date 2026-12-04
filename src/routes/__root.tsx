import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { getLocale } from '../paraglide/runtime.js';
import { m } from '../paraglide/messages.js';
import { siteUrl } from '../utils/page-meta';
import '../styles.css';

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
      ],
      links: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '48x48',
          href: '/favicon-48x48.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '192x192',
          href: '/favicon-192x192.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '512x512',
          href: '/favicon-512x512.png',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        { rel: 'manifest', href: `/site-${locale}.webmanifest` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossOrigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap',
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
                publisher: { '@id': `${siteUrl}/#organization` },
              },
              {
                '@type': 'Organization',
                '@id': `${siteUrl}/#organization`,
                name: 'Infinity Projects Studio Entertainment',
                url: `${siteUrl}/`,
                logo: {
                  '@type': 'ImageObject',
                  url: `${siteUrl}/favicon-512x512.png`,
                  width: 512,
                  height: 512,
                },
                email: 'projects.entertainment01@gmail.com',
                telephone: '+5522988154291',
                sameAs: ['https://www.instagram.com/infinityprojectsstudio/'],
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'general inquiries',
                  email: 'projects.entertainment01@gmail.com',
                  telephone: '+5522988154291',
                  url: 'https://wa.me/5522988154291',
                  availableLanguage: ['Portuguese', 'English'],
                },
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
    <html lang={getLocale() === 'pt' ? 'pt-BR' : 'en'}>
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
