import Reveal from './Reveal';
import Icon from './Icons';
import Media from './Media';
import VideoLightbox from './VideoLightbox';
import { SeaWaves } from './Illustrations';
import type { VideoSectionTeaser, Videos } from '@/lib/content-types';

export default function VideoSection({
  teaser,
  videos,
}: {
  teaser: VideoSectionTeaser;
  videos: Videos;
}) {
  return (
    <section className="relative py-24 sm:py-32 bg-brown-dark text-warmwhite overflow-hidden">
      <SeaWaves className="pointer-events-none absolute top-10 inset-x-0 w-full text-warmwhite/10" />

      <div className="container-content relative">
        {/* Cinematic teaser */}
        <Reveal className="relative overflow-hidden rounded-4xl shadow-float aspect-[16/9] sm:aspect-[21/9]">
          <Media
            src={teaser.poster}
            alt={teaser.title}
            wrapperClassName="absolute inset-0 h-full w-full"
            className="h-full w-full object-cover"
            sizes="(max-width: 640px) 100vw, 90vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-brown-dark/30 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <VideoLightbox url={teaser.videoUrl} label={teaser.cta} variant="play" />
          </div>
          <div className="absolute bottom-0 inset-x-0 p-8 sm:p-12">
            <span className="eyebrow text-clay-light">
              <span className="hairline bg-clay-light/60" />
              {teaser.eyebrow}
            </span>
            <h2 className="heading-md text-warmwhite mt-3 max-w-xl">{teaser.title}</h2>
            <p className="mt-2 text-warmwhite/80 max-w-md">{teaser.body}</p>
          </div>
        </Reveal>

        {/* Video tour grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.items.map((v, i) => (
            <Reveal key={v.title + i} delay={i * 90}>
              <div className="group relative overflow-hidden rounded-3xl aspect-video shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/70 via-brown-dark/20 to-transparent group-hover:from-brown-dark/80 transition-colors duration-500" />
                <div className="absolute inset-0 grid place-items-center">
                  <VideoLightbox url={v.url} label={v.title} variant="play" className="scale-[0.62]" />
                </div>
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-light text-warmwhite">{v.title}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-warmwhite/75 rounded-full bg-brown-dark/40 backdrop-blur-sm px-2.5 py-1">
                    <Icon name="clock" className="w-3.5 h-3.5" strokeWidth={1.4} />
                    {v.duration}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
