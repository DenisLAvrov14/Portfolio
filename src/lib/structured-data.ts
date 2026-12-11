import { site } from '@/data/site';
import { profiles } from '@/data/contacts';
import { localePath, useT, type Locale } from '@/i18n';
import { projectUrl, type Project } from './projects';

const abs = (path: string) => new URL(path, site.url).href;

export const personLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': abs('/#person'),
  name: site.name,
  jobTitle: useT(locale).site.role,
  url: abs('/'),
  address: { '@type': 'PostalAddress', addressLocality: useT(locale).site.city, addressCountry: site.location.countryCode },
  sameAs: profiles.map((p) => p.url),
  knowsAbout: ['Web application development', 'SaaS', 'E-commerce', 'Shopify', 'Automation', 'API integrations'],
});

export const websiteLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: abs(localePath(locale, '/')),
  inLanguage: locale,
  author: { '@id': abs('/#person') },
});

export const projectLd = (p: Project, locale: Locale) => [
  {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.data.title,
    description: p.data.summary,
    url: abs(projectUrl(p)),
    inLanguage: locale,
    genre: p.data.category,
    ...(p.data.year ? { dateCreated: p.data.year } : {}),
    author: { '@type': 'Person', '@id': abs('/#person'), name: site.name },
    ...(p.data.links.live ? { sameAs: p.data.links.live } : {}),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: useT(locale).nav.home, item: abs(localePath(locale, '/')) },
      { '@type': 'ListItem', position: 2, name: useT(locale).nav.work, item: abs(localePath(locale, '/work/')) },
      { '@type': 'ListItem', position: 3, name: p.data.title, item: abs(projectUrl(p)) },
    ],
  },
];
