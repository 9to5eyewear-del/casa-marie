# Casa Marie

The digital identity of **Casa Marie** — a luxury boutique vacation apartment on
Ha'Almogim Street, Eilat. Bilingual (Hebrew RTL default · English LTR), built as
a calm, timeless hospitality brand experience rather than a rental listing.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS**.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000  → redirects to /he
npm run build      # production build (fully static, SSG)
npm run start      # serve the production build
```

Set the public base URL for canonical/OG/Schema tags:

```bash
cp .env.example .env.local   # edit NEXT_PUBLIC_SITE_URL
```

---

## Design language

Drawn from the Eilat desert — warm white, sand, clay, terracotta, natural stone
and a whisper of olive. Soft shadows, large radii, generous spacing; no glossy
effects, no heavy gradients. Thin-line vector illustrations (desert range, palms,
sun, sea waves, stone arch, birds, cactus, Eilat skyline) recur as subtle accents.

- **Typography** — Heebo (Hebrew + body) paired with Poppins (geometric display).
- **Tokens** — see `tailwind.config.ts` (colors, shadows, radii, animations).
- **Global styles / components** — `app/globals.css` (`.btn-*`, `.card`, `.eyebrow`,
  `.reveal`, masonry, reduced-motion handling).

---

## Architecture

```
app/
  [locale]/
    layout.tsx        # <html lang/dir>, fonts, per-locale metadata
    page.tsx          # homepage — composes all sections + JSON-LD
    my-stay/page.tsx  # future guest portal (architecture stub)
    not-found.tsx
  globals.css
components/            # reusable, presentational sections & primitives
content/
  he.json  en.json    # ← ALL editable content (CMS-shaped)
lib/
  content-types.ts    # the content schema = the future CMS schema
  content.ts          # single loader (swap JSON → CMS/API here)
  booking.ts          # resolves THE one booking URL for every button
  i18n.ts  seo.ts
middleware.ts         # locale routing (/ → /he, Accept-Language aware)
```

### Nothing is hardcoded

Every string, image, link, phone number, review and SEO tag lives in
`content/{locale}.json`. Components consume the typed `SiteContent`, so moving to
a headless CMS or the **Casa Marie Manager** API means rewriting only
`lib/content.ts` — no component changes. See the commented example there.

### CMS modules (content collections)

Each top-level key in `content/*.json` maps 1:1 to a future CMS collection:

`settings · navigation · seo · hero · highlights · about · gallery ·
videoTeaser · videos · amenities · discover · location · reviewsGoogle ·
reviewsAirbnb · faq · contact · mystay · footer`

---

## Booking system (provider-agnostic)

There are **no hardcoded Airbnb links** in the UI. Every "Book Your Stay" button
renders `<BookButton>`, which calls `resolveBookingUrl(settings)` in
`lib/booking.ts`:

1. Uses the canonical `settings.bookingUrl` (e.g. `https://book.casamarie.co.il`).
2. Otherwise falls back to the selected `settings.bookingProvider`
   (`airbnb · booking · direct · external · custom`) from `settings.bookingProviders`.

Today the canonical URL may redirect to Airbnb; tomorrow it points at the Casa
Marie direct booking engine. The admin switches providers **without touching code**.

---

## Reviews (Google + Airbnb)

`reviewsGoogle` / `reviewsAirbnb` carry a `source: "placeholder" | "live"` flag and
render identical markup. When the Google Business / Airbnb integrations are wired,
flip `source` to `"live"` and populate `reviews` from the API — the UI is unchanged.

---

## Internationalisation

- Locales: `he` (default, RTL) and `en` (LTR); see `lib/i18n.ts`.
- `middleware.ts` redirects `/` → `/he` and prefixes locale-less paths.
- `<html lang dir>` is set per locale; RTL/LTR handled via Tailwind `rtl:`/`ltr:`.
- The flag language switcher swaps only the locale segment, keeping the visitor
  on the same page.

---

## SEO & performance

- Per-locale dynamic `<title>`/description, Open Graph, Twitter cards, canonical
  and `hreflang` (`lib/seo.ts`).
- Schema.org `LodgingBusiness` + `VacationRental` JSON-LD with rating, geo,
  amenities and a `ReserveAction`.
- Fully static (SSG) output, semantic HTML, lazy images, `prefers-reduced-motion`
  respected, accessible focus rings and labels.

> **Images:** placeholders currently load from remote hosts and `next/config`
> ships `images.unoptimized: true` so the site renders identically anywhere.
> When real branding assets land on your CDN, flip `unoptimized` to `false` and
> swap the `<img>` tags for `next/image` for full responsive optimization.

---

## My Stay & the Casa Marie ecosystem

`/{locale}/my-stay` is the architecture placeholder for the future guest portal
(digital check-in, smart-lock code, house guide, AI concierge, payments,
invoices, extend/rebook…). It is intentionally inactive but wired into the nav.

The landing page is the first surface of a larger ecosystem designed to connect
with: Casa Marie Manager · Booking Engine · Google Calendar · Airbnb / Booking.com
sync · smart locks · WhatsApp automation · AI concierge · CRM · payments ·
Google Business · Analytics / GTM / Meta Pixel · marketing automation.

---

## Replacing placeholder content

1. Edit `content/he.json` and `content/en.json` (images, copy, links, reviews).
2. Update `settings.bookingUrl`, phone, WhatsApp, email and map coordinates.
3. Drop real photography onto your CDN and point the URLs at it.
4. Add analytics / pixels in `app/[locale]/layout.tsx` when ready.
