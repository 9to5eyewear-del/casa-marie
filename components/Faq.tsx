'use client';

import * as React from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import type { Faq as FaqContent } from '@/lib/content-types';

export default function Faq({ data }: { data: FaqContent }) {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section className="py-24 sm:py-28 bg-sand-50/60">
      <div className="container-content max-w-3xl">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        <div className="mt-12 flex flex-col gap-3">
          {data.items.map((item, i) => {
            const active = open === i;
            return (
              <Reveal key={i} delay={i * 50}>
                <div className="card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(active ? null : i)}
                    aria-expanded={active}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-start"
                  >
                    <span className="font-display text-lg text-ink">{item.q}</span>
                    <Icon
                      name="chevronDown"
                      className={`w-5 h-5 text-terracotta shrink-0 transition-transform duration-500 ease-luxe ${
                        active ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-luxe"
                    style={{ gridTemplateRows: active ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-stone-dark/85 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
