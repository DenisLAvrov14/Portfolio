import { localePath, useT, type Locale } from '@/i18n';

export const getNavigation = (locale: Locale) => {
  const t = useT(locale);
  return [
    { id: 'services', label: t.nav.services, href: localePath(locale, '/#services') },
    { id: 'about', label: t.nav.about, href: localePath(locale, '/#about') },
    { id: 'work', label: t.nav.work, href: localePath(locale, '/#work') },
    { id: 'contact', label: t.nav.contact, href: localePath(locale, '/#contact') },
  ];
};
