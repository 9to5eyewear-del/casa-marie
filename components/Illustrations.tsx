import * as React from 'react';

type Props = { className?: string };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * Casa Marie's bespoke line-art language — the Eilat desert meeting the Red Sea,
 * drawn in a single elegant weight. Every mark is hand-tuned; nothing is clip-art.
 */

/** Signature section divider: a small rising sun flanked by tapering hairlines. */
export function SunDivider({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 220 32" className={className} aria-hidden="true" {...base}>
      <path d="M6 16h74" strokeWidth={1} opacity="0.5" />
      <path d="M140 16h74" strokeWidth={1} opacity="0.5" />
      <circle cx="110" cy="17" r="8" strokeWidth={1.1} />
      <path
        d="M110 4v-0M110 6.5V4M96 17h-3M127 17h3M100 7l-2-2M120 7l2-2"
        strokeWidth={1.1}
        opacity="0.85"
      />
      <path d="M99 17a11 11 0 0 1 22 0" strokeWidth={1.1} />
    </svg>
  );
}

/** A layered desert range with a rising sun — the hero / footer signature motif. */
export function DesertRange({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 600 160" className={className} aria-hidden="true" {...base}>
      {/* sun + rays */}
      <circle cx="300" cy="92" r="30" />
      <path
        d="M300 50v-14M300 148v10M262 92h-16M354 92h16M272 64l-10-10M328 64l10-10M272 120l-10 10M328 120l10 10"
        opacity="0.5"
      />
      {/* far ridge */}
      <path d="M0 128 88 88l64 30 70-34 68 40 72-30 78 40 92-44V160H0Z" opacity="0.45" />
      {/* near ridge */}
      <path d="M0 150 96 96l70 44 56-30 84 46 60-34 78 44 56-28V160H0Z" />
      <path d="M96 96l70 44" opacity="0.4" />
    </svg>
  );
}

/** Two palms swaying — Mediterranean boutique feel. */
export function Palms({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" {...base}>
      <path d="M78 190c-5-42-7-84-4-116" />
      <path d="M74 74c-18-12-38-11-52 3M74 74c-20-3-38 6-46 24M74 74c15-14 35-18 55-9M74 74c18-5 38 0 50 15M74 74c3-20-6-38-24-46" />
      <circle cx="74" cy="72" r="3" fill="currentColor" stroke="none" />
      <path d="M140 190c3-32 4-64 3-90" />
      <path d="M143 100c-14-9-29-8-40 2M143 100c15-10 32-9 45 1M143 100c-10-11-13-26-6-40M143 100c12-7 26-6 38 3M143 100c-12-4-26-2-35 7" />
      <circle cx="143" cy="98" r="2.5" fill="currentColor" stroke="none" />
      <path d="M14 190h174" opacity="0.4" />
      {/* small dune */}
      <path d="M14 190c30-10 60-10 90 0" opacity="0.3" />
    </svg>
  );
}

/** Gentle sea swells. */
export function SeaWaves({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 600 60" className={className} aria-hidden="true" {...base}>
      <path d="M0 20c25-18 50-18 75 0s50 18 75 0 50-18 75 0 50 18 75 0 50-18 75 0 50 18 75 0 50-18 75 0" />
      <path d="M0 38c25-18 50-18 75 0s50 18 75 0 50-18 75 0 50 18 75 0 50-18 75 0 50 18 75 0 50-18 75 0" opacity="0.55" />
      <path d="M0 52c25-14 50-14 75 0s50 14 75 0 50-14 75 0 50 14 75 0 50-14 75 0 50 14 75 0 50-14 75 0" opacity="0.3" />
    </svg>
  );
}

/** A minimal stone arch — desert architecture. */
export function StoneArch({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true" {...base}>
      <path d="M20 152V72a40 40 0 0 1 80 0v80" />
      <path d="M36 152V74a24 24 0 0 1 48 0v78" opacity="0.6" />
      <path d="M52 152v-70a8 8 0 0 1 16 0v70" opacity="0.35" />
      <path d="M12 152h96M60 30v-14" />
      <circle cx="60" cy="12" r="3" opacity="0.7" />
    </svg>
  );
}

/** A trio of birds riding a thermal. */
export function Birds({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 140 50" className={className} aria-hidden="true" {...base}>
      <path d="M6 30c9-11 18-11 25 0 7-11 16-11 25 0" />
      <path d="M64 18c7-9 15-9 21 0 6-9 14-9 21 0" opacity="0.75" />
      <path d="M108 34c5-6 11-6 15 0" opacity="0.5" />
    </svg>
  );
}

/** A single desert cactus. */
export function Cactus({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden="true" {...base}>
      <path d="M40 116V38" />
      <path d="M40 74c-2-11-9-15-17-15-2 0-3 1-3 3v7c0 9 6 15 20 16" />
      <path d="M40 60c2-13 9-17 18-17 2 0 3 1 3 3v8c0 10-7 16-21 17" />
      <path d="M34 40a6 6 0 0 1 12 0" />
      <path d="M26 116h28" opacity="0.5" />
      <path d="M40 40v-3M35 42l-2-2M45 42l2-2" opacity="0.6" />
    </svg>
  );
}

/** A minimal Eilat skyline: layered mountains, sun and a lone sail. */
export function EilatSkyline({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 600 120" className={className} aria-hidden="true" {...base}>
      <circle cx="506" cy="38" r="18" opacity="0.7" />
      <path d="M506 12v-6M528 38h6M484 38h-6M521 23l4-4M491 23l-4-4" opacity="0.4" />
      {/* far range */}
      <path d="M0 96 80 54l56 30 60-24 66 36 58-28 72 40 60-30 90 34v34H0Z" opacity="0.4" />
      {/* near range */}
      <path d="M0 110 70 66l50 34 46-24 60 40 54-30 70 44 60-34 60 30 70-40v40H0Z" />
      {/* a sail on the water */}
      <path d="M150 110V88l14 22M150 110h20" opacity="0.6" />
    </svg>
  );
}

/** A large radiant sun, used as a soft backdrop behind sections. */
export function SunBurst({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" {...base}>
      <circle cx="100" cy="100" r="40" />
      <circle cx="100" cy="100" r="54" opacity="0.35" />
      {Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2;
        const x1 = 100 + Math.cos(a) * 62;
        const y1 = 100 + Math.sin(a) * 62;
        const x2 = 100 + Math.cos(a) * 78;
        const y2 = 100 + Math.sin(a) * 78;
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} opacity="0.55" />;
      })}
    </svg>
  );
}

/** A coral branch — the Red Sea reef. */
export function CoralBranch({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true" {...base}>
      <path d="M60 138V70" />
      <path d="M60 96c-4-12-14-16-24-14-3 1-3 4-1 6 6 6 15 9 25 10" />
      <path d="M60 82c4-14 15-19 26-16 3 1 3 4 1 6-7 6-16 9-27 12" />
      <path d="M60 70c-3-12-1-22 6-30M60 70c2-10 8-17 16-20" />
      <path d="M36 138h48" opacity="0.4" />
      <circle cx="66" cy="20" r="2" opacity="0.6" />
      <circle cx="82" cy="34" r="1.6" opacity="0.5" />
    </svg>
  );
}

/** A framed desert window / doorway — boutique architecture accent. */
export function ArchWindow({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 100 130" className={className} aria-hidden="true" {...base}>
      <path d="M18 126V54a32 32 0 0 1 64 0v72" />
      <path d="M50 22V126M18 74h64" opacity="0.5" />
      <path d="M10 126h80" />
    </svg>
  );
}
