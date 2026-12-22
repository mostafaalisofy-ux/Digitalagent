// Tamm Sprint (owner audit 2026-12-22): the entry offer. A 30-day sprint for online stores with no long-term contract:
// week 1 a tracking audit and the store's real cost per order; then senior media buyers run the ads, with 8 Arabic ad
// creatives and a weekly sales report; on day 30 the client decides whether to continue on a monthly plan.
// No price is shown until the founders approve one (PRICE stays null). No results are promised: the copy describes the work.
// Arabic is written natively (MSA); the hero CTA is the owner's own wording.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;

export const PRICE: T | null = null;   // founders' approval needed before anything is shown

/** The brief form's discipline chip the Sprint CTA preselects (contact page ?service=). */
export const SPRINT_SERVICE = 'media';

export const SPRINT = {
  cta: { en: 'Start a 30-day Sprint', ar: 'ابدأ Sprint لمدة 30 يوم' } as T,
  nav: { en: 'Tamm Sprint', ar: 'Tamm Sprint' } as T,
  meta: {
    title: { en: 'Tamm Sprint: a 30-day ads sprint for online stores | SayTamm', ar: 'Tamm Sprint: ‏30 يوماً من الإعلانات لمتجرك الإلكتروني | قول تم' } as T,
    desc: {
      en: 'A 30-day sprint for online stores with no long-term contract: a tracking audit and your real cost per order in week one, then senior media buyers, 8 Arabic ad creatives and a weekly sales report.',
      ar: 'برنامج لمدة 30 يوماً للمتاجر الإلكترونية بلا عقد طويل: مراجعة للتتبّع وحساب التكلفة الحقيقية للطلب في الأسبوع الأول، ثم ميديا باير متمرّسون و8 إعلانات بالعربية وتقرير مبيعات أسبوعي.',
    } as T,
  },
  hero: {
    eyebrow: { en: 'Tamm Sprint · for online stores', ar: 'Tamm Sprint · للمتاجر الإلكترونية' } as T,
    title: { en: ['30 days.', 'No long contract.'], ar: ['30 يوماً.', 'بلا عقد طويل.'] } as Record<Lang, string[]>,
    intro: {
      en: 'Start with one month, not a year. In week one we audit your tracking and work out your store’s real cost per order. Then senior media buyers run your ads, with 8 Arabic ad creatives and a sales report every week. On day 30, you decide whether to continue on a monthly plan.',
      ar: 'ابدأ بشهر واحد لا بسنة. في الأسبوع الأول نراجع التتبّع ونحسب التكلفة الحقيقية للطلب في متجرك. بعدها يدير ميديا باير متمرّسون إعلاناتك، مع 8 إعلانات بالعربية وتقرير مبيعات كل أسبوع. وفي اليوم الثلاثين تقرر أنت: تكمل معنا على باقة شهرية أو تتوقف.',
    } as T,
  },
  /** Week by week (rendered by the Journey component, one picture each from the existing hands-only stock). */
  steps: {
    eyebrow: { en: 'What you get in 30 days', ar: 'ماذا تحصل عليه في 30 يوماً' } as T,
    title: { en: 'One month, week by week.', ar: 'شهر واحد، أسبوعاً بأسبوع.' } as T,
    homeTitle: { en: 'Start with 30 days, not a year.', ar: 'ابدأ بـ 30 يوماً، لا بسنة.' } as T,
    items: [
      { img: 'stk_prep', title: { en: 'Week 1: the real cost per order', ar: 'الأسبوع 1: التكلفة الحقيقية للطلب' },
        text: { en: 'We audit your tracking and work out what each order really costs you, so every decision after it starts from a true number.', ar: 'نراجع التتبّع ونحسب ما يكلّفك كل طلب فعلاً، لتبدأ كل القرارات التالية من رقم صحيح.' } },
      { img: 'stk_media', title: { en: 'Weeks 2–4: senior media buyers', ar: 'الأسابيع من 2 إلى 4: ميديا باير متمرّسون' },
        text: { en: 'Senior media buyers run your ads and move the budget toward what sells.', ar: 'يدير ميديا باير متمرّسون إعلاناتك، وينقلون الميزانية نحو ما يبيع.' } },
      { img: 'stk_content', title: { en: '8 Arabic ad creatives', ar: '8 إعلانات بالعربية' },
        text: { en: 'Eight ad creatives written and designed in Arabic for your buyers, made to be tested.', ar: 'ثمانية إعلانات تُكتب وتُصمَّم بالعربية لعملائك، وتُبنى لتُختبر.' } },
      { img: 'stk_reporting', title: { en: 'Every week: a sales report. Day 30: your call', ar: 'كل أسبوع تقرير مبيعات، وفي اليوم 30 القرار لك' },
        text: { en: 'A weekly report on what sold and what it cost. On day 30 you decide whether to continue on a monthly plan.', ar: 'تقرير أسبوعي بما بِيع وبكم كلّف. وفي اليوم الثلاثين تقرر هل تكمل على باقة شهرية.' } },
    ] as { img: string; title: T; text: T }[],
  },
  fit: {
    eyebrow: { en: 'Who it is for', ar: 'لمن هذا البرنامج' } as T,
    title: { en: 'Made for online stores that want proof before a long commitment.', ar: 'مصمَّم للمتاجر الإلكترونية التي تريد أن ترى العمل قبل أي التزام طويل.' } as T,
    yes: {
      en: ['You sell online through your own store', 'You run ads, or are ready to, on Meta, Google, Snapchat or TikTok', 'You want to know your real cost per order', 'You would rather test us for 30 days than sign for a year'],
      ar: ['تبيع عبر متجرك الإلكتروني الخاص', 'تعلن، أو مستعد للإعلان، على Meta أو Google أو Snapchat أو TikTok', 'تريد أن تعرف التكلفة الحقيقية للطلب', 'تفضّل أن تجرّبنا 30 يوماً على أن توقّع لسنة'],
    } as Record<Lang, string[]>,
  },
  faq: {
    title: { en: 'Questions before you start', ar: 'أسئلة قبل أن تبدأ' } as T,
    items: {
      en: [
        { q: 'Is there a long-term contract?', a: 'No. The Sprint runs for 30 days. On day 30 you decide whether to continue on a monthly plan, or stop there.' },
        { q: 'What do you need from us?', a: 'Access to your store and ad accounts, so we can audit the tracking and run the ads; your products and offers; and someone on your side who can approve the creatives quickly.' },
        { q: 'What happens on day 30?', a: 'We go through the last weekly sales report together, and you decide whether to continue on a monthly plan. If you stop, your ad accounts stay in your name.' },
      ],
      ar: [
        { q: 'هل يوجد عقد طويل؟', a: 'لا. مدة البرنامج 30 يوماً، وفي اليوم الثلاثين تقرر هل تكمل معنا على باقة شهرية أو تتوقف عند هذا الحد.' },
        { q: 'ماذا تحتاجون منّا؟', a: 'صلاحية الوصول إلى متجرك وحساباتك الإعلانية لنراجع التتبّع وندير الإعلانات، ومنتجاتك وعروضك، وشخصاً من طرفك يعتمد الإعلانات بسرعة.' },
        { q: 'ماذا يحدث في اليوم الثلاثين؟', a: 'نراجع معك آخر تقرير مبيعات أسبوعي، وتقرر أنت هل تكمل على باقة شهرية. وإذا توقفت، تبقى حساباتك الإعلانية باسمك.' },
      ],
    } as Record<Lang, { q: string; a: string }[]>,
  },
  close: { en: 'Ready for the first 30 days?', ar: 'جاهز لأول 30 يوماً؟' } as T,
};
