import Icon from './Icons';
import BookButton from './BookButton';
import VideoLightbox from './VideoLightbox';
import { SunDivider } from './Illustrations';
import type { Hero as HeroContent, Settings } from '@/lib/content-types';

export default function Hero({
  hero,
  settings,
}: {
  hero: HeroContent;
  settings: Settings;
}) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-brown-dark"
    >
      {/* Background media — slow cinematic drift */}
      <div className="absolute inset-0">
        {hero.backgroundVideo ? (
          <video
            className="h-full w-full object-cover"
            src={hero.backgroundVideo}
            poster={hero.backgroundImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={hero.backgroundImage}
            alt=""
            className="h-full w-full object-cover motion-safe:animate-[fade-in_1.8s_ease,kenburns_24s_ease-out]"
            // @ts-expect-error valid HTML attribute
            fetchpriority="high"
          />
        )}
        {/* Warm cinematic grade */}
        <div className="absolute inset-0 bg-gradient-to-b from-brown-dark/70 via-brown-dark/25 to-brown-dark/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/60 via-transparent to-brown-dark/40" />
        <div className="absolute inset-0 bg-terracotta/[0.08] mix-blend-multiply" />
        {/* Vignette */}
        <div className="absolute inset-0 [background:radial-gradient(120%_80%_at_50%_40%,transparent_50%,rgba(46,34,26,0.55)_100%)]" />
        <div className="absolute inset-0 grain opacity-[0.12] pointer-events-none" />
      </div>

      {/* Editorial inset frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-6 lg:inset-8 rounded-[1.75rem] border border-warmwhite/15" />

      {/* Content — centered main heading */}
      <div className="container-content relative z-10 pt-28 pb-28 text-warmwhite">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center gap-6">
          <span className="eyebrow text-clay-light motion-safe:animate-fade-up">
            <span className="hairline bg-clay-light/60" />
            {hero.eyebrow}
          </span>

          <h1 className="font-display font-light leading-[0.95] tracking-tight text-warmwhite text-[3.5rem] sm:text-8xl lg:text-9xl motion-safe:animate-fade-up [animation-delay:120ms]">
            {hero.title}
          </h1>

          <div className="flex items-center gap-4 motion-safe:animate-fade-up [animation-delay:220ms]">
            <SunDivider className="hidden sm:block w-24 h-5 text-clay-light/70" />
            <p className="text-xl sm:text-2xl font-light text-warmwhite/90">
              {hero.subtitle}
            </p>
            <SunDivider className="hidden sm:block w-24 h-5 text-clay-light/70" />
          </div>

          <p className="inline-flex items-center gap-2 text-sm tracking-wide text-clay-light motion-safe:animate-fade-up [animation-delay:320ms]">
            <Icon name="mapPin" className="w-4 h-4" />
            {hero.location}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3 motion-safe:animate-fade-up [animation-delay:420ms]">
            <BookButton settings={settings} label={hero.primaryCta} variant="primary" />
            <VideoLightbox
              url={hero.videoUrl}
              label={hero.secondaryCta}
              variant="outline-light"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label={hero.scrollHint}
        className="group absolute bottom-24 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-warmwhite/75 hover:text-warmwhite transition-colors"
      >
        <span className="text-[0.6rem] uppercase tracking-wide2">{hero.scrollHint}</span>
        <span className="relative h-9 w-5 rounded-full border border-warmwhite/50">
          <span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-warmwhite animate-scroll-hint" />
        </span>
      </a>
    </section>
  );
}
