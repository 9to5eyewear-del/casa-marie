import Reveal from './Reveal';
import { SunDivider } from './Illustrations';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  invert?: boolean;
  /** Show the signature sun divider under the title (centered layouts). */
  motif?: boolean;
};

/** Reusable eyebrow + heading + subtitle block used by every section. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  invert = false,
  motif = true,
}: Props) {
  const centered = align === 'center';
  const alignment = centered
    ? 'items-center text-center mx-auto'
    : 'items-start text-start';
  return (
    <Reveal className={`flex flex-col ${alignment} max-w-prose2 gap-5`}>
      {eyebrow && (
        <span className={`eyebrow ${invert ? 'text-clay-light' : ''}`}>
          <span className={`hairline ${invert ? 'bg-clay-light/60' : ''}`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`heading-lg ${invert ? 'text-warmwhite' : 'text-ink'}`}>{title}</h2>
      {centered && motif && (
        <SunDivider
          className={`w-40 h-6 mt-1 ${invert ? 'text-clay-light/70' : 'text-terracotta/60'}`}
        />
      )}
      {subtitle && (
        <p className={`lede ${invert ? 'text-warmwhite/80' : ''}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
