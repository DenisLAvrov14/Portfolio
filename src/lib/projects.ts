import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, localePath, type Locale } from '@/i18n';

type ProjectData = CollectionEntry<'projects'>['data'];

/** A project resolved for one locale: English structure + translated words. */
export interface Project {
  id: string;
  locale: Locale;
  data: ProjectData;
  /** Entry whose body is rendered on the case page (translation if present). */
  source: CollectionEntry<'projects'> | CollectionEntry<'projectTranslations'>;
}

/** All published projects for a locale, sorted by `order`. */
export async function getProjects(locale: Locale = defaultLocale): Promise<Project[]> {
  const base = await getCollection('projects', (p) => p.id.startsWith(`${defaultLocale}/`) && !p.data.draft);
  const translations =
    locale === defaultLocale
      ? new Map<string, CollectionEntry<'projectTranslations'>>()
      : new Map(
          (await getCollection('projectTranslations', (t) => t.id.startsWith(`${locale}/`))).map((t) => [t.data.slug, t]),
        );

  return base
    .map((entry): Project => {
      const tr = translations.get(entry.data.slug);
      if (!tr) return { id: `${locale}/${entry.data.slug}`, locale, data: entry.data, source: entry };
      const d = tr.data;
      return {
        id: `${locale}/${entry.data.slug}`,
        locale,
        source: tr,
        data: {
          ...entry.data,
          title: d.title ?? entry.data.title,
          summary: d.summary,
          category: d.category ?? entry.data.category,
          role: d.role ?? entry.data.role,
          contributions: d.contributions ?? entry.data.contributions,
          confidential: d.confidential ?? entry.data.confidential,
          coverAlt: d.coverAlt ?? entry.data.coverAlt,
          gallery: entry.data.gallery.map((g, i) => ({ ...g, ...d.gallery?.[i] })),
          building: entry.data.building && { ...entry.data.building, focus: d.buildingFocus ?? entry.data.building.focus },
          seo: { ...entry.data.seo, ...d.seo },
        },
      };
    })
    .sort((a, b) => a.data.order - b.data.order);
}

/** Projects flagged with `building`, most recently updated first. */
export async function getBuilding(locale: Locale = defaultLocale): Promise<Project[]> {
  const all = await getProjects(locale);
  return all
    .filter((p) => p.data.building)
    .sort((a, b) => b.data.building!.updated.getTime() - a.data.building!.updated.getTime());
}

export const projectUrl = (p: Project): string => localePath(p.locale, `/work/${p.data.slug}/`);

/**
 * Real screenshots are shown uncropped, in their own proportions; placeholders and
 * phone mockups use the layout's fixed ratio. Returns the classes + inline style
 * (a `--ar` custom property) to put on the media element and its wrapper.
 */
export const mediaAspect = (p: Project, fixed: string): { class: string; style?: string } => {
  const { cover, coverFit } = p.data;
  if (!cover || coverFit === 'contain') return { class: fixed };
  return { class: 'aspect-[var(--ar)]', style: `--ar:${cover.width}/${cover.height}` };
};

/** Stable view-transition name shared by a card's visual and its case hero. */
export const transitionName = (p: Project): string => `project-${p.data.slug}`;
