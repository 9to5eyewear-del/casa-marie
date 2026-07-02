import Icon from './Icons';

/** Row of gold-toned stars; supports fractional ratings. */
export default function StarRating({
  rating,
  className = 'w-4 h-4',
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5 text-terracotta" aria-label={`${rating} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block">
            <Icon name="star" className={`${className} text-stone-light/40`} />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <span className="text-terracotta">
                <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
                  <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.6 1-5.8L3.5 9.7l5.9-.9z" />
                </svg>
              </span>
            </span>
          </span>
        );
      })}
    </span>
  );
}
