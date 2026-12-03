// Market pages (SEO + GEO, 2026-12-03): for searches such as «شركة تسويق إلكتروني في السعودية» and «… في مصر». The markets are
// in the team's track record: experience, not offices (no address, no "based in", no LocalBusiness schema). General market notes
// only, no statistics. Case figures come from data/cases.ts and appear only with their measurement note.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;
export interface Market {
  key: 'saudi' | 'egypt'; country: string;
  title: T; desc: T; h1: T; lead: T;
  notesTitle: T; notes: Record<Lang, { h: string; p: string }[]>;
  services: string[];
  faqs: Record<Lang, { q: string; a: string }[]>;
  keywords: Record<Lang, string[]>;
}
export const MARKETS: Market[] = [
  {
    key: 'saudi', country: 'Saudi Arabia',
    title: { en: 'Digital Marketing & Performance Agency for Brands in Saudi Arabia | SayTamm', ar: 'شركة تسويق إلكتروني وأداء للعلامات في السعودية | قول تم' },
    desc: { en: 'SayTamm plans and runs digital marketing for brands selling in Saudi Arabia: strategy, Arabic content, Snapchat, TikTok, Google and Meta ads, SEO and bilingual websites, measured against sales and leads.', ar: 'قول تم تخطط وتدير التسويق الرقمي للعلامات التي تبيع في السعودية: الاستراتيجية، والمحتوى العربي، وإعلانات سناب شات وتيك توك وجوجل وميتا، وتحسين محركات البحث، والمواقع بلغتين، وتقيسها بالمبيعات والعملاء.' },
    h1: { en: 'Digital marketing for brands in Saudi Arabia', ar: 'التسويق الرقمي للعلامات في السعودية' },
    lead: {
      en: 'SayTamm is a digital marketing and performance agency that works with brands selling in Saudi Arabia. One team plans the strategy, writes the Arabic and English content, runs Snapchat, TikTok, Google, Meta and LinkedIn campaigns, builds the website and measures everything against sales, qualified leads or revenue. Saudi Arabia is one of the five markets in the team’s track record, with campaigns planned around Ramadan, National Day and Founding Day.',
      ar: 'قول تم وكالة تسويق رقمي وأداء تعمل مع العلامات التي تبيع في السعودية. فريق واحد يخطط الاستراتيجية، ويكتب المحتوى بالعربية والإنجليزية، ويدير حملات سناب شات وتيك توك وجوجل وميتا ولينكدإن، ويبني الموقع، ويقيس كل ذلك بالمبيعات أو العملاء المؤهلين أو الإيراد. والسعودية أحد الأسواق الخمسة في سجل خبرة الفريق، بحملات تُخطط حول رمضان واليوم الوطني ويوم التأسيس.',
    },
    notesTitle: { en: 'What is different about marketing in Saudi Arabia', ar: 'ما الذي يميز التسويق في السعودية؟' },
    notes: {
      en: [
        { h: 'A calendar of its own', p: 'Ramadan and Eid, Saudi National Day, Founding Day and the major shopping seasons shape demand. Plans and content are prepared before each season, not during it.' },
        { h: 'Vertical video platforms matter', p: 'Snapchat and TikTok sit alongside Instagram, Google and YouTube in most consumer plans, so creative is produced vertically and natively for each platform.' },
        { h: 'Arabic first, and in the right voice', p: 'Many brands need Modern Standard Arabic for trust and Saudi dialect for social content. Each is written natively, never translated from English.' },
        { h: 'Creators are part of the media plan', p: 'Creator and influencer campaigns are common for openings, launches and relaunches; they work best with one clear message and a plan to measure what they move.' },
      ],
      ar: [
        { h: 'تقويم خاص بالسوق', p: 'رمضان والعيد، واليوم الوطني، ويوم التأسيس، ومواسم التسوق الكبرى تصنع الطلب. لذلك تُجهز الخطط والمحتوى قبل كل موسم لا خلاله.' },
        { h: 'منصات الفيديو العمودي مهمة', p: 'سناب شات وتيك توك حاضران مع إنستغرام وجوجل ويوتيوب في أغلب خطط المستهلكين، فيُنتج المحتوى الإعلاني بشكل عمودي وبلغة كل منصة.' },
        { h: 'العربية أولاً، وبالنبرة الصحيحة', p: 'كثير من العلامات تحتاج الفصحى للثقة واللهجة السعودية لمحتوى منصات التواصل. وكل منهما يُكتب أصلاً، ولا يُترجم من الإنجليزية.' },
        { h: 'صنّاع المحتوى جزء من الخطة الإعلانية', p: 'حملات المؤثرين وصنّاع المحتوى شائعة في الافتتاحات والإطلاقات وإعادة الإطلاق، وتنجح أكثر برسالة واحدة واضحة وخطة لقياس ما تحركه.' },
      ],
    },
    services: ['performance-marketing', 'social-media-marketing', 'influencer-marketing', 'content-marketing', 'seo', 'website-development-cro', 'branding', 'digital-marketing-strategy'],
    faqs: {
      en: [
        { q: 'Does SayTamm work with brands in Riyadh, Jeddah and the rest of Saudi Arabia?', a: 'Yes. SayTamm works with brands selling across Saudi Arabia. The work is planned for the market and its audiences rather than for one city, and campaigns can target the cities that matter to each brand.' },
        { q: 'Do you have an office in Saudi Arabia?', a: 'Saudi Arabia is a market in the team’s track record, not an office claim. The team works with Saudi brands in Arabic and English, and meetings are arranged around each project.' },
        { q: 'Which ad platforms do you use for Saudi campaigns?', a: 'Snapchat, TikTok, Instagram and Facebook (Meta), Google Search, Shopping and YouTube, and LinkedIn for B2B, chosen by objective and audience rather than by habit.' },
        { q: 'Do you plan National Day and Founding Day campaigns?', a: 'Yes. Seasonal planning for Ramadan, Saudi National Day and Founding Day is part of the strategy and content services.' },
      ],
      ar: [
        { q: 'هل تعمل قول تم مع العلامات في الرياض وجدة وبقية مدن السعودية؟', a: 'نعم. تعمل قول تم مع العلامات التي تبيع في أنحاء السعودية. يُخطط العمل للسوق وجماهيره لا لمدينة واحدة، ويمكن أن تستهدف الحملات المدن التي تهم كل علامة.' },
        { q: 'هل لديكم مكتب في السعودية؟', a: 'السعودية سوق في سجل خبرة الفريق، وليست ادعاءً بوجود مكتب. يعمل الفريق مع العلامات السعودية بالعربية والإنجليزية، وتُرتب الاجتماعات حسب كل مشروع.' },
        { q: 'ما المنصات الإعلانية التي تستخدمونها للحملات في السعودية؟', a: 'سناب شات وتيك توك وإنستغرام وفيسبوك (ميتا)، وبحث جوجل والتسوق ويوتيوب، ولينكدإن لقطاع الأعمال، وتُختار حسب الهدف والجمهور لا العادة.' },
        { q: 'هل تخططون لحملات اليوم الوطني ويوم التأسيس؟', a: 'نعم. التخطيط الموسمي لرمضان واليوم الوطني السعودي ويوم التأسيس جزء من خدمات الاستراتيجية والمحتوى.' },
      ],
    },
    keywords: { en: ['digital marketing agency Saudi Arabia', 'marketing agency Riyadh', 'performance marketing agency KSA', 'Snapchat ads agency Saudi'], ar: ['شركة تسويق الكتروني في السعودية', 'شركة تسويق في الرياض', 'شركة تسويق في جدة', 'وكالة تسويق رقمي السعودية', 'شركة اعلانات سناب شات'] },
  },
  {
    key: 'egypt', country: 'Egypt',
    title: { en: 'Digital Marketing & Performance Agency for Brands in Egypt | SayTamm', ar: 'شركة تسويق إلكتروني وأداء للعلامات في مصر | قول تم' },
    desc: { en: 'SayTamm plans and runs digital marketing for brands selling in Egypt: strategy, Egyptian Arabic content, Meta, TikTok and Google ads, SEO and fast websites, measured against sales and leads.', ar: 'قول تم تخطط وتدير التسويق الرقمي للعلامات التي تبيع في مصر: الاستراتيجية، والمحتوى بالعربية واللهجة المصرية، وإعلانات ميتا وتيك توك وجوجل، وتحسين محركات البحث، والمواقع السريعة، وتقيسها بالمبيعات والعملاء.' },
    h1: { en: 'Digital marketing for brands in Egypt', ar: 'التسويق الرقمي للعلامات في مصر' },
    lead: {
      en: 'SayTamm is a digital marketing and performance agency that works with brands selling in Egypt. One team plans the strategy, writes content in Arabic, Egyptian dialect and English, runs Meta, TikTok and Google campaigns, builds fast websites and landing pages, and measures everything against sales, qualified leads or revenue. Egypt is one of the five markets in the team’s track record, including e-commerce campaigns in fashion, beauty and electronics.',
      ar: 'قول تم وكالة تسويق رقمي وأداء تعمل مع العلامات التي تبيع في مصر. فريق واحد يخطط الاستراتيجية، ويكتب المحتوى بالعربية واللهجة المصرية والإنجليزية، ويدير حملات ميتا وتيك توك وجوجل، ويبني المواقع وصفحات الهبوط السريعة، ويقيس كل ذلك بالمبيعات أو العملاء المؤهلين أو الإيراد. ومصر أحد الأسواق الخمسة في سجل خبرة الفريق، ومنها حملات تجارة إلكترونية في الأزياء والتجميل والإلكترونيات.',
    },
    notesTitle: { en: 'What is different about marketing in Egypt', ar: 'ما الذي يميز التسويق في مصر؟' },
    notes: {
      en: [
        { h: 'Price and value move decisions', p: 'Offers, bundles and clear value are central to most consumer campaigns, so the offer is part of the plan, not only the creative.' },
        { h: 'Facebook, Instagram and TikTok carry most consumer campaigns', p: 'Meta platforms and TikTok are at the centre of most consumer plans, with Google Search for people already looking.' },
        { h: 'Egyptian dialect, written natively', p: 'Social and ad content usually works best in Egyptian Arabic, written by people who speak it, while websites often need clear Modern Standard Arabic and English.' },
        { h: 'Fast replies close sales', p: 'Many enquiries arrive through messages and WhatsApp. The time it takes to reply is part of the conversion rate, so the reply flow is planned with the campaign.' },
      ],
      ar: [
        { h: 'السعر والقيمة يحركان القرار', p: 'العروض والباقات والقيمة الواضحة في قلب أغلب حملات المستهلكين، لذلك يكون العرض جزءاً من الخطة لا من التصميم فقط.' },
        { h: 'فيسبوك وإنستغرام وتيك توك تحمل أغلب الحملات', p: 'منصات ميتا وتيك توك في قلب أغلب خطط المستهلكين، مع بحث جوجل لمن يبحث بالفعل.' },
        { h: 'اللهجة المصرية مكتوبة أصلاً', p: 'محتوى منصات التواصل والإعلانات ينجح غالباً بالعامية المصرية، بقلم من يتحدثها، بينما تحتاج المواقع غالباً فصحى واضحة وإنجليزية.' },
        { h: 'سرعة الرد تُغلق البيع', p: 'كثير من الطلبات يصل عبر الرسائل وواتساب. ووقت الرد جزء من معدل التحويل، لذلك يُخطط مسار الرد مع الحملة.' },
      ],
    },
    services: ['performance-marketing', 'social-media-marketing', 'content-marketing', 'media-production', 'website-development-cro', 'seo', 'branding', 'analytics-growth'],
    faqs: {
      en: [
        { q: 'Does SayTamm work with brands in Cairo, Alexandria and the rest of Egypt?', a: 'Yes. SayTamm works with brands selling across Egypt, and campaigns can target the governorates and cities that matter to each brand.' },
        { q: 'Do you work with Egyptian e-commerce brands?', a: 'Yes. The team’s case studies include e-commerce campaigns in Egypt for fashion and beauty and for electronics, each published with how its figures were measured.' },
        { q: 'Do you write in Egyptian Arabic?', a: 'Yes, where it suits the brand and the audience. Content is written natively in Egyptian dialect, Modern Standard Arabic or English, chosen per channel.' },
        { q: 'Can one team handle Egypt and Saudi Arabia together?', a: 'Yes. Brands selling in both markets get one plan with a separate approach for each: language, platforms, seasons and offers.' },
      ],
      ar: [
        { q: 'هل تعمل قول تم مع العلامات في القاهرة والإسكندرية وبقية مصر؟', a: 'نعم. تعمل قول تم مع العلامات التي تبيع في أنحاء مصر، ويمكن أن تستهدف الحملات المحافظات والمدن التي تهم كل علامة.' },
        { q: 'هل تعملون مع متاجر إلكترونية مصرية؟', a: 'نعم. دراسات حالة الفريق تشمل حملات تجارة إلكترونية في مصر للأزياء والتجميل وللإلكترونيات، وكل منها منشور مع طريقة قياس أرقامه.' },
        { q: 'هل تكتبون باللهجة المصرية؟', a: 'نعم حين تناسب العلامة والجمهور. يُكتب المحتوى أصلاً بالعامية المصرية أو الفصحى أو الإنجليزية، ويُختار لكل قناة.' },
        { q: 'هل يمكن لفريق واحد أن يدير مصر والسعودية معاً؟', a: 'نعم. العلامات التي تبيع في السوقين تحصل على خطة واحدة بنهج منفصل لكل سوق: اللغة والمنصات والمواسم والعروض.' },
      ],
    },
    keywords: { en: ['digital marketing agency Egypt', 'marketing agency Cairo', 'performance marketing Egypt', 'Facebook ads agency Egypt'], ar: ['شركة تسويق الكتروني في مصر', 'شركة تسويق في القاهرة', 'افضل شركة تسويق الكتروني في مصر', 'شركة اعلانات فيسبوك في مصر'] },
  },
];
export const market = (key: 'saudi' | 'egypt') => MARKETS.find((m) => m.key === key)!;
