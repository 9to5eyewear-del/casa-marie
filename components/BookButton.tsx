import Icon from './Icons';
import { resolveBookingUrl, isExternalBooking } from '@/lib/booking';
import type { Settings } from '@/lib/content-types';

type Props = {
  settings: Settings;
  label: string;
  variant?: 'primary' | 'light' | 'ghost' | 'outline-light';
  className?: string;
  withArrow?: boolean;
};

/**
 * THE booking button. Every "Book Your Stay" CTA on the site renders this, so
 * the destination is controlled from one place (lib/booking.ts) and updates
 * automatically when the admin changes the booking URL or provider.
 */
export default function BookButton({
  settings,
  label,
  variant = 'primary',
  className = '',
  withArrow = true,
}: Props) {
  const href = resolveBookingUrl(settings);
  const external = isExternalBooking(href);
  const variantClass = {
    primary: 'btn-primary',
    light: 'btn-light',
    ghost: 'btn-ghost',
    'outline-light': 'btn-outline-light',
  }[variant];

  return (
    <a
      href={href}
      className={`${variantClass} group ${className}`}
      data-booking-cta
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
      {withArrow && (
        <Icon
          name="arrowRight"
          className="w-4 h-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
        />
      )}
    </a>
  );
}
