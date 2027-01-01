// Insights, batch 2 (2026-12-03, D-032): the next six articles from the calendar in docs/SEO_GEO_PLAN.md. Platform figures and dates
// come only from the platform's or the government's own published pages, listed in `sources` with the date they were read.
import type { Article } from './articles';
const READ = '2026-12-03'; // the day the sources were read
const LIVE = '2026-12-22'; // the day the site went live: published and updated dates

export const BATCH2: Article[] = [
  {
    slug: 'snapchat-ads-cost-saudi-arabia',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'Snapchat Ads Cost in Saudi Arabia: What You Pay For | SayTamm', ar: 'كم تكلفة إعلانات سناب شات في السعودية؟ وعلى ماذا تدفع | قول تم' },
    desc: { en: 'Snapchat’s own minimum and recommended daily budgets, what else a Snapchat campaign costs, and how to set a budget from the result you need.', ar: 'الحد الأدنى والميزانية اليومية التي توصي بها سناب شات نفسها، وما الذي تشمله تكلفة الحملة غير الإعلان، وكيف تحدد ميزانيتك من النتيجة التي تريدها.' },
    h1: { en: 'How much do Snapchat ads cost in Saudi Arabia?', ar: 'كم تكلفة إعلانات سناب شات في السعودية؟' },
    answer: {
      en: 'Snapchat says its minimum spend is $5 a day (about SAR 19 at the official rate of 3.75), and it recommends $20 to $50 a day so an ad can get through its learning phase. That is only the media cost. A real campaign also pays for vertical creative, management and tracking, and the right budget is the one that buys enough results to learn from, worked out from your target cost per order.',
      ar: 'تقول سناب شات إن الحد الأدنى للإنفاق 5 دولارات يومياً (نحو 19 ريالاً بسعر الصرف الرسمي 3.75)، وتوصي بما بين 20 و50 دولاراً يومياً ليجتاز الإعلان مرحلة التعلم. لكن هذه تكلفة الظهور فقط. الحملة الحقيقية تدفع أيضاً للمحتوى العمودي والإدارة والقياس، والميزانية الصحيحة هي التي تشتري نتائج كافية للتعلم، وتُحسب من تكلفة الطلب التي تستهدفها.',
    },
    body: {
      en: [
        { h: 'What a Snapchat campaign costs, line by line', ul: ['Ad spend paid to Snapchat (from Snapchat’s $5 daily minimum upwards)', 'Creative: vertical video and images made for Snapchat', 'Management: set-up, testing, optimisation and reporting', 'Tracking: Snap Pixel or Conversions API on your site, checked before launch'] },
        { h: 'Why price per impression is the wrong comparison', p: ['Packages sold by number of impressions say nothing about orders. Two campaigns with the same impressions can produce very different sales depending on the offer, the creative and the landing page. Compare offers by the cost per order or lead they are planned to reach.'] },
        { h: 'How to set your budget', ol: ['Decide the result: orders, leads or app installs', 'Estimate the cost per result you can afford from your margin', 'Multiply by the number of results each test needs to be readable', 'Keep part of the budget to scale what works'] },
        { h: 'What lowers cost on Snapchat', ul: ['An offer visible in the first two seconds', 'Real vertical video in the audience’s dialect', 'A fast landing page or a WhatsApp flow that answers quickly', 'Fresh creative before the audience tires of it'] },
      ],
      ar: [
        { h: 'تكلفة حملة سناب شات بنداً بنداً', ul: ['الإنفاق الإعلاني المدفوع لسناب شات (من الحد الأدنى اليومي البالغ 5 دولارات فما فوق)', 'المحتوى الإعلاني: فيديو وصور عمودية مصنوعة لسناب شات', 'الإدارة: الإعداد والاختبار والتحسين والتقارير', 'القياس: بكسل سناب أو واجهة التحويلات في موقعك، ويُختبر قبل الإطلاق'] },
        { h: 'لماذا لا تقارن بسعر الظهور؟', p: ['الباقات التي تُباع بعدد مرات الظهور لا تقول شيئاً عن الطلبات. حملتان بالظهور نفسه قد تحققان مبيعات مختلفة تماماً حسب العرض والمحتوى وصفحة الهبوط. قارن العروض بتكلفة الطلب أو العميل التي تستهدفها.'] },
        { h: 'كيف تحدد ميزانيتك؟', ol: ['حدد النتيجة: طلبات أو عملاء محتملون أو تحميل تطبيق', 'قدّر تكلفة النتيجة التي يتحملها هامشك', 'اضربها في عدد النتائج التي يحتاجها كل اختبار ليصبح مفهوماً', 'احتفظ بجزء من الميزانية لتوسيع ما ينجح'] },
        { h: 'ما الذي يخفض التكلفة على سناب شات؟', ul: ['عرض واضح في أول ثانيتين', 'فيديو عمودي حقيقي بلهجة الجمهور', 'صفحة هبوط سريعة أو مسار واتساب يرد بسرعة', 'تجديد المحتوى قبل أن يملّه الجمهور'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget for Snapchat ads?', a: 'Snapchat states a minimum spend of $5 per day and recommends $20 to $50 per day to help an ad complete its learning phase.' },
        { q: 'Is a cheap impressions package a good deal?', a: 'Only if it brings orders at a cost you can afford. Ask what cost per order or lead the plan targets, and whether the ad budget, creative and tax are included.' },
      ],
      ar: [
        { q: 'ما الحد الأدنى لميزانية إعلانات سناب شات؟', a: 'تذكر سناب شات أن الحد الأدنى للإنفاق 5 دولارات يومياً، وتوصي بما بين 20 و50 دولاراً يومياً لمساعدة الإعلان على اجتياز مرحلة التعلم.' },
        { q: 'هل باقة الظهور الرخيصة صفقة جيدة؟', a: 'فقط إذا جلبت طلبات بتكلفة يتحملها هامشك. اسأل عن تكلفة الطلب أو العميل التي تستهدفها الخطة، وهل الميزانية الإعلانية والتصميم والضريبة مشمولة.' },
      ],
    },
    services: ['performance-marketing', 'media-production'],
    terms: ['cpm', 'cpa', 'pixel', 'creative-fatigue'],
    keywords: { en: ['Snapchat ads cost Saudi Arabia', 'Snapchat ads minimum budget', 'Snapchat advertising price KSA'], ar: ['اعلانات سناب شات اسعار', 'كم تكلفة اعلانات سناب شات في السعودية', 'اعلانات سناب شات السعودية', 'اسعار اعلانات سناب'] },
    sources: [
      { label: { en: 'Snapchat for Business: advertising pricing', ar: 'سناب شات للأعمال: أسعار الإعلانات' }, url: 'https://forbusiness.snapchat.com/advertising/pricing', read: READ },
      { label: { en: 'Snapchat Business Help: the cost of Snapchat ads', ar: 'مركز مساعدة سناب شات: تكلفة الإعلانات' }, url: 'https://businesshelp.snapchat.com/s/article/cost', read: READ },
    ],
  },
  {
    slug: 'tiktok-ads-for-online-stores',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'TikTok Ads for Online Stores: How to Start Right | SayTamm', ar: 'إعلانات تيك توك للمتاجر الإلكترونية: كيف تبدأ صح؟ | قول تم' },
    desc: { en: 'How to run a TikTok ad campaign for an online store in Saudi Arabia or Egypt: TikTok’s minimum budgets, tracking, creative that fits the feed and how to test.', ar: 'كيف تطلق حملة إعلانات تيك توك لمتجر إلكتروني في السعودية أو مصر: الحد الأدنى لميزانيات تيك توك، والقياس، والمحتوى المناسب للمنصة، وطريقة الاختبار.' },
    h1: { en: 'TikTok ads for online stores: how to start right', ar: 'إعلانات تيك توك للمتاجر الإلكترونية: كيف تبدأ صح؟' },
    answer: {
      en: 'Set up TikTok’s pixel or Events API on your store first, then launch a sales campaign with a few native-looking videos per ad group. TikTok requires a campaign budget above $50 and an ad group daily budget above $20. The videos matter more than the settings: real people, a clear product moment in the first seconds, and one action.',
      ar: 'جهّز بكسل تيك توك أو واجهة الأحداث في متجرك أولاً، ثم أطلق حملة مبيعات بعدة فيديوهات تشبه محتوى المنصة في كل مجموعة إعلانية. تشترط تيك توك ميزانية للحملة تزيد على 50 دولاراً، وميزانية يومية للمجموعة الإعلانية تزيد على 20 دولاراً. والفيديو أهم من الإعدادات: أشخاص حقيقيون، ولحظة واضحة للمنتج في الثواني الأولى، وفعل واحد مطلوب.',
    },
    body: {
      en: [
        { h: 'Before you spend', ol: ['Create a TikTok Ads Manager account in your business’s name', 'Install the TikTok pixel or Events API and confirm purchases are recorded', 'Prepare at least three to five short vertical videos', 'Make sure the product page loads fast on mobile'] },
        { h: 'A simple first campaign', ul: ['Objective: sales (website conversions)', 'Budget: above TikTok’s minimums, enough for each ad group to gather results', 'Audience: broad within your market, letting the creative find buyers', 'Several videos per ad group, so the weak ones can be paused'] },
        { h: 'Creative that works on TikTok', ul: ['Looks like TikTok content, not a TV advert', 'The product or offer appears in the first two seconds', 'Arabic in the audience’s dialect, with on-screen text', 'Creator-style videos, including Spark Ads that run creators’ own posts'] },
        { h: 'How to read the results', p: ['Judge by cost per purchase and revenue the store recorded, not only by views or clicks. Compare TikTok’s reported sales with your store’s orders before scaling.'] },
      ],
      ar: [
        { h: 'قبل أن تنفق', ol: ['أنشئ حساب مدير إعلانات تيك توك باسم نشاطك', 'ثبّت بكسل تيك توك أو واجهة الأحداث وتأكد من تسجيل المشتريات', 'جهّز من ثلاثة إلى خمسة فيديوهات عمودية قصيرة على الأقل', 'تأكد أن صفحة المنتج تفتح بسرعة على الجوال'] },
        { h: 'حملة أولى بسيطة', ul: ['الهدف: المبيعات (تحويلات الموقع)', 'الميزانية: فوق الحد الأدنى لتيك توك، وكافية لتجمع كل مجموعة إعلانية نتائجها', 'الجمهور: واسع داخل سوقك، ليجد المحتوى المشترين', 'عدة فيديوهات في كل مجموعة، لإيقاف الضعيف منها'] },
        { h: 'المحتوى الذي ينجح على تيك توك', ul: ['يشبه محتوى تيك توك لا إعلانات التلفزيون', 'المنتج أو العرض يظهر في أول ثانيتين', 'العربية بلهجة الجمهور، مع نص على الشاشة', 'فيديوهات بأسلوب صنّاع المحتوى، ومنها إعلانات Spark التي تروّج منشوراتهم نفسها'] },
        { h: 'كيف تقرأ النتائج؟', p: ['احكم بتكلفة الشراء والإيراد الذي سجله المتجر، لا بالمشاهدات والنقرات وحدها. وقارن مبيعات تيك توك المنسوبة بطلبات متجرك قبل التوسع.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget for TikTok ads?', a: 'TikTok’s help centre states that campaign budgets must exceed $50 and ad group daily budgets must exceed $20.' },
        { q: 'Do I need a creator for TikTok ads?', a: 'Not always, but creator-style videos usually fit the feed better. Spark Ads let a brand promote a creator’s own post with permission.' },
      ],
      ar: [
        { q: 'ما الحد الأدنى لميزانية إعلانات تيك توك؟', a: 'يذكر مركز مساعدة تيك توك أن ميزانية الحملة يجب أن تزيد على 50 دولاراً، وأن الميزانية اليومية للمجموعة الإعلانية يجب أن تزيد على 20 دولاراً.' },
        { q: 'هل أحتاج صانع محتوى لإعلانات تيك توك؟', a: 'ليس دائماً، لكن الفيديو بأسلوب صنّاع المحتوى يناسب المنصة أكثر غالباً. وتتيح إعلانات Spark للعلامة ترويج منشور صانع المحتوى نفسه بإذنه.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'influencer-marketing'],
    terms: ['pixel', 'cpa', 'roas', 'creative-fatigue'],
    keywords: { en: ['TikTok ads for online stores', 'TikTok ads minimum budget', 'TikTok ads Saudi Arabia'], ar: ['اعلانات تيك توك', 'اعلانات تيك توك السعودية', 'كيف اعمل اعلان ممول على تيك توك', 'اعلانات تيك توك للمتاجر'] },
    sources: [
      { label: { en: 'TikTok Ads Manager help: about daily budgets', ar: 'مساعدة مدير إعلانات تيك توك: الميزانيات اليومية' }, url: 'https://ads.tiktok.com/resources/help/article/about-daily-budgets', read: READ },
    ],
  },
  {
    slug: 'founding-day-marketing-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'Saudi Founding Day Marketing Plan (22 February) | SayTamm', ar: 'خطة تسويق يوم التأسيس السعودي (22 فبراير) | قول تم' },
    desc: { en: 'How brands can plan Founding Day campaigns in Saudi Arabia: the date, a timeline, content that respects the occasion, and offers that fit.', ar: 'كيف تخطط العلامات لحملات يوم التأسيس في السعودية: التاريخ، والجدول الزمني، ومحتوى يحترم المناسبة، والعروض المناسبة لها.' },
    h1: { en: 'Saudi Founding Day marketing plan', ar: 'خطة تسويق يوم التأسيس السعودي' },
    answer: {
      en: 'Founding Day falls on 22 February every year and is an official holiday in Saudi Arabia, by royal order. Plan it like a season: agree the message and any offer several weeks ahead, produce content that celebrates heritage and roots rather than discounts alone, and keep it distinct from National Day in September.',
      ar: 'يوم التأسيس يوافق 22 فبراير من كل عام، وهو إجازة رسمية في السعودية بأمر ملكي. خطط له كموسم: اتفق على الرسالة وأي عرض قبله بأسابيع، وأنتج محتوى يحتفي بالجذور والتراث لا بالخصومات وحدها، واجعله مختلفاً عن اليوم الوطني في سبتمبر.',
    },
    body: {
      en: [
        { h: 'Founding Day is not National Day', p: ['Founding Day remembers the founding of the Saudi state; National Day, on 23 September, marks the unification of the Kingdom. Brands that reuse the same campaign for both lose the meaning of each. Founding Day content leans on heritage, roots, crafts, dress and place.'] },
        { h: 'A practical timeline', ol: ['Six to eight weeks before: decide the objective, the message and any offer', 'Four weeks before: brief and produce content and ads', 'Two weeks before: set up tracking, landing pages and schedules', 'The week of 22 February: publish, reply fast and adjust', 'After: review what moved, for next year'] },
        { h: 'Content ideas that respect the occasion', ul: ['The brand’s own roots in Saudi Arabia, told with real people and places', 'Heritage-inspired product editions or packaging', 'Stories from the team or customers, with their consent', 'Arabic copy written natively, in the right tone for the occasion'] },
      ],
      ar: [
        { h: 'يوم التأسيس ليس اليوم الوطني', p: ['يوم التأسيس يستذكر تأسيس الدولة السعودية، أما اليوم الوطني في 23 سبتمبر فيوافق ذكرى توحيد المملكة. العلامات التي تكرر الحملة نفسها للمناسبتين تفقد معنى كل منهما. محتوى يوم التأسيس يستند إلى التراث والجذور والحِرف والأزياء والمكان.'] },
        { h: 'جدول زمني عملي', ol: ['قبل ستة إلى ثمانية أسابيع: حدد الهدف والرسالة وأي عرض', 'قبل أربعة أسابيع: جهّز البريف وأنتج المحتوى والإعلانات', 'قبل أسبوعين: جهّز القياس وصفحات الهبوط ومواعيد النشر', 'أسبوع 22 فبراير: انشر، ورد بسرعة، وعدّل', 'بعد المناسبة: راجع ما الذي حقق نتيجة، للعام القادم'] },
        { h: 'أفكار محتوى تحترم المناسبة', ul: ['جذور العلامة نفسها في السعودية، تُروى بأشخاص وأماكن حقيقية', 'إصدارات أو تغليف مستوحى من التراث', 'قصص من الفريق أو العملاء، بموافقتهم', 'نص عربي مكتوب أصلاً، بالنبرة المناسبة للمناسبة'] },
      ],
    },
    faqs: {
      en: [
        { q: 'When is Saudi Founding Day?', a: 'On 22 February every year. A royal order made it the day to remember the founding of the Saudi state, and an official holiday.' },
        { q: 'Should every brand run a Founding Day offer?', a: 'No. A message that fits the brand often does more than a discount. Run an offer only if it suits the brand and your margins.' },
      ],
      ar: [
        { q: 'متى يوم التأسيس السعودي؟', a: 'في 22 فبراير من كل عام. جعله أمر ملكي يوماً لذكرى تأسيس الدولة السعودية، وإجازة رسمية.' },
        { q: 'هل يجب على كل علامة أن تقدم عرضاً في يوم التأسيس؟', a: 'لا. الرسالة التي تناسب العلامة تحقق أحياناً أكثر من الخصم. قدّم عرضاً فقط إذا ناسب علامتك وهوامشك.' },
      ],
    },
    services: ['content-marketing', 'social-media-marketing', 'digital-marketing-strategy'],
    terms: ['ctr', 'creative-fatigue'],
    keywords: { en: ['Saudi Founding Day marketing', 'Founding Day campaign ideas', 'Founding Day 22 February'], ar: ['يوم التأسيس', 'حملات يوم التأسيس', 'افكار تسويقية ليوم التأسيس', 'محتوى يوم التأسيس'] },
    sources: [
      { label: { en: 'Saudi Press Agency: royal order on Founding Day', ar: 'وكالة الأنباء السعودية: الأمر الملكي بشأن يوم التأسيس' }, url: 'https://www.spa.gov.sa/2324646', read: READ },
    ],
  },
  {
    slug: 'landing-page-that-converts',
    published: LIVE, updated: LIVE,
    topic: { en: 'Websites', ar: 'المواقع' },
    title: { en: 'How to Build a Landing Page That Sells: a Checklist | SayTamm', ar: 'كيف تبني صفحة هبوط تبيع؟ قائمة تحقق عملية | قول تم' },
    desc: { en: 'A practical checklist for landing pages that turn ad clicks into orders and leads: one offer, one action, speed, proof, Arabic and English, and tracking.', ar: 'قائمة تحقق عملية لصفحات هبوط تحوّل نقرات الإعلانات إلى طلبات وعملاء: عرض واحد، وفعل واحد، وسرعة، ودليل، وعربي وإنجليزي، وقياس.' },
    h1: { en: 'How to build a landing page that sells', ar: 'كيف تبني صفحة هبوط تبيع؟' },
    answer: {
      en: 'A landing page that sells has one offer and one action, repeats the promise of the ad that brought the visitor, loads fast on a phone, shows proof, removes doubts with short answers, and is tracked so you know which visits became orders or leads.',
      ar: 'صفحة الهبوط التي تبيع لها عرض واحد وفعل واحد، تكرر وعد الإعلان الذي جاء منه الزائر، وتفتح بسرعة على الجوال، وتعرض دليلاً، وتزيل الشكوك بإجابات قصيرة، ومربوطة بالقياس لتعرف أي زيارة تحولت إلى طلب أو عميل.',
    },
    body: {
      en: [
        { h: 'The checklist', ol: ['The headline repeats the ad’s promise', 'One offer, one action: buy, book, call or WhatsApp', 'The action is visible without scrolling on a phone', 'Real photos or video of the product or service', 'Proof: reviews, clients or results with their source', 'Short answers to the questions that stop people buying', 'Price, delivery and returns stated clearly where relevant', 'Fast loading, light images and no heavy scripts', 'Arabic written natively and laid out right to left', 'Conversion tracking tested before ads go live'] },
        { h: 'Common mistakes', ul: ['Sending ads to the homepage', 'Several offers and several buttons on one page', 'A form that asks for more than the next step needs', 'A slow page that loses visitors before it loads'] },
        { h: 'Test, do not guess', p: ['Change one thing at a time, such as the headline, the offer or the main image, and compare versions on real traffic. Keep the winner and test the next element.'] },
      ],
      ar: [
        { h: 'قائمة التحقق', ol: ['العنوان يكرر وعد الإعلان', 'عرض واحد وفعل واحد: شراء أو حجز أو اتصال أو واتساب', 'الفعل المطلوب ظاهر دون تمرير على الجوال', 'صور أو فيديو حقيقي للمنتج أو الخدمة', 'دليل: آراء أو عملاء أو نتائج مع مصدرها', 'إجابات قصيرة عن الأسئلة التي توقف الشراء', 'السعر والتوصيل والاسترجاع بوضوح حيث يلزم', 'تحميل سريع وصور خفيفة دون أكواد ثقيلة', 'عربية مكتوبة أصلاً ومرتبة من اليمين إلى اليسار', 'قياس التحويل مختبر قبل تشغيل الإعلانات'] },
        { h: 'أخطاء شائعة', ul: ['توجيه الإعلانات إلى الصفحة الرئيسية', 'عدة عروض وعدة أزرار في صفحة واحدة', 'نموذج يطلب أكثر مما تحتاجه الخطوة التالية', 'صفحة بطيئة تخسر الزوار قبل أن تفتح'] },
        { h: 'اختبر ولا تخمّن', p: ['غيّر عنصراً واحداً في كل مرة، مثل العنوان أو العرض أو الصورة الرئيسية، وقارن النسخ على زيارات حقيقية. احتفظ بالفائز واختبر العنصر التالي.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can a WhatsApp button replace a form?', a: 'Often yes in Saudi Arabia and Egypt, where many buyers prefer to message. Make sure someone replies quickly, and track the button as a conversion.' },
        { q: 'Should I build landing pages on Salla or Zid?', a: 'You can, as long as the page keeps one offer and one action, loads fast and is tracked. The platform matters less than the page’s focus.' },
      ],
      ar: [
        { q: 'هل يمكن أن يغني زر واتساب عن النموذج؟', a: 'غالباً نعم في السعودية ومصر، حيث يفضّل كثير من المشترين المراسلة. تأكد أن هناك من يرد بسرعة، وقِس الزر كتحويل.' },
        { q: 'هل أبني صفحات الهبوط على سلة أو زد؟', a: 'يمكن ذلك، طالما احتفظت الصفحة بعرض واحد وفعل واحد، وفتحت بسرعة، وارتبطت بالقياس. المنصة أقل أهمية من تركيز الصفحة.' },
      ],
    },
    services: ['website-development-cro', 'performance-marketing', 'analytics-growth'],
    terms: ['landing-page', 'conversion-rate', 'ab-test'],
    keywords: { en: ['landing page that converts', 'landing page checklist', 'landing page design Saudi Arabia'], ar: ['صفحة هبوط احترافية', 'تصميم صفحة هبوط', 'صفحة هبوط سلة', 'صفحة هبوط زد'] },
  },
  {
    slug: 'how-to-write-a-marketing-brief',
    published: LIVE, updated: LIVE,
    topic: { en: 'Working with an agency', ar: 'العمل مع وكالة' },
    title: { en: 'How to Write a Marketing Brief (with a Template) | SayTamm', ar: 'كيف تكتب بريف تسويقي لوكالة؟ (مع نموذج جاهز) | قول تم' },
    desc: { en: 'What a good marketing brief includes, a one-page template you can copy, and the mistakes that make agencies guess.', ar: 'ماذا يتضمن البريف التسويقي الجيد، ونموذج من صفحة واحدة يمكنك نسخه، والأخطاء التي تجعل الوكالة تخمّن.' },
    h1: { en: 'How to write a marketing brief for an agency', ar: 'كيف تكتب بريف تسويقي لوكالة؟' },
    answer: {
      en: 'A good brief fits on one page and answers seven things: the business objective and its number, the audience, the offer, the market and language, the budget and timeline, what success looks like and how it will be measured, and anything that must or must not be said.',
      ar: 'البريف الجيد يكفيه صفحة واحدة ويجيب عن سبعة أشياء: الهدف التجاري ورقمه، والجمهور، والعرض، والسوق واللغة، والميزانية والجدول الزمني، وشكل النجاح وطريقة قياسه، وما يجب قوله أو تجنبه.',
    },
    body: {
      en: [
        { h: 'A one-page template', ol: ['Objective: what business number should move, and by when', 'Audience: who buys, who decides, and what they already believe', 'Offer: what you sell, the price and why it is worth it', 'Market and language: Saudi Arabia, Egypt or both; Arabic, English, dialect', 'Budget and timeline: media budget, fees and key dates', 'Measurement: the KPI, its source and how often it is reviewed', 'Must and must not: brand rules, legal notes, approvals'] },
        { h: 'Mistakes that make agencies guess', ul: ['Several objectives with no priority', '“Everyone” as the audience', 'No budget range, so every plan is a guess', 'Success described as “more awareness” with no measure'] },
        { h: 'What a good agency does with your brief', p: ['It asks questions, challenges what is unclear, and comes back with a plan that names the number each channel is responsible for. That conversation is a good test of the agency itself.'] },
      ],
      ar: [
        { h: 'نموذج من صفحة واحدة', ol: ['الهدف: ما الرقم التجاري الذي يجب أن يتحرك، ومتى', 'الجمهور: من يشتري، ومن يقرر، وماذا يعتقد مسبقاً', 'العرض: ماذا تبيع، وبأي سعر، ولماذا يستحق', 'السوق واللغة: السعودية أو مصر أو الاثنتان؛ عربي أو إنجليزي أو لهجة', 'الميزانية والجدول: الميزانية الإعلانية والأتعاب والتواريخ المهمة', 'القياس: مؤشر الأداء ومصدره وكل كم يُراجع', 'ما يجب وما يُمنع: قواعد العلامة والملاحظات النظامية والموافقات'] },
        { h: 'أخطاء تجعل الوكالة تخمّن', ul: ['عدة أهداف بلا أولوية', '«الجميع» كجمهور مستهدف', 'لا نطاق للميزانية، فتصبح كل خطة تخميناً', 'النجاح موصوف بـ«زيادة الوعي» دون مقياس'] },
        { h: 'ماذا تفعل الوكالة الجيدة ببريفك؟', p: ['تسأل، وتناقش ما هو غير واضح، وتعود بخطة تسمي الرقم المسؤولة عنه كل قناة. وهذا الحوار نفسه اختبار جيد للوكالة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How long should a marketing brief be?', a: 'One page is usually enough. Add attachments such as brand guidelines or past results, but keep the brief itself short and specific.' },
        { q: 'Should the brief include the budget?', a: 'Yes, at least a range. Without it the agency cannot tell whether to plan a test or a full campaign.' },
      ],
      ar: [
        { q: 'كم يجب أن يكون طول البريف التسويقي؟', a: 'تكفي صفحة واحدة غالباً. أضف مرفقات مثل دليل الهوية أو النتائج السابقة، لكن اجعل البريف نفسه قصيراً ومحدداً.' },
        { q: 'هل يجب أن يتضمن البريف الميزانية؟', a: 'نعم، ولو نطاقاً تقريبياً. بدونها لا تعرف الوكالة هل تخطط لاختبار أم لحملة كاملة.' },
      ],
    },
    services: ['digital-marketing-strategy', 'analytics-growth'],
    terms: ['kpi', 'cpa'],
    keywords: { en: ['marketing brief template', 'how to write a marketing brief', 'agency brief'], ar: ['بريف تسويقي', 'نموذج بريف تسويقي', 'كيف اكتب بريف لوكالة', 'خطة تسويقية في صفحة واحدة'] },
  },
  {
    slug: 'cac-vs-ltv',
    published: LIVE, updated: LIVE,
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'CAC vs LTV: How Much Can You Pay for a Customer? | SayTamm', ar: 'تكلفة اكتساب العميل مقابل قيمته: كم تدفع لتكسب عميلاً؟ | قول تم' },
    desc: { en: 'Customer acquisition cost (CAC) and lifetime value (LTV) explained with a worked example, and how to use them to set ad budgets.', ar: 'شرح تكلفة اكتساب العميل CAC والقيمة الدائمة للعميل LTV بمثال محسوب، وكيف تستخدمهما لتحديد ميزانية الإعلانات.' },
    h1: { en: 'CAC vs LTV: how much can you pay for a customer?', ar: 'تكلفة اكتساب العميل مقابل قيمته الدائمة: كم تدفع لتكسب عميلاً؟' },
    answer: {
      en: 'CAC is what it costs in total to win a new customer; LTV is the margin that customer brings over the whole relationship. You can afford to pay more for a customer who buys again. As long as LTV comfortably exceeds CAC, and the cash comes back in a time you can carry, growth through advertising is healthy.',
      ar: 'تكلفة اكتساب العميل CAC هي التكلفة الكاملة لكسب عميل جديد، والقيمة الدائمة LTV هي الهامش الذي يحققه هذا العميل طوال علاقته بك. يمكنك أن تدفع أكثر لعميل يعود للشراء. وطالما تتجاوز القيمة الدائمة تكلفة الاكتساب بوضوح، ويعود المال في مدة تتحملها، فالنمو عبر الإعلانات صحي.',
    },
    body: {
      en: [
        { h: 'The two formulas', ul: ['CAC = all acquisition costs (ads, team, tools, agency) ÷ new customers', 'LTV = average margin per order × average number of orders per customer'] },
        { h: 'A worked example', ul: ['Average order margin after costs: 60', 'Customers order on average 3 times: LTV = 60 × 3 = 180', 'Acquisition costs in a month: 9,000 for 100 new customers: CAC = 90', 'LTV ÷ CAC = 180 ÷ 90 = 2'] },
        { h: 'How to use it', p: ['If a first order alone does not cover CAC, the business depends on repeat orders, so retention, email, WhatsApp and service become part of marketing. If LTV is low, raise order value or margin before raising ad spend.'] },
      ],
      ar: [
        { h: 'المعادلتان', ul: ['تكلفة اكتساب العميل = كل تكاليف الاكتساب (إعلانات وفريق وأدوات ووكالة) ÷ عدد العملاء الجدد', 'القيمة الدائمة = متوسط الهامش في الطلب × متوسط عدد الطلبات لكل عميل'] },
        { h: 'مثال محسوب', ul: ['متوسط هامش الطلب بعد التكاليف: 60', 'يطلب العميل 3 مرات في المتوسط: القيمة الدائمة = ⁦60 × 3 = 180⁩', 'تكاليف الاكتساب في شهر: 9,000 مقابل 100 عميل جديد: تكلفة الاكتساب = 90', 'القيمة الدائمة ÷ تكلفة الاكتساب = ⁦180 ÷ 90 = 2⁩'] },
        { h: 'كيف تستخدمهما؟', p: ['إذا لم يغطِّ الطلب الأول وحده تكلفة الاكتساب، فالنشاط يعتمد على تكرار الشراء، فيصبح الاحتفاظ بالعملاء والبريد وواتساب والخدمة جزءاً من التسويق. وإذا كانت القيمة الدائمة منخفضة، فارفع قيمة الطلب أو الهامش قبل رفع الإنفاق الإعلاني.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is CAC the same as CPA?', a: 'No. CPA usually counts ad spend per result inside an ad platform; CAC counts every cost of winning a new customer, including team, tools and fees.' },
        { q: 'What if I do not know my LTV yet?', a: 'Start with the margin on the first order and track repeat orders from now on. Even a rough LTV is better than budgeting on first-order revenue alone.' },
      ],
      ar: [
        { q: 'هل تكلفة اكتساب العميل هي تكلفة الاكتساب CPA؟', a: 'لا. CPA يحسب عادة الإنفاق الإعلاني لكل نتيجة داخل المنصة، أما CAC فيحسب كل تكاليف كسب عميل جديد، بما فيها الفريق والأدوات والأتعاب.' },
        { q: 'ماذا لو لم أكن أعرف القيمة الدائمة بعد؟', a: 'ابدأ بهامش الطلب الأول، وتتبع تكرار الشراء من الآن. حتى القيمة التقريبية أفضل من بناء الميزانية على إيراد الطلب الأول وحده.' },
      ],
    },
    services: ['analytics-growth', 'performance-marketing', 'digital-marketing-strategy'],
    terms: ['cac', 'ltv', 'cpa', 'aov'],
    keywords: { en: ['CAC vs LTV', 'customer acquisition cost', 'customer lifetime value formula'], ar: ['تكلفة اكتساب العميل', 'القيمة الدائمة للعميل', 'CAC LTV'] },
  },
];
