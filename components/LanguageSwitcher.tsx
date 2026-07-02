'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localeConfig, type Locale } from '@/lib/i18n';

/**
 * Flags + labels language switcher. Swaps the locale segment of the current
 * path so the visitor stays on the same page (and, for the homepage, the same
 * scroll target) when switching between Hebrew and English.
 */
export default function LanguageSwitcher({
  current,
  compact = false,
}: {
  current: Locale;
  compact?: boolean;
}) {
  const pathname = usePathname() || `/${current}`;

  const swap = (target: Locale) => {
    const parts = pathname.split('/');
    if (locales.includes(parts[1] as Locale)) {
      parts[1] = target;
    } else {
      parts.splice(1, 0, target);
    }
    return parts.join('/') || `/${target}`;
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-current/15 p-1">
      {locales.map((loc) => {
        const active = loc === current;
        return (
          <Link
            key={loc}
            href={swap(loc)}
            hrefLang={loc}
            aria-current={active ? 'true' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
              active
                ? 'bg-terracotta text-warmwhite'
                : 'text-current/70 hover:text-current'
            }`}
          >
            <span aria-hidden="true">{localeConfig[loc].flag}</span>
            {!compact && <span>{localeConfig[loc].label}</span>}
          </Link>
        );
      })}
    </div>
  );
}
