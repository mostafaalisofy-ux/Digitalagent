// In-text links for the insight articles (SEO + GEO, 2026-12-25, D-069): the first mention of a phrase links to the page that answers it,
// so articles pass readers (and search engines) to the services, sectors and guides. At most MAX links an article, one per target,
// never to the article itself or to an article that is held from search. Paragraphs and lists only, never headings.
import type { Lang } from '../config/site';
import { href, serviceHref, articleHref, sectorHref } from '../i18n/paths';
import { ARTICLES, isOpen } from './articles';
const MAX = 5;
type Rule = [phrases: Record<Lang, string[]>, target: string];
const svc = (id: string) => `svc:${id}`, sec = (id: string) => `sec:${id}`, page = (k: string) => `page:${k}`;
// Longer and more specific phrases first: the order is the priority.
const RULES: Rule[] = [
  [{ en: ['Google Business Profile'], ar: ['ملف جوجل التجاري', 'الملف التجاري على جوجل', 'ملف نشاطك على جوجل', 'خرائط جوجل'] }, 'google-business-profile-guide'],
  [{ en: ['Performance Max'], ar: ['Performance Max'] }, 'performance-max-campaigns'],
  [{ en: ['abandoned carts', 'abandoned cart', 'abandoned-cart'], ar: ['السلة المتروكة', 'السلات المتروكة'] }, 'abandoned-cart-recovery'],
  [{ en: ['landing page', 'landing pages'], ar: ['صفحة الهبوط', 'صفحة هبوط', 'صفحات الهبوط', 'صفحات هبوط'] }, 'landing-page-that-converts'],
  [{ en: ['target audience'], ar: ['الجمهور المستهدف', 'جمهورك المستهدف'] }, 'how-to-define-your-target-audience'],
  [{ en: ['return on ad spend', 'ROAS'], ar: ['العائد على الإنفاق الإعلاني', 'ROAS'] }, 'what-is-roas'],
  [{ en: ['ad accounts and pixels', 'the pixel', 'Meta pixel', 'Snap Pixel', 'pixels', 'pixel'], ar: ['البكسل', 'بكسل'] }, 'how-to-set-up-meta-snapchat-tiktok-pixels'],
  [{ en: ['Google Analytics', 'GA4'], ar: ['Google Analytics', 'GA4', 'جوجل أناليتكس'] }, 'google-analytics-4-guide'],
  [{ en: ['WhatsApp Business'], ar: ['واتساب بزنس', 'واتساب للأعمال'] }, 'whatsapp-business-for-sales'],
  [{ en: ['click-to-WhatsApp', 'click-to-message ads'], ar: ['إعلانات واتساب', 'إعلانات المحادثة'] }, 'click-to-whatsapp-ads'],
  [{ en: ['keyword research'], ar: ['الكلمات المفتاحية', 'كلمات مفتاحية'] }, 'keyword-research'],
  [{ en: ['content plan', 'content calendar'], ar: ['خطة المحتوى', 'خطة محتوى', 'تقويم المحتوى', 'تقويم محتوى'] }, 'social-media-content-plan'],
  [{ en: ['ad copy'], ar: ['النص الإعلاني', 'نص الإعلان', 'النصوص الإعلانية'] }, 'how-to-write-ad-copy'],
  [{ en: ['UGC'], ar: ['محتوى المستخدمين', 'UGC'] }, 'what-is-ugc-content'],
  [{ en: ['email marketing'], ar: ['التسويق بالبريد', 'البريد الإلكتروني التسويقي'] }, 'email-marketing-guide'],
  [{ en: ['marketing budget', 'ad budget'], ar: ['ميزانية التسويق', 'الميزانية الإعلانية', 'ميزانية إعلانية'] }, 'how-to-set-a-marketing-budget'],
  [{ en: ['marketing brief', 'a brief', 'good brief'], ar: ['البريف', 'بريف'] }, 'how-to-write-a-marketing-brief'],
  [{ en: ['page speed', 'site speed', 'loading speed'], ar: ['سرعة الموقع', 'سرعة الصفحة', 'سرعة التحميل'] }, 'website-speed'],
  [{ en: ['Ramadan'], ar: ['رمضان'] }, 'ramadan-marketing-plan'],
  [{ en: ['National Day'], ar: ['اليوم الوطني'] }, 'saudi-national-day-marketing-plan'],
  [{ en: ['Founding Day'], ar: ['يوم التأسيس'] }, 'founding-day-marketing-plan'],
  [{ en: ['White Friday', 'Black Friday'], ar: ['الجمعة البيضاء', 'البلاك فرايداي'] }, 'white-friday-black-friday-plan'],
  [{ en: ['Snapchat ads'], ar: ['إعلانات سناب شات'] }, svc('snapchat-ads')],
  [{ en: ['TikTok ads'], ar: ['إعلانات تيك توك'] }, svc('tiktok-ads')],
  [{ en: ['Google Ads', 'search ads'], ar: ['إعلانات جوجل', 'إعلانات Google', 'إعلانات البحث'] }, svc('google-ads')],
  [{ en: ['Meta ads', 'Facebook and Instagram ads'], ar: ['إعلانات فيسبوك وإنستغرام', 'إعلانات ميتا', 'إعلانات Meta'] }, svc('meta-ads')],
  [{ en: ['LinkedIn'], ar: ['لينكدإن'] }, 'linkedin-ads-for-b2b'],
  [{ en: ['influencer campaigns', 'influencer campaign', 'influencers', 'creators'], ar: ['حملات المؤثرين', 'التسويق عبر المؤثرين', 'المؤثرين', 'صنّاع المحتوى'] }, page('influencers')],
  [{ en: ['brand identity', 'visual identity'], ar: ['الهوية البصرية', 'هوية بصرية', 'هوية العلامة'] }, svc('branding')],
  [{ en: ['product photography', 'product photos'], ar: ['تصوير المنتجات', 'صور المنتجات'] }, svc('media-production')],
  [{ en: ['search engine optimisation', 'SEO'], ar: ['تحسين محركات البحث', 'SEO'] }, svc('seo')],
  [{ en: ['conversion rate'], ar: ['معدل التحويل'] }, svc('website-development-cro')],
  [{ en: ['checkout'], ar: ['خطوات الدفع', 'صفحة الدفع', 'إتمام الشراء'] }, 'abandoned-cart-recovery'],
  [{ en: ['retargeting', 'remarketing'], ar: ['إعادة الاستهداف', 'إعادة استهداف'] }, svc('meta-ads')],
  [{ en: ['short videos', 'short video', 'vertical video', 'Reels'], ar: ['فيديوهات قصيرة', 'الفيديو القصير', 'فيديو قصير', 'الفيديو العمودي', 'الريلز', 'ريلز'] }, 'content-ideas-for-reels-and-tiktok'],
  [{ en: ['monthly report', 'weekly report', 'reports', 'report'], ar: ['التقرير الشهري', 'تقرير شهري', 'التقارير', 'تقرير', 'التقرير'] }, 'marketing-report-template'],
  [{ en: ['followers'], ar: ['المتابعين', 'متابعين'] }, 'grow-instagram-followers'],
  [{ en: ['tracking', 'UTM', 'analytics'], ar: ['القياس', 'التتبّع', 'UTM', 'أدوات التحليل'] }, svc('analytics-growth')],
  [{ en: ['restaurants', 'restaurant'], ar: ['المطاعم', 'المطعم', 'مطعم'] }, sec('restaurants')],
  [{ en: ['online stores', 'online store', 'e-commerce'], ar: ['المتاجر الإلكترونية', 'المتجر الإلكتروني', 'متجر إلكتروني', 'متجرك الإلكتروني', 'التجارة الإلكترونية'] }, page('ecommerce')],
  [{ en: ['performance marketing', 'paid ads', 'paid media'], ar: ['التسويق بالأداء', 'الإعلانات الممولة', 'إعلانات ممولة', 'الإعلانات المدفوعة'] }, svc('performance-marketing')],
  [{ en: ['marketing strategy', 'marketing plan'], ar: ['استراتيجية التسويق', 'الخطة التسويقية', 'خطة التسويق', 'خطة تسويق'] }, svc('digital-marketing-strategy')],
  [{ en: ['an agency', 'the agency'], ar: ['الوكالة', 'وكالة'] }, 'agency-vs-in-house-vs-freelancer'],
];
const open = new Set(ARTICLES.filter(isOpen).map((a) => a.slug));
const url = (lang: Lang, t: string) => { const [k, id] = t.split(':'); return id === undefined ? articleHref(lang, t) : k === 'svc' ? serviceHref(lang, id) : k === 'sec' ? sectorHref(lang, id) : href(lang, id as Parameters<typeof href>[1]); };
for (const [, t] of RULES) if (!t.includes(':') && !open.has(t)) throw new Error(`textLinks: ${t} is not an open article`);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rx = (p: string) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Arabic one-letter prefixes (and, with, for, so) stay outside the link.
const COMPILED = Object.fromEntries((['en', 'ar'] as const).map((l) => [l, RULES.map(([ph, t]) => ({ t, re: new RegExp(`(?<!مدير|مكتبة)(^|[\\s(«“"/])(${l === 'ar' ? '[وفبل]?' : ''})(${[...ph[l]].sort((a, b) => b.length - a.length).map(rx).join('|')})(?=$|[\\s.,;:!?)»”"/،؛؟’'])(?!\\s+(?:Ads )?(?:Manager|Library))`, l === 'en' ? 'i' : '') }))])) as Record<Lang, { t: string; re: RegExp }[]>;

/** Returns a function that turns one plain string of the article into safe HTML, keeping count across the whole article. */
export function linker(lang: Lang, slug: string) {
  const used = new Set<string>([slug]); let left = MAX;
  return (text: string): string => {
    if (!left) return esc(text);
    let best: { at: number; len: number; t: string } | null = null;
    for (const { t, re } of COMPILED[lang]) { if (used.has(t)) continue; const m = re.exec(text); if (m) { best = { at: m.index + m[1].length + m[2].length, len: m[3].length, t }; break; } }
    if (!best) return esc(text);
    used.add(best.t); left--;   // one link in each paragraph or list item keeps the text easy to read
    return `${esc(text.slice(0, best.at))}<a href="${url(lang, best.t)}">${esc(text.slice(best.at, best.at + best.len))}</a>${esc(text.slice(best.at + best.len))}`;
  };
}
