'use client';

import * as React from 'react';
import Icon from './Icons';

type Props = {
  url: string;
  label: string;
  /** 'button' renders a CTA; 'play' renders a circular play button overlay. */
  variant?: 'button' | 'play' | 'ghost' | 'outline-light';
  className?: string;
};

/**
 * Opens any YouTube / Vimeo / self-hosted video in an elegant modal.
 * Detects provider from the URL so the CMS can mix sources freely.
 */
export default function VideoLightbox({
  url,
  label,
  variant = 'button',
  className = '',
}: Props) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isEmbed = /youtube|youtu\.be|vimeo/.test(url);

  const trigger =
    variant === 'play' ? (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group grid place-items-center ${className}`}
        aria-label={label}
      >
        <span className="relative grid place-items-center w-20 h-20 rounded-full bg-warmwhite/95 text-terracotta shadow-float transition-transform duration-500 ease-luxe group-hover:scale-105">
          <span className="absolute inset-0 rounded-full animate-ping bg-warmwhite/40" />
          <Icon name="play" className="w-7 h-7 ltr:ml-1 rtl:mr-1" strokeWidth={1.2} />
        </span>
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${
          variant === 'ghost'
            ? 'btn-ghost'
            : variant === 'outline-light'
              ? 'btn-outline-light'
              : 'btn-light'
        } group ${className}`}
      >
        <Icon name="play" className="w-4 h-4 text-terracotta" />
        {label}
      </button>
    );

  return (
    <>
      {trigger}
      {open && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-brown-dark/80 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <button
            type="button"
            className="absolute top-6 ltr:right-6 rtl:left-6 text-warmwhite/80 hover:text-warmwhite"
            aria-label="Close video"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" className="w-8 h-8" />
          </button>
          <div
            className="w-full max-w-5xl aspect-video overflow-hidden rounded-2xl shadow-float bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            {isEmbed ? (
              <iframe
                src={`${url}${url.includes('?') ? '&' : '?'}autoplay=1`}
                title={label}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={url} controls autoPlay className="w-full h-full" />
            )}
          </div>
        </div>
      )}
    </>
  );
}
