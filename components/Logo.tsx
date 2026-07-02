import Image from 'next/image';

type LogoProps = {
  alt?: string;
  className?: string;
  imageClassName?: string;
  tone?: 'light' | 'dark';
};

export default function Logo({
  alt = 'Casa Marie',
  className = '',
  imageClassName = '',
  tone = 'light',
}: LogoProps) {
  return (
    <span
      className={`relative inline-flex aspect-[2.35/1] items-center justify-center overflow-hidden ${className}`}
    >
      <Image
        src="/images/casa-marie-logo.png"
        alt={alt}
        fill
        sizes="(min-width: 1024px) 360px, 220px"
        className={`object-cover ${tone === 'dark' ? 'invert' : ''} ${imageClassName}`}
      />
    </span>
  );
}
