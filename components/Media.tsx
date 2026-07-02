'use client';

import * as React from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Skip lazy-loading + fetch with high priority (e.g. the hero). */
  priority?: boolean;
  sizes?: string;
  /** Extra classes for the wrapping element (aspect ratio, rounding, etc.). */
  wrapperClassName?: string;
};

/**
 * Reusable image with an elegant blur-up reveal. Starts blurred + slightly
 * scaled, then settles once the bitmap decodes — the premium "develops into
 * focus" loading feel used across the site. Falls back gracefully (and instantly
 * for reduced-motion) via the .img-fade rules in globals.css.
 *
 * Uses a plain <img> for environment-agnostic rendering; swap the inner element
 * for next/image + your CDN to add responsive srcsets without touching callers.
 */
export default function Media({
  src,
  alt,
  className = '',
  priority = false,
  sizes,
  wrapperClassName,
}: Props) {
  const ref = React.useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    // If the image is already complete (cache), reveal immediately.
    if (ref.current?.complete) setLoaded(true);
  }, []);

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      // @ts-expect-error fetchPriority is valid HTML but not yet in the RDOM types here
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`img-fade ${loaded ? 'is-loaded' : ''} ${className}`}
    />
  );

  if (!wrapperClassName) return img;
  return (
    <span className={`block overflow-hidden bg-sand-100 ${wrapperClassName}`}>{img}</span>
  );
}
