'use client';

import * as React from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import { CoralBranch } from './Illustrations';
import type { Contact as ContactContent, Settings } from '@/lib/content-types';

const inputClass =
  'rounded-xl border border-sand-200 bg-sand-50/40 px-4 py-3.5 text-ink placeholder:text-stone/50 focus:border-terracotta focus:bg-warmwhite focus:ring-2 focus:ring-terracotta/15 outline-none transition-all duration-300';

export default function Contact({
  data,
  settings,
}: {
  data: ContactContent;
  settings: Settings;
}) {
  const [sent, setSent] = React.useState(false);
  const whatsappHref = `https://wa.me/${settings.whatsapp}`;

  const channels = [
    { icon: 'phone', label: data.phoneLabel, value: settings.phone, href: `tel:${settings.phone}` },
    { icon: 'whatsapp', label: data.whatsappLabel, value: settings.phone, href: whatsappHref },
    { icon: 'mail', label: data.emailLabel, value: settings.email, href: `mailto:${settings.email}` },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-warmwhite overflow-hidden">
      <CoralBranch className="pointer-events-none absolute bottom-6 ltr:left-6 rtl:right-6 w-24 h-28 text-terracotta/15" />
      <div className="container-content relative grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Info */}
        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">
              <span className="hairline" />
              {data.eyebrow}
            </span>
            <h2 className="heading-lg text-ink">{data.title}</h2>
            <p className="lede">{data.subtitle}</p>
          </Reveal>

          <div className="flex flex-col gap-3">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 70}>
                <a
                  href={c.href}
                  target={c.icon === 'whatsapp' ? '_blank' : undefined}
                  rel={c.icon === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl bg-sand-50/70 hover:bg-sand-100 px-5 py-4 transition-colors duration-300"
                >
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-terracotta text-warmwhite">
                    <Icon name={c.icon} className="w-5 h-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wide text-stone">{c.label}</span>
                    <span className="text-ink font-medium" dir="ltr">{c.value}</span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="w-4 h-4 ltr:ml-auto rtl:mr-auto text-stone group-hover:text-terracotta rtl:rotate-180 transition-colors"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="flex items-center gap-3">
            {data.social.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.platform}
                className="grid place-items-center w-11 h-11 rounded-full border border-sand-200 text-stone-dark hover:bg-terracotta hover:text-warmwhite hover:border-terracotta transition-colors duration-300"
              >
                <Icon name={s.platform} className="w-5 h-5" />
              </a>
            ))}
          </Reveal>
        </div>

        {/* Form */}
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Wire to Casa Marie Manager / CRM endpoint here.
              setSent(true);
            }}
            className="card p-8 sm:p-10 flex flex-col gap-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label={data.form.name} name="name" required />
              <Field label={data.form.email} name="email" type="email" required />
              <Field label={data.form.phone} name="phone" type="tel" dir="ltr" />
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wide text-stone">{data.form.guests}</label>
                <select name="guests" className={inputClass}>
                  {data.form.guestsOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>
            <Field label={data.form.dates} name="dates" />
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wide text-stone">{data.form.message}</label>
              <textarea name="message" rows={4} className={`${inputClass} resize-none`} />
            </div>
            <label className="flex items-start gap-3 text-sm text-stone-dark/80">
              <input type="checkbox" required className="mt-1 accent-terracotta" />
              {data.form.consent}
            </label>

            {sent ? (
              <p className="flex items-center gap-2 text-terracotta font-medium">
                <Icon name="check" className="w-5 h-5" />
                {data.form.success}
              </p>
            ) : (
              <button type="submit" className="btn-primary group w-full sm:w-auto">
                {data.form.submit}
                <Icon name="arrowRight" className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  dir,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  dir?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-wide text-stone" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        dir={dir}
        className={inputClass}
      />
    </div>
  );
}
