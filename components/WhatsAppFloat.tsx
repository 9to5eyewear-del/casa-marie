'use client';

import * as React from 'react';
import Icon from './Icons';

/** Persistent quick-WhatsApp button, bottom corner, appears after slight scroll. */
export default function WhatsAppFloat({
  phone,
  label,
}: {
  phone: string;
  label: string;
}) {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`fixed z-40 bottom-24 ltr:right-6 rtl:left-6 flex items-center gap-3 rounded-full bg-[#25D366] text-white shadow-float pr-5 pl-4 py-3 transition-all duration-500 ease-luxe hover:scale-105 sm:bottom-6 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <Icon name="whatsapp" className="w-6 h-6" strokeWidth={1.6} />
      <span className="hidden sm:block text-sm font-medium">{label}</span>
    </a>
  );
}
