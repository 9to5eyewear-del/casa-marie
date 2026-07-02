import type { Metadata } from 'next';
import type { Locale } from './i18n';
import type { SiteContent } from './content-types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.casamarie.co.il';

/** Dynamic, per-locale metadata: title, description, OG, Twitter, canonical, hreflang. */
export function buildMetadata(locale: Locale, content: SiteContent): Metadata {
  const { seo, settings } = content;
  const url = `${SITE_URL}/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    applicationName: settings.brandName,
    alternates: {
      canonical: url,
      languages: {
        he: `${SITE_URL}/he`,
        en: `${SITE_URL}/en`,
        'x-default': `${SITE_URL}/he`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: settings.brandName,
      title: seo.title,
      description: seo.description,
      url,
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      images: [{ url: seo.ogImage, width: 1200, height: 630, alt: settings.brandName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

/** Schema.org structured data for a vacation rental / lodging business. */
export function buildJsonLd(locale: Locale, content: SiteContent) {
  const { settings, seo, reviewsGoogle, amenities } = content;
  const url = `${SITE_URL}/${locale}`;

  return {
    '@context': 'https://schema.org',
    '@type': ['LodgingBusiness', 'VacationRental'],
    name: settings.brandName,
    description: seo.description,
    url,
    image: seo.ogImage,
    telephone: settings.phone,
    email: settings.email,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressCountry: settings.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: settings.coordinates.lat,
      longitude: settings.coordinates.lng,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewsGoogle.rating,
      reviewCount: reviewsGoogle.count,
      bestRating: 5,
    },
    amenityFeature: amenities.items.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: a.title,
      value: true,
    })),
    potentialAction: {
      '@type': 'ReserveAction',
      target: settings.bookingUrl,
    },
  };
}
