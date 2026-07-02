'use client';

import * as React from 'react';
import Link from 'next/link';
import Icon from './Icons';
import Logo from './Logo';
import BookButton from './BookButton';
import LanguageSwitcher from './LanguageSwitcher';
import type { Locale } from '@/lib/i18n';
import type { NavItem, Settings } from '@/lib/content-types';

type Props = {
  locale: Locale;
  settings: Settings;
  navigation: NavItem[];
};

export default function Header({ locale, settings, navigation }: Props) {
  const [scrolled, setScrolled] = React.useState(false);
  const myStayHref = `/${locale}/my-stay`;
  const mobileNav = navigation.filter((item) =>
    ['home', 'gallery', 'location', 'contact'].includes(item.id),
  );

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Split nav for a centered-logo layout on large screens.
  const mid = Math.ceil(navigation.length / 2);
  const leftNav = navigation.slice(0, mid);
  const rightNav = navigation.slice(mid);

  const solid = scrolled;
  const textTone = solid ? 'text-ink' : 'text-warmwhite';

  return (
    <>
      {/* ---------- Desktop header ---------- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 hidden transition-all duration-500 ease-luxe lg:block ${
          solid
            ? 'bg-warmwhite/90 backdrop-blur-md shadow-soft'
            : 'bg-gradient-to-b from-black/25 to-transparent'
        }`}
      >
        <div className="container-content">
          <nav
            className={`flex h-20 items-center justify-between gap-5 transition-all duration-500 ${
              solid ? 'lg:h-[4.75rem]' : 'lg:h-24'
            } ${textTone}`}
            aria-label="Primary"
          >
            <ul className="flex flex-1 items-center gap-4 text-xs xl:gap-6 xl:text-sm">
              {leftNav.map((item) => (
                <li key={item.id} className="shrink-0">
                  <a
                    href={item.href}
                    className="link-underline whitespace-nowrap tracking-wide opacity-80 transition-opacity hover:opacity-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Brand logo (replaces the text wordmark) */}
            <Link
              href={`/${locale}`}
              className="shrink-0 transition-opacity duration-300 hover:opacity-90"
              aria-label={settings.brandName}
            >
              <Logo
                alt={settings.brandName}
                tone={solid ? 'dark' : 'light'}
                className="h-12 xl:h-14"
              />
            </Link>

            <div className="flex flex-1 items-center justify-end gap-4 xl:gap-5">
              <ul className="flex items-center gap-4 text-xs xl:gap-6 xl:text-sm">
                {rightNav.map((item) => (
                  <li key={item.id} className="shrink-0">
                    <a
                      href={item.href}
                      className="link-underline whitespace-nowrap tracking-wide opacity-80 transition-opacity hover:opacity-100"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="hidden xl:block">
                <LanguageSwitcher current={locale} compact />
              </div>
              <Link
                href={myStayHref}
                className="link-underline hidden shrink-0 items-center gap-2 whitespace-nowrap text-xs tracking-wide opacity-80 hover:opacity-100 xl:inline-flex xl:text-sm"
              >
                <Icon name="key" className="w-4 h-4" />
                {settings.myStayLabel}
              </Link>
              <BookButton
                settings={settings}
                label={settings.bookLabel}
                variant={solid ? 'primary' : 'light'}
                withArrow={false}
                className="shrink-0 !px-4 !py-2.5 text-xs xl:!px-5 xl:text-sm"
              />
            </div>
          </nav>
        </div>
      </header>

      {/* ---------- Mobile top bar: logo + language + My Stay ---------- */}
      <div
        className={`fixed inset-x-0 top-0 z-50 lg:hidden transition-all duration-500 ease-luxe ${
          solid
            ? 'bg-warmwhite/95 backdrop-blur-md shadow-soft text-ink'
            : 'bg-gradient-to-b from-black/30 to-transparent text-warmwhite'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2.5">
          <Link href={`/${locale}`} aria-label={settings.brandName} className="shrink-0">
            <Logo
              alt={settings.brandName}
              tone={solid ? 'dark' : 'light'}
              className="h-9"
            />
          </Link>

          <div className="flex items-center gap-2">
            <LanguageSwitcher current={locale} compact />
            <Link
              href={myStayHref}
              aria-label={settings.myStayLabel}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                solid
                  ? 'border-sand-200 text-ink hover:bg-sand-50'
                  : 'border-warmwhite/40 text-warmwhite hover:bg-warmwhite/10'
              }`}
            >
              <Icon name="key" className="w-3.5 h-3.5" />
              <span>{settings.myStayLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ---------- Mobile bottom navigation ---------- */}
      <nav
        className="fixed inset-x-3 bottom-3 z-50 rounded-[1.75rem] border border-warmwhite/60 bg-warmwhite/95 px-2 py-2 text-ink shadow-float backdrop-blur-md lg:hidden"
        aria-label="Mobile primary"
      >
        <ul className="grid grid-cols-[repeat(4,minmax(0,1fr))_auto] items-center gap-1">
          {mobileNav.map((item) => (
            <li key={item.id} className="min-w-0 flex-1">
              <a
                href={item.href}
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 text-[0.62rem] leading-none text-stone-dark transition-colors hover:bg-sand-50 hover:text-terracotta"
              >
                <Icon name={iconForNav(item.id)} className="h-4 w-4" strokeWidth={1.5} />
                <span className="max-w-full whitespace-nowrap">{shortMobileLabel(item.id, item.label, locale)}</span>
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <a
              href={settings.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 min-w-[4.25rem] items-center justify-center rounded-2xl bg-terracotta px-3 text-[0.68rem] font-medium text-warmwhite shadow-soft"
            >
              {locale === 'he' ? 'הזמן' : 'Book'}
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

function iconForNav(id: string) {
  const icons: Record<string, string> = {
    home: 'home',
    amenities: 'sparkle',
    gallery: 'expand',
    location: 'mapPin',
    contact: 'phone',
  };

  return icons[id] ?? 'star';
}

function shortMobileLabel(id: string, fallback: string, locale: Locale) {
  const labels: Record<Locale, Record<string, string>> = {
    he: {
      home: 'בית',
      gallery: 'גלריה',
      location: 'מיקום',
      contact: 'קשר',
    },
    en: {
      home: 'Home',
      gallery: 'Gallery',
      location: 'Map',
      contact: 'Contact',
    },
  };

  return labels[locale][id] ?? fallback;
}
