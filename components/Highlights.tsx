import Icon from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import type { HighlightsSection } from '@/lib/content-types';

export default function Highlights({ data }: { data: HighlightsSection }) {
  return (
    <section className="relative py-24 sm:py-28 bg-warmwhite">
      <div className="container-content">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        {/* One framed plate, hairline-divided — reads like a boutique spec sheet. */}
        <Reveal className="mt-14">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-4xl border border-sand-200/80 bg-sand-200/70 shadow-soft overflow-hidden">
            {data.items.map((item) => (
              <li
                key={item.label}
                className="group relative flex flex-col items-center text-center gap-4 px-5 py-9 sm:py-11
                           bg-warmwhite transition-colors duration-500 hover:bg-sand-50/70"
              >
                <span className="grid place-items-center w-12 h-12 rounded-full text-terracotta ring-1 ring-terracotta/20 transition-all duration-500 group-hover:ring-terracotta/40 group-hover:scale-105">
                  <Icon name={item.icon} className="w-6 h-6" strokeWidth={1.4} />
                </span>
                <span className="font-display text-2xl sm:text-3xl font-light text-ink leading-none">
                  {item.value}
                </span>
                <span className="text-[0.7rem] uppercase tracking-luxe text-stone">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
