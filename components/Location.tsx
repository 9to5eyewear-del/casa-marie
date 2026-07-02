import Icon from './Icons';
import Reveal from './Reveal';
import Logo from './Logo';
import type { LocationSection, Settings } from '@/lib/content-types';

export default function Location({
  data,
  settings,
}: {
  data: LocationSection;
  settings: Settings;
}) {
  return (
    <section id="location" className="py-24 sm:py-32 bg-sand-50/60">
      <div className="container-content grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Info */}
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">
              <span className="hairline" />
              {data.eyebrow}
            </span>
            <h2 className="heading-lg text-ink">{data.title}</h2>
            <p className="lede">{data.subtitle}</p>
            <p className="inline-flex items-center gap-2 text-terracotta">
              <Icon name="mapPin" className="w-5 h-5" />
              <span className="font-medium">
                {data.publicLocation}
              </span>
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-3">
            {data.distances.map((d, i) => (
              <Reveal
                key={d.label}
                delay={i * 60}
                className="group flex items-center gap-3 rounded-2xl bg-warmwhite border border-sand-200/70 px-4 py-3.5 shadow-soft transition-all duration-500 hover:-translate-y-0.5 hover:shadow-card hover:border-terracotta/20"
              >
                <span className="grid place-items-center w-10 h-10 rounded-full bg-sand-50 text-terracotta ring-1 ring-terracotta/10 transition-colors duration-500 group-hover:bg-terracotta group-hover:text-warmwhite">
                  <Icon name={d.icon} className="w-5 h-5" strokeWidth={1.4} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm text-ink">{d.label}</span>
                  <span className="text-xs text-stone">{d.time}</span>
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <a
              href={data.navigationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group w-fit"
            >
              <Icon name="navigate" className="w-4 h-4" />
              {data.navigateLabel}
            </a>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal className="relative">
          <div className="overflow-hidden rounded-4xl shadow-card border border-sand-200/70 aspect-square lg:aspect-[4/5]">
            <iframe
              title={`${settings.brandName} — ${data.publicLocation}`}
              src={data.mapEmbedUrl}
              className="w-full h-full grayscale-[0.15] contrast-[1.02]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <div className="rounded-3xl bg-warmwhite/95 p-3 shadow-float ring-2 ring-terracotta/40 backdrop-blur">
              <Logo alt={settings.brandName} className="w-28 rounded-2xl" tone="dark" />
            </div>
            <span className="-mt-1 h-5 w-5 rotate-45 rounded-br-sm bg-warmwhite shadow-soft ring-brown/10" />
            <span className="mt-2 h-3 w-3 rounded-full bg-terracotta shadow-[0_0_0_8px_rgba(177,92,60,0.18)]" />
          </div>
          <div className="absolute top-5 ltr:left-5 rtl:right-5 rounded-2xl bg-warmwhite/95 backdrop-blur px-4 py-3 shadow-float flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-terracotta text-warmwhite">
              <Icon name="mapPin" className="w-4 h-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <Logo alt={settings.brandName} className="w-20 rounded-sm" tone="dark" />
              <span className="text-xs text-stone">{data.markerLabel}</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
