// Shared helpers for structured data (SEO + GEO). The Organization node lives in Base.astro under `${SITE.url}/#organization`.
import { SITE } from '../config/site';
export const ORG = { '@id': `${SITE.url}/#organization` };
export const abs = (path: string) => new URL(path, SITE.url).href;
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});
export const AREA = ['Saudi Arabia', 'Egypt', 'United Arab Emirates', 'Kuwait', 'Oman'].map((name) => ({ '@type': 'Country', name }));
