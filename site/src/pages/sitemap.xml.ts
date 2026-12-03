// Sitemap with hreflang pairs (en, ar, x-default) and lastmod. Includes service, market, insight and glossary pages (SEO, 2026-12-03).
import { SITE, LOCALES } from '../config/site';
import { href, caseHref, serviceHref, articleHref, type PageKey } from '../i18n/paths';
import { CASES } from '../data/cases';
import { SERVICE_SEO } from '../data/serviceSeo';
import { ARTICLES } from '../data/articles';
const PAGES: PageKey[] = ['home', 'about', 'services', 'influencers', 'motion', 'work', 'insights', 'glossary', 'saudi', 'egypt', 'contact', 'privacy'];
const BUILT = new Date().toISOString().slice(0, 10);
export function GET() {
  type L = (typeof LOCALES)[number];
  const abs = (path: string) => new URL(path, SITE.url).href;
  const routes: [((l: L) => string), string][] = [
    ...PAGES.map((p) => [(l: L) => href(l, p), BUILT] as [(l: L) => string, string]),
    ...SERVICE_SEO.map((s) => [(l: L) => serviceHref(l, s.id), BUILT] as [(l: L) => string, string]),
    ...ARTICLES.map((a) => [(l: L) => articleHref(l, a.slug), a.updated] as [(l: L) => string, string]),
    ...CASES.map((c) => [(l: L) => caseHref(l, c.slug), BUILT] as [(l: L) => string, string]),
  ];
  const body = routes.flatMap(([r, mod]) => LOCALES.map((l) => `  <url><loc>${abs(r(l))}</loc><lastmod>${mod}</lastmod>${LOCALES.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${abs(r(a))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(r('en'))}"/></url>`)).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
