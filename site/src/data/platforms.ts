// Ad platform pages (SEO, owner's go-ahead 2026-12-21): /[lang]/services/[id]/, under performance marketing. One page per platform, each
// written around how that platform actually works, so no two pages say the same thing. Copy rules as in serviceSeo.ts: no prices of
// ours, no guarantees, no partner or certification claims, no offices. Platform facts (minimum budgets, formats, controls) come only
// from the official pages listed in `sources`, with the date they were read; recheck them when the page is updated.
import type { Lang } from '../config/site';
import type { Faq } from './serviceSeo';
type T = Record<Lang, string>;
type L<X> = Record<Lang, X[]>;
export interface Block { h: string; p: string }
export interface Platform {
  id: string;
  name: T;            // short name: breadcrumb, links
  title: T; desc: T; h1: T; lead: T;
  types: L<Block>;    // campaign types we work with and what each is for
  fit: L<string>; wait: L<string>;   // when the platform is the right start, and when it is not yet
  steps: L<Block>;    // how we run this platform
  need: L<string>;    // what has to be ready before launch
  watch: L<Block>;    // the numbers that decide
  faqs: L<Faq>;
  cases: string[]; guides: string[];
  sources: { label: T; url: string }[];
}
export const SOURCES_READ = '2026-12-21';

export const PLATFORMS: Platform[] = [
  {
    id: 'google-ads',
    name: { en: 'Google Ads', ar: 'إعلانات جوجل' },
    title: { en: 'Google Ads Agency: Arabic & English Campaigns | SayTamm', ar: 'شركة إعلانات جوجل: إدارة حملات جوجل أدز | قول تم' },
    desc: { en: 'Google Ads management for brands in Saudi Arabia and Egypt: Search, Shopping, Performance Max and YouTube, built on Arabic and English search terms.', ar: 'إدارة حملات جوجل أدز للعلامات في السعودية ومصر: البحث والتسوق وPerformance Max ويوتيوب، مبنية على كلمات البحث العربية والإنجليزية التي تدل على الشراء.' },
    h1: { en: 'Google Ads management', ar: 'إدارة إعلانات جوجل' },
    lead: {
      en: 'Google Ads reaches people at the moment they type what they need. SayTamm builds and runs Google campaigns in Arabic and English: we choose the searches worth paying for, exclude the ones that waste budget, match every ad to a page that answers it, and judge the account by enquiries and sales rather than clicks.',
      ar: 'إعلانات جوجل تصل إلى الشخص لحظة كتابته ما يحتاجه. في قول تم نبني حملات جوجل وندير تفاصيلها بالعربية والإنجليزية: نختار عمليات البحث التي تستحق الدفع، ونستبعد ما يهدر الميزانية، ونربط كل إعلان بصفحة تجيب عنه، ونحكم على الحساب بالطلبات والمبيعات لا بالنقرات.',
    },
    types: {
      en: [
        { h: 'Search', p: 'Text ads on Google’s results page. The usual starting point for services, clinics, real estate and B2B, because the person has already said what they want.' },
        { h: 'Shopping', p: 'Product image, price and store name in the results. It needs a Google Merchant Center account and a clean product feed, so we review the feed before the campaign.' },
        { h: 'Performance Max', p: 'One campaign across all of Google’s channels, steered by automation. We use it when conversion tracking is reliable, and we limit it with negative keywords and brand exclusions so it does not take credit for people already searching for your name.' },
        { h: 'YouTube and Demand Gen', p: 'Video and image ads on YouTube, Shorts, Discover and Gmail, for creating demand before the search happens. Google is also moving its Display Network campaigns into Demand Gen.' },
      ],
      ar: [
        { h: 'حملات البحث', p: 'إعلانات نصية في صفحة نتائج جوجل. وهي البداية المعتادة للخدمات والعيادات والعقارات وقطاع الأعمال، لأن الشخص قال بنفسه ما يريد.' },
        { h: 'حملات التسوق', p: 'صورة المنتج وسعره واسم المتجر داخل النتائج. تحتاج حساب Google Merchant Center وملف منتجات سليماً، لذلك نراجع الملف قبل الحملة.' },
        { h: 'حملات Performance Max', p: 'حملة واحدة تظهر على كل قنوات جوجل ويقودها النظام الآلي. نستخدمها حين يكون تتبع التحويلات موثوقاً، ونضبطها بالكلمات السلبية واستبعاد اسم العلامة حتى لا تنسب لنفسها من كان يبحث عن اسمك أصلاً.' },
        { h: 'يوتيوب وحملات Demand Gen', p: 'إعلانات فيديو وصور على يوتيوب وShorts وDiscover وGmail، تصنع الطلب قبل أن يبدأ البحث. وتنقل جوجل حملات الشبكة الإعلانية تدريجياً إلى هذا النوع.' },
      ],
    },
    fit: {
      en: ['People already search for your service or product by name or by need', 'One customer is worth enough to justify paying for the click', 'You need enquiries now, while SEO is still building'],
      ar: ['الناس تبحث فعلاً عن خدمتك أو منتجك بالاسم أو بالحاجة', 'قيمة العميل الواحد تبرر ثمن النقرة', 'تحتاج طلبات الآن بينما يأخذ تحسين محركات البحث وقته'],
    },
    wait: {
      en: ['The product is new and nobody searches for it yet: start by creating demand on Snapchat, TikTok or Meta', 'The website is slow, or has no clear way to order or enquire', 'Calls and messages go unanswered, because a paid enquiry cools quickly'],
      ar: ['المنتج جديد ولا يبحث عنه أحد بعد: ابدأ بصناعة الطلب على سناب شات أو تيك توك أو ميتا', 'الموقع بطيء أو لا يوضح طريقة الطلب أو التواصل', 'المكالمات والرسائل لا يرد عليها أحد، والطلب المدفوع يبرد بسرعة'],
    },
    steps: {
      en: [
        { h: 'Map the searches', p: 'We collect the Arabic and English terms buyers use, including spelling variants such as «اعلانات» and «إعلانات», and separate buying intent from people looking for jobs, courses or free information.' },
        { h: 'Separate the campaigns', p: 'Your brand name, your services and your competitors’ comparisons each get their own budget. Mixed together, cheap brand clicks hide what new customers really cost.' },
        { h: 'Write ad and page together', p: 'The words in the search appear in the ad and at the top of the page. Arabic searches land on Arabic pages, not on a translated menu.' },
        { h: 'Read the search terms', p: 'Each review starts with what people actually typed before clicking. Irrelevant terms are excluded, and strong ones get their own ad and page.' },
      ],
      ar: [
        { h: 'نرسم خريطة البحث', p: 'نجمع الكلمات العربية والإنجليزية التي يكتبها المشتري، ومنها اختلافات الكتابة مثل «اعلانات» و«إعلانات»، ونفصل نية الشراء عمّن يبحث عن وظيفة أو دورة أو معلومة مجانية.' },
        { h: 'نفصل الحملات', p: 'اسم علامتك وخدماتك ومقارنات المنافسين لكل منها ميزانية مستقلة. حين تختلط، تخفي نقرات اسمك الرخيصة التكلفة الحقيقية للعميل الجديد.' },
        { h: 'نكتب الإعلان والصفحة معاً', p: 'الكلمة التي كتبها الباحث تظهر في الإعلان وفي أول الصفحة. ومن يبحث بالعربية يصل إلى صفحة عربية كاملة، لا إلى قائمة مترجمة.' },
        { h: 'نقرأ ما كتبه الناس', p: 'تبدأ كل مراجعة من العبارات التي كتبها الناس فعلاً قبل النقر. نستبعد البعيد عن نشاطك، ونعطي العبارات القوية إعلاناً وصفحة خاصة بها.' },
      ],
    },
    need: {
      en: ['A Google Ads account in your company’s name', 'Conversion tracking tested on a real order, form or call', 'A landing page per main service, in the language of the search', 'For stores: a Merchant Center account with correct prices and stock'],
      ar: ['حساب إعلانات جوجل باسم شركتك', 'تتبع تحويلات مُختبر على طلب أو نموذج أو مكالمة حقيقية', 'صفحة هبوط لكل خدمة رئيسية بلغة البحث نفسها', 'للمتاجر: حساب Merchant Center بأسعار ومخزون صحيحين'],
    },
    watch: {
      en: [
        { h: 'Cost per qualified enquiry', p: 'Not every form is a customer. We ask your sales team which enquiries were serious and move budget toward the searches that brought them.' },
        { h: 'Brand and non-brand results', p: 'Reported separately, so growth from new customers is visible.' },
        { h: 'Share of wasted searches', p: 'How much of the budget went to terms that could never buy. It should fall review after review.' },
      ],
      ar: [
        { h: 'تكلفة الطلب المؤهل', p: 'ليس كل نموذج عميلاً. نسأل فريق مبيعاتك أي الطلبات كان جاداً، ونحرك الميزانية نحو عمليات البحث التي جلبتها.' },
        { h: 'نتائج اسم العلامة وما عداه', p: 'نعرضهما منفصلين، ليظهر النمو القادم من عملاء جدد.' },
        { h: 'حصة البحث المهدر', p: 'كم ذهب من الميزانية إلى عبارات لا يمكن أن تشتري. ويجب أن يقل هذا الرقم مراجعة بعد أخرى.' },
      ],
    },
    faqs: {
      en: [
        { q: 'How much budget do Google Ads need?', a: 'Work backwards: the cost of a click for your searches, multiplied by the clicks needed to get one enquiry, multiplied by enough enquiries to judge. Google’s Keyword Planner gives click estimates for your market before you spend. We put this calculation in the plan, so the budget is a reasoned number.' },
        { q: 'Google Ads or SEO: which first?', a: 'Ads bring visits as soon as the campaign is approved and stop when the budget stops. SEO takes months and keeps working. If you need enquiries now, start with ads on a few high-intent searches and use what you learn about converting terms to guide SEO.' },
        { q: 'Should I advertise on my own brand name?', a: 'Sometimes: when competitors bid on your name, or when your site does not appear first for it. In either case it should sit in its own campaign with its own report, so it does not flatter the results.' },
        { q: 'Is Performance Max enough on its own?', a: 'Rarely at the start. It learns from your conversion data, so a new account has little to teach it. We usually begin with Search to learn which terms convert, then add Performance Max once tracking is proven.' },
        { q: 'Why do I get clicks but no enquiries?', a: 'Common causes are searches that are too broad, a page that does not match the ad, a slow mobile page, or tracking that misses calls and WhatsApp. We check them in that order before changing the budget.' },
      ],
      ar: [
        { q: 'كم تحتاج إعلانات جوجل من ميزانية؟', a: 'احسبها من النهاية: سعر النقرة في كلماتك، مضروباً في عدد النقرات التي تجلب طلباً واحداً، مضروباً في عدد طلبات يكفي للحكم. وتعطيك أداة مخطط الكلمات من جوجل تقديراً لسعر النقرة في سوقك قبل أن تنفق. نضع هذا الحساب داخل الخطة، فتكون الميزانية رقماً له سبب.' },
        { q: 'إعلانات جوجل أم السيو: بأيهما أبدأ؟', a: 'الإعلانات تجلب زيارات بمجرد الموافقة على الحملة وتتوقف بتوقف الميزانية، والسيو يحتاج شهوراً ثم يستمر أثره. إن كنت تحتاج طلبات الآن فابدأ بإعلانات على عدد قليل من عمليات البحث القوية، ثم استخدم الكلمات التي حققت طلبات لتوجيه السيو.' },
        { q: 'هل أعلن على اسم علامتي؟', a: 'أحياناً: حين يعلن المنافسون على اسمك، أو حين لا يظهر موقعك أولاً عند البحث عنه. وفي الحالتين يكون في حملة مستقلة بتقرير مستقل، حتى لا يجمّل النتائج.' },
        { q: 'هل تكفي حملة Performance Max وحدها؟', a: 'نادراً في البداية. هذه الحملة تتعلم من بيانات التحويل عندك، والحساب الجديد لا يملك ما يعلّمها. نبدأ غالباً بحملات البحث لنعرف أي الكلمات تحقق طلبات، ثم نضيفها بعد التأكد من التتبع.' },
        { q: 'لماذا تأتيني نقرات ولا تأتيني طلبات؟', a: 'الأسباب الشائعة: كلمات واسعة أكثر من اللازم، أو صفحة لا تطابق الإعلان، أو صفحة بطيئة على الجوال، أو تتبع لا يسجل المكالمات وواتساب. نراجعها بهذا الترتيب قبل تغيير الميزانية.' },
      ],
    },
    cases: ['ks-furniture'],
    guides: ['google-ads-for-beginners', 'performance-max-campaigns', 'google-analytics-4-guide', 'keyword-research'],
    sources: [
      { label: { en: 'Google Ads Help: choose the right campaign type', ar: 'مساعدة إعلانات جوجل: اختيار نوع الحملة' }, url: 'https://support.google.com/google-ads/answer/2567043' },
      { label: { en: 'Google Ads Help: Performance Max questions', ar: 'مساعدة إعلانات جوجل: أسئلة عن Performance Max' }, url: 'https://support.google.com/google-ads/answer/14587068' },
      { label: { en: 'Google Ads Help: Demand Gen campaigns', ar: 'مساعدة إعلانات جوجل: حملات Demand Gen' }, url: 'https://support.google.com/google-ads/answer/13695777' },
    ],
  },
  {
    id: 'snapchat-ads',
    name: { en: 'Snapchat Ads', ar: 'إعلانات سناب شات' },
    title: { en: 'Snapchat Ads Agency: Campaigns & Vertical Video | SayTamm', ar: 'شركة إعلانات سناب شات: إدارة حملات سناب | قول تم' },
    desc: { en: 'Snapchat ads management for stores and brands: Snap Pixel set-up with Salla and Zid, short vertical video in local dialect, and budgets judged by orders.', ar: 'إدارة إعلانات سناب شات للمتاجر والعلامات: ربط بكسل سناب مع سلة وزد، وفيديو عمودي قصير بلهجة جمهورك، وميزانية نحكم عليها بعدد الطلبات لا بالمشاهدات.' },
    h1: { en: 'Snapchat ads management', ar: 'إدارة إعلانات سناب شات' },
    lead: {
      en: 'A Snapchat ad fills the whole screen and can be skipped with one tap, so the first seconds decide everything. SayTamm plans the campaign, writes and produces short vertical videos in the audience’s dialect, connects the Snap Pixel to your store, and moves budget toward the ads that bring orders.',
      ar: 'إعلان سناب شات يملأ الشاشة كلها ويمكن تخطيه بلمسة، لذلك تحسم الثواني الأولى كل شيء. في قول تم نخطط الحملة، ونكتب وننتج فيديوهات عمودية قصيرة بلهجة الجمهور، ونربط بكسل سناب بمتجرك، ونحرك الميزانية نحو الإعلانات التي تجلب طلبات.',
    },
    types: {
      en: [
        { h: 'Online sales', p: 'For stores with a working pixel. Snapchat looks for people likely to buy, not only to swipe up.' },
        { h: 'Lead generation', p: 'Collects contact details from prospective customers. Suits clinics, real estate and courses, as long as someone calls back quickly.' },
        { h: 'Dynamic Product Ads', p: 'Turns your product catalogue into ads. Useful for stores with many items, and for reminding visitors of what they viewed.' },
        { h: 'Awareness', p: 'For a launch, an opening or a season such as Ramadan or National Day, planned with a sales campaign behind it so the attention goes somewhere.' },
      ],
      ar: [
        { h: 'المبيعات عبر الموقع', p: 'للمتاجر التي يعمل البكسل فيها بشكل صحيح. يبحث سناب شات هنا عمّن يُرجّح أن يشتري، لا عمّن يسحب الشاشة فقط.' },
        { h: 'جمع بيانات العملاء', p: 'تجمع بيانات التواصل من المهتمين. تناسب العيادات والعقارات والدورات، بشرط أن يتصل بهم أحد بسرعة.' },
        { h: 'إعلانات المنتجات الديناميكية', p: 'تحوّل قائمة منتجاتك إلى إعلانات. مفيدة للمتاجر ذات المنتجات الكثيرة، ولتذكير الزائر بما شاهده.' },
        { h: 'الوعي بالعلامة', p: 'لإطلاق أو افتتاح أو موسم مثل رمضان واليوم الوطني، ونخطط معها حملة مبيعات حتى يجد الانتباه مكاناً يذهب إليه.' },
      ],
    },
    fit: {
      en: ['You sell to consumers in Saudi Arabia or the Gulf', 'The product explains itself in a few seconds of video', 'You can supply new videos regularly, not one advert for the season'],
      ar: ['تبيع للأفراد في السعودية أو الخليج', 'منتجك يشرح نفسه في ثوانٍ من الفيديو', 'تستطيع توفير فيديوهات جديدة باستمرار، لا إعلاناً واحداً للموسم'],
    },
    wait: {
      en: ['Your buyer is a company or a narrow specialism: Google and LinkedIn usually come first', 'The only material available is horizontal TV footage or a static poster', 'The store does not record purchases correctly yet'],
      ar: ['عميلك شركة أو تخصص ضيق: جوجل ولينكدإن يأتيان أولاً في الغالب', 'المتاح فقط فيديو تلفزيوني أفقي أو تصميم ثابت', 'المتجر لا يسجل المشتريات بشكل صحيح بعد'],
    },
    steps: {
      en: [
        { h: 'Connect the store', p: 'Snapchat offers an extension for Salla and an app for Zid that set up the Snap Pixel and the Conversions API. We connect them, then place a test order to confirm that the purchase and its value arrive.' },
        { h: 'Write for the first two seconds', p: 'Product or offer first, logo second. Each idea is shot with several openings, because the opening is what changes the result most.' },
        { h: 'Launch with a real goal', p: 'If the pixel is already recording events, the campaign optimises for purchases. If it is not, we start with an earlier step and switch once there is data.' },
        { h: 'Replace before it tires', p: 'When the same people keep seeing an ad, cost rises. We watch for that and have the next videos ready before it happens.' },
      ],
      ar: [
        { h: 'نربط المتجر', p: 'توفر سناب شات إضافة لسلة وتطبيقاً لزد لإعداد بكسل سناب وواجهة التحويلات. نربطهما، ثم ننفذ طلباً تجريبياً لنتأكد أن عملية الشراء وقيمتها تصلان.' },
        { h: 'نكتب لأول ثانيتين', p: 'المنتج أو العرض أولاً ثم الشعار. ونصور كل فكرة بأكثر من بداية، لأن البداية أكثر ما يغيّر النتيجة.' },
        { h: 'نطلق على هدف حقيقي', p: 'إن كان البكسل يسجل الأحداث، تستهدف الحملة المشتريات مباشرة. وإن لم يكن، نبدأ بخطوة أسبق ثم ننتقل إلى المشتريات حين تتوفر البيانات.' },
        { h: 'نجدد قبل الملل', p: 'حين يتكرر الإعلان على الأشخاص أنفسهم ترتفع التكلفة. نراقب ذلك ونجهز الفيديوهات التالية قبل أن يحدث.' },
      ],
    },
    need: {
      en: ['A Snapchat business account in your company’s name', 'Snap Pixel and Conversions API connected and tested', 'At least three vertical videos with different openings', 'A mobile page that opens fast, with the same offer as the ad'],
      ar: ['حساب أعمال على سناب شات باسم شركتك', 'بكسل سناب وواجهة التحويلات مربوطان ومُختبران', 'ثلاثة فيديوهات عمودية على الأقل ببدايات مختلفة', 'صفحة سريعة على الجوال فيها عرض الإعلان نفسه'],
    },
    watch: {
      en: [
        { h: 'Cost per order in your store', p: 'We compare what Snapchat reports with the orders the store recorded. The decision is made on the second number.' },
        { h: 'Swipe-ups that reach the page', p: 'A gap between swipes and page views usually means a slow page, not a weak ad.' },
        { h: 'How often people see the ad', p: 'Rising repetition with falling orders is the signal to change the video, not the audience.' },
      ],
      ar: [
        { h: 'تكلفة الطلب في متجرك', p: 'نقارن ما تسجله سناب شات بالطلبات التي سجلها المتجر، ونبني القرار على الرقم الثاني.' },
        { h: 'السحبات التي تصل إلى الصفحة', p: 'الفرق الكبير بين عدد السحبات ومشاهدات الصفحة يعني غالباً صفحة بطيئة، لا إعلاناً ضعيفاً.' },
        { h: 'عدد مرات رؤية الإعلان', p: 'تكرار يزيد وطلبات تقل: هذه إشارة لتغيير الفيديو، لا لتغيير الجمهور.' },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget for Snapchat ads?', a: 'Snapchat states a minimum of $5 a day and recommends $20 to $50 a day so an ad can complete its learning phase. The budget that makes sense for you depends on your target cost per order and how many orders each test needs.' },
        { q: 'Do you make the videos as well?', a: 'Yes. Writing, filming and motion are part of our media production service, so the video is planned with the campaign. If you already have footage, we start by re-cutting it for vertical and testing new openings.' },
        { q: 'Does Snapchat work with Salla and Zid stores?', a: 'Yes. Snapchat has a Salla extension and a Zid app that set up the pixel and the Conversions API. We still test with a real order, because a connected pixel can record the wrong value.' },
        { q: 'Snapchat ads or an influencer’s snap?', a: 'They do different jobs. An influencer lends trust for a day; an ad can be tested, repeated and measured to the order. Many campaigns use both, with the influencer’s video running as an ad when the agreement allows it.' },
        { q: 'Why are my views high and my orders low?', a: 'Either the campaign is optimising for views rather than purchases, the ad entertains without showing the offer, or the page loses people after the swipe. We check the campaign goal first because it is the quickest fix.' },
      ],
      ar: [
        { q: 'ما أقل ميزانية لإعلانات سناب شات؟', a: 'تذكر سناب شات أن الحد الأدنى 5 دولارات يومياً، وتوصي بما بين 20 و50 دولاراً يومياً ليكمل الإعلان مرحلة التعلم. أما الميزانية المناسبة لك فتعتمد على تكلفة الطلب التي تستهدفها وعدد الطلبات التي يحتاجها كل اختبار.' },
        { q: 'هل تنتجون الفيديوهات أيضاً؟', a: 'نعم. الكتابة والتصوير والموشن جزء من خدمة الإنتاج لدينا، فيُخطط الفيديو مع الحملة. وإن كان لديك تصوير جاهز، نبدأ بإعادة مونتاجه عمودياً واختبار بدايات جديدة.' },
        { q: 'هل تعمل إعلانات سناب شات مع متاجر سلة وزد؟', a: 'نعم. توفر سناب شات إضافة لسلة وتطبيقاً لزد لإعداد البكسل وواجهة التحويلات. ونختبر الربط بطلب حقيقي رغم ذلك، لأن البكسل المربوط قد يسجل قيمة خاطئة.' },
        { q: 'إعلان سناب شات أم إعلان مشهور؟', a: 'لكل منهما دور. المشهور يعطيك ثقة ليوم، والإعلان يمكن اختباره وتكراره وقياسه حتى الطلب. وحملات كثيرة تجمع الاثنين، فيعمل فيديو المشهور كإعلان ممول حين يسمح الاتفاق.' },
        { q: 'لماذا المشاهدات عالية والطلبات قليلة؟', a: 'إما أن الحملة تستهدف المشاهدات لا المشتريات، أو أن الإعلان مسلٍّ ولا يوضح العرض، أو أن الصفحة تخسر الزائر بعد السحب. نبدأ بهدف الحملة لأنه أسرع إصلاح.' },
      ],
    },
    cases: ['ks-furniture'],
    guides: ['snapchat-ads-cost-saudi-arabia', 'snapchat-ads-step-by-step', 'marketing-salla-zid-store', 'mawthooq-licence-influencer-campaigns'],
    sources: [
      { label: { en: 'Snapchat for Business: ad objectives', ar: 'سناب شات للأعمال: أهداف الإعلانات' }, url: 'https://forbusiness.snapchat.com/advertising/objectives' },
      { label: { en: 'Snapchat for Business: advertising pricing', ar: 'سناب شات للأعمال: أسعار الإعلانات' }, url: 'https://forbusiness.snapchat.com/advertising/pricing' },
      { label: { en: 'Snapchat for Business: Salla stores', ar: 'سناب شات للأعمال: متاجر سلة' }, url: 'https://forbusiness.snapchat.com/resources/salla' },
      { label: { en: 'Snapchat for Business: Zid stores', ar: 'سناب شات للأعمال: متاجر زد' }, url: 'https://forbusiness.snapchat.com/resources/zid' },
    ],
  },
  {
    id: 'tiktok-ads',
    name: { en: 'TikTok Ads', ar: 'إعلانات تيك توك' },
    title: { en: 'TikTok Ads Agency: Campaigns & Native Video | SayTamm', ar: 'إدارة إعلانات تيك توك للمتاجر والشركات | قول تم' },
    desc: { en: 'TikTok ads management for stores and companies: videos that look like TikTok, Spark Ads from creators’ posts, Smart+ and Search campaigns, measured by sales.', ar: 'إدارة إعلانات تيك توك للمتاجر والشركات: فيديوهات تشبه محتوى المنصة، وإعلانات Spark من منشورات صنّاع المحتوى، وحملات Smart+\u200E والبحث، ونقيسها بالمبيعات.' },
    h1: { en: 'TikTok ads management', ar: 'إدارة إعلانات تيك توك' },
    lead: {
      en: 'On TikTok the video does most of the targeting: people who care stay, and the platform finds more like them. SayTamm runs TikTok campaigns as a steady cycle of ideas, short videos and tests, in Arabic and English, so there is always a new angle ready when the current one slows down.',
      ar: 'على تيك توك يقوم الفيديو بمعظم الاستهداف: المهتم يبقى، والمنصة تبحث عمّن يشبهه. في قول تم ندير حملات تيك توك كدورة مستمرة من الأفكار والفيديوهات القصيرة والاختبار، بالعربية والإنجليزية، فتكون هناك زاوية جديدة جاهزة كلما تباطأت الحالية.',
    },
    types: {
      en: [
        { h: 'Website sales', p: 'Sends buyers to your store and optimises for purchases. It can run with a product catalogue, so the ad shows the right item.' },
        { h: 'Smart+', p: 'TikTok’s automated set-up, which can run fully automated, partly automated or manual. We let it handle combinations and placements, and keep control of budget, target cost and which videos go in.' },
        { h: 'Spark Ads', p: 'Promotes a real post, from your account or from a creator who gives you an authorisation code. The ad keeps the account’s name and looks like the content around it.' },
        { h: 'Search ads', p: 'Appear in TikTok’s own search results. Worth testing when people look up your category for reviews and ideas.' },
        { h: 'Lead generation', p: 'For courses, clinics and services. We judge it by the customers confirmed after the form, not by the form itself.' },
      ],
      ar: [
        { h: 'مبيعات الموقع', p: 'ترسل المشتري إلى متجرك وتستهدف عمليات الشراء. ويمكن ربطها بقائمة منتجاتك ليعرض الإعلان المنتج المناسب.' },
        { h: 'حملات Smart+\u200E', p: 'الإعداد الآلي من تيك توك، ويعمل آلياً بالكامل أو جزئياً أو يدوياً. نترك له تركيب النسخ وأماكن الظهور، ونتحكم نحن في الميزانية والتكلفة المستهدفة والفيديوهات التي تدخل الحملة.' },
        { h: 'إعلانات Spark', p: 'تروّج منشوراً حقيقياً من حسابك أو من حساب صانع محتوى يعطيك رمز تصريح. يحتفظ الإعلان باسم الحساب ويشبه ما حوله من محتوى.' },
        { h: 'إعلانات البحث', p: 'تظهر في نتائج البحث داخل تيك توك نفسه. تستحق الاختبار حين يبحث الناس فيه عن تجارب وأفكار في مجالك.' },
        { h: 'العملاء المحتملون', p: 'للدورات والعيادات والخدمات. ونحكم عليها بالعملاء المؤكدين بعد النموذج، لا بالنموذج نفسه.' },
      ],
    },
    fit: {
      en: ['The product can be shown in use: before and after, a trick, a reaction, a comparison', 'You can appear, or have staff, customers or creators appear, on camera', 'You accept that several videos will fail before one works'],
      ar: ['المنتج يمكن عرضه أثناء الاستخدام: قبل وبعد، أو حيلة، أو رد فعل، أو مقارنة', 'يمكنك أنت أو فريقك أو عملاؤك أو صنّاع محتوى الظهور أمام الكاميرا', 'تتقبل أن تفشل عدة فيديوهات قبل أن ينجح واحد'],
    },
    wait: {
      en: ['You have one polished advert and no capacity to make more', 'Approving a video takes weeks, so ideas arrive after their moment', 'The budget does not cover TikTok’s minimums with room for a second test'],
      ar: ['لديك إعلان واحد فاخر ولا قدرة على إنتاج غيره', 'اعتماد الفيديو يستغرق أسابيع، فتصل الفكرة بعد وقتها', 'الميزانية لا تغطي الحد الأدنى لتيك توك مع مساحة لاختبار ثانٍ'],
    },
    steps: {
      en: [
        { h: 'Collect angles, not adverts', p: 'We list the reasons people buy and the doubts that stop them, from your reviews, comments and sales team. Each reason becomes a short script.' },
        { h: 'Shoot simply and vertically', p: 'Vertical 9:16, with sound and on-screen text, and the point of the video stated in the first three seconds. TikTok’s own advice is a natural, unpolished look.' },
        { h: 'Test ideas that differ', p: 'TikTok suggests three to five creatives per ad group with big differences between them. Changing a colour is not a test; changing the reason to buy is.' },
        { h: 'Turn winners into families', p: 'When a video works we keep the idea and change the opening, the person or the product, so a success lasts longer than one clip.' },
      ],
      ar: [
        { h: 'نجمع زوايا لا إعلانات', p: 'نكتب أسباب الشراء والشكوك التي توقفه، من التقييمات والتعليقات وفريق المبيعات، ويتحول كل سبب إلى سيناريو قصير.' },
        { h: 'نصور ببساطة وبشكل عمودي', p: 'مقاس 9:16 بصوت ونص على الشاشة، وفكرة الفيديو واضحة في أول ثلاث ثوانٍ. وتنصح تيك توك نفسها بمظهر طبيعي غير مصقول.' },
        { h: 'نختبر أفكاراً مختلفة فعلاً', p: 'تقترح تيك توك من ثلاثة إلى خمسة فيديوهات في كل مجموعة إعلانية بفروق كبيرة بينها. تغيير اللون ليس اختباراً، تغيير سبب الشراء هو الاختبار.' },
        { h: 'نبني على الناجح', p: 'حين ينجح فيديو نحتفظ بالفكرة ونغيّر البداية أو الشخص أو المنتج، فيعيش النجاح أطول من مقطع واحد.' },
      ],
    },
    need: {
      en: ['A TikTok Ads Manager account in your business’s name', 'TikTok pixel or Events API, tested with a purchase', 'Three to five vertical videos to start, and a plan for the next batch', 'Written permission and an authorisation code for any creator’s post'],
      ar: ['حساب مدير إعلانات تيك توك باسم نشاطك', 'بكسل تيك توك أو واجهة الأحداث، مُختبر بعملية شراء', 'من ثلاثة إلى خمسة فيديوهات عمودية للبداية، وخطة للدفعة التالية', 'إذن مكتوب ورمز تصريح لأي منشور من صانع محتوى'],
    },
    watch: {
      en: [
        { h: 'Who stays past the opening', p: 'If people leave in the first seconds, the opening is the problem and nothing after it has been tested yet.' },
        { h: 'Cost per purchase by idea', p: 'We group results by the reason to buy, not by file name, so each month teaches something about your customer.' },
        { h: 'Store orders during the campaign', p: 'Some people see the video and buy later by searching for your name. We read total orders alongside the platform’s report.' },
      ],
      ar: [
        { h: 'من يبقى بعد البداية', p: 'إن غادر الناس في الثواني الأولى فالمشكلة في البداية، وما بعدها لم يُختبر أصلاً.' },
        { h: 'تكلفة الشراء لكل فكرة', p: 'نجمع النتائج حسب سبب الشراء لا حسب اسم الملف، فيعلّمنا كل شهر شيئاً عن عميلك.' },
        { h: 'طلبات المتجر خلال الحملة', p: 'بعض الناس يشاهد الفيديو ثم يشتري لاحقاً بعد البحث عن اسمك. لذلك نقرأ إجمالي الطلبات إلى جانب تقرير المنصة.' },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget for TikTok ads?', a: 'TikTok requires a campaign budget above $50 and a daily ad group budget above $20. In practice you also need enough for a second round of videos, because the first round is mostly for learning.' },
        { q: 'Do I need a TikTok account with followers?', a: 'No. Ads reach people who do not follow you. An active account still helps: visitors check it before buying, and good posts can become Spark Ads.' },
        { q: 'Can I reuse my Instagram or Snapchat videos?', a: 'You can test them, but remove other platforms’ logos and re-cut the opening. Videos made for TikTok usually look less like adverts, and that is what keeps people watching.' },
        { q: 'How often do videos need replacing?', a: 'There is no fixed number of days. TikTok advises refreshing when delivery keeps declining or few new people are being reached. We plan the next batch while the current one still works.' },
        { q: 'Does TikTok suit older or higher-income customers?', a: 'Do not decide by reputation. A small test with one clear offer shows whether your buyers are there and at what cost, and the store’s orders settle the question.' },
      ],
      ar: [
        { q: 'ما أقل ميزانية لإعلانات تيك توك؟', a: 'تشترط تيك توك أن تزيد ميزانية الحملة على 50 دولاراً والميزانية اليومية للمجموعة الإعلانية على 20 دولاراً. وعملياً تحتاج أيضاً ما يكفي لدفعة ثانية من الفيديوهات، لأن الدفعة الأولى أغلبها للتعلم.' },
        { q: 'هل أحتاج حساباً عليه متابعون؟', a: 'لا. الإعلان يصل إلى من لا يتابعك. لكن الحساب النشط يفيدك: الزائر يتفقده قبل الشراء، والمنشور الجيد يمكن أن يصبح إعلان Spark.' },
        { q: 'هل أستخدم فيديوهات إنستغرام أو سناب شات نفسها؟', a: 'يمكنك اختبارها، بعد حذف شعارات المنصات الأخرى وإعادة مونتاج البداية. والفيديو المصنوع لتيك توك يبدو عادة أقل شبهاً بالإعلان، وهذا ما يُبقي المشاهد.' },
        { q: 'كل كم يوم أغيّر الفيديوهات؟', a: 'لا يوجد عدد أيام ثابت. تنصح تيك توك بالتجديد حين يستمر الظهور في التراجع أو يقل عدد الأشخاص الجدد. ونحن نخطط الدفعة التالية والحالية ما زالت تعمل.' },
        { q: 'هل يناسب تيك توك عملاء أكبر سناً أو أعلى دخلاً؟', a: 'لا تقرر بالانطباع. اختبار صغير بعرض واحد واضح يبيّن هل عملاؤك موجودون هناك وبأي تكلفة، وطلبات المتجر تحسم الإجابة.' },
      ],
    },
    cases: [],
    guides: ['tiktok-ads-for-online-stores', 'how-to-set-up-meta-snapchat-tiktok-pixels', 'do-hashtags-increase-views', 'content-ideas-for-reels-and-tiktok'],
    sources: [
      { label: { en: 'TikTok Ads Manager help: sales objective', ar: 'مساعدة مدير إعلانات تيك توك: هدف المبيعات' }, url: 'https://ads.tiktok.com/resources/help/article/sales-advertising-objective-tiktok' },
      { label: { en: 'TikTok Ads Manager help: Smart+', ar: 'مساعدة مدير إعلانات تيك توك: حملات Smart+\u200E' }, url: 'https://ads.tiktok.com/help/article/about-updates-to-smart-plus' },
      { label: { en: 'TikTok Ads Manager help: creative best practices', ar: 'مساعدة مدير إعلانات تيك توك: إرشادات المحتوى' }, url: 'https://ads.tiktok.com/help/article/creative-best-practices' },
      { label: { en: 'TikTok Ads Manager help: Spark Ads', ar: 'مساعدة مدير إعلانات تيك توك: إعلانات Spark' }, url: 'https://ads.tiktok.com/help/article/spark-ads-creation-guide' },
      { label: { en: 'TikTok Ads Manager help: daily budgets', ar: 'مساعدة مدير إعلانات تيك توك: الميزانيات اليومية' }, url: 'https://ads.tiktok.com/resources/help/article/about-daily-budgets' },
    ],
  },
  {
    id: 'meta-ads',
    name: { en: 'Facebook & Instagram Ads', ar: 'إعلانات فيسبوك وإنستغرام' },
    title: { en: 'Meta Ads Agency: Facebook & Instagram Campaigns | SayTamm', ar: 'إدارة إعلانات فيسبوك وإنستغرام الممولة | قول تم' },
    desc: { en: 'Facebook and Instagram ads management in Arabic and English: sales, lead forms and click-to-WhatsApp campaigns, with creative tested before budgets scale.', ar: 'إدارة إعلانات فيسبوك وإنستغرام الممولة بالعربية والإنجليزية: حملات مبيعات ونماذج عملاء ورسائل واتساب، ونختبر المحتوى الإعلاني قبل رفع الميزانية.' },
    h1: { en: 'Facebook and Instagram ads management', ar: 'إدارة إعلانات فيسبوك وإنستغرام' },
    lead: {
      en: 'Meta runs Facebook and Instagram ads from one account, and much of its targeting can now run automatically. What makes the difference is the offer, the creative and the data you send back. SayTamm manages all three: we choose the right goal, test creative before budgets rise, and connect the campaign to what happened after the click, whether an order, a call or a WhatsApp chat.',
      ar: 'تدير ميتا إعلانات فيسبوك وإنستغرام من حساب واحد، وجزء كبير من الاستهداف فيها يمكن أن يعمل آلياً. ما يصنع الفرق اليوم هو العرض والمحتوى والبيانات التي ترسلها إليها. في قول تم نعمل على الثلاثة: نختار الهدف الصحيح، ونختبر المحتوى قبل رفع الميزانية، ونربط الحملة بما حدث بعد النقرة، سواء كان طلباً أو مكالمة أو محادثة واتساب.',
    },
    types: {
      en: [
        { h: 'Sales campaigns', p: 'For online stores, including Advantage+ sales campaigns, where Meta automates audience, placement and budget. We feed it distinct creative and check its reported sales against the store.' },
        { h: 'Click-to-WhatsApp', p: 'The ad opens a chat with your business. Suits products that need a question or a quote first, provided someone answers and records which chats became orders.' },
        { h: 'Lead forms', p: 'Instant forms open inside the app. Conditional questions filter out casual replies, and connecting your CRM tells Meta which leads were real.' },
        { h: 'Retargeting', p: 'Reminds people who viewed a product, left a cart or messaged you. It is usually the cheapest result and the smallest audience, so it gets its own report.' },
      ],
      ar: [
        { h: 'حملات المبيعات', p: 'للمتاجر الإلكترونية، ومنها حملات Advantage+\u200E التي تختار فيها ميتا الجمهور وأماكن الظهور وتوزيع الميزانية آلياً. نغذيها بمحتوى متنوع، ونراجع مبيعاتها المنسوبة مقابل المتجر.' },
        { h: 'إعلانات رسائل واتساب', p: 'يفتح الإعلان محادثة مع نشاطك. تناسب المنتجات التي تحتاج سؤالاً أو عرض سعر أولاً، بشرط أن يرد أحد ويسجل أي المحادثات أصبح طلباً.' },
        { h: 'نماذج العملاء المحتملين', p: 'نماذج فورية تفتح داخل التطبيق. الأسئلة المشروطة تستبعد غير الجادين، وربط نظام عملائك يخبر ميتا أي العملاء كان حقيقياً.' },
        { h: 'إعادة الاستهداف', p: 'تذكّر من شاهد منتجاً أو ترك سلة أو راسلك. نتيجتها غالباً الأرخص وجمهورها الأصغر، لذلك لها تقرير مستقل.' },
      ],
    },
    fit: {
      en: ['Your customers are consumers in Egypt, Saudi Arabia or the Gulf, across different ages', 'You sell visually: fashion, beauty, furniture, food, homes', 'You close sales by chat, and have someone to answer'],
      ar: ['عملاؤك أفراد من أعمار مختلفة في مصر أو السعودية أو الخليج', 'منتجك يُباع بالصورة: أزياء أو تجميل أو أثاث أو طعام أو عقار', 'تُتمّ البيع عبر المحادثة، ولديك من يرد'],
    },
    wait: {
      en: ['You need people who are searching for a solution right now: start with Google', 'Messages wait hours for a reply, because more ads will only bring more unanswered chats', 'Your margin cannot carry delivery, returns and ad cost together: fix the offer first'],
      ar: ['تريد من يبحث عن حل في هذه اللحظة: ابدأ بجوجل', 'الرسائل تنتظر ساعات بلا رد، فمزيد من الإعلانات يعني مزيداً من المحادثات المهملة', 'هامشك لا يتحمل التوصيل والمرتجعات والإعلان معاً: عدّل العرض أولاً'],
    },
    steps: {
      en: [
        { h: 'Fix what Meta sees', p: 'Pixel and Conversions API, duplicate events removed, and purchase values matching the store. Automated campaigns can only be as good as this data.' },
        { h: 'Pick the goal you will be judged by', p: 'A campaign asked for messages brings messages, and one asked for engagement brings likes. If the target is orders, that is what we ask for from day one.' },
        { h: 'Test on a small budget', p: 'Different offers and formats run side by side: a customer’s words, a product close-up, a price comparison. Budget rises only for what brought orders.' },
        { h: 'Scale gradually', p: 'We raise budget a little at a time and watch cost per order after each increase. If it rises faster than sales, we return to new creative instead of pushing harder.' },
      ],
      ar: [
        { h: 'نصلح ما تراه ميتا', p: 'البكسل وواجهة التحويلات، بلا أحداث مكررة، وبقيم شراء تطابق المتجر. الحملات الآلية لا تكون أفضل من هذه البيانات.' },
        { h: 'نختار الهدف الذي سنُحاسب عليه', p: 'الحملة التي تطلب رسائل تجلب رسائل، والتي تطلب تفاعلاً تجلب إعجابات. إن كان المطلوب طلبات شراء، نطلبها من اليوم الأول.' },
        { h: 'نختبر بميزانية صغيرة', p: 'عروض وأشكال مختلفة تعمل جنباً إلى جنب: كلام عميل، ولقطة قريبة للمنتج، ومقارنة سعر. ولا ترتفع الميزانية إلا لما جلب طلبات.' },
        { h: 'نتوسع على خطوات', p: 'نرفع الميزانية تدريجياً ونراقب تكلفة الطلب عند كل خطوة. فإن ارتفعت أسرع من المبيعات عدنا إلى محتوى جديد بدلاً من زيادة الضغط.' },
      ],
    },
    need: {
      en: ['A business portfolio that owns the page, the Instagram account and the ad account', 'Pixel and Conversions API tested with a real purchase', 'Photos and videos in 4:5 and 9:16, with several offers to test', 'For WhatsApp: a person responsible for replies and a simple way to log orders'],
      ar: ['حساب أعمال يملك الصفحة وحساب إنستغرام والحساب الإعلاني', 'بكسل وواجهة تحويلات مُختبران بعملية شراء حقيقية', 'صور وفيديوهات بمقاس 4:5 و9:16، وأكثر من عرض للاختبار', 'لواتساب: شخص مسؤول عن الرد وطريقة بسيطة لتسجيل الطلبات'],
    },
    watch: {
      en: [
        { h: 'Cost per order, new and returning', p: 'Returning customers make any campaign look good. We separate them so you know what a new customer costs.' },
        { h: 'Chats that became orders', p: 'For WhatsApp campaigns, cost per message is only the start. The number that matters comes from your order log.' },
        { h: 'Meta’s sales against the store’s', p: 'The two never match exactly. We agree which one drives decisions before the campaign starts.' },
      ],
      ar: [
        { h: 'تكلفة الطلب: عميل جديد وعائد', p: 'العملاء العائدون يجمّلون أي حملة. نفصلهم لتعرف كم يكلفك العميل الجديد.' },
        { h: 'محادثات أصبحت طلبات', p: 'في حملات واتساب، تكلفة الرسالة مجرد بداية. الرقم المهم يأتي من سجل طلباتك.' },
        { h: 'مبيعات ميتا مقابل مبيعات المتجر', p: 'لن يتطابق الرقمان تماماً. نتفق قبل الحملة على الرقم الذي نبني عليه القرار.' },
      ],
    },
    faqs: {
      en: [
        { q: 'How much should I spend on Facebook and Instagram ads?', a: 'Meta suggests starting with at least $5 and running for more than six days. For a business decision, start from what an order may cost you, then budget for enough orders to compare two or three ideas fairly.' },
        { q: 'What is the difference between boosting a post and a campaign?', a: 'Boosting is a shortcut with fewer choices. Ads Manager lets you choose the sales or leads goal, test several ads, exclude existing customers and read the results properly.' },
        { q: 'Facebook or Instagram: which should I choose?', a: 'Usually both. One campaign can run on the two, and Meta places the ad where the result costs less. We separate them only when the creative or the audience is truly different.' },
        { q: 'My ad account is restricted. What should I do?', a: 'Compare the ads, the page and the account settings with Meta’s policies, correct what breaks them, then request a review from inside the account. The decision belongs to Meta, so nobody can honestly promise you a date or an outcome.' },
        { q: 'Why did results drop after a good start?', a: 'The usual reasons are the same creative shown too often, a budget raised too quickly, a season with more advertisers, or a tracking fault. We rule out tracking first, because the other fixes depend on correct numbers.' },
      ],
      ar: [
        { q: 'كم أنفق على إعلانات فيسبوك وإنستغرام؟', a: 'تقترح ميتا البدء بـ 5 دولارات على الأقل والتشغيل لأكثر من ستة أيام. أما لقرار تجاري، فابدأ من التكلفة التي تتحملها للطلب الواحد، ثم ضع ميزانية لعدد طلبات يكفي لمقارنة فكرتين أو ثلاث بعدل.' },
        { q: 'ما الفرق بين ترويج المنشور والحملة الإعلانية؟', a: 'الترويج طريق مختصر بخيارات أقل. مدير الإعلانات يتيح لك اختيار هدف المبيعات أو العملاء، واختبار عدة إعلانات، واستبعاد العملاء الحاليين، وقراءة النتائج بشكل صحيح.' },
        { q: 'فيسبوك أم إنستغرام: أيهما أختار؟', a: 'الاثنان في الغالب. حملة واحدة تعمل عليهما، وتضع ميتا الإعلان حيث تكون النتيجة أقل تكلفة. ولا نفصل بينهما إلا حين يختلف المحتوى أو الجمهور فعلاً.' },
        { q: 'حسابي الإعلاني مقيّد، ماذا أفعل؟', a: 'قارن الإعلانات والصفحة وإعدادات الحساب بسياسات ميتا، وصحّح ما يخالفها، ثم اطلب المراجعة من داخل الحساب. والقرار لميتا، فلا يمكن لأحد أن يعدك بصدق بموعد أو نتيجة.' },
        { q: 'لماذا تراجعت النتائج بعد بداية جيدة؟', a: 'الأسباب المعتادة: تكرار المحتوى نفسه، أو رفع الميزانية بسرعة، أو موسم يزيد فيه المعلنون، أو خلل في التتبع. نستبعد خلل التتبع أولاً، لأن بقية الحلول تعتمد على أرقام صحيحة.' },
      ],
    },
    cases: ['ks-furniture', 'fashion-beauty-scale', 'electronics-q4'],
    guides: ['facebook-instagram-ads-cost', 'facebook-instagram-sponsored-ads', 'click-to-whatsapp-ads', 'what-is-roas'],
    sources: [
      { label: { en: 'Meta for Business: Advantage+ sales campaigns', ar: 'ميتا للأعمال: حملات المبيعات Advantage+\u200E' }, url: 'https://www.facebook.com/business/ads/meta-advantage/advantage-plus-shopping-ads' },
      { label: { en: 'Meta for Business: instant forms and lead quality', ar: 'ميتا للأعمال: النماذج الفورية وجودة العملاء' }, url: 'https://www.facebook.com/business/news/create-more-valuable-leads-than-ever-with-metas-instant-forms' },
      { label: { en: 'Meta for Developers: ads that click to WhatsApp', ar: 'ميتا للمطورين: إعلانات تنقل إلى واتساب' }, url: 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/messaging-ads/click-to-whatsapp' },
      { label: { en: 'Meta for Business: ad pricing and budgets', ar: 'ميتا للأعمال: تسعير الإعلانات والميزانيات' }, url: 'https://www.facebook.com/business/ads/pricing' },
    ],
  },
];

export const PLATFORM_SERVICE = 'performance-marketing';
export const PLATFORM_HUB: T = { en: 'Paid ads', ar: 'الإعلانات الممولة' };
export const getPlatform = (id: string) => PLATFORMS.find((p) => p.id === id);
/** The platform pages an article belongs to (shown with its related services). */
export const platformsForArticle = (slug: string) => PLATFORMS.filter((p) => p.guides.includes(slug));
