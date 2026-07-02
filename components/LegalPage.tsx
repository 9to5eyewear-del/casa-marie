import Link from 'next/link';
import type { LegalDocument, Settings } from '@/lib/content-types';
import type { Locale } from '@/lib/i18n';

type Props = {
  document: LegalDocument;
  settings: Settings;
  locale: Locale;
};

export default function LegalPage({ document, settings, locale }: Props) {
  return (
    <main className="bg-warmwhite pt-28 lg:pt-32">
      <section className="container-content pb-20 pt-12 sm:pt-16 lg:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 flex flex-col gap-5">
            <span className="eyebrow">{document.eyebrow}</span>
            <h1 className="heading-lg text-brown-dark">{document.title}</h1>
            <p className="lede max-w-3xl">{document.description}</p>
            <p className="text-sm text-stone-dark">
              {document.lastUpdatedLabel}: {document.lastUpdated}
            </p>
          </div>

          <div className="card p-6 sm:p-10 lg:p-12">
            <div className="space-y-10">
              {document.sections.map((section) => (
                <section key={section.title} className="scroll-mt-28">
                  <h2 className="font-display text-2xl sm:text-3xl font-light text-brown-dark">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-stone-dark leading-relaxed">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}`} className="btn-primary">
              {document.homeCta}
            </Link>
            <a href={`mailto:${settings.email}`} className="btn-ghost">
              {document.contactCta}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
