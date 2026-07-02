'use client';

import * as React from 'react';
import Link from 'next/link';
import type { AccessibilityWidget as AccessibilityWidgetContent } from '@/lib/content-types';
import type { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  data: AccessibilityWidgetContent;
};

type Preference = 'font' | 'contrast' | 'motion';

const STORAGE_KEY = 'casa-marie-accessibility';

export default function AccessibilityWidget({ locale, data }: Props) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<Record<Preference, boolean>>({
    font: false,
    contrast: false,
    motion: false,
  });

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setActive(JSON.parse(saved) as Record<Preference, boolean>);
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
    setActive({ font: false, contrast: false, motion: false });
  };

  return (
    <div className="fixed bottom-6 ltr:left-6 rtl:right-6 z-50 flex flex-col items-start gap-3">
      <div
        className={`w-[min(18rem,calc(100vw-3rem))] rounded-3xl border border-brown/10 bg-warmwhite/95 p-4 text-ink shadow-float backdrop-blur transition-all duration-300 ${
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

        <div className="mt-4 grid gap-2">
          <ToggleButton active={active.font} onClick={() => toggle('font')}>
            {data.increaseText}
          </ToggleButton>
          <ToggleButton active={active.contrast} onClick={() => toggle('contrast')}>
            {data.contrast}
          </ToggleButton>
          <ToggleButton active={active.motion} onClick={() => toggle('motion')}>
            {data.reduceMotion}
          </ToggleButton>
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
        <span className="text-base font-semibold" aria-hidden="true">
          Aa
        </span>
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
