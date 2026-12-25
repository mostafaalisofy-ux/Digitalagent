import { LOCALES, type Lang } from '../config/site';

export type PageKey = 'home' | 'about' | 'services' | 'work' | 'contact' | 'privacy' | 'influencers' | 'motion' | 'insights' | 'glossary' | 'saudi' | 'egypt' | 'sprint' | 'ecommerce';
const SLUG: Record<PageKey, string> = { home: '', about: 'about/', services: 'services/', work: 'work/', contact: 'contact/', privacy: 'privacy/', influencers: 'influencer-marketing/', motion: 'work-in-motion/',
  insights: 'insights/', glossary: 'insights/glossary/', saudi: 'saudi-arabia/', egypt: 'egypt/', sprint: 'tamm-sprint/', ecommerce: 'ecommerce-marketing/' };

/** Locale-prefixed path, e.g. href('ar','work') → "/ar/work/" ; hash optional. */
export const href = (lang: Lang, page: PageKey = 'home', hash = '') => `/${lang}/${SLUG[page]}${hash ? `#${hash}` : ''}`;
export const other = (lang: Lang): Lang => (lang === 'en' ? 'ar' : 'en');
export const staticLangPaths = () => LOCALES.map((lang) => ({ params: { lang } }));
export const isLang = (v: string | undefined): v is Lang => !!v && (LOCALES as readonly string[]).includes(v);
/** Case-study detail page, e.g. caseHref('ar','muriya') → "/ar/work/muriya/". */
export const caseHref = (lang: Lang, slug: string) => `/${lang}/work/${slug}/`;
/** Service detail page, e.g. serviceHref('ar','seo') → "/ar/services/seo/". Influencer marketing has its own page. */
export const serviceHref = (lang: Lang, id: string) => (id === 'influencer-marketing' ? href(lang, 'influencers') : `/${lang}/services/${id}/`);
/** Article page, e.g. articleHref('en','what-is-roas') → "/en/insights/what-is-roas/". */
export const articleHref = (lang: Lang, slug: string) => `/${lang}/insights/${slug}/`;
/** Sector page, e.g. sectorHref('ar','restaurants') → "/ar/industries/restaurants/". */
export const sectorHref = (lang: Lang, id: string) => `/${lang}/industries/${id}/`;
