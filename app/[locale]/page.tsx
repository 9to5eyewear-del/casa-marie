import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { buildJsonLd } from '@/lib/seo';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import VideoSection from '@/components/VideoSection';
import Amenities from '@/components/Amenities';
import Discover from '@/components/Discover';
import Location from '@/components/Location';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const c = getContent(l);
  const jsonLd = buildJsonLd(l, c);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header locale={l} settings={c.settings} navigation={c.navigation} />

      <main>
        <Hero hero={c.hero} settings={c.settings} />
        <Highlights data={c.highlights} />
        <About data={c.about} />
        <Gallery data={c.gallery} />
        <VideoSection teaser={c.videoTeaser} videos={c.videos} />
        <Amenities data={c.amenities} />
        <Discover data={c.discover} />
        <Location data={c.location} settings={c.settings} />
        <Reviews google={c.reviewsGoogle} airbnb={c.reviewsAirbnb} />
        <Faq data={c.faq} />
        <Contact data={c.contact} settings={c.settings} />
      </main>

      <Footer data={c.footer} settings={c.settings} social={c.contact.social} locale={l} />

      <WhatsAppFloat phone={c.settings.whatsapp} label={c.contact.whatsappLabel} />
    </>
  );
}
