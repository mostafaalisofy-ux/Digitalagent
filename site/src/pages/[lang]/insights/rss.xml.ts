// RSS of the open insights (SEO + GEO, 2026-12-24, D-068): helps search engines and AI crawlers find new and updated articles.
import { SITE, type Lang } from '../../../config/site';
import { ARTICLES, isOpen } from '../../../data/articles';
import { articleHref, staticLangPaths, href } from '../../../i18n/paths';
export const getStaticPaths = staticLangPaths;
const x = (s: string) => s.replace(/[⁦-⁩]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function GET({ params }: { params: { lang: Lang } }) {
  const lang = params.lang, abs = (p: string) => new URL(p, SITE.url).href;
  const items = ARTICLES.filter(isOpen).sort((a, b) => b.updated.localeCompare(a.updated)).map((a) =>
    `    <item><title>${x(a.h1[lang])}</title><link>${abs(articleHref(lang, a.slug))}</link><guid>${abs(articleHref(lang, a.slug))}</guid><pubDate>${new Date(a.updated).toUTCString()}</pubDate><description>${x(a.answer[lang])}</description></item>`).join('\n');
  const title = lang === 'ar' ? 'مقالات قول تم' : 'SayTamm insights';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${title}</title>\n    <link>${abs(href(lang, 'insights'))}</link>\n    <description>${title}</description>\n    <language>${lang}</language>\n${items}\n  </channel>\n</rss>\n`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
