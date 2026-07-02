/**
 * Casa Marie content schema.
 *
 * Each top-level key of `SiteContent` maps 1:1 to a future CMS collection
 * ("Casa Marie Manager" module). The JSON files in /content are the current
 * data source; swapping them for a headless CMS or the Manager API later means
 * implementing a single loader (see lib/content.ts) — no component changes.
 *
 * NOTHING in the UI is hardcoded: every string, image, link, phone number and
 * SEO tag flows from here.
 */

export type BookingProvider =
  | 'airbnb'
  | 'booking'
  | 'direct'
  | 'external'
  | 'custom';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Settings {
  brandName: string;
  logoText: string;
  logoTagline: string;
  /** The single, configurable booking URL used by EVERY book button. */
  bookingUrl: string;
  bookingProvider: BookingProvider;
  /** Provider-specific URLs the admin can switch between without code edits. */
  bookingProviders: Record<BookingProvider, string>;
  address: string;
  city: string;
  country: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  whatsapp: string; // digits only, international format
  email: string;
  bookLabel: string;
  myStayLabel: string;
}

export interface Hero {
  eyebrow: string;
  title: string;
  subtitle: string;
  location: string;
  backgroundImage: string;
  backgroundVideo: string | null;
  primaryCta: string;
  secondaryCta: string;
  videoUrl: string;
  scrollHint: string;
  /** Small trust facts shown along the base of the hero (optional, CMS-editable). */
  quickFacts?: { icon: string; label: string }[];
}

export interface Highlight {
  icon: string;
  label: string;
  value: string;
}

export interface HighlightsSection {
  eyebrow: string;
  title: string;
  items: Highlight[];
}

export interface About {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageSecondary: string;
  signature: string;
  stats: { value: string; label: string }[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  span?: 'tall' | 'wide';
}

export interface Gallery {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: { id: string; label: string }[];
  images: GalleryImage[];
}

export interface VideoItem {
  provider: 'youtube' | 'vimeo' | 'self';
  url: string;
  thumbnail: string;
  title: string;
  duration: string;
}

export interface Videos {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: VideoItem[];
}

export interface Amenity {
  icon: string;
  title: string;
  desc: string;
}

export interface Amenities {
  eyebrow: string;
  title: string;
  subtitle: string;
  scrollHint: string;
  items: Amenity[];
}

export interface Attraction {
  icon: string;
  title: string;
  desc: string;
  distance: string;
}

export interface Discover {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: Attraction[];
}

export interface Distance {
  icon: string;
  label: string;
  time: string;
}

export interface LocationSection {
  eyebrow: string;
  title: string;
  subtitle: string;
  publicLocation: string;
  markerLabel: string;
  distances: Distance[];
  mapEmbedUrl: string;
  navigationUrl: string;
  navigateLabel: string;
}

export interface Review {
  name: string;
  photo: string;
  date: string;
  rating: number;
  text: string;
  photos?: string[];
}

export interface ReviewsSection {
  eyebrow: string;
  title: string;
  subtitle: string;
  rating: number;
  count: number;
  /** Localized word for "reviews" shown after the count. */
  reviewsLabel: string;
  /** Data source flag — flip to 'live' when the API integration is wired. */
  source: 'placeholder' | 'live';
  reviews: Review[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Faq {
  eyebrow: string;
  title: string;
  items: FaqItem[];
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'whatsapp';
  url: string;
}

export interface Contact {
  eyebrow: string;
  title: string;
  subtitle: string;
  phoneLabel: string;
  whatsappLabel: string;
  emailLabel: string;
  form: {
    name: string;
    email: string;
    phone: string;
    dates: string;
    guests: string;
    message: string;
    submit: string;
    success: string;
    consent: string;
    guestsOptions: string[];
  };
  social: SocialLink[];
}

export interface Footer {
  tagline: string;
  socialTitle: string;
  columns: { title: string; links: NavItem[] }[];
  legal: NavItem[];
  copyright: string;
}

export interface LegalSection {
  title: string;
  body: string[];
}

export interface LegalDocument {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdatedLabel: string;
  lastUpdated: string;
  sections: LegalSection[];
  homeCta: string;
  contactCta: string;
}

export interface LegalPages {
  privacy: LegalDocument;
  terms: LegalDocument;
  accessibility: LegalDocument;
}

export interface AccessibilityWidget {
  openLabel: string;
  closeLabel: string;
  title: string;
  increaseText: string;
  contrast: string;
  reduceMotion: string;
  underlineLinks: string;
  readableFont: string;
  textSpacing: string;
  grayscale: string;
  reset: string;
  statementLink: string;
}

export interface CookieBanner {
  title: string;
  description: string;
  acceptAll: string;
  essentialOnly: string;
  manage: string;
  save: string;
  privacyLink: string;
  necessaryTitle: string;
  necessaryDescription: string;
  analyticsTitle: string;
  analyticsDescription: string;
}

export interface MyStayFeature {
  icon: string;
  title: string;
  desc: string;
}

export interface MyStay {
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  comingSoon: string;
  lookupLabel: string;
  features: MyStayFeature[];
}

export interface Seo {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  ogType: string;
  twitterCard: string;
}

export interface VideoSectionTeaser {
  eyebrow: string;
  title: string;
  body: string;
  poster: string;
  videoUrl: string;
  cta: string;
}

export interface SiteContent {
  settings: Settings;
  navigation: NavItem[];
  seo: Seo;
  hero: Hero;
  highlights: HighlightsSection;
  about: About;
  gallery: Gallery;
  videoTeaser: VideoSectionTeaser;
  videos: Videos;
  amenities: Amenities;
  discover: Discover;
  location: LocationSection;
  reviewsGoogle: ReviewsSection;
  reviewsAirbnb: ReviewsSection;
  faq: Faq;
  contact: Contact;
  mystay: MyStay;
  footer: Footer;
  legalPages: LegalPages;
  accessibilityWidget: AccessibilityWidget;
  cookieBanner: CookieBanner;
}
