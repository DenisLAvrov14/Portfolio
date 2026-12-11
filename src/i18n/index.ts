import { en, type Dictionary } from './en';
import { ru } from './ru';

export const locales = ['en', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

const dictionaries: Record<Locale, Dictionary> = { en, ru };

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

/** The locale of the page being rendered (Astro sets `currentLocale` from the URL). */
export const getLocale = (astro: { currentLocale?: string | undefined }): Locale =>
  isLocale(astro.currentLocale) ? astro.currentLocale : defaultLocale;

/** Interface dictionary for a locale. */
export const useT = (locale: Locale = defaultLocale): Dictionary => dictionaries[locale];

/** Prefixes an absolute site path with the locale: ('ru', '/work/') → '/ru/work/', ('ru', '/#work') → '/ru/#work'. */
export const localePath = (locale: Locale, path: string): string => {
  if (locale === defaultLocale) return path;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
};

/** The same page in another locale. */
export const switchLocalePath = (pathname: string, to: Locale): string => {
  const stripped = pathname.replace(new RegExp(`^/(${locales.join('|')})(?=/|$)`), '') || '/';
  return localePath(to, stripped);
};
