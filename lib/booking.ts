import type { Settings, BookingProvider } from './content-types';

/**
 * Resolves the ONE booking URL used by every "Book Your Stay" button on the
 * entire site. No Airbnb links are hardcoded anywhere in the UI.
 *
 * Priority:
 *   1. `settings.bookingUrl` (the canonical, brandable link — e.g.
 *      https://book.casamarie.co.il). Today it may redirect to Airbnb; later
 *      it points at the Casa Marie direct booking engine.
 *   2. Otherwise fall back to the provider-specific URL for the currently
 *      selected `bookingProvider`.
 *
 * The admin can switch providers (Airbnb → Booking.com → Direct → …) without
 * touching a single component.
 */
export function resolveBookingUrl(settings: Settings): string {
  if (settings.bookingUrl && settings.bookingUrl.trim().length > 0) {
    return settings.bookingUrl;
  }
  const provider: BookingProvider = settings.bookingProvider ?? 'custom';
  return settings.bookingProviders?.[provider] ?? '#';
}

export function isExternalBooking(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
