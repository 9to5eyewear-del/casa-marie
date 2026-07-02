'use client';

import * as React from 'react';
import Link from 'next/link';
import Icon from './Icons';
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
  const [open, setOpen] = React.useState(false);
  const myStayHref = `/${locale}/my-stay`;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Split nav for a centered-logo layout on large screens.
  const mid = Math.ceil(navigation.length / 2);
  const leftNav = navigation.slice(0, mid);
  const rightNav = navigation.slice(mid);

  const solid = scrolled || open;
  const textTone = solid ? 'text-ink' : 'text-warmwhite';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        solid
          ? 'bg-warmwhite/90 backdrop-blur-md shadow-soft'
          : 'bg-gradient-to-b from-black/25 to-transparent'
      }`}
    >
      <div className="container-content">
        <nav
          className={`flex items-center justify-between gap-4 transition-all duration-500 ${
            solid ? 'h-16 lg:h-[4.5rem]' : 'h-20 lg:h-24'
          } ${textTone}`}
          aria-label="Primary"
        >
          {/* Left: desktop nav / mobile menu button */}
          <div className="flex flex-1 items-center gap-6">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden -m-2 p-2"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Icon name="menu" className="w-6 h-6" />
            </button>
            <ul className="hidden lg:flex items-center gap-6 text-sm">
              {leftNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="link-underline tracking-wide opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: logo */}
          <Link
            href={`/${locale}`}
            className="flex flex-col items-center text-center leading-none"
            aria-label={settings.brandName}
          >
            <span className="font-display text-xl lg:text-2xl tracking-[0.22em] uppercase">
              {settings.logoText}
            </span>
            <span
              className={`mt-1 text-[0.6rem] tracking-wide2 uppercase ${
                solid ? 'text-terracotta' : 'text-clay-light'
              }`}
            >
              {settings.logoTagline}
            </span>
          </Link>

          {/* Right: nav + actions */}
          <div className="flex flex-1 items-center justify-end gap-5">
            <ul className="hidden lg:flex items-center gap-6 text-sm">
              {rightNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="link-underline tracking-wide opacity-80 hover:opacity-100 transition-opacity"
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
              className="link-underline hidden md:inline-flex items-center gap-2 text-sm tracking-wide opacity-80 hover:opacity-100"
            >
              <Icon name="key" className="w-4 h-4" />
              {settings.myStayLabel}
            </Link>
            <BookButton
              settings={settings}
              label={settings.bookLabel}
              variant={solid ? 'primary' : 'light'}
              withArrow={false}
              className="!px-5 !py-2.5 text-xs sm:text-sm"
            />
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-brown-dark/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 ltr:right-0 rtl:left-0 w-[86%] max-w-sm bg-warmwhite text-ink shadow-float p-8 flex flex-col transition-transform duration-500 ease-luxe ${
            open
              ? 'translate-x-0'
              : 'ltr:translate-x-full rtl:-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg tracking-[0.22em] uppercase">
              {settings.logoText}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="-m-2 p-2"
            >
              <Icon name="close" className="w-6 h-6" />
            </button>
          </div>

          <ul className="mt-10 flex flex-col gap-1 text-lg">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 border-b border-sand-100 font-display font-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={myStayHref}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-3 border-b border-sand-100 font-display font-light text-terracotta"
              >
                <Icon name="key" className="w-5 h-5" />
                {settings.myStayLabel}
              </Link>
            </li>
          </ul>

          <div className="mt-8">
            <LanguageSwitcher current={locale} />
          </div>

          <div className="mt-auto pt-8">
            <BookButton
              settings={settings}
              label={settings.bookLabel}
              variant="primary"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
