import type { Metadata } from 'next';
import { Heebo, Cormorant_Garamond, Frank_Ruhl_Libre } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isLocale, localeConfig, locales, type Locale } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import CookieBanner from '@/components/CookieBanner';

/* Body & UI — clean, legible, bilingual. */
const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-heebo',
  display: 'swap',
});

/* Display serif for the Latin voice (hero wordmark, English headings). */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

/* Display serif for the Hebrew voice — a classic Hebrew book serif. */
const frankRuhl = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-frank',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata(locale as Locale, getContent(locale as Locale));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const l = locale as Locale;
  const { dir, htmlLang } = localeConfig[l];
  const c = getContent(l);

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={`${heebo.variable} ${cormorant.variable} ${frankRuhl.variable}`}
    >
      <body>
        {children}
        <CookieBanner locale={l} data={c.cookieBanner} />
        <AccessibilityWidget locale={l} data={c.accessibilityWidget} />
      </body>
    </html>
  );
}
