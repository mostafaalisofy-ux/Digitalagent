// Shared helpers for structured data (SEO + GEO). The Organization node lives in Base.astro under `${SITE.url}/#organization`.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE } from '../config/site';
export const ORG = { '@id': `${SITE.url}/#organization` };
export const abs = (path: string) => new URL(path, SITE.url).href;
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});
export const AREA = ['Saudi Arabia', 'Egypt', 'United Arab Emirates', 'Kuwait', 'Oman'].map((name) => ({ '@type': 'Country', name }));
// Per-page share card (public/og/p/<lang>/<path>.jpg, made by scripts/make-page-og.cjs). Undefined when the page has none,
// so the page falls back to the owner's Tamm card.
export const pageCard = (path: string): string | undefined => {
  const rel = path.replace(/^\/+|\/+$/g, '');
  return rel.includes('/') && existsSync(join(process.cwd(), 'public/og/p', `${rel}.jpg`)) ? `/og/p/${rel}.jpg` : undefined;
};
