import Link from 'next/link';
import Icon from './Icons';
import Reveal from './Reveal';
import Logo from './Logo';
import { DesertRange, SunBurst } from './Illustrations';
import type { Locale } from '@/lib/i18n';
import type { MyStay, Settings } from '@/lib/content-types';

export default function MyStayContent({
  data,
  settings,
  locale,
}: {
  data: MyStay;
  settings: Settings;
  locale: Locale;
}) {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brown-dark text-warmwhite pt-36 pb-28">
        <SunBurst className="pointer-events-none absolute -top-10 ltr:-right-10 rtl:-left-10 w-80 h-80 text-warmwhite/10 motion-safe:animate-[float_10s_ease-in-out_infinite]" />
        <div className="container-content relative flex flex-col items-center text-center gap-6 max-w-2xl">
          <span className="eyebrow text-clay-light">
            <span className="hairline bg-clay-light/60" />
            {data.eyebrow}
          </span>
          <h1 className="heading-xl text-warmwhite">{data.title}</h1>
          <p className="lede text-warmwhite/80">{data.subtitle}</p>

          <div className="mt-4 w-full max-w-md rounded-3xl bg-warmwhite/10 backdrop-blur border border-warmwhite/15 p-2 flex items-center gap-2">
            <input
              type="text"
              placeholder={data.lookupLabel}
              disabled
              className="flex-1 bg-transparent px-4 py-3 text-warmwhite placeholder:text-warmwhite/50 outline-none"
            />
            <button className="btn-light shrink-0 cursor-not-allowed opacity-80" disabled>
              <Icon name="arrowRight" className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-clay-light">
            <span className="w-2 h-2 rounded-full bg-clay-light animate-pulse" />
            {data.comingSoon}
          </span>
        </div>
        <DesertRange className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-20 text-warmwhite/15" />
      </section>

      {/* Feature grid */}
      <section className="py-24 bg-warmwhite">
        <div className="container-content grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 4) * 70}
              className="group card p-7 flex flex-col gap-4 hover:shadow-card hover:-translate-y-1 transition-all duration-500 ease-luxe"
            >
              <span className="grid place-items-center w-14 h-14 rounded-full bg-sand-50 text-terracotta ring-1 ring-terracotta/10 transition-all duration-500 group-hover:bg-terracotta group-hover:text-warmwhite group-hover:ring-terracotta">
                <Icon name={f.icon} className="w-7 h-7" strokeWidth={1.4} />
              </span>
              <h3 className="font-display text-xl font-light text-ink">{f.title}</h3>
              <p className="text-sm leading-relaxed text-stone-dark/85">{f.desc}</p>
            </Reveal>
          ))}
        </div>

        <div className="container-content mt-16 text-center">
          <Link href={`/${locale}`} className="btn-ghost group" aria-label={settings.brandName}>
            <Icon name="arrowRight" className="w-4 h-4 rotate-180 rtl:rotate-0" />
            <Logo alt={settings.brandName} className="w-24 rounded-sm" tone="dark" />
          </Link>
        </div>
      </section>
    </main>
  );
}
