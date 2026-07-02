import Link from 'next/link';
import Icon from './Icons';
import BookButton from './BookButton';
import { DesertRange, SunDivider } from './Illustrations';
import type { Locale } from '@/lib/i18n';
import type { Footer as FooterContent, Settings, SocialLink } from '@/lib/content-types';

export default function Footer({
  data,
  settings,
  social,
  locale,
}: {
  data: FooterContent;
  settings: Settings;
  social: SocialLink[];
  locale: Locale;
}) {
  const year = new Date().getFullYear();
  const hrefFor = (href: string) => (href.startsWith('#') ? `/${locale}/${href}` : href);

  return (
    <footer className="relative bg-brown-dark text-warmwhite/80 overflow-hidden">
      <DesertRange className="pointer-events-none absolute top-0 inset-x-0 w-full h-24 text-warmwhite/10" />

      {/* CTA band */}
      <div className="container-content relative pt-28 pb-16 text-center flex flex-col items-center gap-6">
        <span className="font-display text-3xl sm:text-4xl tracking-[0.18em] uppercase text-warmwhite font-light">
          {settings.logoText}
        </span>
        <SunDivider className="w-40 h-6 text-clay-light/60" />
        <p className="max-w-xl text-warmwhite/70 leading-relaxed">{data.tagline}</p>
        <BookButton settings={settings} label={settings.bookLabel} variant="light" />
      </div>

      <div className="container-content relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-t border-warmwhite/10 pt-14">
        {/* Brand + contact */}
        <div className="flex flex-col gap-4">
          <span className="font-display text-lg tracking-[0.2em] uppercase text-warmwhite">
            {settings.brandName}
          </span>
          <span className="text-sm">{settings.logoTagline}</span>
          <a href={`tel:${settings.phone}`} className="text-sm hover:text-warmwhite" dir="ltr">
            {settings.phone}
          </a>
          <a href={`mailto:${settings.email}`} className="text-sm hover:text-warmwhite">
            {settings.email}
          </a>
          <span className="text-sm">
            {settings.address}, {settings.city}
          </span>
        </div>

        {/* Link columns */}
        {data.columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wide2 text-clay-light">{col.title}</span>
            {col.links.map((l) => (
              <a key={l.id} href={hrefFor(l.href)} className="text-sm hover:text-warmwhite transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        ))}

        {/* Social */}
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase tracking-wide2 text-clay-light">{data.socialTitle}</span>
          <div className="flex items-center gap-3">
            {social.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.platform}
                className="grid place-items-center w-10 h-10 rounded-full border border-warmwhite/20 hover:bg-warmwhite hover:text-brown-dark hover:border-warmwhite transition-colors duration-300"
              >
                <Icon name={s.platform} className="w-[18px] h-[18px]" />
              </a>
            ))}
          </div>
          <Link href={`/${locale}/my-stay`} className="mt-2 inline-flex items-center gap-2 text-sm hover:text-warmwhite">
            <Icon name="key" className="w-4 h-4" />
            {settings.myStayLabel}
          </Link>
        </div>
      </div>

      {/* Legal */}
      <div className="container-content relative border-t border-warmwhite/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warmwhite/60">
        <span>© {year} {data.copyright}</span>
        <div className="flex items-center gap-6">
          {data.legal.map((l) => (
            <Link key={l.id} href={hrefFor(l.href)} className="hover:text-warmwhite transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
