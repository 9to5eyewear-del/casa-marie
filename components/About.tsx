import Reveal from './Reveal';
import Counter from './Counter';
import Media from './Media';
import { StoneArch, Birds } from './Illustrations';
import type { About as AboutContent } from '@/lib/content-types';

export default function About({ data }: { data: AboutContent }) {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-sand-50/60 overflow-hidden edge-top">
      <StoneArch className="pointer-events-none absolute -top-6 ltr:right-8 rtl:left-8 w-28 h-36 text-clay/25" />

      <div className="container-content grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Images */}
        <Reveal className="relative">
          <Media
            src={data.image}
            alt=""
            wrapperClassName="relative rounded-4xl shadow-card aspect-[4/5]"
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 90vw, 40vw"
          />
          <div className="absolute -bottom-8 ltr:-left-6 rtl:-right-6 w-40 sm:w-52 rounded-3xl overflow-hidden shadow-float border-4 border-warmwhite aspect-square hidden sm:block">
            <Media
              src={data.imageSecondary}
              alt=""
              wrapperClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Boutique location chip */}
          <div className="absolute -top-4 ltr:-right-4 rtl:-left-4 hidden md:flex items-center gap-2 rounded-full bg-warmwhite/95 backdrop-blur px-4 py-2 shadow-float">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            <span className="text-xs uppercase tracking-luxe text-stone-dark">Est. Eilat</span>
          </div>
          <Birds className="absolute -top-8 ltr:left-6 rtl:right-6 w-24 h-10 text-stone/45" />
        </Reveal>

        {/* Copy */}
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">
              <span className="hairline" />
              {data.eyebrow}
            </span>
            <h2 className="heading-lg text-ink">{data.title}</h2>
          </Reveal>

          <div className="flex flex-col gap-5">
            {data.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 100} className="text-stone-dark/90 leading-relaxed text-lg">
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal className="font-display text-xl text-terracotta italic">
            {data.signature}
          </Reveal>

          <Reveal className="mt-4 grid grid-cols-3 gap-6 border-t border-sand-200 pt-8">
            {data.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <Counter value={s.value} className="font-display text-3xl sm:text-4xl text-ink" />
                <span className="text-xs uppercase tracking-wide text-stone">{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
