// Verified business facts only (docs/DECISION_LOG.md). Unknowns stay null — never invent.
export const SITE = {
  name: 'SayTamm',
  nameAr: 'قول تم', // canonical spelling: owner-approved 2026-11-05 (OQ-04)
  url: 'https://www.saytamm.com', // D-010
  email: 'info@saytamm.com', // D-010 — public contact
  emailPrimary: 'tamm@saytamm.com', // D-010
  phone: null as string | null, // OQ-08
  /** WhatsApp (D-070): two lines, the visitor picks. Shown by country name, the numbers are never printed.
   *  `wa` is the wa.me form (digits only). `near`: device time zones for which this line is suggested first. */
  whatsapp: [
    { id: 'sa', wa: '966548405407', tz: 'Asia/Riyadh', near: ['Asia/Riyadh', 'Asia/Dubai', 'Asia/Kuwait', 'Asia/Muscat', 'Asia/Bahrain', 'Asia/Qatar'],
      name: { en: 'Saudi Arabia', ar: 'السعودية' }, clock: { en: 'in Riyadh', ar: 'بتوقيت الرياض' } },
    { id: 'eg', wa: '201069690040', tz: 'Africa/Cairo', near: ['Africa/Cairo'],
      name: { en: 'Egypt', ar: 'مصر' }, clock: { en: 'in Cairo', ar: 'بتوقيت القاهرة' } },
  ],
  address: null as string | null, // OQ-09
  legal: { entity: null, cr: null, vat: null } as Record<string, string | null>, // OQ-09
  /** Legal review completion was confirmed by the project owner on 2026-11-07 (docs/LEGAL_AND_PRIVACY_REVIEW.md). */
  legalReviewed: true,
  /** Official accounts (owner, 2026-12-22, D-053; YouTube 2026-12-24, D-067). Footer links + Organization `sameAs`. */
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/saytammagency/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/saytamm' },
    { label: 'Facebook', href: 'https://www.facebook.com/saytammagency/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@say.tamm' },
    { label: 'YouTube', href: 'https://www.youtube.com/@saytammagency' }, // owner, 2026-12-24 (D-067)
  ] as { label: string; href: string }[],
  /** Staging is the default for every build: review bar + noindex + robots Disallow.
   *  Only `npm run build:production` (PUBLIC_STAGE=production) produces an indexable site —
   *  run it only for the authorised launch. */
  preview: import.meta.env.PUBLIC_STAGE !== 'production',
  /** v1.2 (owner 2026-11-26): a light build for review — `PUBLIC_THEME=light npm run build`. Dark stays the default. */
  theme: (import.meta.env.PUBLIC_THEME === 'light' ? 'light' : 'dark') as 'light' | 'dark',
} as const;

/** Analytics (owner 2026-12-03): prepared but OFF. Tags load only when BOTH are true:
 *  a production build (PUBLIC_STAGE=production) AND an ID is set (PUBLIC_GA4_ID=G-… and/or PUBLIC_GTM_ID=GTM-…).
 *  Nothing loads before the visitor accepts the cookie banner (Google Consent Mode v2, default denied). */
const GA4 = (import.meta.env.PUBLIC_GA4_ID ?? '').trim();
const GTM = (import.meta.env.PUBLIC_GTM_ID ?? '').trim();
/** Microsoft Clarity (owner 2026-12-23, D-064): heatmaps and session recordings, loaded with the same consent as GA4. */
// Project ID from the owner (2026-12-23). It is public (it appears in the page source); PUBLIC_CLARITY_ID overrides it.
const CLARITY = (import.meta.env.PUBLIC_CLARITY_ID ?? 'zxhw2n5yth').trim();
export const ANALYTICS = {
  ga4: /^G-[A-Z0-9]+$/.test(GA4) ? GA4 : '',
  gtm: /^GTM-[A-Z0-9]+$/.test(GTM) ? GTM : '',
  clarity: /^[a-z0-9]{6,16}$/.test(CLARITY) ? CLARITY : '',
  get on() { return !SITE.preview && Boolean(this.ga4 || this.gtm || this.clarity); },
  get clarityOn() { return !SITE.preview && Boolean(this.clarity); },
};

export const LOCALES = ['en', 'ar'] as const;
export type Lang = (typeof LOCALES)[number];
export const DIR: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', ar: 'rtl' };
