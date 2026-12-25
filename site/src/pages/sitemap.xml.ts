// Sitemap with hreflang pairs (en, ar, x-default = ar since 2026-12-22). lastmod only on articles, whose `updated` date is real: Google ignores lastmod
// across a site when it is not verifiably accurate, and a build date on every page is not. Includes service, market, insight and glossary pages (SEO, 2026-12-03).
import { SITE, LOCALES } from '../config/site';
import { href, caseHref, serviceHref, articleHref, sectorHref, type PageKey } from '../i18n/paths';
import { CASES } from '../data/cases';
import { SERVICE_SEO } from '../data/serviceSeo';
import { PLATFORMS } from '../data/platforms';
import { SECTORS } from '../data/sectors';
import { ARTICLES, isOpen } from '../data/articles';
const PAGES: PageKey[] = ['home', 'sprint', 'about', 'services', 'influencers', 'motion', 'work', 'insights', 'glossary', 'saudi', 'egypt', 'ecommerce', 'contact', 'privacy'];
export function GET() {
  type L = (typeof LOCALES)[number];
  const abs = (path: string) => new URL(path, SITE.url).href;
  const routes: [((l: L) => string), string?][] = [
    ...PAGES.map((p) => [(l: L) => href(l, p)] as [(l: L) => string]),
    ...SERVICE_SEO.map((s) => [(l: L) => serviceHref(l, s.id)] as [(l: L) => string]),
    ...SECTORS.map((s) => [(l: L) => sectorHref(l, s.id)] as [(l: L) => string]),
    ...PLATFORMS.map((p) => [(l: L) => serviceHref(l, p.id)] as [(l: L) => string]),
    ...ARTICLES.filter(isOpen).map((a) => [(l: L) => articleHref(l, a.slug), a.updated] as [(l: L) => string, string]),
    ...CASES.map((c) => [(l: L) => caseHref(l, c.slug)] as [(l: L) => string]),
  ];
  const body = routes.flatMap(([r, mod]) => LOCALES.map((l) => `  <url><loc>${abs(r(l))}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}${LOCALES.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${abs(r(a))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(r('ar'))}"/></url>`)).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
