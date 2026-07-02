import Reveal from './Reveal';
import StarRating from './StarRating';
import Icon from './Icons';
import type { ReviewsSection } from '@/lib/content-types';

function BrandBadge({ brand }: { brand: 'google' | 'airbnb' }) {
  if (brand === 'google') {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-medium text-stone-dark">
        <span className="font-display text-lg">
          <span style={{ color: '#4285F4' }}>G</span>
          <span style={{ color: '#EA4335' }}>o</span>
          <span style={{ color: '#FBBC05' }}>o</span>
          <span style={{ color: '#4285F4' }}>g</span>
          <span style={{ color: '#34A853' }}>l</span>
          <span style={{ color: '#EA4335' }}>e</span>
        </span>
        Reviews
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: '#FF5A5F' }}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2c1.7 0 3 1.4 4.3 4.1 2.6 5.3 4.7 9.6 4.7 12a4 4 0 0 1-7 2.6A4 4 0 0 1 7 18.1c0-2.4 2-6.7 4.7-12C13 3.4 14.3 2 12 2Zm0 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" opacity="0.15" />
        <path d="M12 3.2c1.1 0 2 1.1 3.2 3.5 2.6 5.2 4.6 9.4 4.6 11.4a2.8 2.8 0 0 1-5.3 1.3l-.2-.4-.2.4A2.8 2.8 0 0 1 8.6 18c0-2 2-6.2 4.6-11.4M12 3.2C10.9 3.2 10 4.3 8.8 6.7" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      Airbnb
    </span>
  );
}

function ReviewCard({
  review,
  delay,
}: {
  review: ReviewsSection['reviews'][number];
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="card p-7 flex flex-col gap-4 break-inside-avoid hover:shadow-card transition-shadow duration-500"
    >
      <Icon name="quote" className="w-8 h-8 text-clay/60" />
      <p className="text-stone-dark/90 leading-relaxed">{review.text}</p>

      {review.photos && review.photos.length > 0 && (
        <div className="flex gap-2">
          {review.photos.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={p}
              alt=""
              loading="lazy"
              className="w-16 h-16 rounded-xl object-cover"
            />
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-3 pt-2 border-t border-sand-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={review.photo}
          alt={review.name}
          loading="lazy"
          className="w-11 h-11 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-ink">{review.name}</span>
          <span className="text-xs text-stone">{review.date}</span>
        </div>
        <span className="ltr:ml-auto rtl:mr-auto">
          <StarRating rating={review.rating} />
        </span>
      </div>
    </Reveal>
  );
}

function ReviewsBlock({
  data,
  brand,
}: {
  data: ReviewsSection;
  brand: 'google' | 'airbnb';
}) {
  return (
    <div
      className="flex flex-col gap-8"
      // When the live integration is connected, flip content `source` to 'live'
      // and populate `reviews` from the API — the markup stays identical.
      data-review-source={data.source}
      data-review-brand={brand}
    >
      <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">
            <span className="hairline" />
            {data.eyebrow}
          </span>
          <h3 className="heading-md text-ink">{data.title}</h3>
          <p className="text-stone-dark/85 max-w-md">{data.subtitle}</p>
        </div>
        <div className="flex items-center gap-5 rounded-3xl bg-warmwhite border border-sand-200/70 shadow-soft px-7 py-5">
          <span className="font-display text-5xl font-light text-ink leading-none">{data.rating.toFixed(2)}</span>
          <span className="flex flex-col gap-1.5">
            <StarRating rating={data.rating} className="w-4 h-4" />
            <span className="text-xs text-stone">
              {data.count} {data.reviewsLabel}
            </span>
            <BrandBadge brand={brand} />
          </span>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.reviews.map((r, i) => (
          <ReviewCard key={r.name + i} review={r} delay={(i % 3) * 80} />
        ))}
      </div>
    </div>
  );
}

export default function Reviews({
  google,
  airbnb,
}: {
  google: ReviewsSection;
  airbnb: ReviewsSection;
}) {
  return (
    <section id="reviews" className="py-24 sm:py-32 bg-warmwhite">
      <div className="container-content flex flex-col gap-20">
        <ReviewsBlock data={google} brand="google" />
        <div className="hairline mx-auto w-24" />
        <ReviewsBlock data={airbnb} brand="airbnb" />
      </div>
    </section>
  );
}
