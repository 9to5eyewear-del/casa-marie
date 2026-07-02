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

        <Reveal className="mt-14">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 ltr:left-0 rtl:right-0 z-10 w-10 bg-gradient-to-r from-sand-50/80 to-transparent rtl:bg-gradient-to-l" />
            <div className="pointer-events-none absolute inset-y-0 ltr:right-0 rtl:left-0 z-10 w-10 bg-gradient-to-l from-sand-50/80 to-transparent rtl:bg-gradient-to-r" />

            <div
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
              aria-label={data.title}
            >
              {data.items.map((item, i) => (
                <Reveal
                  key={`${item.title}-${i}`}
                  delay={(i % 4) * 70}
                  className="group flex min-w-[16rem] snap-start flex-col gap-5 rounded-4xl border border-terracotta/20 bg-brown-dark p-7 text-warmwhite shadow-soft transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-card sm:min-w-[19rem]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-warmwhite/10 text-clay-light ring-1 ring-warmwhite/15 transition-all duration-500 group-hover:bg-warmwhite group-hover:text-brown-dark">
                    <Icon name={item.icon} className="w-6 h-6" strokeWidth={1.4} />
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="font-display text-2xl font-light text-warmwhite">
                      {item.title}
                    </span>
                    <span className="text-sm leading-relaxed text-warmwhite/75">
                      {item.desc}
                    </span>
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs uppercase tracking-luxe text-stone">
          <span className="h-px w-10 bg-stone-light" />
          <span>{data.scrollHint}</span>
          <span className="h-px w-10 bg-stone-light" />
        </div>
      </div>
    </section>
  );
}
