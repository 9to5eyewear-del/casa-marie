import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MyStayContent from '@/components/MyStayContent';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale as Locale);
  return {
    title: `${c.mystay.title} · ${c.settings.brandName}`,
    description: c.mystay.subtitle,
    robots: { index: false, follow: true },
  };
}

export default async function MyStayPage({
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
      <MyStayContent data={c.mystay} settings={c.settings} locale={l} />
      <Footer data={c.footer} settings={c.settings} social={c.contact.social} locale={l} />
      <WhatsAppFloat phone={c.settings.whatsapp} label={c.contact.whatsappLabel} />
    </>
  );
}
