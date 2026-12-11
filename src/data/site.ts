/**
 * Personal information and global site settings.
 * Everything a visitor reads about "who" lives here — not in components.
 */
export const site = {
  name: 'Denis Nesterov',
  firstName: 'Denis',
  // Role, city, country and description are translated: see `site` in src/i18n/*.ts.
  location: { countryCode: 'GE', timeZone: 'Asia/Tbilisi' },
  url: 'https://denisnesterov.com',
  defaultOgImage: '/og/default.png',
  since: 2025, // first year shown in the copyright line
} as const;

export type Site = typeof site;
