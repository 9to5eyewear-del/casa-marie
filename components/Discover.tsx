import Icon from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { EilatSkyline, Palms, SunBurst } from './Illustrations';
import type { Discover as DiscoverContent } from '@/lib/content-types';

export default function Discover({ data }: { data: DiscoverContent }) {
  return (
    <section id="discover" className="relative py-24 sm:py-32 bg-warmwhite overflow-hidden">
      <SunBurst className="pointer-events-none absolute -top-16 ltr:-right-16 rtl:-left-16 w-72 h-72 text-clay/20 motion-safe:animate-[float_9s_ease-in-out_infinite]" />
      <Palms className="pointer-events-none absolute bottom-0 ltr:left-4 rtl:right-4 w-28 h-28 text-olive/25" />

      <div className="container-content relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 4) * 70}
              className="group relative card p-7 flex flex-col gap-4 overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-500 ease-luxe"
            >
              <span className="grid place-items-center w-14 h-14 rounded-full bg-sand-50 text-terracotta ring-1 ring-terracotta/10 transition-all duration-500 group-hover:bg-terracotta group-hover:text-warmwhite group-hover:ring-terracotta">
                <Icon name={item.icon} className="w-7 h-7" strokeWidth={1.4} />
              </span>
              <h3 className="font-display text-xl font-light text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-stone-dark/85 flex-1">{item.desc}</p>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-luxe text-terracotta mt-1 pt-3 border-t border-sand-200/70">
                <Icon name="mapPin" className="w-3.5 h-3.5" />
                {item.distance}
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 text-clay/40">
          <EilatSkyline className="w-full h-20" />
        </div>
      </div>
    </section>
  );
}
