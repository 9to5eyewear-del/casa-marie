import * as React from 'react';

type IconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
};

/**
 * A single, thin-line icon system (stroke 1.5) used everywhere on the site.
 * Icons are keyed by the `icon` string stored in the CMS content, so the admin
 * can pick an icon per amenity/attraction without touching code.
 */
const paths: Record<string, React.ReactNode> = {
  // ---- Property / highlights ----
  guests: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="16.5" cy="9.5" r="2.3" />
      <path d="M3.5 19c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15 14.4c2 .2 3.6 1.7 4.2 4.6" />
    </>
  ),
  bed: (
    <>
      <path d="M3 8v10M21 14v4M3 14h18" />
      <path d="M3 11a2 2 0 0 1 2-2h9a3 3 0 0 1 3 3v2" />
      <path d="M6.5 9V8a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 12.5 8v1" />
    </>
  ),
  sofa: (
    <>
      <path d="M6 11V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2" />
      <path d="M4 12.5A2.5 2.5 0 0 1 6.5 10H7v5h10v-5h.5A2.5 2.5 0 0 1 20 12.5V18H4v-5.5Z" />
      <path d="M6 18v2M18 18v2M8 15h8" />
    </>
  ),
  bath: (
    <>
      <path d="M4 11V6.5A2.5 2.5 0 0 1 6.5 4c1.2 0 2 .7 2.2 1.6" />
      <path d="M7.5 6.2 9.6 8" />
      <path d="M3 11h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2Z" />
      <path d="M6.5 17.5 5.5 20M17.5 17.5 18.5 20" />
    </>
  ),
  beach: (
    <>
      <path d="M12 3c3 1 5 3.4 5 6H7c0-2.6 2-5 5-6Z" />
      <path d="M12 9v11" />
      <path d="M4 20h16" />
      <path d="M14.5 9c2.5.3 4.3 1.6 5 3" />
    </>
  ),
  wifi: (
    <>
      <path d="M4.5 9.5a11 11 0 0 1 15 0" />
      <path d="M7.5 12.8a7 7 0 0 1 9 0" />
      <path d="M10.3 16a3 3 0 0 1 3.4 0" />
      <circle cx="12" cy="19" r=".6" fill="currentColor" stroke="none" />
    </>
  ),
  ac: (
    <>
      <rect x="3" y="5" width="18" height="7" rx="2" />
      <path d="M6.5 9h11" />
      <path d="M7 15v1.5M7 16.5c0 1 .8 1.5 1.8 1.5" />
      <path d="M12 15v2M12 17c0 1.2 1 1.8 2 1.8" />
      <path d="M17 15v1.5" />
    </>
  ),
  kitchen: (
    <>
      <path d="M7 3v6a2 2 0 0 0 4 0V3" />
      <path d="M9 9v11" />
      <path d="M16 3c-1.4 0-2.5 1.8-2.5 4s1.1 4 2.5 4" />
      <path d="M16 3v17" />
    </>
  ),
  tv: (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9.5 16V8h3a2.5 2.5 0 0 1 0 5h-3" />
    </>
  ),
  towel: (
    <>
      <rect x="6" y="4" width="12" height="16" rx="2" />
      <path d="M6 8h12M9 4v16" />
    </>
  ),
  washer: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <circle cx="12" cy="13" r="4" />
      <path d="M8 7h.01M11 7h.01" />
    </>
  ),
  coffee: (
    <>
      <path d="M5 8h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" />
      <path d="M16 9h2.5a2 2 0 0 1 0 4H16" />
      <path d="M8 3.5c-.5.7-.5 1.3 0 2M11 3.5c-.5.7-.5 1.3 0 2" />
      <path d="M4 21h13" />
    </>
  ),
  safe: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="11" cy="12" r="4" />
      <path d="M11 12h2.5M11 8.2v.8M18 8v8" />
    </>
  ),
  workspace: (
    <>
      <rect x="3" y="5" width="18" height="10" rx="1.5" />
      <path d="M3 15h18M8 20l1.5-5M16 20l-1.5-5M8 20h8" />
    </>
  ),
  balcony: (
    <>
      <path d="M4 12h16v8H4z" />
      <path d="M4 16h16M8 12v8M12 12v8M16 12v8" />
      <path d="M12 3a4 4 0 0 1 4 4v5H8V7a4 4 0 0 1 4-4Z" />
    </>
  ),
  // ---- Discover / location ----
  coral: (
    <>
      <path d="M12 21v-6M12 15c-2 0-3-1.5-3-3.5" />
      <path d="M12 15c2 0 3-2 3-4.5" />
      <path d="M9 11.5C9 9 10 7 8.5 5M15 10.5C15 8 14.5 6 16 4.5" />
      <path d="M12 15V6" />
      <path d="M6 21h12" />
    </>
  ),
  mountain: (
    <>
      <path d="M3 19 9 8l4 6.5" />
      <path d="m11 19 4-7 6 7z" />
      <path d="m13.5 9 1.5-2.5" />
    </>
  ),
  restaurant: (
    <>
      <path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18" />
      <path d="M16 3c-1.4 0-2.5 1.8-2.5 4s1.1 4 2.5 4v9" />
    </>
  ),
  shopping: (
    <>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  waves: (
    <>
      <path d="M3 8c1.5-1.5 3-1.5 4.5 0S10.5 9.5 12 8s3-1.5 4.5 0S19.5 9.5 21 8" />
      <path d="M3 13c1.5-1.5 3-1.5 4.5 0S10.5 14.5 12 13s3-1.5 4.5 0S19.5 14.5 21 13" />
      <path d="M3 18c1.5-1.5 3-1.5 4.5 0S10.5 19.5 12 18s3-1.5 4.5 0S19.5 19.5 21 18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
    </>
  ),
  airport: (
    <>
      <path d="M10.5 3.5c.8-.8 1.6-.5 1.6.6l-.3 5 5.7 3.4c.6.3.8.8.6 1.3l-.3.6-5.7-1.5-2 3 .1 2.2c0 .5-.2.8-.6 1l-.8-2.4-2.4-.8c.2-.4.5-.6 1-.6l2.2.1 3-2-1.5-5.7.6-.3c.5-.2 1 0 1.3.6" />
    </>
  ),
  // ---- My Stay ----
  key: (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="M11 11l8 8M17 17l2-2M15 15l2-2" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v3" />
    </>
  ),
  guide: (
    <>
      <path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" />
      <path d="M5 4a3 3 0 0 0-1 5" opacity="0" />
      <path d="M8.5 8.5h5M8.5 12h5M8.5 15.5h3" />
    </>
  ),
  concierge: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20a7 7 0 0 1 14 0" />
      <path d="M9 20h6" />
    </>
  ),
  chat: (
    <>
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 4v-4a1 1 0 0 1-1-1V6Z" />
      <path d="M8.5 9.5h7M8.5 12.5h4" />
    </>
  ),
  recommend: (
    <>
      <path d="M12 4l2.2 4.6 5 .6-3.7 3.4 1 4.9L12 15.8 7.5 18l1-4.9L4.8 9.7l5-.6z" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M4 9h16M8 3v4M16 3v4" />
      <path d="M9.5 13.5l1.5 1.5 3-3" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 3h9l3 3v15l-2-1-2 1-2-1-2 1-2-1-2 1V3Z" />
      <path d="M9 8h6M9 11.5h6M9 15h4" />
    </>
  ),
  support: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3" />
      <circle cx="12" cy="16.5" r=".5" fill="currentColor" stroke="none" />
    </>
  ),
  timeline: (
    <>
      <path d="M6 3v18" />
      <circle cx="6" cy="7" r="1.6" />
      <circle cx="6" cy="14" r="1.6" />
      <path d="M9.5 7H18M9.5 14H16" />
    </>
  ),
  // ---- UI / brand ----
  home: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 10.5V20h11v-9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  star: (
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.6 1-5.8L3.5 9.7l5.9-.9z" />
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  phone: (
    <path d="M6.5 3.5 9 4l1 3-1.6 1.4a12 12 0 0 0 4.2 4.2L14 11l3 1 .5 2.5c0 1-1 2-2.4 2A12.5 12.5 0 0 1 4.5 6C4.4 4.5 5.4 3.6 6.5 3.5Z" />
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.4-4A8 8 0 1 1 9 19.6L4 20Z" />
      <path d="M9 9.2c.2 2 1.8 3.6 3.8 3.8.5.05.9-.3 1.1-.7.1-.3 0-.6-.3-.8l-1-.6c-.3-.2-.6-.1-.8.1l-.3.3c-.7-.4-1.3-1-1.7-1.7l.3-.3c.2-.2.3-.5.1-.8l-.6-1c-.2-.3-.5-.4-.8-.3-.4.2-.75.6-.7 1.1Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21c4-4 7-7.2 7-11a7 7 0 0 0-14 0c0 3.8 3 7 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  navigate: (
    <path d="M20 4 4 11l7 2 2 7 7-16Z" />
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 17h16" />,
  expand: <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" />,
  sparkle: (
    <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17" />
    </>
  ),
  accessibility: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M4.5 9h15" />
      <path d="M12 7v5.5" />
      <path d="M8 21l2.2-7.5h3.6L16 21" />
      <path d="M9 12.5 6.5 18M15 12.5l2.5 5.5" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  quote: (
    <path d="M9 6c-2.5 1-4 3.2-4 6v5h5v-5H6.5C6.5 9.5 7.5 8 9 7.4L9 6Zm9 0c-2.5 1-4 3.2-4 6v5h5v-5h-3.5c0-2.5 1-4 2.5-4.6L18 6Z" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.5" cy="7.5" r=".6" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path d="M14 8h2V5h-2.5A3.5 3.5 0 0 0 10 8.5V11H8v3h2v6h3v-6h2.2l.8-3H13V9c0-.6.4-1 1-1Z" />
  ),
  tiktok: (
    <path d="M14 4c.4 2.2 1.8 3.6 4 3.9v2.8c-1.5.1-2.9-.3-4-1.1v5.1a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v2.9a2.2 2.2 0 1 0 1.5 2.1V4H14Z" />
  ),
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="3.5" />
      <path d="M10.5 9.5v5l4-2.5-4-2.5Z" fill="currentColor" stroke="none" />
    </>
  ),
};

export function Icon({ name, className = 'w-6 h-6', strokeWidth = 1.5 }: IconProps) {
  const node = paths[name] ?? paths.star;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {node}
    </svg>
  );
}

export default Icon;
