// Insights, batch 6 (2026-12-03): searches confirmed with Google autocomplete in Saudi Arabia and Egypt (Performance Max, ad copy,
// app marketing, delivery apps, Google Analytics and Tag Manager, keywords, site speed, abandoned carts, retention, X ads,
// content ideas, Instagram followers, click-to-WhatsApp ads, cafés and coffee, training courses).
// Platform facts come only from the platform's own pages (see `sources`), with the date read. No prices, no statistics, no guarantees.
import type { Article } from './articles';
const D = '2026-12-03';

export const BATCH6: Article[] = [
  {
    slug: 'performance-max-campaigns',
    published: D, updated: D,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'Performance Max Campaigns: How They Work and When to Use Them | SayTamm', ar: 'حملات Performance Max: كيف تعمل ومتى تستخدمها؟ | قول تم' },
    desc: { en: 'What Google’s Performance Max campaigns are, where the ads run, what you need to give them (goals, assets, audience signals, product feed) and how to judge the results.', ar: 'ما هي حملات Performance Max من جوجل، وأين تظهر الإعلانات، وماذا تحتاج أن تعطيها (الأهداف والملفات وإشارات الجمهور وملف المنتجات)، وكيف تحكم على نتائجها.' },
    h1: { en: 'Performance Max campaigns: how they work and when to use them', ar: 'حملات Performance Max: كيف تعمل ومتى تستخدمها؟' },
    answer: {
      en: 'Performance Max is a goal-based Google Ads campaign that runs across all Google Ads inventory, including YouTube, Display, Search, Discover, Gmail and Maps, from one campaign. You give it conversion goals, creative assets, audience signals and, for stores, a product feed; Google’s automation decides where and to whom to show the ads. It works best with reliable conversion tracking and enough conversions to learn from.',
      ar: 'Performance Max حملة في إعلانات جوجل مبنية على الهدف، تعرض إعلاناتك في كل مساحات جوجل الإعلانية، ومنها يوتيوب والشبكة الإعلانية والبحث وDiscover وGmail والخرائط، من حملة واحدة. تعطيها أهداف التحويل، والملفات الإبداعية، وإشارات الجمهور، وملف المنتجات للمتاجر، ثم تقرر أتمتة جوجل أين ولمن تعرض الإعلان. وتعمل أفضل مع قياس تحويلات موثوق وعدد كافٍ من التحويلات لتتعلم منه.',
    },
    body: {
      en: [
        { h: 'What you give the campaign', ul: ['Conversion goals, with an optional target cost per acquisition or target ROAS', 'Creative assets: headlines, descriptions, images, videos and logos', 'Audience signals: your customer lists, site visitors and the searches your buyers make', 'For online stores, a product feed through Google Merchant Center', 'Budget and brand safety settings, such as brand and placement exclusions'] },
        { h: 'When Performance Max makes sense', ul: ['You sell online and have a clean product feed', 'Conversion tracking is set up and checked', 'You want reach across Google beyond search', 'You already run keyword Search campaigns and want to add to them, not replace them'] },
        { h: 'How to judge it', p: ['Compare the orders or qualified leads it brings with what your store or CRM confirms, not only the platform’s own numbers. Check the search terms and asset reports, and watch how much of the result comes from people already searching for your brand name.'] },
      ],
      ar: [
        { h: 'ماذا تعطي الحملة؟', ul: ['أهداف التحويل، مع تكلفة اكتساب مستهدفة أو عائد إنفاق مستهدف اختيارياً', 'ملفات إبداعية: عناوين وأوصاف وصور وفيديوهات وشعارات', 'إشارات الجمهور: قوائم عملائك، وزوار موقعك، وعمليات البحث التي يقوم بها مشتروك', 'للمتاجر الإلكترونية، ملف المنتجات عبر Google Merchant Center', 'الميزانية وإعدادات أمان العلامة، مثل استبعاد علامات أو أماكن ظهور'] },
        { h: 'متى تكون Performance Max مناسبة؟', ul: ['تبيع أونلاين ولديك ملف منتجات نظيف', 'قياس التحويلات مُعدّ ومُراجَع', 'تريد الوصول عبر جوجل خارج البحث', 'لديك حملات بحث بالكلمات المفتاحية وتريد الإضافة إليها لا استبدالها'] },
        { h: 'كيف تحكم عليها؟', p: ['قارن الطلبات أو العملاء المؤهلين الذين تجلبهم بما يؤكده متجرك أو نظام عملائك، لا بأرقام المنصة وحدها. راجع تقارير عبارات البحث والملفات الإبداعية، وانتبه لنسبة النتائج التي تأتي ممن يبحثون عن اسم علامتك أصلاً.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does Performance Max replace Search campaigns?', a: 'Google describes it as a way to complement keyword-based Search campaigns. Many accounts keep both, with Search covering the most important keywords.' },
        { q: 'Is Performance Max good for a new account?', a: 'It learns from conversions, so it struggles without reliable tracking and some conversion history. Start by fixing measurement and running a focused Search campaign.' },
      ],
      ar: [
        { q: 'هل تستبدل Performance Max حملات البحث؟', a: 'تصفها جوجل بأنها طريقة لاستكمال حملات البحث بالكلمات المفتاحية. وكثير من الحسابات تحتفظ بالاثنتين، مع ترك أهم الكلمات لحملات البحث.' },
        { q: 'هل تناسب Performance Max حساباً جديداً؟', a: 'هي تتعلم من التحويلات، لذلك تتعثر دون قياس موثوق وسجل تحويلات. ابدأ بإصلاح القياس وتشغيل حملة بحث مركّزة.' },
      ],
    },
    services: ['performance-marketing', 'analytics-growth', 'media-production'],
    terms: ['roas', 'cpa', 'bid-strategy', 'conversion'],
    keywords: { en: ['Performance Max campaigns', 'Performance Max Google Ads', 'Google Ads for online stores'], ar: ['performance max', 'حملات performance max', 'performance max google ads', 'اعلانات جوجل للمتاجر الالكترونية'] },
    sources: [{ label: { en: 'Google Ads Help: about Performance Max campaigns', ar: 'مساعدة إعلانات جوجل: حملات Performance Max' }, url: 'https://support.google.com/google-ads/answer/10724817', read: D }],
  },
  {
    slug: 'how-to-write-ad-copy',
    published: D, updated: D,
    topic: { en: 'Content', ar: 'المحتوى' },
    title: { en: 'How to Write Ad Copy That Sells, in Arabic and English | SayTamm', ar: 'كيف تكتب إعلاناً يبيع؟ كتابة المحتوى الإعلاني | قول تم' },
    desc: { en: 'A practical way to write ad copy for social and search ads: one message, the buyer’s words, the hook, proof, the offer and the call to action, with Arabic tips and where AI helps.', ar: 'طريقة عملية لكتابة نص الإعلان على السوشيال والبحث: رسالة واحدة، وكلمات المشتري، والافتتاحية، والدليل، والعرض، والدعوة للإجراء، مع نصائح للعربية وأين يساعد الذكاء الاصطناعي.' },
    h1: { en: 'How to write ad copy that sells', ar: 'كيف تكتب إعلاناً يبيع؟' },
    answer: {
      en: 'Good ad copy says one thing to one person: who it is for, what problem it solves, why to believe it and what to do next. Use the words your buyers use, open with the problem or the result, add a proof point you can support, make the offer clear and end with one call to action. Write several versions and let the results choose.',
      ar: 'نص الإعلان الجيد يقول شيئاً واحداً لشخص واحد: لمن هو، وما المشكلة التي يحلها، ولماذا تصدقه، وماذا تفعل الآن. استخدم كلمات مشتريك، وابدأ بالمشكلة أو النتيجة، وأضف دليلاً تستطيع إثباته، ووضّح العرض، واختم بدعوة واحدة للإجراء. اكتب عدة نسخ ودع النتائج تختار.',
    },
    body: {
      en: [
        { h: 'A simple structure', ol: ['The hook: the problem, the result or a question in the first line', 'The point: what you offer, in one sentence', 'The proof: a review, a demonstration or a fact you can support', 'The offer: price, bundle, delivery or a reason to act now', 'The call to action: one clear next step'] },
        { h: 'Writing in Arabic', ul: ['Write natively; do not translate English copy line by line', 'Choose the dialect for the audience and platform, and keep it consistent', 'Short lines read better on phones', 'Keep brand and product names in their official spelling'] },
        { h: 'Rules to keep the ad approved and honest', ul: ['No claims you cannot prove, and no guaranteed results', 'Check each platform’s advertising policies for your category', 'Make sure the landing page says what the ad promises'] },
        { h: 'Where AI helps', p: ['AI tools are useful for drafting many versions quickly and for changing length and tone. A person who knows the market should still choose, edit and check every line before it runs.'] },
      ],
      ar: [
        { h: 'هيكل بسيط', ol: ['الافتتاحية: المشكلة أو النتيجة أو سؤال في السطر الأول', 'الفكرة: ماذا تقدم، في جملة واحدة', 'الدليل: تقييم أو عرض عملي أو معلومة تستطيع إثباتها', 'العرض: السعر أو الباقة أو التوصيل أو سبب للتحرك الآن', 'الدعوة للإجراء: خطوة واحدة واضحة'] },
        { h: 'الكتابة بالعربية', ul: ['اكتب بالعربية أصلاً، ولا تترجم النص الإنجليزي سطراً بسطر', 'اختر اللهجة حسب الجمهور والمنصة، والتزم بها', 'السطور القصيرة أسهل قراءة على الجوال', 'احتفظ بأسماء العلامات والمنتجات بكتابتها الرسمية'] },
        { h: 'قواعد تحافظ على قبول الإعلان وصدقه', ul: ['لا ادعاءات لا تستطيع إثباتها، ولا ضمان للنتائج', 'راجع سياسات الإعلان في كل منصة لفئة نشاطك', 'تأكد أن صفحة الهبوط تقول ما يعد به الإعلان'] },
        { h: 'أين يساعد الذكاء الاصطناعي؟', p: ['أدوات الذكاء الاصطناعي مفيدة لكتابة نسخ كثيرة بسرعة، وتغيير الطول والنبرة. لكن يجب أن يختار شخص يعرف السوق ويعدّل ويراجع كل سطر قبل النشر.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Long or short ad copy?', a: 'It depends on the price and how much the buyer needs to know. Test both; for a simple product short copy often wins, for a considered purchase longer copy can.' },
        { q: 'How many versions should I test?', a: 'Two to four different messages at a time, changing the idea rather than a single word, so the results teach you something.' },
      ],
      ar: [
        { q: 'نص طويل أم قصير؟', a: 'يعتمد على السعر وكم يحتاج المشتري أن يعرف. اختبر الاثنين؛ في المنتج البسيط ينجح النص القصير غالباً، وفي الشراء الذي يحتاج تفكيراً قد ينجح الأطول.' },
        { q: 'كم نسخة أختبر؟', a: 'من رسالتين إلى أربع في المرة، مع تغيير الفكرة لا كلمة واحدة، حتى تتعلم شيئاً من النتائج.' },
      ],
    },
    services: ['content-marketing', 'performance-marketing', 'social-media-marketing'],
    terms: ['ab-test', 'ctr', 'creative-fatigue', 'landing-page'],
    keywords: { en: ['how to write ad copy', 'ad copywriting Arabic', 'write an ad with AI'], ar: ['كتابة إعلان', 'كتابة محتوى اعلاني', 'كيفية كتابة محتوى اعلاني', 'كتابة اعلان بالذكاء الاصطناعي', 'كتابة محتوى إعلاني بالذكاء الاصطناعي'] },
  },
  {
    slug: 'app-marketing',
    published: D, updated: D,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'App Marketing: How to Get Installs That Stay | SayTamm', ar: 'تسويق التطبيقات: كيف تحصل على تثبيتات تبقى؟ | قول تم' },
    desc: { en: 'How to market a mobile app in Saudi Arabia and Egypt: the store listing, app install campaigns, measuring in-app actions, and keeping users after the first open.', ar: 'كيف تسوّق تطبيق جوال في السعودية ومصر: صفحة المتجر، وحملات تثبيت التطبيقات، وقياس الأفعال داخل التطبيق، والاحتفاظ بالمستخدمين بعد أول فتح.' },
    h1: { en: 'App marketing: how to get installs that stay', ar: 'تسويق التطبيقات: كيف تحصل على تثبيتات تبقى؟' },
    answer: {
      en: 'App marketing is more than installs. Make the store page convincing, measure what users do after they install (sign-ups, first order, subscription), run install campaigns optimised for those actions rather than the cheapest install, and bring users back with useful notifications and re-engagement campaigns. Judge the channel by the users who stay and pay.',
      ar: 'تسويق التطبيقات أكبر من التثبيتات. اجعل صفحة المتجر مقنعة، وقِس ما يفعله المستخدم بعد التثبيت (التسجيل وأول طلب والاشتراك)، وشغّل حملات تثبيت محسّنة لهذه الأفعال لا لأرخص تثبيت، وأعد المستخدمين بإشعارات مفيدة وحملات إعادة تفاعل. واحكم على القناة بالمستخدمين الذين يبقون ويدفعون.',
    },
    body: {
      en: [
        { h: 'The store page comes first', ul: ['A name and subtitle that say what the app does', 'Screenshots that show the main benefit in the first two images', 'A short video where it helps', 'Arabic and English listings written for each audience', 'Replies to reviews, especially complaints'] },
        { h: 'Install campaigns', ul: ['Google App campaigns run across Search, Google Play, YouTube, Discover and the Display Network', 'Google offers App campaigns for installs, for engagement with existing users, and for pre-registration before launch', 'Meta, TikTok and Snapchat also offer app install objectives', 'Optimise towards in-app actions once you have enough of them'] },
        { h: 'Measure beyond the install', p: ['Set up a mobile measurement or analytics tool that records sign-ups, first purchases and retention by campaign. An install that never opens the app twice is not a customer.'] },
      ],
      ar: [
        { h: 'صفحة المتجر أولاً', ul: ['اسم وعنوان فرعي يقولان ماذا يفعل التطبيق', 'لقطات شاشة تُظهر الفائدة الأساسية في أول صورتين', 'فيديو قصير حيث يفيد', 'صفحة بالعربية وأخرى بالإنجليزية مكتوبة لكل جمهور', 'الرد على التقييمات، خصوصاً الشكاوى'] },
        { h: 'حملات التثبيت', ul: ['حملات التطبيقات من جوجل تعمل عبر البحث وGoogle Play ويوتيوب وDiscover والشبكة الإعلانية', 'تقدم جوجل حملات للتثبيت، وللتفاعل مع المستخدمين الحاليين، وللتسجيل المسبق قبل الإطلاق', 'وتقدم ميتا وتيك توك وسناب شات أيضاً أهدافاً لتثبيت التطبيقات', 'وجّه الحملات نحو الأفعال داخل التطبيق حين يصبح عددها كافياً'] },
        { h: 'قِس ما بعد التثبيت', p: ['جهّز أداة قياس أو تحليلات للتطبيق تسجل التسجيلات وأول شراء ومعدل البقاء حسب الحملة. فالتثبيت الذي لا يفتح التطبيق مرة ثانية ليس عميلاً.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I pay for installs or for in-app actions?', a: 'Start with installs to gather data, then move to optimising for sign-ups or purchases as soon as volume allows.' },
        { q: 'How do I bring back users who stopped opening the app?', a: 'Use relevant notifications and messages they agreed to receive, and re-engagement campaigns aimed at people who already installed the app.' },
      ],
      ar: [
        { q: 'أدفع مقابل التثبيت أم مقابل الأفعال داخل التطبيق؟', a: 'ابدأ بالتثبيت لجمع البيانات، ثم انتقل إلى التحسين نحو التسجيل أو الشراء بمجرد أن يسمح العدد.' },
        { q: 'كيف أعيد المستخدمين الذين توقفوا عن فتح التطبيق؟', a: 'استخدم إشعارات ورسائل مناسبة وافقوا على تلقيها، وحملات إعادة تفاعل موجهة لمن ثبّت التطبيق بالفعل.' },
      ],
    },
    services: ['performance-marketing', 'analytics-growth', 'digital-marketing-strategy'],
    terms: ['cpa', 'ltv', 'retargeting', 'conversion'],
    keywords: { en: ['app marketing', 'how to market a mobile app', 'app install campaigns'], ar: ['تسويق التطبيقات', 'كيف اسوق تطبيق', 'تسويق تطبيقات الجوال', 'اعلانات تثبيت التطبيقات'] },
    sources: [{ label: { en: 'Google Ads Help: about App campaigns', ar: 'مساعدة إعلانات جوجل: حملات التطبيقات' }, url: 'https://support.google.com/google-ads/answer/6247380', read: D }],
  },
  {
    slug: 'restaurant-marketing-on-delivery-apps',
    published: D, updated: D,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Restaurant Marketing on Delivery Apps: Get Chosen More | SayTamm', ar: 'تسويق المطاعم على تطبيقات التوصيل: كيف يختارك العميل؟ | قول تم' },
    desc: { en: 'How restaurants in Saudi Arabia and Egypt can sell more on delivery apps: menu photos, the menu itself, ratings, offers, prep time and bringing customers to order directly.', ar: 'كيف تبيع المطاعم في السعودية ومصر أكثر على تطبيقات التوصيل: صور الأطباق، وترتيب المنيو، والتقييمات، والعروض، ووقت التحضير، وجذب العملاء للطلب المباشر.' },
    h1: { en: 'Restaurant marketing on delivery apps', ar: 'تسويق المطاعم على تطبيقات التوصيل' },
    answer: {
      en: 'On a delivery app, customers choose in seconds from a photo, a rating and a delivery time. Use real, appetising photos of every dish, a short menu with clear names and best-sellers first, protect your rating with accurate orders and fast prep, use the app’s own offers and ads selectively, and give customers a reason to follow you and order directly next time.',
      ar: 'على تطبيق التوصيل يختار العميل في ثوانٍ من صورة وتقييم ووقت توصيل. استخدم صوراً حقيقية وشهية لكل طبق، ومنيو قصيراً بأسماء واضحة والأكثر طلباً أولاً، واحمِ تقييمك بطلبات دقيقة وتحضير سريع، واستخدم عروض التطبيق وإعلاناته بانتقاء، وامنح العميل سبباً ليتابعك ويطلب منك مباشرة في المرة القادمة.',
    },
    body: {
      en: [
        { h: 'What decides the order', ul: ['The main photo and the dish photos', 'Your rating and recent reviews', 'Delivery time and fees', 'A clear, short menu with prices that make sense', 'An offer that is worth tapping'] },
        { h: 'Fix the basics first', ol: ['Photograph every dish properly, as it arrives, not as a staged image it cannot match', 'Put best-sellers and combos at the top', 'Write names and descriptions customers understand, in Arabic and English', 'Keep the menu and availability up to date so orders are not cancelled', 'Package food so it arrives hot and intact'] },
        { h: 'Offers, ads and your own channels', p: ['Use the app’s discounts and paid placements on the times and dishes that bring profit, and check each app’s partner terms before committing. Alongside, build your own Instagram, TikTok and Google Business Profile, so new customers find you directly and you are not dependent on one app.'] },
      ],
      ar: [
        { h: 'ما الذي يحدد الطلب؟', ul: ['الصورة الرئيسية وصور الأطباق', 'تقييمك وآخر المراجعات', 'وقت التوصيل ورسومه', 'منيو واضح وقصير بأسعار منطقية', 'عرض يستحق الضغط عليه'] },
        { h: 'أصلح الأساسيات أولاً', ol: ['صوّر كل طبق جيداً كما يصل للعميل، لا صورة مصطنعة لا يطابقها', 'ضع الأكثر طلباً والوجبات المجمعة في الأعلى', 'اكتب أسماء وأوصافاً يفهمها العميل بالعربية والإنجليزية', 'حدّث المنيو والتوفر باستمرار حتى لا تُلغى الطلبات', 'غلّف الطعام ليصل ساخناً وسليماً'] },
        { h: 'العروض والإعلانات وقنواتك الخاصة', p: ['استخدم خصومات التطبيق ومساحاته المدفوعة في الأوقات والأطباق التي تحقق ربحاً، وراجع شروط الشراكة في كل تطبيق قبل الالتزام. وبالتوازي ابنِ حساباتك على إنستغرام وتيك توك وملفك على جوجل، ليجدك العملاء الجدد مباشرة ولا تعتمد على تطبيق واحد.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are delivery app ads worth it?', a: 'They can be on dishes with a healthy margin after the app’s commission. Track orders and profit per dish during the campaign, not only the number of orders.' },
        { q: 'How do I improve a low rating?', a: 'Find the cause in the reviews, usually missing items, cold food or delays, fix it in the kitchen and packaging, and reply politely to complaints.' },
      ],
      ar: [
        { q: 'هل تستحق إعلانات تطبيقات التوصيل؟', a: 'قد تستحق على الأطباق ذات الهامش الجيد بعد عمولة التطبيق. تتبع الطلبات والربح لكل طبق خلال الحملة، لا عدد الطلبات وحده.' },
        { q: 'كيف أحسّن تقييماً منخفضاً؟', a: 'اعرف السبب من المراجعات، وغالباً يكون أصنافاً ناقصة أو طعاماً بارداً أو تأخيراً، وأصلحه في المطبخ والتغليف، ورد على الشكاوى بلطف.' },
      ],
    },
    services: ['media-production', 'social-media-marketing', 'performance-marketing'],
    terms: ['aov', 'conversion-rate', 'cpa'],
    keywords: { en: ['restaurant marketing on delivery apps', 'HungerStation restaurant', 'Talabat restaurant marketing'], ar: ['تسويق المطاعم على تطبيقات التوصيل', 'هنقرستيشن مطعم', 'طلبات المطاعم', 'تسويق مطعم اونلاين'] },
  },
  {
    slug: 'google-analytics-4-guide',
    published: D, updated: D,
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'Google Analytics 4 and Tag Manager: A Practical Guide | SayTamm', ar: 'جوجل أناليتكس 4 وTag Manager: دليل عملي | قول تم' },
    desc: { en: 'What Google Analytics 4 measures, how events and key events work, what Google Tag Manager does, and the first reports a marketing team should set up.', ar: 'ماذا يقيس جوجل أناليتكس 4، وكيف تعمل الأحداث والأحداث الرئيسية، وماذا تفعل أداة Google Tag Manager، وأول التقارير التي يجهزها فريق التسويق.' },
    h1: { en: 'Google Analytics 4 and Tag Manager: a practical guide', ar: 'جوجل أناليتكس 4 وTag Manager: دليل عملي' },
    answer: {
      en: 'Google Analytics 4 is Google’s current analytics product; it replaced Universal Analytics and records website and app activity as events. Mark the events that matter to the business, such as purchases and leads, as key events. Google Tag Manager is a separate free tool that lets you add and manage tracking tags, including Analytics and ad pixels, without editing the site’s code each time.',
      ar: 'جوجل أناليتكس 4 هو منتج التحليلات الحالي من جوجل، وقد حل محل Universal Analytics، ويسجل نشاط الموقع والتطبيق في صورة أحداث. حدد الأحداث المهمة للنشاط، مثل الشراء والعملاء المحتملين، كأحداث رئيسية. أما Google Tag Manager فأداة مجانية منفصلة تسمح بإضافة وسوم التتبع وإدارتها، ومنها أناليتكس وبكسلات الإعلانات، دون تعديل كود الموقع في كل مرة.',
    },
    body: {
      en: [
        { h: 'How GA4 sees your site', ul: ['Everything is an event: a page view, a scroll, a click, an add to cart, a purchase', 'Website and app data can sit in one property', 'Events that matter to the business are marked as key events', 'In Google’s current wording, a “conversion” is the action used to measure and optimise ad campaigns'] },
        { h: 'What Tag Manager does', ul: ['You add its code to the site once', 'Then you add and change tags, such as GA4, Google Ads and other ad platforms, from its interface', 'Triggers decide when each tag fires, for example on a purchase confirmation page', 'A preview mode lets you test before publishing changes'] },
        { h: 'The first setup a marketing team needs', ol: ['GA4 installed on every page, through Tag Manager or your store platform', 'Ecommerce or lead events with values', 'Key events marked for purchases and qualified leads', 'UTM tags on every campaign link', 'A simple report by channel and campaign that the team reviews every week'] },
      ],
      ar: [
        { h: 'كيف يرى GA4 موقعك؟', ul: ['كل شيء حدث: مشاهدة صفحة، تمرير، نقرة، إضافة للسلة، شراء', 'يمكن جمع بيانات الموقع والتطبيق في خاصية واحدة', 'الأحداث المهمة للنشاط تُحدد كأحداث رئيسية', 'وفي صياغة جوجل الحالية، «التحويل» هو الفعل المستخدم لقياس الحملات الإعلانية وتحسينها'] },
        { h: 'ماذا يفعل Tag Manager؟', ul: ['تضيف كوده إلى الموقع مرة واحدة', 'ثم تضيف الوسوم وتعدّلها، مثل GA4 وإعلانات جوجل ومنصات الإعلان الأخرى، من واجهته', 'المشغّلات تحدد متى يعمل كل وسم، مثلاً في صفحة تأكيد الشراء', 'ووضع المعاينة يسمح بالاختبار قبل نشر التغييرات'] },
        { h: 'أول إعداد يحتاجه فريق التسويق', ol: ['GA4 مثبت في كل الصفحات، عبر Tag Manager أو منصة متجرك', 'أحداث التجارة الإلكترونية أو العملاء المحتملين مع قيمها', 'أحداث رئيسية محددة للشراء والعملاء المؤهلين', 'وسوم UTM على كل رابط حملة', 'تقرير بسيط حسب القناة والحملة يراجعه الفريق كل أسبوع'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why does GA4 show fewer sales than my store?', a: 'Blocked cookies, consent choices, ad blockers and set-up gaps all reduce what analytics records. Keep the store as the source of truth for orders and use GA4 for trends and channels.' },
        { q: 'Do I need Tag Manager if my store has a built-in integration?', a: 'Not always. Built-in integrations are fine for the basics; Tag Manager helps when you manage several tags or need custom events.' },
      ],
      ar: [
        { q: 'لماذا يُظهر GA4 مبيعات أقل من متجري؟', a: 'حظر ملفات الارتباط، واختيارات الموافقة، وأدوات حظر الإعلانات، ونواقص الإعداد، كلها تقلل ما تسجله التحليلات. اعتمد المتجر كمصدر للحقيقة في الطلبات، واستخدم GA4 للاتجاهات والقنوات.' },
        { q: 'هل أحتاج Tag Manager إذا كان لمتجري تكامل جاهز؟', a: 'ليس دائماً. التكاملات الجاهزة تكفي للأساسيات، ويفيد Tag Manager حين تدير وسوماً كثيرة أو تحتاج أحداثاً مخصصة.' },
      ],
    },
    services: ['analytics-growth', 'website-development-cro', 'performance-marketing'],
    terms: ['key-events', 'utm', 'attribution', 'conversion', 'pixel'],
    keywords: { en: ['Google Analytics 4 guide', 'what is Google Tag Manager', 'GA4 key events'], ar: ['جوجل اناليتكس', 'google analytics 4', 'google tag manager ماهو', 'شرح جوجل اناليتكس'] },
    sources: [
      { label: { en: 'Analytics Help: introducing the next generation of Google Analytics', ar: 'مساعدة أناليتكس: الجيل الجديد من جوجل أناليتكس' }, url: 'https://support.google.com/analytics/answer/10089681', read: D },
      { label: { en: 'Analytics Help: conversions vs. key events', ar: 'مساعدة أناليتكس: التحويلات والأحداث الرئيسية' }, url: 'https://support.google.com/analytics/answer/13965727', read: D },
      { label: { en: 'Tag Manager Help: get started with Tag Manager', ar: 'مساعدة Tag Manager: البدء مع Tag Manager' }, url: 'https://support.google.com/tagmanager/answer/6102821', read: D },
    ],
  },
  {
    slug: 'keyword-research',
    published: D, updated: D,
    topic: { en: 'Search and AI', ar: 'البحث والذكاء الاصطناعي' },
    title: { en: 'Keyword Research: Finding the Words Your Buyers Search | SayTamm', ar: 'البحث عن الكلمات المفتاحية: كيف تعرف ما يبحث عنه عملاؤك؟ | قول تم' },
    desc: { en: 'How to research keywords in Arabic and English for SEO and Google Ads: sources, search intent, Saudi and Egyptian wording, grouping keywords into pages, and what to avoid.', ar: 'كيف تبحث عن الكلمات المفتاحية بالعربية والإنجليزية لتحسين محركات البحث وإعلانات جوجل: المصادر، ونية البحث، والصياغة السعودية والمصرية، وتوزيع الكلمات على الصفحات، وما يجب تجنبه.' },
    h1: { en: 'Keyword research: finding the words your buyers search', ar: 'البحث عن الكلمات المفتاحية: كيف تعرف ما يبحث عنه عملاؤك؟' },
    answer: {
      en: 'Keyword research means finding the exact words buyers type when they look for what you sell, then deciding which page answers each one. Start from your customers’ own words, expand with Google’s suggestions, Search Console and Google Keyword Planner, sort the keywords by intent (learning, comparing, buying), and give each group one page. In Arabic, check spelling variants and dialect.',
      ar: 'البحث عن الكلمات المفتاحية يعني أن تعرف الكلمات التي يكتبها المشترون بالضبط حين يبحثون عما تبيعه، ثم تحدد أي صفحة تجيب عن كل منها. ابدأ من كلمات عملائك، ثم وسّع باقتراحات جوجل وSearch Console ومخطط الكلمات الرئيسية من جوجل، وصنّف الكلمات حسب النية (تعلّم أو مقارنة أو شراء)، وخصص لكل مجموعة صفحة واحدة. وفي العربية راجع اختلاف الكتابة واللهجة.',
    },
    body: {
      en: [
        { h: 'Where keywords come from', ul: ['Customer questions to sales, WhatsApp and customer service', 'Google’s autocomplete and “People also ask”', 'Google Search Console, once the site is live', 'Google Keyword Planner, which suggests keywords and shows estimated monthly searches and cost', 'Competitors’ pages and the words in their titles'] },
        { h: 'Sort by intent', ul: ['Learning: “what is”, “how to”, guides', 'Comparing: “best”, “vs”, “prices”, reviews', 'Buying: the product or service with a city or “near me”', 'Each intent needs a different page: an article, a comparison, or a service or product page'] },
        { h: 'Arabic details that matter', ul: ['Spelling variants such as ة and ه, ى and ي, and with or without hamza', 'Saudi and Egyptian wording for the same thing', 'English or Arabizi terms people type for brands and platforms', 'Plurals and question forms'] },
        { h: 'From keywords to pages', p: ['Group keywords with the same intent, choose one page for each group, and use the main keyword naturally in the title, the first heading and the opening answer. Avoid several pages targeting the same search.'] },
      ],
      ar: [
        { h: 'من أين تأتي الكلمات المفتاحية؟', ul: ['أسئلة العملاء للمبيعات وواتساب وخدمة العملاء', 'الإكمال التلقائي في جوجل و«أسئلة ذات صلة»', 'Google Search Console بعد أن يصبح الموقع حياً', 'مخطط الكلمات الرئيسية من جوجل، الذي يقترح كلمات ويُظهر تقدير البحث الشهري وتكلفته', 'صفحات المنافسين والكلمات في عناوينها'] },
        { h: 'صنّفها حسب النية', ul: ['التعلّم: «ما هو» و«كيف» والأدلة', 'المقارنة: «أفضل» و«مقارنة» و«أسعار» والتقييمات', 'الشراء: المنتج أو الخدمة مع المدينة أو «بالقرب مني»', 'وكل نية تحتاج صفحة مختلفة: مقالاً أو مقارنة أو صفحة خدمة أو منتج'] },
        { h: 'تفاصيل عربية مهمة', ul: ['اختلاف الكتابة مثل ة وه، وى وي، والهمزة', 'الصياغة السعودية والمصرية للشيء نفسه', 'الكلمات الإنجليزية أو المكتوبة بحروف لاتينية التي يكتبها الناس للعلامات والمنصات', 'صيغ الجمع والأسئلة'] },
        { h: 'من الكلمات إلى الصفحات', p: ['اجمع الكلمات ذات النية الواحدة، واختر صفحة واحدة لكل مجموعة، واستخدم الكلمة الرئيسية بشكل طبيعي في العنوان وأول عنوان فرعي والإجابة الافتتاحية. وتجنب أن تستهدف عدة صفحات البحث نفسه.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I target the keywords with the most searches?', a: 'Not first. Broad keywords are competitive and often vague. Specific keywords with buying intent usually bring better visitors sooner.' },
        { q: 'Is keyword research only for SEO?', a: 'No. The same research guides Google Ads, content plans, product names and even the words used in social ads.' },
      ],
      ar: [
        { q: 'هل أستهدف الكلمات الأعلى بحثاً؟', a: 'ليس في البداية. الكلمات العامة عليها منافسة كبيرة وغالباً غامضة. والكلمات المحددة التي تحمل نية شراء تجلب زواراً أفضل وأسرع عادة.' },
        { q: 'هل البحث عن الكلمات للسيو فقط؟', a: 'لا. البحث نفسه يوجّه إعلانات جوجل، وخطط المحتوى، وأسماء المنتجات، وحتى الكلمات في إعلانات السوشيال.' },
      ],
    },
    services: ['seo', 'content-marketing', 'performance-marketing'],
    terms: ['seo', 'geo', 'cpc'],
    keywords: { en: ['keyword research', 'Arabic keyword research', 'Google Keyword Planner'], ar: ['كلمات مفتاحية', 'البحث عن الكلمات المفتاحية', 'كلمات مفتاحية keywords', 'كلمات مفتاحية جاهزة', 'مخطط الكلمات الرئيسية'] },
    sources: [{ label: { en: 'Google Ads Help: use Keyword Planner', ar: 'مساعدة إعلانات جوجل: استخدام مخطط الكلمات الرئيسية' }, url: 'https://support.google.com/google-ads/answer/7337243', read: D }],
  },
  {
    slug: 'website-speed',
    published: D, updated: D,
    topic: { en: 'Websites', ar: 'المواقع' },
    title: { en: 'Website Speed: How to Test It and What to Fix First | SayTamm', ar: 'سرعة الموقع: كيف تقيسها وماذا تصلح أولاً؟ | قول تم' },
    desc: { en: 'How to test website speed with Google’s tools, what the Core Web Vitals mean (LCP, INP, CLS) and their recommended targets, and the fixes that matter most for stores and landing pages.', ar: 'كيف تقيس سرعة موقعك بأدوات جوجل، وماذا تعني مؤشرات Core Web Vitals (LCP وINP وCLS) والأهداف الموصى بها، وأهم الإصلاحات للمتاجر وصفحات الهبوط.' },
    h1: { en: 'Website speed: how to test it and what to fix first', ar: 'سرعة الموقع: كيف تقيسها وماذا تصلح أولاً؟' },
    answer: {
      en: 'Test your pages with Google PageSpeed Insights and the Core Web Vitals report in Search Console. Google recommends that the largest content loads within 2.5 seconds (LCP), the page responds to taps within 200 milliseconds (INP) and the layout does not shift (CLS of 0.1 or less), measured at the 75th percentile of visits. Usually the biggest gains come from lighter images, fewer scripts and good hosting.',
      ar: 'اختبر صفحاتك بأداة PageSpeed Insights من جوجل وتقرير Core Web Vitals في Search Console. وتوصي جوجل بأن يظهر أكبر محتوى في الصفحة خلال 2.5 ثانية (LCP)، وأن تستجيب الصفحة للمس خلال 200 جزء من الثانية (INP)، وألا يتحرك التصميم أثناء التحميل (CLS بقيمة 0.1 أو أقل)، مقاسة عند الشريحة المئوية 75 من الزيارات. وغالباً يأتي أكبر تحسن من الصور الأخف، والسكربتات الأقل، والاستضافة الجيدة.',
    },
    body: {
      en: [
        { h: 'The three Core Web Vitals', ul: ['LCP, Largest Contentful Paint: loading. Target 2.5 seconds or less', 'INP, Interaction to Next Paint: responsiveness. Target 200 milliseconds or less', 'CLS, Cumulative Layout Shift: visual stability. Target 0.1 or less', 'Google suggests measuring at the 75th percentile of page loads, on mobile and desktop separately'] },
        { h: 'What to fix first', ol: ['Compress images and serve modern formats at the right size', 'Remove apps, widgets and tracking scripts you no longer use', 'Load the main image and fonts early; delay what is below the fold', 'Reserve space for images, banners and pop-ups so the page does not jump', 'Use good hosting and a content delivery network for visitors across the region'] },
        { h: 'Test like your customers', p: ['Most visitors in Saudi Arabia and Egypt arrive on phones, often from ads. Test the landing pages your campaigns use, on mobile, not only the homepage on a fast office connection.'] },
      ],
      ar: [
        { h: 'مؤشرات Core Web Vitals الثلاثة', ul: ['LCP، أكبر عرض للمحتوى: سرعة التحميل. الهدف 2.5 ثانية أو أقل', 'INP، التفاعل حتى العرض التالي: سرعة الاستجابة. الهدف 200 جزء من الثانية أو أقل', 'CLS، الإزاحة التراكمية للتصميم: ثبات الصفحة. الهدف 0.1 أو أقل', 'وتقترح جوجل القياس عند الشريحة المئوية 75 من مرات تحميل الصفحة، للجوال والكمبيوتر كلٌ على حدة'] },
        { h: 'ماذا تصلح أولاً؟', ol: ['اضغط الصور واعرضها بصيغ حديثة وبالمقاس المناسب', 'احذف التطبيقات والإضافات وسكربتات التتبع التي لم تعد تستخدمها', 'حمّل الصورة الرئيسية والخطوط مبكراً، وأخّر ما هو أسفل الشاشة', 'احجز مساحة للصور والبانرات والنوافذ المنبثقة حتى لا تقفز الصفحة', 'استخدم استضافة جيدة وشبكة توصيل محتوى للزوار في المنطقة'] },
        { h: 'اختبر كما يزورك عملاؤك', p: ['معظم الزوار في السعودية ومصر يأتون من الجوال، وكثير منهم من الإعلانات. اختبر صفحات الهبوط التي تستخدمها حملاتك على الجوال، لا الصفحة الرئيسية وحدها على اتصال المكتب السريع.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does speed affect Google rankings?', a: 'Google includes Core Web Vitals in how it assesses page experience, but relevant, helpful content still matters most. Speed also affects how many ad visitors stay and buy.' },
        { q: 'My PageSpeed score changes every time. Why?', a: 'Lab tests vary with network and server conditions. Look at the field data from real visits, where available, and test several times.' },
      ],
      ar: [
        { q: 'هل تؤثر السرعة في ترتيب جوجل؟', a: 'تدخل مؤشرات Core Web Vitals ضمن تقييم جوجل لتجربة الصفحة، لكن المحتوى المفيد والمناسب يبقى الأهم. والسرعة تؤثر أيضاً في عدد زوار الإعلانات الذين يبقون ويشترون.' },
        { q: 'لماذا تتغير نتيجة PageSpeed في كل مرة؟', a: 'الاختبارات المعملية تتغير مع ظروف الشبكة والخادم. انظر إلى بيانات الزيارات الحقيقية حين تتوفر، واختبر أكثر من مرة.' },
      ],
    },
    services: ['website-development-cro', 'seo', 'analytics-growth'],
    terms: ['core-web-vitals', 'conversion-rate', 'landing-page', 'seo'],
    keywords: { en: ['website speed test', 'Core Web Vitals', 'improve website speed'], ar: ['سرعة الموقع', 'قياس سرعة الموقع', 'فحص سرعة الموقع جوجل', 'تحسين سرعة الموقع', 'سرعة الموقع الالكتروني'] },
    sources: [{ label: { en: 'web.dev: Web Vitals', ar: 'web.dev: مؤشرات أداء الويب' }, url: 'https://web.dev/articles/vitals', read: D }],
  },
  {
    slug: 'abandoned-cart-recovery',
    published: D, updated: D,
    topic: { en: 'E-commerce', ar: 'التجارة الإلكترونية' },
    title: { en: 'Abandoned Carts: Why Shoppers Leave and How to Win Them Back | SayTamm', ar: 'السلة المتروكة: لماذا يترك العميل السلة وكيف تستعيده؟ | قول تم' },
    desc: { en: 'Why online shoppers abandon carts, what to fix in checkout first, and how to recover them with reminders and retargeting, for stores on Salla, Zid, Shopify and custom sites.', ar: 'لماذا يترك المتسوقون السلة، وماذا تصلح في خطوات الدفع أولاً، وكيف تستعيدهم بالتذكير وإعادة الاستهداف، لمتاجر سلة وزد وشوبيفاي والمواقع الخاصة.' },
    h1: { en: 'Abandoned carts: why shoppers leave and how to win them back', ar: 'السلة المتروكة: لماذا يترك العميل السلة وكيف تستعيده؟' },
    answer: {
      en: 'Shoppers leave carts because of surprise costs, slow or long checkout, missing payment options, doubts about delivery or returns, or simply distraction. Fix checkout first: show total cost early, offer the payment methods your market uses, and make delivery and returns clear. Then recover the rest with timely reminders to people who agreed to receive them, and retargeting ads.',
      ar: 'يترك المتسوقون السلة بسبب تكاليف مفاجئة، أو دفع بطيء أو طويل، أو غياب طريقة الدفع المناسبة، أو شك في التوصيل أو الاسترجاع، أو مجرد انشغال. أصلح خطوات الدفع أولاً: أظهر التكلفة الكاملة مبكراً، ووفّر طرق الدفع التي يستخدمها سوقك، ووضّح التوصيل والاسترجاع. ثم استعد الباقين بتذكير في وقته لمن وافق على تلقيه، وبإعلانات إعادة الاستهداف.',
    },
    body: {
      en: [
        { h: 'Fix the causes in checkout', ul: ['Show delivery cost and total before the last step', 'Offer cards, Apple Pay, local wallets, instalments and cash on delivery where it suits your market', 'Allow guest checkout and keep the form short', 'Show delivery time and the returns policy near the button', 'Test checkout on a phone, end to end, every month'] },
        { h: 'Recover what is left', ol: ['A reminder within hours, by WhatsApp, SMS or email, to customers who agreed to receive messages', 'A second reminder with an answer to a common doubt, such as delivery or sizing', 'An offer only if needed, so customers do not learn to wait for discounts', 'Retargeting ads to recent cart abandoners, excluding people who already bought'] },
        { h: 'Measure it', p: ['Track the cart abandonment rate, the recovery rate of reminders and the revenue they bring each month. Check your store platform’s abandoned cart settings and reports, which many platforms provide.'] },
      ],
      ar: [
        { h: 'أصلح الأسباب في خطوات الدفع', ul: ['أظهر تكلفة التوصيل والإجمالي قبل الخطوة الأخيرة', 'وفّر البطاقات وApple Pay والمحافظ المحلية والتقسيط والدفع عند الاستلام حيث يناسب سوقك', 'اسمح بالشراء دون تسجيل حساب، واجعل النموذج قصيراً', 'اعرض وقت التوصيل وسياسة الاسترجاع بجوار الزر', 'اختبر الدفع على الجوال من البداية للنهاية كل شهر'] },
        { h: 'استعد ما تبقى', ol: ['تذكير خلال ساعات عبر واتساب أو الرسائل أو البريد، للعملاء الذين وافقوا على تلقي الرسائل', 'تذكير ثانٍ يجيب عن شك شائع، مثل التوصيل أو المقاس', 'عرض فقط عند الحاجة، حتى لا يتعلم العملاء انتظار الخصم', 'إعلانات إعادة استهداف لمن ترك السلة مؤخراً، مع استبعاد من اشترى بالفعل'] },
        { h: 'قِس النتيجة', p: ['تتبع معدل ترك السلة، ونسبة الاستعادة من التذكيرات، والإيراد الذي تجلبه كل شهر. وراجع إعدادات السلة المتروكة وتقاريرها في منصة متجرك، إذ توفرها منصات كثيرة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should every abandoned cart get a discount?', a: 'No. Start with a reminder and answers to common doubts. Keep discounts for high-value carts or specific products, and test whether they add profit.' },
        { q: 'Can I message customers on WhatsApp about their cart?', a: 'Only customers who agreed to receive messages, and within WhatsApp’s business rules. Keep it short, helpful and easy to stop.' },
      ],
      ar: [
        { q: 'هل يحصل كل من ترك السلة على خصم؟', a: 'لا. ابدأ بتذكير وإجابات عن الشكوك الشائعة. واحتفظ بالخصومات للسلال ذات القيمة العالية أو لمنتجات محددة، واختبر هل تضيف ربحاً.' },
        { q: 'هل يمكنني مراسلة العملاء على واتساب بخصوص السلة؟', a: 'فقط العملاء الذين وافقوا على تلقي الرسائل، وضمن قواعد واتساب للأعمال. اجعل الرسالة قصيرة ومفيدة وسهلة الإيقاف.' },
      ],
    },
    services: ['website-development-cro', 'performance-marketing', 'analytics-growth'],
    terms: ['conversion-rate', 'retargeting', 'aov', 'opt-in'],
    keywords: { en: ['abandoned cart recovery', 'abandoned cart Salla', 'reduce cart abandonment'], ar: ['السلة المتروكة', 'السلة المتروكة في سلة', 'استرجاع السلة المتروكة', 'تقليل السلات المتروكة'] },
  },
  {
    slug: 'customer-retention-and-loyalty',
    published: D, updated: D,
    topic: { en: 'Sales', ar: 'المبيعات' },
    title: { en: 'Customer Retention Strategies and Loyalty Programmes | SayTamm', ar: 'استراتيجيات الاحتفاظ بالعملاء وبرامج الولاء | قول تم' },
    desc: { en: 'How to keep customers buying again: measuring retention, the first 30 days after purchase, service, messages customers want, and when a loyalty programme is worth it.', ar: 'كيف تجعل العملاء يعودون للشراء: قياس الاحتفاظ، وأول 30 يوماً بعد الشراء، والخدمة، والرسائل التي يريدها العميل، ومتى يستحق برنامج الولاء.' },
    h1: { en: 'Customer retention strategies and loyalty programmes', ar: 'استراتيجيات الاحتفاظ بالعملاء وبرامج الولاء' },
    answer: {
      en: 'Retention starts with the first order: deliver what you promised, make support easy and follow up at the right moment. Measure how many customers buy again and how long they take, segment them by value, send messages they asked for with real reasons to return, and add a loyalty programme only when the basics work and the rewards fit your margins.',
      ar: 'الاحتفاظ بالعميل يبدأ من أول طلب: سلّم ما وعدت به، واجعل الدعم سهلاً، وتابع في الوقت المناسب. قِس كم عميلاً يشتري مرة أخرى وبعد كم من الوقت، وقسّمهم حسب القيمة، وأرسل رسائل طلبوها مع أسباب حقيقية للعودة، ولا تضف برنامج ولاء إلا حين تعمل الأساسيات وتناسب المكافآت هامشك.',
    },
    body: {
      en: [
        { h: 'Measure it first', ul: ['Repeat purchase rate: the share of customers who buy more than once', 'Time between orders', 'Customer lifetime value by channel and first product', 'Why customers leave: complaints, returns and unanswered messages'] },
        { h: 'What keeps customers', ol: ['A first order that arrives on time and as described', 'Fast, polite support on WhatsApp and phone', 'A thank-you and how-to-use message after delivery', 'Reminders when the product runs out or the season returns', 'Early access or a small reward for the best customers'] },
        { h: 'When a loyalty programme helps', p: ['Points and tiers work for products people buy often, such as coffee, food, beauty or groceries. For rare purchases, service and referrals usually matter more. Calculate the cost of rewards against the extra orders before launching.'] },
      ],
      ar: [
        { h: 'قِس أولاً', ul: ['معدل تكرار الشراء: نسبة العملاء الذين يشترون أكثر من مرة', 'المدة بين الطلبات', 'القيمة الدائمة للعميل حسب القناة وأول منتج', 'أسباب مغادرة العملاء: الشكاوى والمرتجعات والرسائل التي لم يُرد عليها'] },
        { h: 'ما الذي يُبقي العميل؟', ol: ['أول طلب يصل في موعده وكما وُصف', 'دعم سريع ومهذب على واتساب والهاتف', 'رسالة شكر وطريقة استخدام بعد التسليم', 'تذكير حين ينفد المنتج أو يعود الموسم', 'وصول مبكر أو مكافأة صغيرة لأفضل العملاء'] },
        { h: 'متى يفيد برنامج الولاء؟', p: ['تنجح النقاط والمستويات في المنتجات التي يتكرر شراؤها، مثل القهوة والطعام والتجميل والبقالة. أما المشتريات النادرة فتهم فيها الخدمة والإحالات أكثر غالباً. احسب تكلفة المكافآت مقابل الطلبات الإضافية قبل الإطلاق.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is it cheaper to keep a customer than to win a new one?', a: 'Often, because there is no acquisition cost for the repeat order. Check it in your own numbers by comparing CAC with the margin from repeat orders.' },
        { q: 'What is a good repeat purchase rate?', a: 'It depends on the category and how often people need the product. Track your own rate over time and by channel rather than chasing a general benchmark.' },
      ],
      ar: [
        { q: 'هل الاحتفاظ بالعميل أرخص من اكتساب عميل جديد؟', a: 'غالباً، لأن الطلب المتكرر لا يحمل تكلفة اكتساب. تحقق من ذلك في أرقامك بمقارنة تكلفة اكتساب العميل بهامش الطلبات المتكررة.' },
        { q: 'ما معدل تكرار الشراء الجيد؟', a: 'يعتمد على الفئة وعدد مرات احتياج الناس للمنتج. تتبع معدلك أنت عبر الوقت وحسب القناة بدل مطاردة رقم عام.' },
      ],
    },
    services: ['analytics-growth', 'content-marketing', 'digital-marketing-strategy'],
    terms: ['repeat-purchase-rate', 'ltv', 'cac', 'opt-in'],
    keywords: { en: ['customer retention strategies', 'loyalty programme', 'repeat purchase rate'], ar: ['الاحتفاظ بالعملاء', 'استراتيجيات الاحتفاظ بالعملاء', 'معدل الاحتفاظ بالعملاء', 'برنامج ولاء', 'برنامج ولاء نقاط'] },
  },
  {
    slug: 'x-twitter-ads',
    published: D, updated: D,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'X (Twitter) Ads: When They Fit and How to Start | SayTamm', ar: 'إعلانات تويتر (إكس): متى تناسبك وكيف تبدأ؟ | قول تم' },
    desc: { en: 'When advertising on X (formerly Twitter) suits a brand in Saudi Arabia, how to choose an objective in X Ads Manager, targeting by keywords and conversations, and what to measure.', ar: 'متى يناسب الإعلان على إكس (تويتر سابقاً) علامة في السعودية، وكيف تختار الهدف في مدير إعلانات إكس، والاستهداف بالكلمات والمحادثات، وماذا تقيس.' },
    h1: { en: 'X (Twitter) ads: when they fit and how to start', ar: 'إعلانات تويتر (إكس): متى تناسبك وكيف تبدأ؟' },
    answer: {
      en: 'X suits brands whose buyers follow news, sports, technology and live events, and conversations around them. In X Ads Manager you choose a goal, such as sales, leads, website traffic, engagement, video views or app installs, then target by location, language, interests, keywords and follower look-alikes. Keep creative short and timely, and judge results by visits and sales, not engagement alone.',
      ar: 'تناسب منصة إكس العلامات التي يتابع مشتروها الأخبار والرياضة والتقنية والفعاليات المباشرة والنقاشات حولها. وفي مدير إعلانات إكس تختار الهدف، مثل المبيعات أو العملاء المحتملين أو زيارات الموقع أو التفاعل أو مشاهدات الفيديو أو تثبيت التطبيقات، ثم تستهدف بالموقع واللغة والاهتمامات والكلمات المفتاحية ومتابعي حسابات مشابهة. اجعل المحتوى قصيراً ومرتبطاً بالوقت، واحكم بالزيارات والمبيعات لا بالتفاعل وحده.',
    },
    body: {
      en: [
        { h: 'When X fits', ul: ['Launches and announcements that people discuss', 'Sports, national occasions and live events', 'Technology, finance, B2B and government-facing sectors where decision-makers read X', 'Customer service and reputation, alongside ads'] },
        { h: 'Getting started', ol: ['Open X Ads Manager with the brand’s own account and payment method', 'Choose the objective that matches the result you want', 'Target by location, language, interests, keywords and accounts similar to those your buyers follow', 'Use short text, a strong image or vertical video, and one link', 'Install the X Pixel if you want to measure site actions'] },
        { h: 'What to measure', p: ['For traffic and sales campaigns, look at cost per landing page visit and the orders or leads your own systems confirm. For awareness, look at reach and video completion. Replies and quote posts can also show how people see the brand.'] },
      ],
      ar: [
        { h: 'متى تناسبك إكس؟', ul: ['الإطلاقات والإعلانات التي يتحدث عنها الناس', 'الرياضة والمناسبات الوطنية والفعاليات المباشرة', 'التقنية والمال وقطاعات الأعمال التي يقرأ فيها أصحاب القرار منصة إكس', 'خدمة العملاء والسمعة، بجانب الإعلانات'] },
        { h: 'كيف تبدأ؟', ol: ['افتح مدير إعلانات إكس بحساب العلامة وطريقة دفعها', 'اختر الهدف المطابق للنتيجة التي تريدها', 'استهدف بالموقع واللغة والاهتمامات والكلمات المفتاحية والحسابات المشابهة لما يتابعه مشتروك', 'استخدم نصاً قصيراً وصورة قوية أو فيديو عمودياً ورابطاً واحداً', 'ثبّت بكسل إكس إذا أردت قياس الأفعال على موقعك'] },
        { h: 'ماذا تقيس؟', p: ['في حملات الزيارات والمبيعات انظر إلى تكلفة زيارة صفحة الهبوط، والطلبات أو العملاء الذين تؤكدهم أنظمتك. وفي حملات الوعي انظر إلى الوصول واكتمال مشاهدة الفيديو. ويمكن أن تُظهر الردود والاقتباسات أيضاً كيف يرى الناس العلامة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is X still worth advertising on in Saudi Arabia?', a: 'It depends on your audience. Test it against your other channels with the same goal and measurement, and keep it if it brings results at a cost you can afford.' },
        { q: 'How do I stop seeing ads on X?', a: 'That is a personal account setting, not something advertisers control. As an advertiser, focus on relevant, well-targeted ads that people do not want to hide.' },
      ],
      ar: [
        { q: 'هل ما زال الإعلان على إكس مجدياً في السعودية؟', a: 'يعتمد على جمهورك. اختبره مقابل قنواتك الأخرى بالهدف والقياس نفسيهما، واستمر فيه إذا جلب نتائج بتكلفة تتحملها.' },
        { q: 'كيف أوقف ظهور الإعلانات على إكس؟', a: 'هذا إعداد شخصي في الحساب، لا يتحكم فيه المعلنون. وكمعلن، ركّز على إعلانات مناسبة ومستهدفة جيداً لا يرغب الناس في إخفائها.' },
      ],
    },
    services: ['performance-marketing', 'social-media-marketing', 'content-marketing'],
    terms: ['reach', 'cpc', 'pixel', 'engagement-rate'],
    keywords: { en: ['X ads', 'Twitter ads Saudi Arabia', 'X Ads Manager'], ar: ['اعلانات تويتر', 'إعلانات تويتر السعودية', 'اعلانات تويتر المدفوعة', 'مدير اعلانات تويتر', 'اعلانات اكس'] },
    sources: [{ label: { en: 'X Business: advertise on X', ar: 'إكس للأعمال: الإعلان على إكس' }, url: 'https://business.x.com/en/advertising', read: D }],
  },
  {
    slug: 'content-ideas-for-reels-and-tiktok',
    published: D, updated: D,
    topic: { en: 'Social media', ar: 'السوشيال ميديا' },
    title: { en: '30 Content Ideas for Reels and TikTok for Businesses | SayTamm', ar: '30 فكرة محتوى للريلز وتيك توك للشركات والمتاجر | قول تم' },
    desc: { en: 'Thirty practical content ideas for Instagram Reels, TikTok and Snapchat for brands in Saudi Arabia and Egypt, grouped by goal: show the product, prove it, teach, and show the people behind it.', ar: 'ثلاثون فكرة محتوى عملية للريلز وتيك توك وسناب شات للعلامات في السعودية ومصر، مقسمة حسب الهدف: اعرض المنتج، وأثبته، وعلّم، وأظهر من يقف خلفه.' },
    h1: { en: '30 content ideas for Reels and TikTok', ar: '30 فكرة محتوى للريلز وتيك توك' },
    answer: {
      en: 'The ideas that work for businesses show the product in use, answer real customer questions, prove claims with demonstrations and reviews, and show the people and process behind the brand. Pick ideas that serve the month’s goal, film several in one session, open each with a strong first second, and repeat the formats that bring messages, visits or sales.',
      ar: 'الأفكار التي تنجح مع الشركات تعرض المنتج أثناء الاستخدام، وتجيب عن أسئلة العملاء الحقيقية، وتثبت الادعاءات بعرض عملي وتقييمات، وتُظهر الناس والعملية خلف العلامة. اختر الأفكار التي تخدم هدف الشهر، وصوّر عدة أفكار في جلسة واحدة، وابدأ كل فيديو بثانية أولى قوية، وكرر الصيغ التي تجلب رسائل أو زيارات أو مبيعات.',
    },
    body: {
      en: [
        { h: 'Show the product', ul: ['Unboxing as the customer receives it', 'Three ways to use one product', 'Before and after, where it is honest and allowed', 'The product in a real home, shop or office', 'Close-ups of details, materials and finish', 'Packing an order', 'The best-seller and why', 'A new arrival in 15 seconds'] },
        { h: 'Prove it', ul: ['A demonstration of the main claim', 'A customer review, with their permission', 'Answering a negative comment calmly', 'Comparing options in your own range', 'Myth or fact about your category', 'Showing how delivery and returns work'] },
        { h: 'Teach', ul: ['The top five questions customers ask', 'Mistakes people make when buying in your category', 'How to choose the right size, model or service', 'A quick tip series with the same opening', 'A glossary of terms in your field', 'Care and maintenance', 'Seasonal tips: Ramadan, summer, back to school'] },
        { h: 'Show the people and the process', ul: ['How a product is made or a service delivered', 'A day in the shop or kitchen', 'The team answering questions, with their consent', 'Preparing for a launch or a season', 'A small win, a new branch or a milestone', 'The founder explaining why the brand exists', 'Mistakes the team learned from', 'Behind the scenes of a shoot', 'Thank-you messages to customers'] },
      ],
      ar: [
        { h: 'اعرض المنتج', ul: ['فتح الطلب كما يستلمه العميل', 'ثلاث طرق لاستخدام منتج واحد', 'قبل وبعد، حيث يكون صادقاً ومسموحاً', 'المنتج في بيت أو محل أو مكتب حقيقي', 'لقطات قريبة للتفاصيل والخامات واللمسة النهائية', 'تجهيز طلب', 'الأكثر مبيعاً ولماذا', 'وصول جديد في 15 ثانية'] },
        { h: 'أثبته', ul: ['عرض عملي للادعاء الأساسي', 'تقييم عميل بإذنه', 'الرد بهدوء على تعليق سلبي', 'مقارنة الخيارات داخل منتجاتك', 'خرافة أم حقيقة في مجالك', 'كيف يعمل التوصيل والاسترجاع'] },
        { h: 'علّم', ul: ['أكثر خمسة أسئلة يسألها العملاء', 'أخطاء يقع فيها الناس عند الشراء في مجالك', 'كيف تختار المقاس أو الموديل أو الخدمة المناسبة', 'سلسلة نصائح سريعة بالافتتاحية نفسها', 'قاموس مصطلحات مجالك', 'العناية والصيانة', 'نصائح موسمية: رمضان والصيف والعودة للمدارس'] },
        { h: 'أظهر الناس والعملية', ul: ['كيف يُصنع المنتج أو تُقدَّم الخدمة', 'يوم في المحل أو المطبخ', 'الفريق يجيب عن الأسئلة بموافقتهم', 'التحضير لإطلاق أو موسم', 'إنجاز صغير أو فرع جديد أو محطة مهمة', 'المؤسس يشرح لماذا وُجدت العلامة', 'أخطاء تعلّم منها الفريق', 'كواليس جلسة تصوير', 'رسائل شكر للعملاء'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I follow trends?', a: 'Only when the trend fits the brand and you can join it quickly. Formats built on your own customers’ questions usually last longer than trends.' },
        { q: 'Can I reuse the same video on Reels, TikTok and Snapchat?', a: 'You can share the idea and footage, but edit for each platform: text placement, length, sound and the opening often need changes.' },
      ],
      ar: [
        { q: 'هل أتبع التريندات؟', a: 'فقط حين يناسب التريند العلامة وتستطيع المشاركة فيه بسرعة. والصيغ المبنية على أسئلة عملائك تعيش أطول من التريندات غالباً.' },
        { q: 'هل أنشر الفيديو نفسه على الريلز وتيك توك وسناب شات؟', a: 'يمكن مشاركة الفكرة واللقطات، لكن عدّل لكل منصة: مكان النص والمدة والصوت والافتتاحية تحتاج تغييراً غالباً.' },
      ],
    },
    services: ['social-media-marketing', 'content-marketing', 'media-production'],
    terms: ['reach', 'engagement-rate', 'ugc'],
    keywords: { en: ['content ideas for Reels', 'TikTok content ideas for business', 'Instagram content ideas'], ar: ['افكار محتوى', 'افكار ريلز', 'افكار محتوى على التيك توك', 'افكار محتوى انستا', 'افكار ريلز انستا'] },
  },
  {
    slug: 'grow-instagram-followers',
    published: D, updated: D,
    topic: { en: 'Social media', ar: 'السوشيال ميديا' },
    title: { en: 'How to Grow Real Instagram Followers for a Business | SayTamm', ar: 'كيف تزيد متابعين إنستغرام حقيقيين لنشاطك التجاري؟ | قول تم' },
    desc: { en: 'Why bought followers hurt a business account, what Meta’s rules say about artificial engagement, and the practical ways to grow real followers and engagement on Instagram.', ar: 'لماذا يضر شراء المتابعين بحساب النشاط، وماذا تقول قواعد ميتا عن التفاعل المصطنع، والطرق العملية لزيادة المتابعين الحقيقيين والتفاعل على إنستغرام.' },
    h1: { en: 'How to grow real Instagram followers for a business', ar: 'كيف تزيد متابعين إنستغرام حقيقيين لنشاطك التجاري؟' },
    answer: {
      en: 'Do not buy followers or use “free followers” apps: Meta’s rules treat artificially increased engagement as spam, the accounts do not buy, and they weaken your real engagement. Grow instead with a clear profile, regular Reels built on what your customers ask, collaborations with relevant creators and brands, replies to comments and messages, and promoting your best posts to the right audience.',
      ar: 'لا تشترِ متابعين ولا تستخدم تطبيقات «متابعين مجاناً»: فقواعد ميتا تعتبر زيادة التفاعل بطرق مصطنعة نوعاً من السبام، وهذه الحسابات لا تشتري، وتُضعف تفاعلك الحقيقي. بدلاً من ذلك انمُ بملف تعريف واضح، وريلز منتظمة مبنية على أسئلة عملائك، وتعاون مع صنّاع محتوى وعلامات مناسبة، وردود على التعليقات والرسائل، وترويج أفضل منشوراتك للجمهور المناسب.',
    },
    body: {
      en: [
        { h: 'Why bought followers backfire', ul: ['Meta’s Community Standards treat deceptive ways of artificially increasing engagement as spam', 'Fake or inactive followers never buy', 'They lower your engagement rate, which makes the account look weaker to people and partners', 'Many of these services ask for your password, which puts the account at risk'] },
        { h: 'What grows real followers', ol: ['A clear profile: what you sell, where, and how to order', 'Reels that answer your buyers’ questions, posted regularly', 'Collaborations with creators and brands whose followers match yours', 'Replies to every comment and message', 'Giveaways that ask for a real action and follow Instagram’s rules', 'Promoting proven posts to a relevant audience'] },
        { h: 'Measure what matters', p: ['Followers are a means, not the goal. Track reach among non-followers, profile visits, website taps and messages, and the orders they lead to.'] },
      ],
      ar: [
        { h: 'لماذا ينقلب شراء المتابعين ضدك؟', ul: ['معايير مجتمع ميتا تعتبر الطرق المضللة لزيادة التفاعل بشكل مصطنع نوعاً من السبام', 'المتابعون الوهميون أو غير النشطين لا يشترون أبداً', 'يخفضون معدل تفاعلك، فيبدو الحساب أضعف أمام الناس والشركاء', 'وكثير من هذه الخدمات يطلب كلمة المرور، فيعرّض الحساب للخطر'] },
        { h: 'ما الذي يزيد المتابعين الحقيقيين؟', ol: ['ملف تعريف واضح: ماذا تبيع، وأين، وكيف يطلب العميل', 'ريلز تجيب عن أسئلة مشتريك، تُنشر بانتظام', 'تعاون مع صنّاع محتوى وعلامات يشبه متابعوهم متابعيك', 'الرد على كل تعليق ورسالة', 'مسابقات تطلب فعلاً حقيقياً وتلتزم بقواعد إنستغرام', 'ترويج المنشورات الناجحة لجمهور مناسب'] },
        { h: 'قِس ما يهم', p: ['المتابعون وسيلة لا هدف. تتبع الوصول لغير المتابعين، وزيارات الملف، والنقرات على الموقع، والرسائل، والطلبات التي تقود إليها.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are “20 free followers every two minutes” apps safe?', a: 'No. They usually rely on fake or exchanged accounts, may ask for your login, and go against Meta’s rules on artificial engagement.' },
        { q: 'How long does it take to grow a business account?', a: 'It depends on the category, content and budget. Steady posting, collaborations and some promotion usually show results within a few months.' },
      ],
      ar: [
        { q: 'هل تطبيقات «20 متابع مجاناً كل دقيقتين» آمنة؟', a: 'لا. غالباً تعتمد على حسابات وهمية أو متبادلة، وقد تطلب بيانات الدخول، وتخالف قواعد ميتا بشأن التفاعل المصطنع.' },
        { q: 'كم يستغرق نمو حساب تجاري؟', a: 'يعتمد على المجال والمحتوى والميزانية. النشر المنتظم والتعاون وبعض الترويج يُظهر نتائج خلال أشهر قليلة غالباً.' },
      ],
    },
    services: ['social-media-marketing', 'influencer-marketing', 'content-marketing'],
    terms: ['engagement-rate', 'reach', 'impressions'],
    keywords: { en: ['grow Instagram followers', 'real Instagram followers', 'increase Instagram engagement'], ar: ['زيادة متابعين انستقرام', 'زيادة متابعين انستقرام حقيقي', 'زيادة التفاعل على الانستقرام', 'كيف ازيد متابعين انستقرام'] },
    sources: [{ label: { en: 'Meta Transparency Center: Community Standards on spam', ar: 'مركز الشفافية في ميتا: معايير المجتمع بشأن السبام' }, url: 'https://transparency.meta.com/policies/community-standards/spam/', read: D }],
  },
  {
    slug: 'click-to-whatsapp-ads',
    published: D, updated: D,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'Click-to-WhatsApp Ads: How to Set Them Up and Sell | SayTamm', ar: 'إعلانات واتساب: كيف تعمل إعلاناً ينقل العميل للمحادثة؟ | قول تم' },
    desc: { en: 'How ads that click to WhatsApp work in Meta Ads Manager, what you need before you start, how to set them up, and how to turn the conversations into sales.', ar: 'كيف تعمل الإعلانات التي تنقل العميل إلى واتساب في مدير إعلانات ميتا، وماذا تحتاج قبل البدء، وكيف تجهزها، وكيف تحوّل المحادثات إلى مبيعات.' },
    h1: { en: 'Click-to-WhatsApp ads: how to set them up and sell', ar: 'إعلانات واتساب: كيف تعمل إعلاناً ينقل العميل للمحادثة؟' },
    answer: {
      en: 'Ads that click to WhatsApp run on Facebook and Instagram and open a WhatsApp chat with your business when tapped. You need a WhatsApp Business account connected to your Facebook Page or business portfolio. In Meta Ads Manager choose an objective such as traffic, engagement, leads or sales, select WhatsApp as the message destination, and write a greeting. Sales then depend on how fast and well you reply.',
      ar: 'الإعلانات التي تنقل إلى واتساب تظهر على فيسبوك وإنستغرام، وتفتح محادثة واتساب مع نشاطك عند الضغط عليها. تحتاج حساب واتساب للأعمال مربوطاً بصفحتك على فيسبوك أو بحساب أعمالك. وفي مدير إعلانات ميتا اختر هدفاً مثل الزيارات أو التفاعل أو العملاء المحتملين أو المبيعات، وحدد واتساب كوجهة للرسائل، واكتب رسالة ترحيب. وبعدها تعتمد المبيعات على سرعة ردك وجودته.',
    },
    body: {
      en: [
        { h: 'Before you start', ul: ['A WhatsApp Business app account or the WhatsApp Business API', 'The WhatsApp number connected to your Facebook Page or business portfolio', 'Someone ready to reply during the hours the ads run', 'Ready answers for prices, delivery, sizes and payment'] },
        { h: 'Setting it up in Ads Manager', ol: ['Create a campaign and choose the objective that matches your goal', 'In the ad set, choose message destinations and tick WhatsApp', 'Set budget, schedule and audience', 'Write the message template: a greeting and suggested questions people can tap', 'Publish, then watch the first conversations closely'] },
        { h: 'Turning chats into sales', ul: ['Reply within minutes; slow replies lose most of the value', 'Use labels to track new, interested, ordered and lost chats', 'Ask one question at a time and send the order link or summary', 'Record which ad each sale came from, so you can compare campaigns'] },
      ],
      ar: [
        { h: 'قبل أن تبدأ', ul: ['حساب على تطبيق واتساب للأعمال أو واجهة واتساب للأعمال API', 'رقم واتساب مربوط بصفحتك على فيسبوك أو بحساب أعمالك', 'شخص جاهز للرد في ساعات عرض الإعلانات', 'إجابات جاهزة عن الأسعار والتوصيل والمقاسات والدفع'] },
        { h: 'الإعداد في مدير الإعلانات', ol: ['أنشئ حملة واختر الهدف المطابق لغايتك', 'في المجموعة الإعلانية اختر وجهات الرسائل وحدد واتساب', 'حدد الميزانية والجدول والجمهور', 'اكتب قالب الرسالة: ترحيب وأسئلة مقترحة يضغط عليها العميل', 'انشر، ثم تابع أول المحادثات عن قرب'] },
        { h: 'حوّل المحادثات إلى مبيعات', ul: ['رد خلال دقائق، فالرد البطيء يضيّع معظم القيمة', 'استخدم التصنيفات لتتبع المحادثات: جديد ومهتم وطلب ومفقود', 'اسأل سؤالاً واحداً في كل مرة، وأرسل رابط الطلب أو ملخصه', 'سجّل من أي إعلان جاءت كل عملية بيع، لتقارن بين الحملات'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are WhatsApp ads available everywhere?', a: 'Meta notes that some messaging features and campaigns are unavailable for ads delivered to and from Europe, Japan and South Korea. Check what Ads Manager offers for your account and audience.' },
        { q: 'How do I measure sales from WhatsApp ads?', a: 'Ads Manager reports conversations started. Sales need your own tracking: labels, an order link per campaign, or a CRM connected to WhatsApp.' },
      ],
      ar: [
        { q: 'هل إعلانات واتساب متاحة في كل مكان؟', a: 'تذكر ميتا أن بعض مزايا الرسائل والحملات غير متاحة للإعلانات الموجهة إلى أوروبا واليابان وكوريا الجنوبية أو منها. راجع ما يتيحه مدير الإعلانات لحسابك وجمهورك.' },
        { q: 'كيف أقيس المبيعات من إعلانات واتساب؟', a: 'يعرض مدير الإعلانات عدد المحادثات التي بدأت. أما المبيعات فتحتاج تتبعك أنت: تصنيفات، أو رابط طلب لكل حملة، أو نظام عملاء مربوط بواتساب.' },
      ],
    },
    services: ['performance-marketing', 'analytics-growth', 'social-media-marketing'],
    terms: ['cpa', 'conversion', 'opt-in'],
    keywords: { en: ['click to WhatsApp ads', 'WhatsApp ads Saudi Arabia', 'WhatsApp Business ads'], ar: ['اعلانات واتساب', 'اعلانات واتساب بزنس', 'اعلانات واتساب السعودية', 'اعلان يوجه الى واتساب'] },
    sources: [{ label: { en: 'Meta Business Help: create ads that click to WhatsApp', ar: 'مساعدة ميتا للأعمال: إنشاء إعلانات تنقل إلى واتساب' }, url: 'https://www.facebook.com/business/help/447934475640650', read: D }],
  },
  {
    slug: 'cafe-and-coffee-marketing',
    published: D, updated: D,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Café and Coffee Brand Marketing: Ideas That Bring People Back | SayTamm', ar: 'تسويق الكافيهات والقهوة: أفكار تعيد العميل | قول تم' },
    desc: { en: 'How cafés and specialty coffee brands in Saudi Arabia and Egypt can attract and keep customers: maps, the space on camera, the menu, regulars, delivery and coffee bean sales online.', ar: 'كيف تجذب الكافيهات وعلامات القهوة المختصة في السعودية ومصر العملاء وتحتفظ بهم: الخرائط، والمكان أمام الكاميرا، والمنيو، والزبائن الدائمون، والتوصيل، وبيع البن أونلاين.' },
    h1: { en: 'Café and coffee brand marketing', ar: 'تسويق الكافيهات والقهوة' },
    answer: {
      en: 'A café grows when people find it nearby, want to be there and come back. Keep your Google Business Profile complete with photos and hours, film the space, the drinks and the people making them, give regulars a reason to return, and use delivery apps and online bean sales to reach people beyond the neighbourhood.',
      ar: 'ينمو الكافيه حين يجده الناس قريباً منهم، ويرغبون في الجلوس فيه، ويعودون إليه. اجعل ملفك على جوجل مكتملاً بالصور والمواعيد، وصوّر المكان والمشروبات ومن يحضّرها، وامنح الزبائن الدائمين سبباً للعودة، واستخدم تطبيقات التوصيل وبيع البن أونلاين للوصول إلى من هم خارج الحي.',
    },
    body: {
      en: [
        { h: 'Be found nearby', ul: ['A complete Google Business Profile: hours, menu, photos, parking and seating', 'Replies to reviews', 'Accurate location on maps and delivery apps', 'Search terms like “café near me” and the district name in your content'] },
        { h: 'Make people want to come', ul: ['Short videos of the space at different times of day', 'Drinks being made, with sound', 'The baristas and their recommendations, with their consent', 'Seasonal drinks and limited items', 'Events, tastings or work-friendly hours if you offer them'] },
        { h: 'Bring them back', ol: ['A simple loyalty card or app points', 'A weekly reason to visit, such as a new item or a regulars’ day', 'Messages to customers who agreed, about new beans or seasonal drinks', 'Selling beans and tools in store and online, with brewing guides'] },
      ],
      ar: [
        { h: 'كن سهل الوصول', ul: ['ملف مكتمل على جوجل: المواعيد والمنيو والصور والمواقف والجلسات', 'الرد على التقييمات', 'موقع دقيق على الخرائط وتطبيقات التوصيل', 'عبارات بحث مثل «كافيه قريب مني» واسم الحي في محتواك'] },
        { h: 'اجعل الناس يرغبون في الحضور', ul: ['فيديوهات قصيرة للمكان في أوقات مختلفة من اليوم', 'تحضير المشروبات مع الصوت', 'الباريستا وتوصياتهم، بموافقتهم', 'مشروبات موسمية وأصناف محدودة', 'فعاليات أو تذوق أو أوقات مناسبة للعمل إن كنت تقدمها'] },
        { h: 'أعدهم مرة أخرى', ol: ['بطاقة ولاء بسيطة أو نقاط في التطبيق', 'سبب أسبوعي للزيارة، مثل صنف جديد أو يوم للزبائن الدائمين', 'رسائل لمن وافق من العملاء عن البن الجديد أو مشروبات الموسم', 'بيع البن والأدوات في المحل وأونلاين، مع أدلة التحضير'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which platform matters most for a café?', a: 'Google Maps for people nearby, then Instagram, TikTok or Snapchat to make the place and drinks visible. Delivery apps matter if takeaway is a large share of sales.' },
        { q: 'Should a specialty coffee brand sell online?', a: 'If you roast or sell beans, yes: it reaches people outside your area and brings regular orders, especially with subscriptions or bundles.' },
      ],
      ar: [
        { q: 'أي منصة أهم للكافيه؟', a: 'خرائط جوجل للقريبين منك، ثم إنستغرام أو تيك توك أو سناب شات لإظهار المكان والمشروبات. وتهم تطبيقات التوصيل إذا كانت الطلبات الخارجية جزءاً كبيراً من المبيعات.' },
        { q: 'هل تبيع علامة القهوة المختصة أونلاين؟', a: 'إذا كنت تحمّص البن أو تبيعه، نعم: فهو يصل إلى من هم خارج منطقتك ويجلب طلبات منتظمة، خصوصاً مع الاشتراكات أو الباقات.' },
      ],
    },
    services: ['social-media-marketing', 'media-production', 'seo'],
    terms: ['ltv', 'reach', 'ugc'],
    keywords: { en: ['café marketing', 'coffee shop marketing ideas', 'specialty coffee marketing'], ar: ['تسويق كافيهات', 'تسويق القهوة', 'أفكار تسويق القهوة', 'عبارات تسويق القهوة', 'شركة تسويق كافيهات'] },
  },
  {
    slug: 'training-courses-marketing',
    published: D, updated: D,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'How to Market Training Courses and Online Programmes | SayTamm', ar: 'كيف تسوّق الدورات التدريبية والبرامج أونلاين؟ | قول تم' },
    desc: { en: 'How training providers and course creators in Saudi Arabia and Egypt can fill courses: the outcome, the instructor’s proof, free lessons, webinars, ads, and follow-up that turns interest into registrations.', ar: 'كيف يملأ مقدمو التدريب وصنّاع الدورات في السعودية ومصر دوراتهم: النتيجة، ودليل خبرة المدرب، والدروس المجانية، والندوات، والإعلانات، والمتابعة التي تحوّل الاهتمام إلى تسجيل.' },
    h1: { en: 'How to market training courses', ar: 'كيف تسوّق الدورات التدريبية؟' },
    answer: {
      en: 'People buy a course for the result it gives them. State the outcome clearly, show the instructor’s real experience, let people sample the teaching through free lessons or a webinar, collect contacts with their consent, and follow up with answers to the questions that stop them registering: time, level, price and certificate. Only state accreditations you actually hold.',
      ar: 'يشتري الناس الدورة من أجل النتيجة التي تمنحها. وضّح هذه النتيجة، وأظهر خبرة المدرب الحقيقية، ودع الناس يجربون طريقة الشرح عبر دروس مجانية أو ندوة أونلاين، واجمع بيانات التواصل بموافقتهم، وتابع بإجابات عن الأسئلة التي تمنعهم من التسجيل: الوقت والمستوى والسعر والشهادة. ولا تذكر اعتماداً إلا إذا كنت تملكه فعلاً.',
    },
    body: {
      en: [
        { h: 'Make the offer clear', ul: ['Who the course is for, and who it is not for', 'What learners will be able to do at the end', 'Format, duration, schedule and language', 'The instructor’s experience, with examples of their work', 'The certificate and any accreditation, stated exactly as it is'] },
        { h: 'Let people try before they buy', ul: ['Short lessons on TikTok, Reels and YouTube', 'A free webinar or open class', 'A sample lesson or a downloadable guide', 'Answers to common questions in short videos'] },
        { h: 'From interest to registration', ol: ['Ads that send people to the webinar or the course page', 'A landing page with the outcome, the curriculum, reviews and the price', 'Reminders by WhatsApp or email to people who registered interest', 'Early-bird or group offers with a clear deadline', 'Retargeting people who visited the page but did not register'] },
      ],
      ar: [
        { h: 'وضّح العرض', ul: ['لمن الدورة، ولمن لا تناسب', 'ماذا سيستطيع المتدرب أن يفعل في النهاية', 'الطريقة والمدة والمواعيد واللغة', 'خبرة المدرب مع أمثلة من أعماله', 'الشهادة وأي اعتماد، مذكوران كما هما بالضبط'] },
        { h: 'دع الناس يجربون قبل الشراء', ul: ['دروس قصيرة على تيك توك والريلز ويوتيوب', 'ندوة مجانية أو حصة مفتوحة', 'درس تجريبي أو دليل قابل للتحميل', 'إجابات عن الأسئلة الشائعة في فيديوهات قصيرة'] },
        { h: 'من الاهتمام إلى التسجيل', ol: ['إعلانات توجه إلى الندوة أو صفحة الدورة', 'صفحة هبوط فيها النتيجة والمحتوى والتقييمات والسعر', 'تذكير عبر واتساب أو البريد لمن سجّل اهتمامه', 'عروض التسجيل المبكر أو المجموعات بموعد نهائي واضح', 'إعادة استهداف من زار الصفحة ولم يسجل'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do free webinars actually sell courses?', a: 'They can, when the webinar teaches something useful and leads naturally to the course. Measure registrations from attendees, not only attendance.' },
        { q: 'Can I say my course is accredited?', a: 'Only if it is, and name the body exactly. Some sectors and countries have rules on training providers, so check the requirements that apply to you.' },
      ],
      ar: [
        { q: 'هل تبيع الندوات المجانية الدورات فعلاً؟', a: 'قد تبيعها حين تعلّم الندوة شيئاً مفيداً وتقود إلى الدورة بشكل طبيعي. قِس التسجيلات من الحضور، لا عدد الحضور وحده.' },
        { q: 'هل أقول إن دورتي معتمدة؟', a: 'فقط إذا كانت كذلك، مع ذكر الجهة بالضبط. ولبعض القطاعات والدول قواعد لمقدمي التدريب، فراجع المتطلبات التي تنطبق عليك.' },
      ],
    },
    services: ['performance-marketing', 'content-marketing', 'website-development-cro'],
    terms: ['landing-page', 'retargeting', 'cpa', 'opt-in'],
    keywords: { en: ['how to market a training course', 'marketing online courses', 'course marketing Saudi Arabia'], ar: ['تسويق الدورات التدريبية', 'تسويق الدورات', 'كيف اسوق دورة تدريبية', 'تسويق الدورات اونلاين'] },
  },
];
