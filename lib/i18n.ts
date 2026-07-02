export const locales = ['he', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'he';

export const localeConfig: Record<
  Locale,
  { label: string; flag: string; dir: 'rtl' | 'ltr'; htmlLang: string }
> = {
  he: { label: 'עברית', flag: '🇮🇱', dir: 'rtl', htmlLang: 'he' },
  en: { label: 'English', flag: '🇺🇸', dir: 'ltr', htmlLang: 'en' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(current: Locale): Locale {
  return current === 'he' ? 'en' : 'he';
}

export function dir(locale: Locale): 'rtl' | 'ltr' {
  return localeConfig[locale].dir;
}
