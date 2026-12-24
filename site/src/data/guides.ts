// Internal links from service and market pages to the insight articles (link audit, 2026-12-03: these pages linked to none).
// Service pages: six articles tagged with the service, picked round-robin across services so each article gets a home
// (primary-service articles first, newest first) before any repeats. Market pages: a hand-picked list per market.
import { ARTICLES, type Article } from './articles';
import { SERVICE_SEO } from './serviceSeo';

const N = 6;
const ids = SERVICE_SEO.map((s) => s.id);
const order = ARTICLES.map((a, i) => ({ a, i }));
const candidates = (id: string) => order.filter(({ a }) => a.services.includes(id))
  .sort((p, q) => Number(q.a.services[0] === id) - Number(p.a.services[0] === id) || q.i - p.i).map(({ a }) => a);
// pinned first: articles the related-articles lists never reach (link audit 2026-12-03)
const PIN: Record<string, string[]> = { 'performance-marketing': ['x-twitter-ads', 'ad-campaign-management', 'facebook-instagram-sponsored-ads'], 'digital-marketing-strategy': ['how-to-write-a-marketing-brief', 'agency-vs-in-house-vs-freelancer'] };
const picks: Record<string, Article[]> = Object.fromEntries(ids.map((id) => [id, (PIN[id] ?? []).map((s) => ARTICLES.find((a) => a.slug === s)).filter((a): a is Article => !!a)]));
const used = new Set<string>(Object.values(picks).flat().map((a) => a.slug));
for (let round = 0; round < N; round++) {
  for (const id of ids) {
    if (picks[id].length >= N) continue;
    const next = candidates(id).find((a) => !used.has(a.slug));
    if (next) { picks[id].push(next); used.add(next.slug); }
  }
}
for (const id of ids) for (const a of candidates(id)) { if (picks[id].length >= N) break; if (!picks[id].includes(a)) picks[id].push(a); }

export const serviceGuides = (id: string): Article[] => picks[id] ?? [];

const MARKET: Record<'saudi' | 'egypt', string[]> = {
  saudi: ['saudi-national-day-marketing-plan', 'founding-day-marketing-plan', 'mawthooq-licence-influencer-campaigns', 'snapchat-ads-cost-saudi-arabia', 'marketing-salla-zid-store', 'real-estate-marketing'],
  egypt: ['how-to-choose-a-digital-marketing-agency', 'digital-marketing-agency-pricing', 'ramadan-marketing-plan', 'fashion-brand-marketing', 'agency-vs-in-house-vs-freelancer', 'trademark-registration-saudi-arabia-egypt'],
};
export const marketGuides = (mk: 'saudi' | 'egypt'): Article[] =>
  MARKET[mk].map((slug) => ARTICLES.find((a) => a.slug === slug)).filter((a): a is Article => !!a);
