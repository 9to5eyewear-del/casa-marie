import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalPage from '@/components/LegalPage';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale as Locale);
  const page = c.legalPages.accessibility;

  return {
    title: `${page.title} · ${c.settings.brandName}`,
    description: page.description,
    robots: { index: true, follow: true },
  };
}

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const c = getContent(l);

  return (
    <>
      <Header locale={l} settings={c.settings} navigation={c.navigation} />
      <LegalPage document={c.legalPages.accessibility} settings={c.settings} locale={l} />
      <Footer data={c.footer} settings={c.settings} social={c.contact.social} locale={l} />
      <WhatsAppFloat phone={c.settings.whatsapp} label={c.contact.whatsappLabel} />
    </>
  );
}
