import type { Locale } from './i18n';
import type { SiteContent } from './content-types';
import he from '@/content/he.json';
import en from '@/content/en.json';

const registry: Record<Locale, SiteContent> = {
  he: he as SiteContent,
  en: en as SiteContent,
};

/**
 * Single source of truth for page content.
 *
 * TODAY: reads the versioned JSON in /content.
 * TOMORROW: replace the body with a fetch to the Casa Marie Manager API or a
 * headless CMS (Sanity/Strapi/Payload). Because every component consumes the
 * typed `SiteContent`, nothing else needs to change.
 *
 *   export async function getContent(locale: Locale): Promise<SiteContent> {
 *     const res = await fetch(`${API}/site?locale=${locale}`, { next: { revalidate: 60 }});
 *     return res.json();
 *   }
 */
export function getContent(locale: Locale): SiteContent {
  return registry[locale] ?? registry.he;
}
