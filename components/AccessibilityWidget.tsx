'use client';

import * as React from 'react';
import Link from 'next/link';
import Icon from './Icons';
import type { AccessibilityWidget as AccessibilityWidgetContent } from '@/lib/content-types';
import type { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  data: AccessibilityWidgetContent;
};

type Preference =
  | 'font'
  | 'contrast'
  | 'motion'
  | 'links'
  | 'readableFont'
  | 'spacing'
  | 'grayscale';

const STORAGE_KEY = 'casa-marie-accessibility';
const DEFAULT_PREFERENCES: Record<Preference, boolean> = {
  font: false,
  contrast: false,
  motion: false,
  links: false,
  readableFont: false,
  spacing: false,
  grayscale: false,
};

export default function AccessibilityWidget({ locale, data }: Props) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<Record<Preference, boolean>>(DEFAULT_PREFERENCES);

  const preferences: { id: Preference; label: string }[] = [
    { id: 'font', label: data.increaseText },
    { id: 'contrast', label: data.contrast },
    { id: 'motion', label: data.reduceMotion },
    { id: 'links', label: data.underlineLinks },
    { id: 'readableFont', label: data.readableFont },
    { id: 'spacing', label: data.textSpacing },
    { id: 'grayscale', label: data.grayscale },
  ];

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setActive({ ...DEFAULT_PREFERENCES, ...JSON.parse(saved) });
      }
    } catch {
      // Local storage can be unavailable in private browsing modes.
    }
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute('data-a11y-font', active.font);
    root.toggleAttribute('data-a11y-contrast', active.contrast);
    root.toggleAttribute('data-a11y-motion', active.motion);
    root.toggleAttribute('data-a11y-links', active.links);
    root.toggleAttribute('data-a11y-readable-font', active.readableFont);
    root.toggleAttribute('data-a11y-spacing', active.spacing);
    root.toggleAttribute('data-a11y-grayscale', active.grayscale);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(active));
    } catch {
      // Preferences remain active for the current session even if storage fails.
    }
  }, [active]);

  const toggle = (preference: Preference) => {
    setActive((current) => ({ ...current, [preference]: !current[preference] }));
  };

  const reset = () => {
    setActive(DEFAULT_PREFERENCES);
  };

  return (
    <div className="fixed bottom-24 ltr:left-6 rtl:right-6 z-50 flex flex-col items-start gap-3 sm:bottom-6">
      <div
        className={`w-[min(20rem,calc(100vw-3rem))] rounded-3xl border border-brown/10 bg-warmwhite/95 p-4 text-ink shadow-float backdrop-blur transition-all duration-300 ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-light text-brown-dark">{data.title}</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="-m-2 rounded-full p-2 text-sm text-stone-dark hover:text-brown-dark"
            aria-label={data.closeLabel}
          >
            X
          </button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {preferences.map((preference) => (
            <ToggleButton
              key={preference.id}
              active={active[preference.id]}
              onClick={() => toggle(preference.id)}
            >
              {preference.label}
            </ToggleButton>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <button type="button" onClick={reset} className="text-stone-dark hover:text-brown-dark">
            {data.reset}
          </button>
          <Link href={`/${locale}/accessibility`} className="text-terracotta hover:text-terracotta-dark">
            {data.statementLink}
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="grid h-14 w-14 place-items-center rounded-full bg-brown-dark text-warmwhite shadow-float transition-transform duration-300 hover:scale-105"
        aria-label={open ? data.closeLabel : data.openLabel}
        aria-expanded={open}
      >
        <Icon name="accessibility" className="h-7 w-7" strokeWidth={1.8} />
      </button>
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
        active
          ? 'border-terracotta bg-terracotta text-warmwhite'
          : 'border-sand-200 bg-warmwhite text-brown-dark hover:border-brown/30'
      }`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full ${active ? 'bg-current' : 'bg-stone-light'}`}
      />
    </button>
  );
}
