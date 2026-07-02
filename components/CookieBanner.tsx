'use client';

import * as React from 'react';
import Link from 'next/link';
import type { CookieBanner as CookieBannerContent } from '@/lib/content-types';
import type { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  data: CookieBannerContent;
};

type Consent = {
  necessary: true;
  analytics: boolean;
};

const STORAGE_KEY = 'casa-marie-cookie-consent';

export default function CookieBanner({ locale, data }: Props) {
  const [visible, setVisible] = React.useState(false);
  const [manageOpen, setManageOpen] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(false);

  React.useEffect(() => {
    setVisible(!window.localStorage.getItem(STORAGE_KEY));
  }, []);

  const saveConsent = (consent: Consent) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <section
      className="fixed inset-x-3 bottom-24 z-[80] mx-auto max-h-[calc(100svh-8rem)] max-w-3xl overflow-y-auto rounded-3xl border border-brown/10 bg-warmwhite/95 p-4 text-ink shadow-float backdrop-blur sm:bottom-6 sm:p-6"
      aria-label={data.title}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-light text-brown-dark">{data.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-dark">{data.description}</p>
          <Link
            href={`/${locale}/privacy`}
            className="mt-3 inline-flex text-sm text-terracotta hover:text-terracotta-dark"
          >
            {data.privacyLink}
          </Link>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
          <button
            type="button"
            onClick={() => saveConsent({ necessary: true, analytics: true })}
            className="btn-primary min-h-11 w-full !px-5 !py-2.5 text-sm sm:w-auto"
          >
            {data.acceptAll}
          </button>
          <button
            type="button"
            onClick={() => saveConsent({ necessary: true, analytics: false })}
            className="btn-ghost min-h-11 w-full !px-5 !py-2.5 text-sm sm:w-auto"
          >
            {data.essentialOnly}
          </button>
          <button
            type="button"
            onClick={() => setManageOpen((current) => !current)}
            className="min-h-11 rounded-full px-4 text-sm text-stone-dark underline-offset-4 hover:text-brown-dark hover:underline"
            aria-expanded={manageOpen}
          >
            {data.manage}
          </button>
        </div>
      </div>

      {manageOpen ? (
        <div className="mt-5 grid gap-3 border-t border-sand-200 pt-5">
          <CookieOption
            title={data.necessaryTitle}
            description={data.necessaryDescription}
            checked
            disabled
            onChange={() => undefined}
          />
          <CookieOption
            title={data.analyticsTitle}
            description={data.analyticsDescription}
            checked={analytics}
            onChange={() => setAnalytics((current) => !current)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => saveConsent({ necessary: true, analytics })}
              className="btn-primary min-h-11 w-full !px-5 !py-2.5 text-sm sm:w-auto"
            >
              {data.save}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CookieOption({
  title,
  description,
  checked,
  disabled = false,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-start justify-between gap-4 rounded-2xl border border-sand-200 bg-warmwhite p-4">
      <span>
        <span className="block text-sm font-medium text-brown-dark">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-stone-dark">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="mt-1 h-5 w-5 accent-terracotta"
      />
    </label>
  );
}
