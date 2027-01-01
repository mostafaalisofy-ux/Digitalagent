// Insights, batch 3 (2026-12-03): articles chosen from Google autocomplete in Saudi Arabia (gl=sa) and Egypt (gl=eg), i.e. what people
// actually type, for each service area. Regulatory statements come only from the regulator's own page (see `sources`) and say that
// they are general information, not legal advice. No prices, no market statistics.
import type { Article } from './articles';
const D = '2026-12-03'; // the day the sources were read
const LIVE = '2026-12-22'; // the day the site went live: published and updated dates

export const BATCH3: Article[] = [
  {
    slug: 'what-is-digital-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Basics', ar: 'أساسيات' },
    title: { en: 'What Is Digital Marketing? A Practical Guide | SayTamm', ar: 'ما هو التسويق الرقمي؟ دليل عملي للشركات في السعودية ومصر | قول تم' },
    desc: { en: 'Digital marketing in plain words: the channels, how it differs from traditional marketing, how to start, what it costs to run and the mistakes to avoid.', ar: 'التسويق الرقمي بكلمات بسيطة: قنواته، والفرق بينه وبين التسويق التقليدي، وكيف تبدأ، ومما تتكون تكلفته، والأخطاء التي يجب تجنبها.' },
    h1: { en: 'What is digital marketing?', ar: 'ما هو التسويق الرقمي؟' },
    answer: {
      en: 'Digital marketing is promoting a business through online channels: search engines, social media, paid ads, content, email and messaging, websites and apps. Its advantage over traditional marketing is measurement: you can see who saw what, who acted, and what each result cost, then move the budget toward what works.',
      ar: 'التسويق الرقمي هو الترويج للنشاط عبر القنوات الرقمية: محركات البحث، ومنصات التواصل، والإعلانات المدفوعة، والمحتوى، والبريد والرسائل، والمواقع والتطبيقات. وميزته على التسويق التقليدي هي القياس: ترى من شاهد ماذا، ومن تفاعل، وكم كلّفت كل نتيجة، ثم تحرك الميزانية نحو ما ينجح.',
    },
    body: {
      en: [
        { h: 'The main channels', ul: ['Search: SEO for organic results and Google Ads for paid results', 'Social media: content and community on Instagram, TikTok, Snapchat, Facebook, X and LinkedIn', 'Paid social: Meta, Snapchat, TikTok and LinkedIn ads', 'Content: articles, videos and guides that answer buyers’ questions', 'Email and WhatsApp: messages to people who opted in', 'Website and landing pages: where visits become orders or leads', 'Creators and influencers: reach through trusted voices'] },
        { h: 'How to start, in order', ol: ['Pick one business objective and its number', 'Describe the buyer: who they are and what they search for', 'Choose two or three channels that reach them, not all of them', 'Set up tracking before spending', 'Launch, measure against the objective, and adjust monthly'] },
        { h: 'What it costs to run', p: ['A digital marketing budget usually has four parts: media spend paid to the platforms, content and production, the team or agency that runs it, and tools such as analytics and design software. The split depends on the objective and the channels chosen.'] },
        { h: 'Common mistakes', ul: ['Being on every platform with nothing measured', 'Counting followers and likes instead of enquiries and sales', 'Translating Arabic content from English', 'Changing everything every week before results are readable'] },
      ],
      ar: [
        { h: 'القنوات الأساسية', ul: ['البحث: تحسين محركات البحث للنتائج العضوية، وإعلانات جوجل للنتائج المدفوعة', 'منصات التواصل: محتوى وإدارة مجتمع على إنستغرام وتيك توك وسناب شات وفيسبوك وإكس ولينكدإن', 'إعلانات منصات التواصل: ميتا وسناب شات وتيك توك ولينكدإن', 'المحتوى: مقالات وفيديوهات وأدلة تجيب عن أسئلة المشترين', 'البريد وواتساب: رسائل لمن وافق على استقبالها', 'الموقع وصفحات الهبوط: حيث تتحول الزيارة إلى طلب أو عميل', 'صنّاع المحتوى والمؤثرون: وصول عبر أصوات يثق بها الجمهور'] },
        { h: 'كيف تبدأ بالترتيب؟', ol: ['اختر هدفاً تجارياً واحداً ورقمه', 'صِف المشتري: من هو وعمّ يبحث', 'اختر قناتين أو ثلاثاً تصل إليه، لا كل القنوات', 'جهّز القياس قبل الإنفاق', 'أطلق، وقِس مقابل الهدف، وعدّل شهرياً'] },
        { h: 'مما تتكون تكلفة التسويق الرقمي؟', p: ['ميزانية التسويق الرقمي تتكون عادة من أربعة أجزاء: الإنفاق الإعلاني المدفوع للمنصات، والمحتوى والإنتاج، والفريق أو الوكالة التي تديره، والأدوات مثل التحليلات وبرامج التصميم. ويختلف التوزيع حسب الهدف والقنوات المختارة.'] },
        { h: 'أخطاء شائعة', ul: ['الوجود على كل المنصات دون قياس أي شيء', 'عدّ المتابعين والإعجابات بدلاً من الطلبات والمبيعات', 'ترجمة المحتوى العربي من الإنجليزية', 'تغيير كل شيء كل أسبوع قبل أن تتضح النتائج'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is digital marketing the same as e-marketing?', a: 'In practice, yes. “Digital marketing” and “e-marketing” (التسويق الإلكتروني) are used for the same set of online channels and methods.' },
        { q: 'Can a small business do digital marketing without an agency?', a: 'Yes, by starting small: one objective, one or two channels and basic tracking. An agency helps when the budget, the number of channels or the need for production grows.' },
      ],
      ar: [
        { q: 'هل التسويق الرقمي هو التسويق الإلكتروني؟', a: 'عملياً نعم. يُستخدم المصطلحان للمجموعة نفسها من القنوات والأساليب الرقمية.' },
        { q: 'هل يمكن لنشاط صغير أن يسوّق رقمياً دون وكالة؟', a: 'نعم، بالبدء صغيراً: هدف واحد، وقناة أو اثنتان، وقياس أساسي. وتفيد الوكالة حين تكبر الميزانية أو عدد القنوات أو الحاجة للإنتاج.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'social-media-marketing', 'seo'],
    terms: ['kpi', 'seo', 'conversion'],
    keywords: { en: ['what is digital marketing', 'digital marketing for beginners', 'digital marketing Saudi Arabia'], ar: ['التسويق الرقمي ماهو', 'التسويق الالكتروني', 'التسويق الالكتروني للمبتدئين', 'التسويق الالكتروني في السعودية'] },
  },
  {
    slug: 'facebook-instagram-sponsored-ads',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'How to Run Sponsored Ads on Facebook and Instagram | SayTamm', ar: 'كيف تعمل إعلان ممول على فيسبوك وإنستغرام؟ خطوة بخطوة | قول تم' },
    desc: { en: 'How to create sponsored ads on Facebook and Instagram in Meta Ads Manager: account set-up, the pixel, objective, audiences, creative and reading results.', ar: 'كيف تنشئ إعلاناً ممولاً على فيسبوك وإنستغرام من مدير إعلانات ميتا: إعداد الحساب، والبكسل، واختيار الهدف، والجمهور، والمحتوى، وقراءة النتائج.' },
    h1: { en: 'How to run sponsored ads on Facebook and Instagram', ar: 'كيف تعمل إعلان ممول على فيسبوك وإنستغرام؟' },
    answer: {
      en: 'Run sponsored ads from Meta Ads Manager rather than the “Boost” button: create an ad account in your business portfolio, install the Meta pixel or Conversions API, choose the objective that matches your goal (sales, leads, traffic or awareness), give the ads a clear offer and several creatives, and judge them by cost per order or lead.',
      ar: 'شغّل الإعلانات الممولة من مدير إعلانات ميتا بدلاً من زر «الترويج»: أنشئ حساباً إعلانياً ضمن حساب أعمالك، وثبّت بكسل ميتا أو واجهة التحويلات، واختر الهدف المطابق لغايتك (مبيعات أو عملاء محتملون أو زيارات أو وعي)، وأعطِ الإعلانات عرضاً واضحاً وعدة نسخ من المحتوى، واحكم عليها بتكلفة الطلب أو العميل.',
    },
    body: {
      en: [
        { h: 'Step by step', ol: ['Create a business portfolio in Meta Business Suite and an ad account in your company’s name', 'Connect your Facebook page and Instagram account', 'Install the Meta pixel and, where possible, the Conversions API', 'In Ads Manager, choose the objective: Sales, Leads, Traffic, Engagement, App promotion or Awareness', 'Set the budget, the market and the audience; start broad if your pixel has data', 'Upload several creatives: vertical video, square and story formats', 'Send people to a landing page, a product page or WhatsApp, and launch'] },
        { h: 'Why not just press “Boost”?', p: ['Boosting a post is quick, but it offers fewer objectives and controls. For sales and leads, Ads Manager lets you choose the right objective, test creatives and track conversions properly.'] },
        { h: 'What to watch after launch', ul: ['Cost per order or lead, not only likes', 'Frequency: when it climbs, refresh the creative', 'The share of results confirmed in your store or CRM'] },
      ],
      ar: [
        { h: 'خطوة بخطوة', ol: ['أنشئ حساب أعمال في ميتا بزنس سويت وحساباً إعلانياً باسم شركتك', 'اربط صفحة فيسبوك وحساب إنستغرام', 'ثبّت بكسل ميتا، وواجهة التحويلات إن أمكن', 'في مدير الإعلانات اختر الهدف: المبيعات أو العملاء المحتملون أو الزيارات أو التفاعل أو الترويج للتطبيق أو الوعي', 'حدد الميزانية والسوق والجمهور؛ وابدأ بجمهور واسع إذا كان لدى البكسل بيانات', 'ارفع عدة نسخ من المحتوى: فيديو عمودي ومربع وصيغة القصص', 'وجّه الناس إلى صفحة هبوط أو صفحة منتج أو واتساب، ثم أطلق الإعلان'] },
        { h: 'لماذا لا تكتفي بزر «الترويج»؟', p: ['ترويج المنشور سريع، لكنه يقدم أهدافاً وأدوات تحكم أقل. للمبيعات والعملاء المحتملين، يتيح مدير الإعلانات اختيار الهدف الصحيح واختبار المحتوى وقياس التحويلات كما يجب.'] },
        { h: 'ماذا تراقب بعد الإطلاق؟', ul: ['تكلفة الطلب أو العميل، لا الإعجابات وحدها', 'معدل التكرار: حين يرتفع جدّد المحتوى', 'نسبة النتائج المؤكدة في متجرك أو نظام عملائك'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is one ad account enough for Facebook and Instagram?', a: 'Yes. Meta Ads Manager runs ads on both from the same ad account; you choose the placements or let Meta place them automatically.' },
        { q: 'Should the ad account be in my name or the agency’s?', a: 'In your business’s name. Give the agency access as a partner so the data and history stay with you.' },
      ],
      ar: [
        { q: 'هل يكفي حساب إعلاني واحد لفيسبوك وإنستغرام؟', a: 'نعم. يدير مدير إعلانات ميتا الإعلانات على المنصتين من الحساب نفسه، وتختار أماكن الظهور أو تترك ميتا تختارها تلقائياً.' },
        { q: 'هل يكون الحساب الإعلاني باسمي أم باسم الوكالة؟', a: 'باسم نشاطك. امنح الوكالة صلاحية كشريك، فتبقى البيانات والسجل معك.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'analytics-growth'],
    terms: ['pixel', 'frequency', 'cpa', 'creative-fatigue'],
    keywords: { en: ['how to run Facebook ads', 'Instagram sponsored ads', 'Meta Ads Manager guide'], ar: ['كيف اعمل اعلان ممول على الفيس بوك', 'اعلانات فيسبوك الممولة', 'اعلانات انستقرام الممولة', 'اعلانات ممولة فيس بوك'] },
  },
  {
    slug: 'google-ads-for-beginners',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'Google Ads for Beginners: Start Without Wasted Budget | SayTamm', ar: 'إعلانات جوجل للمبتدئين: كيف تبدأ دون إهدار الميزانية؟ | قول تم' },
    desc: { en: 'How Google Ads works, which campaign type to start with, Arabic keyword tips, match types and conversion tracking, explained simply.', ar: 'كيف تعمل إعلانات جوجل، وبأي نوع حملة تبدأ، ونصائح الكلمات المفتاحية العربية، وأنواع المطابقة، وتتبع التحويلات، بشرح بسيط.' },
    h1: { en: 'Google Ads for beginners', ar: 'إعلانات جوجل للمبتدئين' },
    answer: {
      en: 'Start with a Search campaign on a small set of keywords that show buying intent, written the way your customers type them in Arabic and English, send each group of keywords to a matching landing page, and set up conversion tracking before you launch. Add Performance Max or Shopping once you have conversions to learn from.',
      ar: 'ابدأ بحملة بحث على مجموعة صغيرة من الكلمات التي تدل على نية الشراء، مكتوبة كما يكتبها عملاؤك بالعربية والإنجليزية، ووجّه كل مجموعة كلمات إلى صفحة هبوط تناسبها، وجهّز تتبع التحويلات قبل الإطلاق. وأضف حملات الأداء الأقصى أو التسوق بعد أن تتوفر تحويلات تتعلم منها الحملات.',
    },
    body: {
      en: [
        { h: 'Which campaign type to start with', ul: ['Search: text ads for people already searching, the usual first step', 'Shopping: product listings for online stores with a product feed', 'Performance Max: one campaign across Google’s inventory, best once conversions are tracked', 'Video (YouTube) and Demand Gen: for reach and consideration'] },
        { h: 'Arabic keyword tips', ul: ['Include spelling variants people really type: أ/ا, ة/ه and ي/ى', 'Cover dialect and English terms used for the same product', 'Add negative keywords for searches you do not want, such as “free” or “jobs”', 'Use phrase and exact match while you learn which searches convert'] },
        { h: 'Before you launch', ol: ['Install the Google tag and set the conversions that matter', 'Write ads that repeat the keyword and the offer', 'Check the landing page on a phone', 'Review the search terms report weekly and add negatives'] },
      ],
      ar: [
        { h: 'بأي نوع حملة تبدأ؟', ul: ['حملات البحث: إعلانات نصية لمن يبحث بالفعل، وهي الخطوة الأولى المعتادة', 'حملات التسوق: عرض المنتجات للمتاجر الإلكترونية التي لديها ملف منتجات', 'حملات الأداء الأقصى: حملة واحدة عبر مساحات جوجل، وتعمل أفضل بعد تتبع التحويلات', 'حملات الفيديو (يوتيوب) وحملات Demand Gen: للوصول وبناء الاهتمام'] },
        { h: 'نصائح للكلمات المفتاحية العربية', ul: ['أضف التهجئات التي يكتبها الناس فعلاً: أ/ا، وة/ه، وي/ى', 'غطِّ اللهجات والمصطلحات الإنجليزية المستخدمة للمنتج نفسه', 'أضف كلمات سلبية لعمليات البحث التي لا تريدها، مثل «مجاناً» أو «وظائف»', 'استخدم مطابقة العبارة والمطابقة التامة حتى تعرف أي عمليات البحث تتحول إلى طلبات'] },
        { h: 'قبل الإطلاق', ol: ['ثبّت علامة جوجل وحدد التحويلات التي تهمك', 'اكتب إعلانات تكرر الكلمة المفتاحية والعرض', 'افحص صفحة الهبوط على الجوال', 'راجع تقرير عبارات البحث أسبوعياً وأضف الكلمات السلبية'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How much should I spend on Google Ads at the start?', a: 'Enough for your main keywords to collect clicks and a few conversions each week. The right figure depends on the cost per click in your sector and the value of a sale or lead.' },
        { q: 'Do Google Ads help SEO?', a: 'Not directly; paid and organic rankings are separate. But search terms data from ads shows which words convert, which helps plan SEO content.' },
      ],
      ar: [
        { q: 'كم أنفق على إعلانات جوجل في البداية؟', a: 'ما يكفي لتجمع كلماتك الأساسية نقرات وعدداً من التحويلات كل أسبوع. والرقم المناسب يعتمد على تكلفة النقرة في قطاعك وقيمة البيعة أو العميل.' },
        { q: 'هل تساعد إعلانات جوجل في تحسين محركات البحث؟', a: 'ليس مباشرة؛ فالترتيب المدفوع والعضوي منفصلان. لكن بيانات عبارات البحث من الإعلانات تكشف الكلمات التي تتحول إلى طلبات، وهذا يفيد في تخطيط محتوى SEO.' },
      ],
    },
    services: ['performance-marketing', 'website-development-cro', 'seo'],
    terms: ['cpc', 'ctr', 'conversion', 'landing-page'],
    keywords: { en: ['Google Ads for beginners', 'how to start Google Ads', 'Google Ads Arabic keywords'], ar: ['اعلانات جوجل للمبتدئين', 'كيف اعمل اعلان على جوجل', 'اعلانات جوجل ادز', 'شركة اعلانات جوجل'] },
  },
  {
    slug: 'marketing-salla-zid-store',
    published: LIVE, updated: LIVE,
    topic: { en: 'E-commerce', ar: 'التجارة الإلكترونية' },
    title: { en: 'How to Market a Salla or Zid Store and Increase Sales | SayTamm', ar: 'كيف تسوّق متجرك على سلة أو زد وتزيد مبيعاته؟ | قول تم' },
    desc: { en: 'A practical marketing plan for online stores on Salla or Zid in Saudi Arabia: product pages, tracking, ads, abandoned carts, WhatsApp and SEO.', ar: 'خطة تسويق عملية للمتاجر على سلة أو زد في السعودية: صفحات المنتجات، والقياس، والإعلانات، والسلات المتروكة، وواتساب، وتحسين محركات البحث.' },
    h1: { en: 'How to market a Salla or Zid store', ar: 'كيف تسوّق متجرك على سلة أو زد؟' },
    answer: {
      en: 'Fix the store before buying traffic: clear product pages, fast mobile loading and trustworthy delivery and return information. Then connect the ad platforms’ pixels, run Snapchat, TikTok, Meta and Google campaigns to the products that sell, recover abandoned carts, answer on WhatsApp quickly and build organic search with unique Arabic product descriptions.',
      ar: 'أصلح المتجر قبل أن تشتري الزيارات: صفحات منتجات واضحة، وتحميل سريع على الجوال، ومعلومات توصيل واسترجاع تبعث الثقة. ثم اربط بكسلات المنصات الإعلانية، وأطلق حملات سناب شات وتيك توك وميتا وجوجل على المنتجات التي تبيع، واسترجع السلات المتروكة، ورد على واتساب بسرعة، وابنِ ظهوراً في البحث بأوصاف منتجات عربية أصلية.',
    },
    body: {
      en: [
        { h: 'Get the store ready', ul: ['Real product photos and short videos', 'Unique product descriptions in Arabic, not copied from the supplier', 'Clear prices, delivery times and return policy', 'Fast pages and a short checkout'] },
        { h: 'Connect tracking', p: ['Add the Snapchat, TikTok, Meta and Google tracking codes through your store settings or the marketing apps your platform offers, then place a test order and confirm each platform records it.'] },
        { h: 'Bring in buyers', ol: ['Start ads on your best-selling or highest-margin products', 'Use vertical video for Snapchat and TikTok', 'Use Google Search and Shopping for people already looking', 'Retarget visitors who viewed products or added to cart'] },
        { h: 'Keep the sale', ul: ['Recover abandoned carts with reminders where your plan supports it', 'Reply on WhatsApp within minutes', 'Ask happy customers for reviews', 'Plan seasons: Ramadan, Founding Day, National Day and White Friday'] },
      ],
      ar: [
        { h: 'جهّز المتجر', ul: ['صور حقيقية للمنتجات وفيديوهات قصيرة', 'أوصاف منتجات عربية أصلية، لا منسوخة من المورد', 'أسعار وأوقات توصيل وسياسة استرجاع واضحة', 'صفحات سريعة وخطوات دفع قصيرة'] },
        { h: 'اربط القياس', p: ['أضف أكواد تتبع سناب شات وتيك توك وميتا وجوجل عبر إعدادات متجرك أو تطبيقات التسويق المتاحة في منصتك، ثم نفّذ طلباً تجريبياً وتأكد أن كل منصة سجلته.'] },
        { h: 'اجلب المشترين', ol: ['ابدأ الإعلانات على المنتجات الأكثر مبيعاً أو الأعلى هامشاً', 'استخدم الفيديو العمودي لسناب شات وتيك توك', 'استخدم بحث جوجل والتسوق لمن يبحث بالفعل', 'أعد استهداف من شاهد المنتجات أو أضافها للسلة'] },
        { h: 'حافظ على البيعة', ul: ['استرجع السلات المتروكة بالتذكيرات إن كانت باقتك تدعمها', 'رد على واتساب خلال دقائق', 'اطلب تقييمات من العملاء الراضين', 'خطط للمواسم: رمضان ويوم التأسيس واليوم الوطني والجمعة البيضاء'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which platform is better for marketing, Salla or Zid?', a: 'Both can be marketed well. Results depend far more on products, pages, offers and ads than on the platform.' },
        { q: 'Which ad platform should a new Saudi store start with?', a: 'Usually the one where its buyers spend time: Snapchat or TikTok for many consumer products, Google Search where people already search for the product. Test two, then scale the better one.' },
      ],
      ar: [
        { q: 'أيهما أفضل للتسويق: سلة أم زد؟', a: 'يمكن تسويق المتجر جيداً على المنصتين. النتيجة تعتمد على المنتجات والصفحات والعروض والإعلانات أكثر بكثير من المنصة.' },
        { q: 'بأي منصة إعلانية يبدأ متجر سعودي جديد؟', a: 'غالباً بالمنصة التي يقضي فيها مشتروه وقتهم: سناب شات أو تيك توك لكثير من المنتجات الاستهلاكية، وبحث جوجل حيث يبحث الناس عن المنتج بالفعل. اختبر اثنتين ثم وسّع الأفضل.' },
      ],
    },
    services: ['performance-marketing', 'website-development-cro', 'seo', 'content-marketing'],
    terms: ['pixel', 'retargeting', 'aov', 'roas'],
    keywords: { en: ['market Salla store', 'Zid store marketing', 'increase online store sales Saudi'], ar: ['تسويق متجر سلة', 'تسويق متجر زد', 'زيادة مبيعات المتجر الالكتروني', 'خطة تسويق متجر الكتروني'] },
  },
  {
    slug: 'increase-online-store-sales',
    published: LIVE, updated: LIVE,
    topic: { en: 'E-commerce', ar: 'التجارة الإلكترونية' },
    title: { en: 'How to Increase Online Store Sales: 12 Practical Fixes | SayTamm', ar: 'كيف تزيد مبيعات متجرك الإلكتروني؟ 12 خطوة عملية | قول تم' },
    desc: { en: 'Twelve practical changes that increase online store sales in Saudi Arabia and Egypt: traffic, conversion rate, order value and repeat purchases.', ar: 'اثنتا عشرة خطوة عملية لزيادة مبيعات المتجر الإلكتروني في السعودية ومصر: الزيارات، ومعدل التحويل، وقيمة الطلب، وتكرار الشراء.' },
    h1: { en: 'How to increase online store sales', ar: 'كيف تزيد مبيعات متجرك الإلكتروني؟' },
    answer: {
      en: 'Sales = visitors × conversion rate × average order value × repeat purchases. Work on all four: bring the right visitors, make it easier to buy, raise the value of each order, and give customers reasons to come back. Fixing conversion and repeat purchases is usually cheaper than buying more traffic.',
      ar: 'المبيعات = الزوار × معدل التحويل × متوسط قيمة الطلب × تكرار الشراء. اعمل على الأربعة: اجلب الزوار المناسبين، وسهّل الشراء، وارفع قيمة كل طلب، وامنح العملاء أسباباً للعودة. وإصلاح التحويل وتكرار الشراء أرخص عادة من شراء زيارات أكثر.',
    },
    body: {
      en: [
        { h: 'More of the right visitors', ol: ['Advertise the products that already sell', 'Match each ad to a specific product page', 'Build search traffic with useful product and category pages'] },
        { h: 'A higher conversion rate', ol: ['Real photos, short video and clear sizes or specs', 'Delivery time, cost and returns visible before checkout', 'Several payment options, including cash on delivery where buyers expect it', 'A short checkout and a WhatsApp option for questions', 'Reviews from real customers'] },
        { h: 'A higher order value', ol: ['Bundles and “complete the look” suggestions', 'A free-delivery threshold slightly above the average order'] },
        { h: 'More repeat purchases', ol: ['A thank-you message and a reason to return', 'Seasonal messages to customers who opted in'] },
      ],
      ar: [
        { h: 'زوار مناسبون أكثر', ol: ['أعلن عن المنتجات التي تبيع بالفعل', 'اربط كل إعلان بصفحة منتج محددة', 'ابنِ زيارات من البحث بصفحات منتجات وأقسام مفيدة'] },
        { h: 'معدل تحويل أعلى', ol: ['صور حقيقية وفيديو قصير ومقاسات أو مواصفات واضحة', 'وقت التوصيل وتكلفته والاسترجاع ظاهرة قبل الدفع', 'عدة طرق دفع، ومنها الدفع عند الاستلام حيث يتوقعه المشترون', 'خطوات دفع قصيرة وخيار واتساب للأسئلة', 'تقييمات من عملاء حقيقيين'] },
        { h: 'قيمة طلب أعلى', ol: ['باقات واقتراحات «أكمل الإطلالة»', 'حد توصيل مجاني أعلى قليلاً من متوسط الطلب'] },
        { h: 'تكرار شراء أكثر', ol: ['رسالة شكر وسبب للعودة', 'رسائل موسمية لمن وافق على استقبالها'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is a good conversion rate for an online store?', a: 'It varies widely by product, price and traffic source, so compare your store with itself over time and test changes one at a time rather than chasing an average.' },
        { q: 'Should I lower prices to sell more?', a: 'Only if the margin can carry it. Clearer pages, faster replies and better offers often raise sales without cutting the price.' },
      ],
      ar: [
        { q: 'ما معدل التحويل الجيد للمتجر الإلكتروني؟', a: 'يختلف كثيراً حسب المنتج والسعر ومصدر الزيارات، لذلك قارن متجرك بنفسه عبر الوقت واختبر التغييرات واحداً تلو الآخر بدلاً من مطاردة متوسط عام.' },
        { q: 'هل أخفض الأسعار لأبيع أكثر؟', a: 'فقط إذا تحمّل الهامش ذلك. الصفحات الأوضح والرد الأسرع والعروض الأفضل ترفع المبيعات غالباً دون خفض السعر.' },
      ],
    },
    services: ['website-development-cro', 'performance-marketing', 'analytics-growth'],
    terms: ['conversion-rate', 'aov', 'ltv', 'retargeting'],
    keywords: { en: ['increase online store sales', 'ecommerce conversion tips', 'how to sell more online'], ar: ['زيادة مبيعات المتجر الالكتروني', 'كيفية زيادة مبيعات', 'زيادة المبيعات اون لاين'] },
  },
  {
    slug: 'restaurant-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Restaurant Marketing: Ideas That Bring Orders | SayTamm', ar: 'تسويق المطاعم: أفكار تجلب الطلبات والزيارات | قول تم' },
    desc: { en: 'Restaurant and café marketing ideas that work in Saudi Arabia and Egypt: food video, maps, creators, delivery, offers by time of day and measuring what moves.', ar: 'أفكار تسويق للمطاعم والمقاهي تنجح في السعودية ومصر: فيديو الأكل، والخرائط، وصنّاع المحتوى، والتوصيل، والعروض حسب وقت اليوم، وقياس ما يتحرك.' },
    h1: { en: 'Restaurant marketing ideas that bring orders and visits', ar: 'تسويق المطاعم: أفكار تجلب الطلبات والزيارات' },
    answer: {
      en: 'Restaurants sell with appetite and convenience. Show the food in short, real video, keep your map listing and delivery menus complete, invite creators for openings and new dishes, run offers by time of day, and measure orders, bookings and visits rather than likes.',
      ar: 'المطعم يبيع بالشهية والسهولة. اعرض الأكل بفيديو قصير وحقيقي، وحافظ على اكتمال صفحتك في الخرائط وقوائم التوصيل، وادعُ صنّاع المحتوى للافتتاحات والأطباق الجديدة، وقدّم عروضاً حسب وقت اليوم، وقِس الطلبات والحجوزات والزيارات لا الإعجابات.',
    },
    body: {
      en: [
        { h: 'Ideas that work', ul: ['Kitchen and plating close-ups in vertical video', 'A dish of the week with its own short film', 'Creator visits for openings and launches, with one clear message', 'Daypart offers: breakfast, lunch, late night', 'Seasonal menus for Ramadan and holidays', 'A complete, well-reviewed map listing with fresh photos'] },
        { h: 'Delivery and dine-in need different messages', p: ['Delivery ads should show the dish at its best and how fast it arrives; dine-in content should show the place, the atmosphere and the experience. Track each with its own measure: orders on delivery apps, bookings and visits.'] },
        { h: 'See the work', p: ['The SayTamm team produces restaurant and café films, reels and campaigns; examples are on the Work in motion page.'] },
      ],
      ar: [
        { h: 'أفكار تنجح', ul: ['لقطات قريبة من المطبخ وتقديم الأطباق بفيديو عمودي', 'طبق الأسبوع بفيلم قصير خاص به', 'زيارات صنّاع المحتوى للافتتاحات والإطلاقات، برسالة واحدة واضحة', 'عروض حسب وقت اليوم: الإفطار والغداء وآخر الليل', 'قوائم موسمية لرمضان والأعياد', 'صفحة خرائط مكتملة وتقييمات جيدة وصور حديثة'] },
        { h: 'التوصيل والحضور يحتاجان رسائل مختلفة', p: ['إعلانات التوصيل تعرض الطبق في أفضل حالاته وسرعة وصوله، ومحتوى الحضور يعرض المكان والأجواء والتجربة. وقِس كلاً منهما بمقياسه: طلبات تطبيقات التوصيل، والحجوزات، والزيارات.'] },
        { h: 'شاهد الأعمال', p: ['ينتج فريق قول تم أفلاماً وريلز وحملات للمطاعم والمقاهي، وتجد أمثلة في صفحة «أعمالنا بالفيديو».'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do restaurants need paid ads or is organic content enough?', a: 'Organic content builds appetite and loyalty, but paid ads reach new people in your delivery area quickly. Most restaurants grow faster with both.' },
        { q: 'How do I measure restaurant marketing?', a: 'By orders, bookings and visits, compared week by week with the same days before, plus reviews and map actions such as calls and directions.' },
      ],
      ar: [
        { q: 'هل يحتاج المطعم إعلانات مدفوعة أم يكفي المحتوى؟', a: 'المحتوى يبني الشهية والولاء، لكن الإعلانات المدفوعة تصل بسرعة إلى أناس جدد في نطاق توصيلك. وأغلب المطاعم تنمو أسرع بالاثنين.' },
        { q: 'كيف أقيس تسويق المطعم؟', a: 'بالطلبات والحجوزات والزيارات، مقارنة أسبوعياً بالأيام نفسها سابقاً، مع التقييمات وأفعال الخرائط مثل الاتصال وطلب الاتجاهات.' },
      ],
    },
    services: ['media-production', 'social-media-marketing', 'influencer-marketing', 'performance-marketing'],
    terms: ['reach', 'cpa', 'creative-fatigue'],
    keywords: { en: ['restaurant marketing ideas', 'restaurant marketing Saudi Arabia', 'café marketing'], ar: ['تسويق مطاعم', 'افكار تسويق مطاعم', 'شركة تسويق مطاعم', 'زيادة مبيعات المطاعم'] },
  },
  {
    slug: 'clinic-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Clinic Marketing: Dental and Cosmetic Clinics | SayTamm', ar: 'تسويق العيادات: عيادات الأسنان والتجميل | قول تم' },
    desc: { en: 'How dental and cosmetic clinics can win bookings through search, maps, content and ads, while respecting health advertising rules and patient privacy.', ar: 'كيف تكسب عيادات الأسنان والتجميل حجوزات عبر البحث والخرائط والمحتوى والإعلانات، مع احترام ضوابط الإعلان الصحي وخصوصية المرضى.' },
    h1: { en: 'Clinic marketing for dental and cosmetic clinics', ar: 'تسويق العيادات: الأسنان والتجميل' },
    answer: {
      en: 'Clinics win bookings when people searching nearby find them and trust them. Keep your map listing and reviews strong, run Google Search ads for treatment searches, publish content where your doctors explain treatments clearly, make booking easy through WhatsApp or a short form, and follow the health authority’s advertising rules in your country.',
      ar: 'تكسب العيادة الحجوزات حين يجدها من يبحث قربها ويثق بها. حافظ على قوة صفحتك في الخرائط وتقييماتها، وأطلق إعلانات بحث جوجل لعمليات البحث عن العلاجات، وانشر محتوى يشرح فيه أطباؤك العلاجات بوضوح، وسهّل الحجز عبر واتساب أو نموذج قصير، والتزم بضوابط الإعلان الصحي لدى الجهة المختصة في بلدك.',
    },
    body: {
      en: [
        { h: 'What brings bookings', ol: ['A complete map listing with hours, photos and recent reviews', 'Google Search ads for treatment and location searches', 'A page for each main treatment answering patients’ questions', 'Doctors explaining procedures in short videos', 'Fast replies on WhatsApp and calls'] },
        { h: 'Rules to respect', ul: ['Follow the advertising requirements of the health authority in your country before publishing', 'Never show patients or before-and-after results without written consent', 'Do not promise medical outcomes', 'Keep patient data private in forms, chats and ad audiences'] },
        { h: 'How to measure', p: ['Count booked appointments and how many actually attended, by source. Platform leads are only the first step.'] },
      ],
      ar: [
        { h: 'ما الذي يجلب الحجوزات؟', ol: ['صفحة خرائط مكتملة بالمواعيد والصور والتقييمات الحديثة', 'إعلانات بحث جوجل لعمليات البحث عن العلاج والموقع', 'صفحة لكل علاج رئيسي تجيب عن أسئلة المرضى', 'أطباء يشرحون الإجراءات بفيديوهات قصيرة', 'رد سريع على واتساب والمكالمات'] },
        { h: 'ضوابط يجب احترامها', ul: ['التزم بمتطلبات الإعلان لدى الجهة الصحية المختصة في بلدك قبل النشر', 'لا تعرض مرضى أو نتائج قبل وبعد دون موافقة مكتوبة', 'لا تعد بنتائج طبية', 'حافظ على خصوصية بيانات المرضى في النماذج والمحادثات والجماهير الإعلانية'] },
        { h: 'كيف تقيس؟', p: ['احسب المواعيد المحجوزة وعدد من حضر فعلاً، حسب المصدر. فالعملاء المحتملون في المنصة مجرد خطوة أولى.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which channel works best for dental clinics?', a: 'Search and maps usually come first, because people look for a dentist when they need one. Social content and ads then build trust and demand for elective treatments.' },
        { q: 'Can we show before-and-after photos?', a: 'Only with the patient’s written consent and within the rules of your health authority and the ad platform. When in doubt, explain the treatment instead.' },
      ],
      ar: [
        { q: 'ما القناة الأنسب لعيادات الأسنان؟', a: 'البحث والخرائط أولاً غالباً، لأن الناس يبحثون عن طبيب الأسنان حين يحتاجونه. ثم يبني المحتوى والإعلانات الثقة والطلب على العلاجات الاختيارية.' },
        { q: 'هل يمكن عرض صور قبل وبعد؟', a: 'فقط بموافقة مكتوبة من المريض، وضمن ضوابط الجهة الصحية والمنصة الإعلانية. وعند الشك، اشرح العلاج بدلاً من ذلك.' },
      ],
    },
    services: ['performance-marketing', 'seo', 'content-marketing', 'website-development-cro'],
    terms: ['cpa', 'conversion', 'landing-page'],
    keywords: { en: ['dental clinic marketing', 'cosmetic clinic marketing Saudi Arabia', 'medical marketing Egypt'], ar: ['تسويق عيادات الاسنان', 'تسويق عيادات التجميل', 'شركة تسويق عيادات', 'تسويق طبي'] },
  },
  {
    slug: 'real-estate-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Real Estate Marketing: How to Get Qualified Leads | SayTamm', ar: 'التسويق العقاري: كيف تجلب عملاء مؤهلين؟ | قول تم' },
    desc: { en: 'How developers and brokers in Saudi Arabia and Egypt get qualified property leads: project pages, lead forms, fast follow-up and the Saudi ad licence.', ar: 'كيف يحصل المطورون والوسطاء في السعودية ومصر على عملاء عقاريين مؤهلين: صفحات المشاريع، ونماذج العملاء، والمتابعة السريعة، وترخيص الإعلان العقاري في السعودية.' },
    h1: { en: 'Real estate marketing: how to get qualified leads', ar: 'التسويق العقاري: كيف تجلب عملاء مؤهلين؟' },
    answer: {
      en: 'Qualified real estate leads come from a clear project offer, a page per project, forms that ask the questions a sales team needs (budget, timing, unit type), and follow-up within minutes. In Saudi Arabia, real estate ads also need an advertising licence from the Real Estate General Authority (REGA).',
      ar: 'العملاء العقاريون المؤهلون يأتون من عرض واضح للمشروع، وصفحة لكل مشروع، ونماذج تسأل ما يحتاجه فريق المبيعات (الميزانية والتوقيت ونوع الوحدة)، ومتابعة خلال دقائق. وفي السعودية، تحتاج الإعلانات العقارية أيضاً ترخيص إعلان من الهيئة العامة للعقار.',
    },
    body: {
      en: [
        { h: 'From clicks to qualified leads', ol: ['A landing page per project with location, unit types, payment plan and real visuals', 'Lead forms with two or three qualifying questions', 'Google Search for people looking for the area or the type of unit', 'Meta and Snapchat for reach in the right cities, with video walkthroughs', 'A CRM or sheet that records every lead and its source'] },
        { h: 'Speed decides', p: ['Real estate leads cool quickly. Call or message within minutes, record the outcome, and report qualified leads and visits, not only form fills.'] },
        { h: 'In Saudi Arabia: the advertising licence', p: ['The Real Estate General Authority (REGA) issues licences for real estate advertising, and the licence details appear in the ad. Check the authority’s current requirements before publishing. This is general information, not legal advice.'] },
      ],
      ar: [
        { h: 'من النقرات إلى عملاء مؤهلين', ol: ['صفحة هبوط لكل مشروع بالموقع وأنواع الوحدات وخطة السداد وصور حقيقية', 'نماذج عملاء بسؤالين أو ثلاثة للتأهيل', 'بحث جوجل لمن يبحث عن المنطقة أو نوع الوحدة', 'ميتا وسناب شات للوصول في المدن المناسبة، بفيديو جولات داخل المشروع', 'نظام عملاء أو جدول يسجل كل عميل ومصدره'] },
        { h: 'السرعة هي الفيصل', p: ['العميل العقاري يبرد بسرعة. اتصل أو راسله خلال دقائق، وسجّل النتيجة، وارفع التقارير بالعملاء المؤهلين والزيارات، لا بعدد النماذج فقط.'] },
        { h: 'في السعودية: ترخيص الإعلان العقاري', p: ['تصدر الهيئة العامة للعقار تراخيص الإعلانات العقارية، وتظهر بيانات الترخيص في الإعلان. راجع متطلبات الهيئة الحالية قبل النشر. وهذه معلومات عامة لا استشارة قانونية.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why are my real estate leads low quality?', a: 'Usually because the form is too easy and the ad too broad. Add qualifying questions, target the right areas and follow up fast; fewer, better leads cost less per sale.' },
        { q: 'Do real estate ads in Saudi Arabia need a licence?', a: 'Yes, REGA issues real estate advertising licences. Check its current requirements before publishing.' },
      ],
      ar: [
        { q: 'لماذا جودة عملائي العقاريين منخفضة؟', a: 'غالباً لأن النموذج سهل جداً والإعلان واسع جداً. أضف أسئلة تأهيل، واستهدف المناطق المناسبة، وتابع بسرعة؛ فالعملاء الأقل والأفضل أقل تكلفة لكل بيعة.' },
        { q: 'هل تحتاج الإعلانات العقارية في السعودية ترخيصاً؟', a: 'نعم، تصدر الهيئة العامة للعقار تراخيص الإعلانات العقارية. راجع متطلباتها الحالية قبل النشر.' },
      ],
    },
    services: ['performance-marketing', 'website-development-cro', 'analytics-growth', 'media-production'],
    terms: ['cpa', 'landing-page', 'conversion'],
    keywords: { en: ['real estate marketing Saudi Arabia', 'real estate leads Riyadh', 'property marketing Egypt'], ar: ['تسويق عقاري', 'تسويق عقاري الرياض', 'تسويق عقاري جدة', 'شركة تسويق عقاري', 'ترخيص الاعلان العقاري'] },
    sources: [{ label: { en: 'Real Estate General Authority (REGA)', ar: 'الهيئة العامة للعقار' }, url: 'https://rega.gov.sa/', read: D }],
  },
  {
    slug: 'whatsapp-business-for-sales',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sales', ar: 'المبيعات' },
    title: { en: 'WhatsApp Business for Sales: App or Platform (API)? | SayTamm', ar: 'واتساب بزنس للمبيعات: التطبيق أم المنصة؟ وكيف تبيع أكثر | قول تم' },
    desc: { en: 'How businesses in Saudi Arabia and Egypt sell on WhatsApp: the Business app versus the Business Platform (API), click-to-WhatsApp ads and measurement.', ar: 'كيف تبيع الأنشطة في السعودية ومصر عبر واتساب: تطبيق واتساب بزنس مقابل منصة الأعمال (API)، وإعلانات النقر إلى واتساب، والردود، والقياس.' },
    h1: { en: 'WhatsApp Business for sales', ar: 'واتساب بزنس للمبيعات' },
    answer: {
      en: 'Use the free WhatsApp Business app while one or two people answer chats; move to the WhatsApp Business Platform (API) when several agents, automation or CRM integration are needed. Either way, sales on WhatsApp depend on fast replies, a clear catalogue and ads that open a chat with the right first message.',
      ar: 'استخدم تطبيق واتساب بزنس المجاني ما دام شخص أو اثنان يردان على المحادثات، وانتقل إلى منصة واتساب للأعمال (API) حين تحتاج عدة موظفين أو ردوداً آلية أو ربطاً بنظام العملاء. وفي الحالتين، تعتمد مبيعات واتساب على سرعة الرد، وكتالوج واضح، وإعلانات تفتح المحادثة برسالة أولى مناسبة.',
    },
    body: {
      en: [
        { h: 'App or Platform?', ul: ['Business app: free, a profile, catalogue, quick replies, labels and away messages; best for small teams', 'Business Platform (API): several agents, automation and integrations, billed under Meta’s published pricing; best for larger volumes'] },
        { h: 'Turning chats into sales', ol: ['Answer within minutes, especially in the evening', 'Use quick replies for prices, delivery and sizes', 'Share catalogue items and a payment or order link', 'Label each chat by stage: new, interested, ordered', 'Follow up once, politely, if a customer goes quiet'] },
        { h: 'Ads that open WhatsApp', p: ['Meta’s click-to-WhatsApp ads open a chat directly. Prepare the first message and the replies before launch, and track chats that become orders. Send marketing messages only to people who agreed to receive them.'] },
      ],
      ar: [
        { h: 'التطبيق أم المنصة؟', ul: ['تطبيق واتساب بزنس: مجاني، فيه ملف تعريفي وكتالوج وردود سريعة وتصنيفات ورسائل غياب؛ ويناسب الفرق الصغيرة', 'منصة واتساب للأعمال (API): عدة موظفين وردود آلية وربط بالأنظمة، وتُحاسب وفق تسعير ميتا المنشور؛ وتناسب الأحجام الأكبر'] },
        { h: 'كيف تتحول المحادثة إلى بيعة؟', ol: ['رد خلال دقائق، خاصة في المساء', 'استخدم الردود السريعة للأسعار والتوصيل والمقاسات', 'شارك منتجات الكتالوج ورابط الطلب أو الدفع', 'صنّف كل محادثة حسب مرحلتها: جديد، مهتم، طلب', 'تابع مرة واحدة بلطف إذا توقف العميل عن الرد'] },
        { h: 'إعلانات تفتح واتساب', p: ['إعلانات ميتا للنقر إلى واتساب تفتح المحادثة مباشرة. جهّز الرسالة الأولى والردود قبل الإطلاق، وتتبع المحادثات التي تتحول إلى طلبات. وأرسل الرسائل التسويقية فقط لمن وافق على استقبالها.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is the WhatsApp Business app free?', a: 'Yes, the Business app is free to download and use. The WhatsApp Business Platform (API) is charged according to Meta’s published pricing.' },
        { q: 'Can I send offers to all my customers on WhatsApp?', a: 'Only to customers who agreed to receive them. Messaging without consent risks blocks and account restrictions.' },
      ],
      ar: [
        { q: 'هل تطبيق واتساب بزنس مجاني؟', a: 'نعم، تحميل التطبيق واستخدامه مجاني. أما منصة واتساب للأعمال (API) فتُحاسب وفق تسعير ميتا المنشور.' },
        { q: 'هل يمكنني إرسال العروض لكل عملائي على واتساب؟', a: 'فقط لمن وافق على استقبالها. المراسلة دون موافقة تعرّض الحساب للحظر والقيود.' },
      ],
    },
    services: ['performance-marketing', 'analytics-growth', 'website-development-cro'],
    terms: ['conversion', 'cpa'],
    keywords: { en: ['WhatsApp Business for sales', 'WhatsApp Business API', 'click to WhatsApp ads'], ar: ['واتساب بزنس', 'واتساب بزنس api', 'البيع عبر واتساب', 'اعلانات واتساب'] },
  },
  {
    slug: 'one-page-marketing-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'A Ready One-Page Marketing Plan (Template) | SayTamm', ar: 'خطة تسويقية جاهزة في صفحة واحدة (نموذج) | قول تم' },
    desc: { en: 'A one-page marketing plan template for a product, a restaurant or a company: objective, audience, offer, channels, budget split, calendar and KPIs.', ar: 'نموذج خطة تسويقية في صفحة واحدة لمنتج أو مطعم أو شركة: الهدف، والجمهور، والعرض، والقنوات، وتوزيع الميزانية، والتقويم، ومؤشرات الأداء.' },
    h1: { en: 'A ready one-page marketing plan', ar: 'خطة تسويقية جاهزة في صفحة واحدة' },
    answer: {
      en: 'A useful marketing plan fits on one page: where you are now, the one objective and its number, the audience, the offer and message, the two or three channels and how the budget is split, a 90-day calendar, and the KPIs with how often they are reviewed. Copy the template below and fill it in for your product, restaurant or company.',
      ar: 'الخطة التسويقية المفيدة تكفيها صفحة واحدة: أين أنت الآن، والهدف الواحد ورقمه، والجمهور، والعرض والرسالة، والقنوات الاثنتان أو الثلاث وتوزيع الميزانية عليها، وتقويم لتسعين يوماً، ومؤشرات الأداء وكل كم تُراجع. انسخ النموذج التالي واملأه لمنتجك أو مطعمك أو شركتك.',
    },
    body: {
      en: [
        { h: 'The template', ol: ['Situation: sales now, best products, main competitors', 'Objective: one number and a date, such as orders per month by the end of the quarter', 'Audience: who buys, where they spend time, what they search for', 'Offer and message: why buy now, in one sentence', 'Channels and budget: two or three channels and the share of budget for each', 'Calendar: 90 days of launches, seasons and content themes', 'KPIs: the measure for each channel and the business total', 'Review: weekly checks and a monthly decision'] },
        { h: 'Examples of objectives', ul: ['A restaurant: delivery orders on weekday lunches', 'An online store: orders and revenue from new customers', 'A B2B company: qualified meetings booked per month'] },
        { h: 'Keep it alive', p: ['A plan is useful only if it is reviewed. Each month, keep what moved the number, stop what did not, and update the next 90 days.'] },
      ],
      ar: [
        { h: 'النموذج', ol: ['الوضع الحالي: المبيعات الآن، وأفضل المنتجات، وأهم المنافسين', 'الهدف: رقم واحد وتاريخ، مثل عدد الطلبات الشهرية بنهاية الربع', 'الجمهور: من يشتري، وأين يقضي وقته، وعمّ يبحث', 'العرض والرسالة: لماذا يشتري الآن، في جملة واحدة', 'القنوات والميزانية: قناتان أو ثلاث ونصيب كل منها من الميزانية', 'التقويم: تسعون يوماً من الإطلاقات والمواسم ومحاور المحتوى', 'مؤشرات الأداء: مقياس كل قناة والإجمالي التجاري', 'المراجعة: متابعة أسبوعية وقرار شهري'] },
        { h: 'أمثلة على الأهداف', ul: ['مطعم: طلبات التوصيل في غداء أيام الأسبوع', 'متجر إلكتروني: الطلبات والإيراد من العملاء الجدد', 'شركة خدمات للأعمال: الاجتماعات المؤهلة المحجوزة شهرياً'] },
        { h: 'اجعلها حيّة', p: ['الخطة لا تفيد إلا إذا رُوجعت. كل شهر، احتفظ بما حرّك الرقم، وأوقف ما لم يحركه، وحدّث التسعين يوماً التالية.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is a one-page plan enough for a big company?', a: 'As a summary, yes. Larger companies add detail behind it, but the one page keeps everyone on the same objective and numbers.' },
        { q: 'How often should the plan change?', a: 'Review weekly, decide monthly, and rewrite the 90-day calendar each quarter or when the market changes.' },
      ],
      ar: [
        { q: 'هل تكفي خطة من صفحة واحدة لشركة كبيرة؟', a: 'كملخص، نعم. تضيف الشركات الكبيرة تفاصيل خلفها، لكن الصفحة الواحدة تُبقي الجميع على الهدف والأرقام نفسها.' },
        { q: 'كل كم يجب أن تتغير الخطة؟', a: 'راجعها أسبوعياً، واتخذ القرار شهرياً، وأعد كتابة تقويم التسعين يوماً كل ربع سنة أو حين يتغير السوق.' },
      ],
    },
    services: ['digital-marketing-strategy', 'analytics-growth'],
    terms: ['kpi', 'cac'],
    keywords: { en: ['one page marketing plan', 'marketing plan template', 'restaurant marketing plan'], ar: ['خطة تسويقية جاهزة', 'خطة تسويقية في صفحة واحدة', 'خطة تسويقية لمنتج', 'خطة تسويقية لمطعم'] },
  },
  {
    slug: 'white-friday-black-friday-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'White Friday & Black Friday Plan for Online Stores | SayTamm', ar: 'خطة الجمعة البيضاء والبلاك فرايداي للمتاجر | قول تم' },
    desc: { en: 'When White Friday falls, what to prepare, how to run ads and messages through the week, and how to avoid offers that hurt margin or trust.', ar: 'متى تكون الجمعة البيضاء، وماذا تجهّز، وكيف تدير الإعلانات والرسائل خلال الأسبوع، وكيف تتجنب العروض التي تضر بالهامش أو الثقة.' },
    h1: { en: 'White Friday and Black Friday plan', ar: 'خطة الجمعة البيضاء والبلاك فرايداي' },
    answer: {
      en: 'Black Friday, often called White Friday in the region, is the Friday after the fourth Thursday of November, and most stores now run offers through the whole week. Prepare stock, delivery and offers weeks ahead, build your messaging list before the week, refresh ads daily, and make sure every discount is real.',
      ar: 'البلاك فرايداي، وتُعرف في المنطقة كثيراً باسم الجمعة البيضاء، هي الجمعة التي تلي الخميس الرابع من نوفمبر، وتمد أغلب المتاجر عروضها على الأسبوع كله. جهّز المخزون والتوصيل والعروض قبلها بأسابيع، وابنِ قائمة المراسلة قبل الأسبوع، وجدّد الإعلانات يومياً، وتأكد أن كل خصم حقيقي.',
    },
    body: {
      en: [
        { h: 'Weeks before', ol: ['Choose the products and the offer each one gets', 'Check stock, delivery capacity and customer service hours', 'Collect sign-ups for early access by WhatsApp or email', 'Produce creative for teaser, launch and last-chance phases'] },
        { h: 'During the week', ul: ['Launch to your own list first, then scale ads', 'Refresh creative and offers daily as costs rise', 'Show delivery dates clearly', 'Reply to every message fast'] },
        { h: 'Offers that protect trust', p: ['Use real reductions from real prices and keep margins in mind. In Saudi Arabia, check the Ministry of Commerce requirements for discount sales before publishing. Fake discounts damage the brand long after the week ends.'] },
      ],
      ar: [
        { h: 'قبلها بأسابيع', ol: ['اختر المنتجات والعرض المخصص لكل منها', 'راجع المخزون وقدرة التوصيل وساعات خدمة العملاء', 'اجمع التسجيلات للوصول المبكر عبر واتساب أو البريد', 'أنتج محتوى لمراحل التشويق والإطلاق والفرصة الأخيرة'] },
        { h: 'خلال الأسبوع', ul: ['أطلق لقائمتك أولاً، ثم وسّع الإعلانات', 'جدّد المحتوى والعروض يومياً مع ارتفاع التكلفة', 'اعرض مواعيد التوصيل بوضوح', 'رد على كل رسالة بسرعة'] },
        { h: 'عروض تحافظ على الثقة', p: ['استخدم تخفيضات حقيقية من أسعار حقيقية، وراعِ الهوامش. وفي السعودية، راجع متطلبات وزارة التجارة للتخفيضات قبل النشر. فالخصم الوهمي يضر العلامة بعد انتهاء الأسبوع بكثير.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'When is White Friday?', a: 'It follows Black Friday: the Friday after the fourth Thursday of November. Many stores run offers for the whole week or more.' },
        { q: 'Should every store join White Friday?', a: 'Only if the offer makes sense for your margins and your customers. A strong offer at another time can work better than a weak one in a crowded week.' },
      ],
      ar: [
        { q: 'متى تكون الجمعة البيضاء؟', a: 'تتبع البلاك فرايداي: الجمعة التي تلي الخميس الرابع من نوفمبر. وتمد متاجر كثيرة عروضها على أسبوع كامل أو أكثر.' },
        { q: 'هل يجب على كل متجر المشاركة في الجمعة البيضاء؟', a: 'فقط إذا كان العرض منطقياً لهوامشك وعملائك. العرض القوي في وقت آخر قد ينجح أكثر من عرض ضعيف في أسبوع مزدحم.' },
      ],
    },
    services: ['performance-marketing', 'content-marketing', 'media-production'],
    terms: ['cpm', 'creative-fatigue', 'roas'],
    keywords: { en: ['White Friday Saudi Arabia', 'Black Friday plan Egypt', 'White Friday marketing'], ar: ['الجمعة البيضاء', 'الجمعة البيضاء متى', 'بلاك فرايدي متى', 'الجمعة البيضاء في مصر', 'الجمعة البيضاء في السعودية'] },
  },
  {
    slug: 'mawthooq-licence-influencer-campaigns',
    published: LIVE, updated: LIVE,
    topic: { en: 'Creators', ar: 'صنّاع المحتوى' },
    title: { en: 'Mawthooq Licence: A Guide for Saudi Influencer Ads | SayTamm', ar: 'ترخيص موثوق: ما تحتاج معرفته قبل حملة مؤثرين في السعودية | قول تم' },
    desc: { en: 'What the Mawthooq licence is, who issues it, and the checks a brand should run before paying a creator to advertise in Saudi Arabia.', ar: 'ما هو ترخيص موثوق، ومن يصدره، وما الذي يجب أن تتحقق منه العلامة قبل الدفع لصانع محتوى ليعلن عنها في السعودية.' },
    h1: { en: 'Mawthooq licence: what brands should know', ar: 'ترخيص موثوق: ما تحتاج العلامة معرفته' },
    answer: {
      en: 'Mawthooq is the licence issued by Saudi Arabia’s General Authority for Media Regulation (GMedia) for individuals who provide advertising content on social media platforms. Before paying a creator to advertise, check that they hold the licence, put the agreement in writing, make sure the content is clearly marked as an advert, and check whether your product needs approvals from other authorities. This is general information, not legal advice.',
      ar: 'موثوق هو الترخيص الذي تصدره الهيئة العامة لتنظيم الإعلام في السعودية للأفراد الذين يقدمون محتوى إعلانياً عبر منصات التواصل الاجتماعي. قبل الدفع لصانع محتوى ليعلن عنك: تحقق من حصوله على الترخيص، واكتب الاتفاق، وتأكد أن المحتوى يوضح أنه إعلان، وراجع إن كان منتجك يحتاج موافقات من جهات أخرى. وهذه معلومات عامة لا استشارة قانونية.',
    },
    body: {
      en: [
        { h: 'What the authority’s page says', ul: ['Mawthooq licenses individuals to provide advertising content on social media platforms', 'Applicants must be at least 18 and meet the authority’s other conditions', 'Advertisers must obtain any approvals other authorities require for the product advertised'] },
        { h: 'Checks before a campaign', ol: ['Ask each creator for their licence and keep a copy', 'Sign a written agreement: deliverables, dates, rights to reuse content, approvals', 'Make sure every post makes clear that it is an advert', 'Check product-specific approvals (for example health or food products)', 'Keep a record of what was published, where and when'] },
        { h: 'How to run the campaign well', p: ['Give every creator one clear brief and one message, review content before it goes live, and measure what the campaign moved: visits, codes, orders or bookings.'] },
      ],
      ar: [
        { h: 'ما تذكره صفحة الهيئة', ul: ['موثوق ترخيص للأفراد لتقديم المحتوى الإعلاني عبر منصات التواصل الاجتماعي', 'يُشترط ألا يقل عمر المتقدم عن 18 سنة، مع شروط أخرى تحددها الهيئة', 'على المعلن الحصول على الموافقات التي تطلبها الجهات الأخرى للمنتج المعلن عنه'] },
        { h: 'ما تتحقق منه قبل الحملة', ol: ['اطلب ترخيص كل صانع محتوى واحتفظ بنسخة منه', 'وقّع اتفاقاً مكتوباً: المخرجات والمواعيد وحقوق إعادة استخدام المحتوى والموافقات', 'تأكد أن كل منشور يوضح أنه إعلان', 'راجع الموافقات الخاصة بالمنتج (مثل المنتجات الصحية أو الغذائية)', 'احتفظ بسجل لما نُشر وأين ومتى'] },
        { h: 'كيف تدير الحملة جيداً', p: ['أعطِ كل صانع محتوى بريفاً واضحاً ورسالة واحدة، وراجع المحتوى قبل نشره، وقِس ما حركته الحملة: الزيارات أو الأكواد أو الطلبات أو الحجوزات.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Who issues the Mawthooq licence?', a: 'Saudi Arabia’s General Authority for Media Regulation (GMedia), through its e-services. Check the authority’s page for the current conditions.' },
        { q: 'Does SayTamm run creator campaigns in Saudi Arabia?', a: 'Yes. Creator and influencer campaigns are one of SayTamm’s services; the influencer page shows campaigns the team has run and how they were organised.' },
      ],
      ar: [
        { q: 'من يصدر ترخيص موثوق؟', a: 'الهيئة العامة لتنظيم الإعلام في السعودية، عبر خدماتها الإلكترونية. راجع صفحة الهيئة لمعرفة الشروط الحالية.' },
        { q: 'هل تدير قول تم حملات صنّاع محتوى في السعودية؟', a: 'نعم. حملات المؤثرين وصنّاع المحتوى من خدمات قول تم، وتعرض صفحة التسويق عبر المؤثرين حملات نفذها الفريق وطريقة تنظيمها.' },
      ],
    },
    services: ['influencer-marketing', 'social-media-marketing'],
    terms: ['reach', 'kpi'],
    keywords: { en: ['Mawthooq licence', 'influencer licence Saudi Arabia', 'influencer marketing rules KSA'], ar: ['ترخيص موثوق', 'ترخيص موثوق للاعلانات', 'رخصة موثوق', 'موثوق السعودية', 'مشاهير السعودية اعلانات'] },
    sources: [
      { label: { en: 'GMedia: Mawthooq licence service', ar: 'الهيئة العامة لتنظيم الإعلام: خدمة ترخيص موثوق' }, url: 'https://gmedia.gov.sa/ar/services/licensing-for-providing-advertising-content-through-social-media-platforms-trusted', read: D },
      { label: { en: 'Mawthooq platform', ar: 'منصة موثوق' }, url: 'https://mawthooq.gmedia.gov.sa/', read: D },
    ],
  },
  {
    slug: 'ai-content-writing-arabic',
    published: LIVE, updated: LIVE,
    topic: { en: 'Content', ar: 'المحتوى' },
    title: { en: 'Arabic Content Writing with AI: When It Helps or Hurts | SayTamm', ar: 'الكتابة بالذكاء الاصطناعي بالعربي: متى تفيد ومتى تضر؟ | قول تم' },
    desc: { en: 'How to use AI for Arabic marketing content without sounding translated or generic: what to delegate, what to keep human, and how to check facts.', ar: 'كيف تستخدم الذكاء الاصطناعي في المحتوى التسويقي العربي دون أن يبدو مترجماً أو عاماً: ماذا تفوّض، وماذا تُبقي للإنسان، وكيف تتحقق من المعلومات.' },
    h1: { en: 'Arabic content writing with AI', ar: 'كتابة المحتوى بالذكاء الاصطناعي بالعربي' },
    answer: {
      en: 'AI is useful for ideas, outlines, variations and first drafts. It hurts when it publishes unchecked facts, generic phrasing or Arabic that reads like a translation. Keep a human writer who knows the market and the dialect for the final words, and check every fact and figure before publishing.',
      ar: 'الذكاء الاصطناعي مفيد في الأفكار والهياكل والنسخ المتعددة والمسودات الأولى. ويضر حين يُنشر بمعلومات غير مراجعة، أو بعبارات عامة، أو بعربية تُقرأ كترجمة. احتفظ بكاتب يعرف السوق واللهجة للكلمات النهائية، وتحقق من كل معلومة ورقم قبل النشر.',
    },
    body: {
      en: [
        { h: 'Good uses', ul: ['Lists of angles and hooks to test', 'Outlines for articles and scripts', 'Variations of ad copy for testing', 'Summaries of research you already have'] },
        { h: 'Where it goes wrong', ul: ['Invented facts, statistics or quotes', 'Arabic that follows English sentence structure', 'The same tone as every other brand', 'Dialect that does not match the audience'] },
        { h: 'A simple workflow', ol: ['Brief: audience, message, dialect, facts allowed', 'Draft with AI or by hand', 'Rewrite natively by a writer who knows the market', 'Check facts, names and numbers against sources', 'Approve, publish and measure'] },
      ],
      ar: [
        { h: 'استخدامات جيدة', ul: ['قوائم زوايا وافتتاحيات للاختبار', 'هياكل للمقالات والسيناريوهات', 'نسخ متعددة من النصوص الإعلانية للاختبار', 'تلخيص بحث موجود لديك'] },
        { h: 'أين يخطئ؟', ul: ['معلومات أو إحصاءات أو اقتباسات مختلقة', 'عربية تتبع بنية الجملة الإنجليزية', 'النبرة نفسها التي تستخدمها كل العلامات', 'لهجة لا تناسب الجمهور'] },
        { h: 'طريقة عمل بسيطة', ol: ['البريف: الجمهور والرسالة واللهجة والمعلومات المسموح بها', 'المسودة بالذكاء الاصطناعي أو يدوياً', 'إعادة الكتابة أصلاً بقلم كاتب يعرف السوق', 'مراجعة المعلومات والأسماء والأرقام مقابل مصادرها', 'الاعتماد ثم النشر ثم القياس'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does Google penalise AI-written content?', a: 'Google’s published guidance focuses on whether content is helpful and reliable, not on how it was produced. Thin, unchecked or mass-produced content is the risk.' },
        { q: 'Can AI write in Saudi or Egyptian dialect?', a: 'It can produce dialect, but often unnaturally. A native writer should review dialect copy before it goes out.' },
      ],
      ar: [
        { q: 'هل يعاقب جوجل المحتوى المكتوب بالذكاء الاصطناعي؟', a: 'إرشادات جوجل المنشورة تركز على فائدة المحتوى وموثوقيته، لا على طريقة إنتاجه. الخطر في المحتوى الضعيف أو غير المراجع أو المنتج بكميات كبيرة.' },
        { q: 'هل يكتب الذكاء الاصطناعي باللهجة السعودية أو المصرية؟', a: 'يستطيع، لكن غالباً بشكل غير طبيعي. يجب أن يراجع كاتب من أهل اللهجة النص قبل نشره.' },
      ],
    },
    services: ['content-marketing', 'social-media-marketing', 'seo'],
    terms: ['seo', 'geo'],
    keywords: { en: ['AI Arabic content writing', 'AI marketing content', 'Arabic copywriting'], ar: ['كتابة محتوى بالذكاء الاصطناعي عربي', 'كتابة محتوى تسويقي', 'كتابة محتوى عربي', 'التسويق الالكتروني بالذكاء الاصطناعي'] },
  },
  {
    slug: 'social-media-management-what-to-expect',
    published: LIVE, updated: LIVE,
    topic: { en: 'Social media', ar: 'السوشيال ميديا' },
    title: { en: 'Social Media Management: What It Includes | SayTamm', ar: 'إدارة حسابات السوشيال ميديا: ماذا تشمل وكيف تقيّمها؟ | قول تم' },
    desc: { en: 'What social media account management should include, the deliverables to expect each month, red flags, and how to measure it in Saudi Arabia and Egypt.', ar: 'ماذا يجب أن تشمل إدارة حسابات التواصل الاجتماعي، والمخرجات المتوقعة كل شهر، وعلامات التحذير، وكيف تقيسها في السعودية ومصر.' },
    h1: { en: 'Social media management: what it includes', ar: 'إدارة حسابات السوشيال ميديا: ماذا تشمل؟' },
    answer: {
      en: 'Proper social media management includes a strategy and monthly calendar, design and short video made for each platform, community management in Arabic and English, paid boosts where needed, and a monthly report tied to a business result. Judge an agency by what its content moves, not by how many posts it publishes.',
      ar: 'إدارة حسابات التواصل الاجتماعي كما يجب تشمل استراتيجية وتقويماً شهرياً، وتصميماً وفيديو قصيراً لكل منصة، وإدارة المجتمع بالعربية والإنجليزية، ودعماً إعلانياً عند الحاجة، وتقريراً شهرياً مرتبطاً بنتيجة تجارية. قيّم الشركة بما يحركه محتواها، لا بعدد المنشورات.',
    },
    body: {
      en: [
        { h: 'Monthly deliverables to expect', ul: ['A content calendar approved before the month starts', 'Designs, copy and short videos for each platform', 'Replies to comments and messages within agreed times', 'Paid promotion plan for the posts that matter', 'A report: what moved, what did not, what changes next month'] },
        { h: 'Red flags', ul: ['Pricing only by number of posts', 'Bought followers or engagement', 'The same design reposted on every platform', 'Reports with likes but no enquiries, visits or sales'] },
        { h: 'Questions to ask', ol: ['Who writes the Arabic, and in which dialect?', 'What business result will the account be judged by?', 'How fast are messages answered, and by whom?', 'Can I see accounts you manage now?'] },
      ],
      ar: [
        { h: 'المخرجات الشهرية المتوقعة', ul: ['تقويم محتوى يُعتمد قبل بداية الشهر', 'تصاميم ونصوص وفيديوهات قصيرة لكل منصة', 'الرد على التعليقات والرسائل في أوقات متفق عليها', 'خطة ترويج مدفوع للمنشورات المهمة', 'تقرير: ما الذي تحرك، وما الذي لم يتحرك، وما الذي يتغير الشهر القادم'] },
        { h: 'علامات تحذير', ul: ['تسعير بعدد المنشورات فقط', 'متابعون أو تفاعل مشترى', 'التصميم نفسه منشور على كل المنصات', 'تقارير بالإعجابات بلا طلبات أو زيارات أو مبيعات'] },
        { h: 'أسئلة تطرحها', ol: ['من يكتب العربية، وبأي لهجة؟', 'بأي نتيجة تجارية سيُقيّم الحساب؟', 'كم سرعة الرد على الرسائل، ومن يرد؟', 'هل يمكنني رؤية حسابات تديرونها الآن؟'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How many posts per month are enough?', a: 'Enough to keep a steady presence with quality. A few strong posts that move people beat many weak ones; agree on the result first, then the volume.' },
        { q: 'Should replies to messages be part of the service?', a: 'Usually yes, or a clear handover to your team. Slow replies lose sales, especially in the evening.' },
      ],
      ar: [
        { q: 'كم منشوراً في الشهر يكفي؟', a: 'ما يكفي لحضور منتظم بجودة. بضعة منشورات قوية تحرك الناس أفضل من كثير ضعيف؛ اتفق على النتيجة أولاً ثم على الكمية.' },
        { q: 'هل يجب أن يكون الرد على الرسائل جزءاً من الخدمة؟', a: 'غالباً نعم، أو تسليم واضح لفريقك. الرد البطيء يخسر المبيعات، خاصة في المساء.' },
      ],
    },
    services: ['social-media-marketing', 'content-marketing', 'media-production'],
    terms: ['reach', 'kpi', 'frequency'],
    keywords: { en: ['social media management Saudi Arabia', 'social media agency Egypt', 'what does social media management include'], ar: ['ادارة حسابات السوشيال ميديا', 'ادارة حسابات التواصل الاجتماعي', 'شركة اعلانات سوشيال ميديا', 'سوشيال ميديا ماركتنج'] },
  },
  {
    slug: 'seo-for-online-stores',
    published: LIVE, updated: LIVE,
    topic: { en: 'Search and AI', ar: 'البحث والذكاء الاصطناعي' },
    title: { en: 'SEO for Online Stores in Arabic: a Practical Checklist | SayTamm', ar: 'تحسين محركات البحث للمتاجر الإلكترونية: قائمة عملية | قول تم' },
    desc: { en: 'How to make an online store rank on Google in Arabic and English: product and category pages, titles, unique descriptions, structured data and speed.', ar: 'كيف يظهر متجرك الإلكتروني في جوجل بالعربية والإنجليزية: صفحات المنتجات والأقسام، والعناوين، والأوصاف الأصلية، والبيانات المنظمة، والسرعة، والروابط الداخلية.' },
    h1: { en: 'SEO for online stores', ar: 'تحسين محركات البحث للمتاجر الإلكترونية' },
    answer: {
      en: 'Store SEO is mostly product and category pages done well: a clear title with the words buyers use, a unique Arabic description, real photos, product structured data, fast pages, and links between related products and categories. Add helpful guides that answer buying questions and link them to the products.',
      ar: 'تحسين محركات البحث للمتجر يعني غالباً صفحات منتجات وأقسام مصنوعة جيداً: عنوان واضح بالكلمات التي يستخدمها المشترون، ووصف عربي أصلي، وصور حقيقية، وبيانات منظمة للمنتج، وصفحات سريعة، وروابط بين المنتجات والأقسام المرتبطة. وأضف أدلة مفيدة تجيب عن أسئلة الشراء وتربطها بالمنتجات.',
    },
    body: {
      en: [
        { h: 'The checklist', ol: ['Product titles with the product type, brand and key attribute', 'Unique descriptions, not the supplier’s text copied by every store', 'Category pages with a short introduction and clear filters', 'Image file names and alt text that describe the product', 'Product structured data with price and availability', 'Fast mobile pages and compressed images', 'Internal links: related products, categories and guides', 'Arabic spelling variants covered naturally in the copy'] },
        { h: 'Content that brings buyers', p: ['Write guides for the questions buyers ask before they choose, such as sizes, comparisons and care, and link each guide to the right products.'] },
        { h: 'Measure it', p: ['Use Google Search Console to see which searches bring visits to which pages, and track the orders those visits produce.'] },
      ],
      ar: [
        { h: 'قائمة التحقق', ol: ['عناوين المنتجات تتضمن نوع المنتج والعلامة والميزة الأهم', 'أوصاف أصلية، لا نص المورد الذي تنسخه كل المتاجر', 'صفحات أقسام بمقدمة قصيرة وفلاتر واضحة', 'أسماء ملفات الصور ونصوصها البديلة تصف المنتج', 'بيانات منظمة للمنتج بالسعر والتوفر', 'صفحات سريعة على الجوال وصور مضغوطة', 'روابط داخلية: منتجات مرتبطة وأقسام وأدلة', 'تهجئات عربية متعددة مغطاة بشكل طبيعي في النص'] },
        { h: 'محتوى يجلب المشترين', p: ['اكتب أدلة للأسئلة التي يطرحها المشترون قبل الاختيار، مثل المقاسات والمقارنات والعناية، واربط كل دليل بالمنتجات المناسبة.'] },
        { h: 'قِس النتيجة', p: ['استخدم Google Search Console لمعرفة عمليات البحث التي تجلب الزيارات لكل صفحة، وتتبع الطلبات التي تحققها هذه الزيارات.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can a Salla or Zid store rank on Google?', a: 'Yes. Rankings depend on the pages’ content, structure and speed, so use the title and description fields, unique product text and internal links your platform allows.' },
        { q: 'How long does store SEO take?', a: 'Usually months rather than weeks, depending on competition and how many useful pages the store publishes. Product and category improvements are the fastest wins.' },
      ],
      ar: [
        { q: 'هل يمكن لمتجر على سلة أو زد أن يظهر في جوجل؟', a: 'نعم. الترتيب يعتمد على محتوى الصفحات وبنيتها وسرعتها، فاستخدم حقول العنوان والوصف والنصوص الأصلية للمنتجات والروابط الداخلية التي تتيحها منصتك.' },
        { q: 'كم يستغرق تحسين محركات البحث للمتجر؟', a: 'عادة أشهر لا أسابيع، حسب المنافسة وعدد الصفحات المفيدة التي ينشرها المتجر. وتحسين صفحات المنتجات والأقسام أسرع المكاسب.' },
      ],
    },
    services: ['seo', 'content-marketing', 'website-development-cro'],
    terms: ['seo', 'structured-data', 'conversion-rate'],
    keywords: { en: ['ecommerce SEO Arabic', 'SEO for online stores', 'Salla store SEO'], ar: ['تحسين محركات البحث seo للمتجر الإلكتروني', 'سيو المتاجر الالكترونية', 'تحسين محركات البحث', 'سيو متجر سلة'] },
  },
];
