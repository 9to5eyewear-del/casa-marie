'use client';

import * as React from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import type { Gallery as GalleryContent } from '@/lib/content-types';

export default function Gallery({ data }: { data: GalleryContent }) {
  const [active, setActive] = React.useState('all');
  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const filtered =
    active === 'all'
      ? data.images
      : data.images.filter((img) => img.category === active);

  const close = React.useCallback(() => setLightbox(null), []);
  const step = React.useCallback(
    (dir: number) =>
      setLightbox((i) =>
        i === null ? i : (i + dir + filtered.length) % filtered.length,
      ),
    [filtered.length],
  );

  React.useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-warmwhite">
      <div className="container-content">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />

        {/* Category filter */}
        <Reveal className="mt-10 flex flex-wrap justify-center gap-2.5">
          {data.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              aria-pressed={active === cat.id}
              className={`rounded-full px-5 py-2 text-sm tracking-wide transition-all duration-300 ${
                active === cat.id
                  ? 'bg-terracotta text-warmwhite shadow-soft'
                  : 'border border-sand-200 text-stone-dark hover:border-terracotta/40 hover:text-terracotta'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </Reveal>

        {/* Masonry */}
        <div className="mt-12 masonry">
          {filtered.map((img, i) => (
            <Reveal key={img.src + i} delay={(i % 3) * 80}>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-3xl shadow-soft focus-visible:outline-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.06] ${
                    img.span === 'tall'
                      ? 'aspect-[3/4]'
                      : img.span === 'wide'
                        ? 'aspect-[4/3]'
                        : 'aspect-square'
                  }`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brown-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 ltr:right-4 rtl:left-4 grid place-items-center w-9 h-9 rounded-full bg-warmwhite/90 text-brown opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 shadow-soft">
                  <Icon name="expand" className="w-4 h-4" />
                </span>
                <span className="absolute bottom-4 ltr:left-4 rtl:right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 text-warmwhite text-sm">
                  {img.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-brown-dark/90 backdrop-blur-md p-4 sm:p-10 animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-6 ltr:right-6 rtl:left-6 grid place-items-center w-11 h-11 rounded-full border border-warmwhite/25 text-warmwhite/80 hover:text-warmwhite hover:bg-warmwhite/10 transition-colors"
            aria-label="Close"
            onClick={close}
          >
            <Icon name="close" className="w-6 h-6" />
          </button>
          <button
            className="absolute ltr:left-4 rtl:right-4 sm:ltr:left-8 sm:rtl:right-8 top-1/2 -translate-y-1/2 grid place-items-center w-12 h-12 rounded-full border border-warmwhite/25 text-warmwhite/80 hover:text-warmwhite hover:bg-warmwhite/10 transition-colors"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            <Icon name="arrowRight" className="w-6 h-6 rotate-180 rtl:rotate-0" />
          </button>
          <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-float"
            />
            <figcaption className="mt-4 text-center text-warmwhite/80 text-sm">
              {filtered[lightbox].alt} · {lightbox + 1} / {filtered.length}
            </figcaption>
          </figure>
          <button
            className="absolute ltr:right-4 rtl:left-4 sm:ltr:right-8 sm:rtl:left-8 top-1/2 -translate-y-1/2 grid place-items-center w-12 h-12 rounded-full border border-warmwhite/25 text-warmwhite/80 hover:text-warmwhite hover:bg-warmwhite/10 transition-colors"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            <Icon name="arrowRight" className="w-6 h-6 rtl:rotate-180" />
          </button>
        </div>
      )}
    </section>
  );
}
