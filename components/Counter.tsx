'use client';

import * as React from 'react';

type Props = { value: string; className?: string };

/**
 * Animated counter. Parses the leading number out of a string like "120+" or
 * "4.97" and counts up to it once scrolled into view; keeps any suffix/prefix.
 */
export default function Counter({ value, className = '' }: Props) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const match = value.match(/([^\d]*)([\d.,]+)(.*)/);
  const prefix = match?.[1] ?? '';
  const target = parseFloat((match?.[2] ?? '0').replace(',', '.')) || 0;
  const suffix = match?.[3] ?? '';
  const decimals = (match?.[2] ?? '').includes('.')
    ? (match?.[2] ?? '').split('.')[1].length
    : 0;

  const [display, setDisplay] = React.useState('0');

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay((target * eased).toFixed(decimals));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
