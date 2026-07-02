import Icon from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Cactus } from './Illustrations';
import type { Amenities as AmenitiesContent } from '@/lib/content-types';

export default function Amenities({ data }: { data: AmenitiesContent }) {
  return (
    <section id="amenities" className="relative py-24 sm:py-32 bg-sand-50/60 overflow-hidden">
      <Cactus className="pointer-events-none absolute bottom-8 ltr:right-10 rtl:left-10 w-16 h-24 text-olive/30" />

      <div className="container-content">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 80}
              className="group card p-7 flex items-start gap-5 hover:shadow-card hover:-translate-y-1 transition-all duration-500 ease-luxe"
            >
              <span className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-terracotta/[0.08] text-terracotta ring-1 ring-terracotta/10 transition-all duration-500 group-hover:bg-terracotta group-hover:text-warmwhite group-hover:ring-terracotta">
                <Icon name={item.icon} className="w-6 h-6" strokeWidth={1.4} />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-display text-xl font-light text-ink">{item.title}</span>
                <span className="text-sm leading-relaxed text-stone-dark/85">{item.desc}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
