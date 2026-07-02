import type { Config } from 'tailwindcss';

/**
 * Casa Marie design system.
 * The palette is drawn from the Eilat desert: warm whites, sand, clay,
 * terracotta, natural stone and a whisper of olive. Soft shadows,
 * generous radii and airy spacing — no glossy effects, no heavy gradients.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core desert palette
        warmwhite: '#FBF7F1',
        sand: {
          50: '#F7F0E6',
          100: '#EFE5D5',
          200: '#E6D8C2',
          300: '#DAC7AC',
        },
        clay: {
          light: '#E7D6C2',
          DEFAULT: '#CBAF93',
          dark: '#A9865F',
        },
        terracotta: {
          light: '#C9805F',
          DEFAULT: '#B15C3C',
          dark: '#8F462C',
        },
        stone: {
          light: '#B7AB99',
          DEFAULT: '#928576',
          dark: '#6B5D4F',
        },
        brown: {
          DEFAULT: '#5A4433',
          dark: '#3E2E22',
        },
        olive: {
          DEFAULT: '#7C7A54',
          soft: '#9A9673',
        },
        ink: '#33291F',
      },
      fontFamily: {
        heebo: ['var(--font-heebo)', 'system-ui', 'sans-serif'],
        // Resolves per-locale (Cormorant for Latin, Frank Ruhl for Hebrew) via CSS var.
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      letterSpacing: {
        luxe: '0.18em',
        wide2: '0.28em',
      },
      borderRadius: {
        xl2: '1.75rem',
        '4xl': '2.5rem',
      },
      maxWidth: {
        content: '78rem',
        prose2: '42rem',
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(90, 68, 51, 0.28)',
        card: '0 24px 60px -30px rgba(90, 68, 51, 0.35)',
        float: '0 30px 80px -35px rgba(62, 46, 34, 0.45)',
        ring: '0 0 0 1px rgba(90, 68, 51, 0.06)',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scroll-hint': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '40%': { opacity: '1' },
          '80%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { opacity: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'sun-rise': {
          '0%': { transform: 'translateY(20px) scale(0.9)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        kenburns: {
          '0%': { transform: 'scale(1.08) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.16) translate3d(-1.5%, -1.5%, 0)' },
        },
        'draw-line': {
          '0%': { 'stroke-dashoffset': '1' },
          '100%': { 'stroke-dashoffset': '0' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s var(--tw-ease, cubic-bezier(0.22,1,0.36,1)) both',
        'fade-in': 'fade-in 1.2s ease both',
        'scroll-hint': 'scroll-hint 2.4s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
        'sun-rise': 'sun-rise 1.4s cubic-bezier(0.22,1,0.36,1) both',
        kenburns: 'kenburns 20s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
