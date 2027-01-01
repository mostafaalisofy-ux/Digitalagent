// Insights, batch 5 (2026-12-03): searches confirmed with Google autocomplete in Saudi Arabia and Egypt (Snapchat ads, agency prices,
// content plans, TikTok hashtags, pixels, marketplaces, Eid, back to school, motion graphics, perfume and fashion brands).
// Platform facts come only from the platform's own pages (see `sources`), with the date read. No prices, no statistics, no guarantees.
import type { Article } from './articles';
const D = '2026-12-03'; // the day the sources were read
const LIVE = '2026-12-22'; // the day the site went live: published and updated dates

export const BATCH5: Article[] = [
  {
    slug: 'snapchat-ads-step-by-step',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'How to Create a Snapchat Ad, Step by Step | SayTamm', ar: 'كيف تعمل إعلان سناب شات؟ خطوة بخطوة | قول تم' },
    desc: { en: 'How to create a Snapchat ad in Ads Manager: the business account, the Snap Pixel, objective, ad set, vertical creative, review and the first numbers to watch.', ar: 'كيف تنشئ إعلان سناب شات من مدير الإعلانات: حساب الأعمال، وبكسل سناب، والهدف، والمجموعة الإعلانية، والمحتوى العمودي، والمراجعة، وأول الأرقام التي تراقبها.' },
    h1: { en: 'How to create a Snapchat ad, step by step', ar: 'كيف تعمل إعلان سناب شات؟ خطوة بخطوة' },
    answer: {
      en: 'Create a business account in Snapchat Ads Manager, install the Snap Pixel on your site, then choose Create Ads: pick the objective, build the ad set (placement, location, demographics, audiences, budget), upload a full-screen vertical ad with a clear call to action, review and publish. Ads go live after Snapchat approves them.',
      ar: 'أنشئ حساب أعمال في مدير إعلانات سناب شات، وثبّت بكسل سناب على موقعك، ثم اختر إنشاء إعلان: حدد الهدف، وابنِ المجموعة الإعلانية (أماكن الظهور والموقع والفئة العمرية والجمهور والميزانية)، وارفع إعلاناً عمودياً بملء الشاشة مع دعوة واضحة للإجراء، ثم راجع وانشر. ويبدأ الإعلان بعد موافقة سناب شات عليه.',
    },
    body: {
      en: [
        { h: 'Before you start', ul: ['A Snapchat business account in your company’s name', 'The Snap Pixel installed on your website or store, with test events confirmed', 'Vertical videos made for Snapchat, with the brand and offer in the first seconds', 'A landing page, product page or WhatsApp link ready on mobile'] },
        { h: 'Setting it up in Ads Manager', ol: ['Log in to Ads Manager, check you are in the right business account and click Create Ads', 'Choose the objective that matches your goal: awareness, traffic, leads, app installs or sales', 'Set the campaign dates and spend caps', 'Build the ad set: placement (automatic or chosen), location, age, language, audiences and devices', 'Set the budget and goal, and enable the Snap Pixel', 'Design the ad: brand name, headline, full-screen vertical media and a call to action', 'Review and publish; delivery starts once Snapchat approves the ad'] },
        { h: 'Audiences worth using', ul: ['Pixel audiences: people who visited your site or added to cart', 'Customer lists to reach or exclude existing customers', 'Lookalike audiences built from your buyers', 'Interest audiences to test new groups'] },
        { h: 'The first numbers to watch', p: ['In the first week look at cost per landing page view and the number of purchases or leads your store or CRM confirms. Refresh the creative when results slow down, and test more than one version from the start.'] },
      ],
      ar: [
        { h: 'قبل أن تبدأ', ul: ['حساب أعمال على سناب شات باسم شركتك', 'بكسل سناب مثبت على موقعك أو متجرك مع التأكد من الأحداث التجريبية', 'فيديوهات عمودية مصنوعة لسناب شات، تظهر فيها العلامة والعرض في الثواني الأولى', 'صفحة هبوط أو صفحة منتج أو رابط واتساب جاهز على الجوال'] },
        { h: 'الخطوات في مدير الإعلانات', ol: ['ادخل إلى مدير الإعلانات، وتأكد أنك في حساب الأعمال الصحيح، واختر إنشاء إعلان', 'اختر الهدف المطابق لغايتك: الوعي أو الزيارات أو العملاء المحتملون أو تثبيت التطبيق أو المبيعات', 'حدد تواريخ الحملة وسقف الإنفاق', 'ابنِ المجموعة الإعلانية: أماكن الظهور (تلقائية أو تختارها بنفسك)، والموقع، والعمر، واللغة، والجمهور، والأجهزة', 'حدد الميزانية والهدف، وفعّل بكسل سناب', 'صمّم الإعلان: اسم العلامة، والعنوان، والمحتوى العمودي بملء الشاشة، ودعوة للإجراء', 'راجع وانشر؛ ويبدأ العرض بعد موافقة سناب شات على الإعلان'] },
        { h: 'جماهير تستحق الاستخدام', ul: ['جماهير البكسل: من زار موقعك أو أضاف للسلة', 'قوائم العملاء للوصول إلى العملاء الحاليين أو استبعادهم', 'الجماهير المشابهة المبنية على مشتريك', 'جماهير الاهتمامات لاختبار فئات جديدة'] },
        { h: 'أول الأرقام التي تراقبها', p: ['في الأسبوع الأول انظر إلى تكلفة مشاهدة صفحة الهبوط، وعدد المشتريات أو العملاء الذي يؤكده متجرك أو نظام عملائك. وجدّد المحتوى حين تتباطأ النتائج، واختبر أكثر من نسخة من البداية.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I advertise on Snapchat for free?', a: 'Posting from a public profile is free, but ads in Ads Manager are paid. For what the budget should be, see our article on Snapchat ad costs in Saudi Arabia.' },
        { q: 'Why is my Snapchat ad not running?', a: 'Common reasons: the ad is still in review, the ad set or campaign is paused, the audience is too narrow, or a payment method is missing. Check the status in Ads Manager.' },
      ],
      ar: [
        { q: 'هل يمكنني الإعلان على سناب شات مجاناً؟', a: 'النشر من الحساب العام مجاني، لكن الإعلانات في مدير الإعلانات مدفوعة. ولمعرفة الميزانية المناسبة، راجع مقالنا عن تكلفة إعلانات سناب شات في السعودية.' },
        { q: 'لماذا لا يعمل إعلاني على سناب شات؟', a: 'أسباب شائعة: الإعلان ما زال قيد المراجعة، أو المجموعة أو الحملة متوقفة، أو الجمهور ضيق جداً، أو طريقة الدفع غير مضافة. راجع الحالة في مدير الإعلانات.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'analytics-growth'],
    terms: ['pixel', 'lookalike-audience', 'retargeting', 'creative-fatigue'],
    keywords: { en: ['how to create a Snapchat ad', 'Snapchat Ads Manager guide', 'Snapchat ads Saudi Arabia'], ar: ['كيف اعمل اعلان سناب شات', 'كيف اعمل اعلان ممول على سناب شات', 'اعلانات سناب شات ادز', 'إعلانات سناب شات بزنس', 'اعلانات سناب شات السعودية'] },
    sources: [{ label: { en: 'Snapchat for Business: creating campaigns in Ads Manager', ar: 'سناب شات للأعمال: إنشاء الحملات في مدير الإعلانات' }, url: 'https://forbusiness.snapchat.com/blog/how-to-promote-on-snapchat-with-advanced-create', read: D }],
  },
  {
    slug: 'digital-marketing-agency-pricing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Choosing an agency', ar: 'اختيار الوكالة' },
    title: { en: 'How Digital Marketing Agencies Price Their Work | SayTamm', ar: 'كيف تُسعّر شركات التسويق الإلكتروني خدماتها؟ | قول تم' },
    desc: { en: 'Agency pricing models in Saudi Arabia and Egypt (retainer, project, performance-linked), what drives price, what a package should include, warning signs.', ar: 'نماذج تسعير شركات التسويق في السعودية ومصر (اشتراك شهري، مشروع، مرتبط بالأداء)، وما الذي يحدد السعر، وماذا يجب أن تشمل الباقة، وعلامات التحذير.' },
    h1: { en: 'How digital marketing agencies price their work', ar: 'كيف تُسعّر شركات التسويق الإلكتروني خدماتها؟' },
    answer: {
      en: 'Agencies usually charge a monthly retainer for ongoing work, a project fee for defined deliverables such as a website or an identity, or a fee partly linked to performance. The price depends on scope, channels, production volume, languages and markets, and the seniority of the team. Compare what is included and who does the work, and keep the ad budget separate from the fee.',
      ar: 'تتقاضى الوكالات عادة اشتراكاً شهرياً للعمل المستمر، أو أتعاب مشروع لمخرجات محددة مثل موقع أو هوية، أو أتعاباً يرتبط جزء منها بالأداء. ويعتمد السعر على نطاق العمل، والقنوات، وحجم الإنتاج، واللغات والأسواق، وخبرة الفريق. قارن ما تشمله الباقة ومن ينفذ العمل، وافصل الميزانية الإعلانية عن الأتعاب.',
    },
    body: {
      en: [
        { h: 'The common pricing models', ul: ['Monthly retainer: ongoing social media, ads management, SEO or content', 'Project fee: a website, a brand identity, a campaign or a film', 'Hourly or daily rates: consulting and audits', 'Performance-linked: a base fee plus a share tied to agreed results, when measurement is reliable'] },
        { h: 'What drives the price', ul: ['Scope: how many channels and services', 'Production: the number and type of designs, videos and shoots', 'Markets and languages: Arabic and English, Saudi Arabia and Egypt', 'Ad spend under management and the complexity of tracking', 'The seniority of the people doing the work', 'Reporting and meetings'] },
        { h: 'Warning signs in cheap packages', ul: ['Priced only by number of posts', 'Guaranteed followers, sales or rankings', 'Ad budget hidden inside the fee', 'Ad accounts opened in the agency’s name', 'No named people or process'] },
        { h: 'Getting a quote you can compare', p: ['Send each agency the same brief: objective, markets, channels, budget range and timeline. Ask for a scope with deliverables, the team, the contract term and how results will be measured. At SayTamm, a quote starts from the brief you send through the contact page.'] },
      ],
      ar: [
        { h: 'نماذج التسعير الشائعة', ul: ['اشتراك شهري: سوشيال ميديا أو إدارة إعلانات أو تحسين محركات البحث أو محتوى بشكل مستمر', 'أتعاب مشروع: موقع، أو هوية تجارية، أو حملة، أو فيلم', 'أجر بالساعة أو باليوم: الاستشارات والمراجعات', 'مرتبط بالأداء: أتعاب أساسية مع جزء مرتبط بنتائج متفق عليها، حين يكون القياس موثوقاً'] },
        { h: 'ما الذي يحدد السعر؟', ul: ['النطاق: عدد القنوات والخدمات', 'الإنتاج: عدد التصاميم والفيديوهات وجلسات التصوير ونوعها', 'الأسواق واللغات: العربية والإنجليزية، السعودية ومصر', 'حجم الإنفاق الإعلاني المُدار وتعقيد القياس', 'خبرة من ينفذ العمل', 'التقارير والاجتماعات'] },
        { h: 'علامات تحذير في الباقات الرخيصة', ul: ['تسعير بعدد المنشورات فقط', 'ضمان متابعين أو مبيعات أو ترتيب', 'ميزانية إعلانية مخفية داخل الأتعاب', 'حسابات إعلانية باسم الوكالة', 'لا أسماء ولا طريقة عمل واضحة'] },
        { h: 'كيف تحصل على عروض أسعار قابلة للمقارنة؟', p: ['أرسل لكل وكالة البريف نفسه: الهدف، والأسواق، والقنوات، ونطاق الميزانية، والجدول الزمني. واطلب نطاق عمل بالمخرجات، والفريق، ومدة العقد، وطريقة قياس النتائج. وفي قول تم، يبدأ عرض السعر من البريف الذي ترسله عبر صفحة التواصل.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is the ad budget included in the agency fee?', a: 'It should not be. The ad budget is paid to the platforms and should appear separately, ideally charged to your own ad accounts.' },
        { q: 'Is a cheaper agency in Egypt the same as one in Saudi Arabia?', a: 'Compare scope, team and experience in your market, not the city. What matters is who does the work and whether they know your buyers.' },
      ],
      ar: [
        { q: 'هل الميزانية الإعلانية ضمن أتعاب الوكالة؟', a: 'لا يجب أن تكون. الميزانية الإعلانية تُدفع للمنصات ويجب أن تظهر منفصلة، والأفضل أن تُخصم من حساباتك الإعلانية أنت.' },
        { q: 'هل الوكالة الأرخص في مصر مثل وكالة في السعودية؟', a: 'قارن النطاق والفريق والخبرة في سوقك، لا المدينة. المهم من ينفذ العمل وهل يعرف مشتريك.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'social-media-marketing'],
    terms: ['kpi', 'roas', 'cac'],
    keywords: { en: ['digital marketing agency prices Saudi Arabia', 'marketing agency pricing Egypt', 'social media package price'], ar: ['اسعار شركات التسويق الالكتروني في مصر', 'أسعار شركات التسويق في السعودية', 'اسعار باقات التسويق الالكتروني', 'أسعار خدمات التسويق الالكتروني', 'اسعار التسويق الالكتروني في السعودية'] },
  },
  {
    slug: 'social-media-content-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Social media', ar: 'السوشيال ميديا' },
    title: { en: 'Social Media Content Plan: A Monthly Template | SayTamm', ar: 'خطة محتوى سوشيال ميديا: نموذج شهري جاهز | قول تم' },
    desc: { en: 'How to build a monthly social media content plan: pillars, formats by platform, a weekly rhythm, a calendar template and how to review what worked.', ar: 'كيف تبني خطة محتوى شهرية للسوشيال ميديا: المحاور، والصيغ حسب المنصة، والإيقاع الأسبوعي، ونموذج التقويم، وكيف تراجع ما نجح.' },
    h1: { en: 'Social media content plan: a monthly template', ar: 'خطة محتوى سوشيال ميديا: نموذج شهري جاهز' },
    answer: {
      en: 'A good monthly content plan starts from the month’s business goal, splits content into three to five pillars, assigns formats to each platform, sets a weekly rhythm you can keep, and lists every post in a calendar with its date, platform, format, message, call to action and owner. Review it at the end of the month and keep what moved the goal.',
      ar: 'خطة المحتوى الشهرية الجيدة تبدأ من هدف الشهر التجاري، وتقسم المحتوى إلى ثلاثة إلى خمسة محاور، وتحدد الصيغ لكل منصة، وتضع إيقاعاً أسبوعياً تستطيع الالتزام به، وتسرد كل منشور في تقويم بتاريخه ومنصته وصيغته ورسالته ودعوته للإجراء ومسؤوله. راجعها في نهاية الشهر واحتفظ بما حرّك الهدف.',
    },
    body: {
      en: [
        { h: 'Build it in five moves', ol: ['The month’s goal: a launch, an offer, bookings or awareness', 'Three to five pillars, for example: product, proof, education, behind the scenes, community', 'Formats per platform: short vertical video, carousels, stories, posts', 'A weekly rhythm you can sustain with your team and budget', 'Dates that matter: seasons, launches and national occasions'] },
        { h: 'The calendar columns', ul: ['Date and time', 'Platform', 'Pillar', 'Format', 'The one message', 'Call to action and link', 'Owner and approval status', 'Paid promotion: yes or no'] },
        { h: 'Review at the end of the month', p: ['Look at which posts brought messages, visits, leads or sales, not only likes. Keep the pillars and formats that worked, drop one that did not, and plan one new test for next month.'] },
      ],
      ar: [
        { h: 'ابنِها في خمس خطوات', ol: ['هدف الشهر: إطلاق، أو عرض، أو حجوزات، أو وعي', 'ثلاثة إلى خمسة محاور، مثل: المنتج، والدليل، والتعليم، والكواليس، والمجتمع', 'الصيغ لكل منصة: فيديو عمودي قصير، وصور متتابعة، وقصص، ومنشورات', 'إيقاع أسبوعي تستطيع الحفاظ عليه بفريقك وميزانيتك', 'التواريخ المهمة: المواسم والإطلاقات والمناسبات الوطنية'] },
        { h: 'أعمدة التقويم', ul: ['التاريخ والوقت', 'المنصة', 'المحور', 'الصيغة', 'الرسالة الواحدة', 'الدعوة للإجراء والرابط', 'المسؤول وحالة الاعتماد', 'الترويج المدفوع: نعم أو لا'] },
        { h: 'المراجعة في نهاية الشهر', p: ['انظر إلى المنشورات التي جلبت رسائل أو زيارات أو عملاء أو مبيعات، لا الإعجابات وحدها. احتفظ بالمحاور والصيغ التي نجحت، وأسقط واحدة لم تنجح، وخطط لتجربة جديدة للشهر القادم.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How many posts a month should the plan include?', a: 'As many as you can make well and on time. A steady, realistic rhythm beats a large plan that slips after two weeks.' },
        { q: 'Should every platform get the same content?', a: 'The idea can be shared, but adapt the format, length and wording to each platform rather than reposting the same file everywhere.' },
      ],
      ar: [
        { q: 'كم منشوراً شهرياً يجب أن تتضمن الخطة؟', a: 'بقدر ما تستطيع إنتاجه جيداً وفي موعده. الإيقاع الثابت والواقعي أفضل من خطة كبيرة تتعثر بعد أسبوعين.' },
        { q: 'هل يكون المحتوى نفسه على كل المنصات؟', a: 'يمكن أن تتشارك الفكرة، لكن عدّل الصيغة والطول والصياغة لكل منصة بدل إعادة نشر الملف نفسه في كل مكان.' },
      ],
    },
    services: ['social-media-marketing', 'content-marketing', 'media-production'],
    terms: ['reach', 'engagement-rate', 'kpi'],
    keywords: { en: ['social media content plan template', 'monthly content calendar', 'Instagram content plan'], ar: ['خطة محتوى سوشيال ميديا', 'خطة محتوى شهرية', 'نموذج جدول محتوى سوشيال ميديا', 'خطة محتوى انستقرام', 'خطة محتوى جاهزة'] },
  },
  {
    slug: 'do-hashtags-increase-views',
    published: LIVE, updated: LIVE,
    topic: { en: 'Social media', ar: 'السوشيال ميديا' },
    title: { en: 'Do TikTok Hashtags Increase Views? What TikTok Says | SayTamm', ar: 'هل تزيد هاشتاقات تيك توك المشاهدات؟ ماذا تقول تيك توك | قول تم' },
    desc: { en: 'What TikTok says about how videos are recommended, the real role of hashtags, how many to use, and why copy-paste hashtag lists rarely help.', ar: 'ماذا تقول تيك توك عن طريقة اقتراح الفيديوهات، والدور الحقيقي للهاشتاقات، وكم هاشتاقاً تستخدم، ولماذا لا تفيد غالباً قوائم الهاشتاقات الجاهزة للنسخ.' },
    h1: { en: 'Do TikTok hashtags increase views?', ar: 'هل تزيد هاشتاقات تيك توك المشاهدات؟' },
    answer: {
      en: 'Hashtags help TikTok understand what a video is about, but they do not guarantee views. TikTok says the For You feed ranks videos mainly on how people interact with them, and uses video information such as captions, sounds and hashtags as one signal among several. Use a few relevant hashtags and put the effort into the first seconds of the video.',
      ar: 'الهاشتاقات تساعد تيك توك على فهم موضوع الفيديو، لكنها لا تضمن المشاهدات. وتقول تيك توك إن صفحة «For You» ترتب الفيديوهات أساساً حسب تفاعل الناس معها، وتستخدم معلومات الفيديو مثل الوصف والأصوات والهاشتاقات كإشارة ضمن إشارات أخرى. استخدم عدداً قليلاً من الهاشتاقات المناسبة، وضع جهدك في الثواني الأولى من الفيديو.',
    },
    body: {
      en: [
        { h: 'What TikTok says about recommendations', ul: ['User interactions, such as videos people like, share, comment on and finish, carry the most weight', 'Video information, such as captions, sounds and hashtags, helps match videos to interests', 'Device and account settings, such as language and country, carry less weight', 'Follower count is not a direct factor in recommendations'] },
        { h: 'How to use hashtags well', ul: ['Three to five that describe the video, the product and the audience', 'Mix one broad topic with specific ones, including Arabic ones your buyers use', 'Search TikTok for each hashtag to see what content sits under it', 'Avoid long copy-paste lists that have nothing to do with the video'] },
        { h: 'What moves views more', ol: ['A hook in the first seconds', 'A video people watch to the end', 'Clear captions and on-screen text', 'A topic your audience already searches for on TikTok', 'Posting consistently and replying to comments'] },
      ],
      ar: [
        { h: 'ماذا تقول تيك توك عن الاقتراحات؟', ul: ['تفاعلات المستخدمين، مثل الفيديوهات التي يعجبون بها ويشاركونها ويعلّقون عليها ويكملونها، لها الوزن الأكبر', 'معلومات الفيديو، مثل الوصف والأصوات والهاشتاقات، تساعد على مطابقة الفيديو مع الاهتمامات', 'إعدادات الجهاز والحساب، مثل اللغة والبلد، وزنها أقل', 'عدد المتابعين ليس عاملاً مباشراً في الاقتراح'] },
        { h: 'كيف تستخدم الهاشتاقات جيداً؟', ul: ['ثلاثة إلى خمسة تصف الفيديو والمنتج والجمهور', 'امزج موضوعاً عاماً مع هاشتاقات محددة، ومنها هاشتاقات عربية يستخدمها مشتروك', 'ابحث في تيك توك عن كل هاشتاق لترى المحتوى الذي تحته', 'تجنب القوائم الطويلة الجاهزة للنسخ التي لا علاقة لها بالفيديو'] },
        { h: 'ما الذي يحرك المشاهدات أكثر؟', ol: ['افتتاحية قوية في الثواني الأولى', 'فيديو يكمله الناس حتى النهاية', 'وصف ونص واضح على الشاشة', 'موضوع يبحث عنه جمهورك على تيك توك أصلاً', 'النشر بانتظام والرد على التعليقات'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does #fyp or #foryou help?', a: 'TikTok does not list them as a factor. They describe nothing about the video, so a hashtag about the actual topic is more useful.' },
        { q: 'Do hashtags matter for TikTok search?', a: 'They describe the topic, which helps. So do the words in the caption, the text on screen and what is said in the video, so use the words your buyers actually search for.' },
      ],
      ar: [
        { q: 'هل يفيد هاشتاق #fyp أو #foryou؟', a: 'لا تذكره تيك توك كعامل. وهو لا يصف شيئاً عن الفيديو، لذلك يفيد الهاشتاق المرتبط بموضوعه الفعلي أكثر.' },
        { q: 'هل تهم الهاشتاقات في البحث داخل تيك توك؟', a: 'هي تصف الموضوع، وهذا يساعد. وكذلك كلمات الوصف، والنص على الشاشة، وما يُقال في الفيديو، فاستخدم الكلمات التي يبحث بها مشتروك فعلاً.' },
      ],
    },
    services: ['social-media-marketing', 'content-marketing', 'media-production'],
    terms: ['reach', 'engagement-rate'],
    keywords: { en: ['do TikTok hashtags increase views', 'TikTok hashtags', 'how TikTok recommends videos'], ar: ['هاشتاقات تيك توك لزيادة المشاهدات', 'هاشتاقات تيك توك', 'هاشتاقات تيك توك السعودية', 'هاشتاقات تيك توك عربي', 'هاشتاقات تيك توك اكسبلور'] },
    sources: [
      { label: { en: 'TikTok Newsroom: how TikTok recommends videos #ForYou', ar: 'غرفة أخبار تيك توك: كيف تقترح تيك توك الفيديوهات' }, url: 'https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you', read: D },
      { label: { en: 'TikTok Help: how TikTok recommends content', ar: 'مساعدة تيك توك: كيف تقترح تيك توك المحتوى' }, url: 'https://support.tiktok.com/en/using-tiktok/exploring-videos/how-tiktok-recommends-content', read: D },
    ],
  },
  {
    slug: 'how-to-define-your-target-audience',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'How to Define Your Target Audience in Marketing | SayTamm', ar: 'كيف تحدد الجمهور المستهدف في التسويق؟ | قول تم' },
    desc: { en: 'A practical way to define a target audience for marketing and ads: the buyer, the problem, where they look, what stops them, and how it becomes targeting.', ar: 'طريقة عملية لتحديد الجمهور المستهدف في التسويق والحملات الإعلانية: المشتري، والمشكلة، وأين يبحث، وما الذي يوقفه، وكيف يتحول ذلك إلى استهداف.' },
    h1: { en: 'How to define your target audience', ar: 'كيف تحدد الجمهور المستهدف في التسويق؟' },
    answer: {
      en: 'Define the audience by the problem and the buying moment, not only by age and gender: who buys, what they are trying to solve, where they look for answers, what makes them hesitate and what convinces them. Start from your best existing customers, then turn the description into messages and ad targeting, and let results refine it.',
      ar: 'حدد الجمهور بالمشكلة ولحظة الشراء، لا بالعمر والجنس وحدهما: من يشتري، وماذا يحاول أن يحل، وأين يبحث عن إجابات، وما الذي يجعله يتردد، وما الذي يقنعه. ابدأ من أفضل عملائك الحاليين، ثم حوّل الوصف إلى رسائل واستهداف إعلاني، ودع النتائج تصقله.',
    },
    body: {
      en: [
        { h: 'Six questions that define an audience', ol: ['Who buys, and who decides (they are not always the same person)?', 'What problem are they solving, and how urgent is it?', 'What do they use today instead of you?', 'Where do they look: which platforms, searches and people do they trust?', 'What makes them hesitate: price, trust, delivery, timing?', 'What finally convinces them?'] },
        { h: 'Where the answers come from', ul: ['Your best customers: who they are and why they chose you', 'Sales and customer service: the questions they hear every day', 'Reviews of your business and your competitors', 'Search terms people use for your product, in Arabic and English'] },
        { h: 'From description to targeting', p: ['Use the description to write the message first, then translate it into targeting: locations, languages, interests, customer lists and lookalikes. On many platforms broad targeting works well when the creative speaks clearly to the right person, so let the ad do part of the targeting.'] },
      ],
      ar: [
        { h: 'ستة أسئلة تحدد الجمهور', ol: ['من يشتري، ومن يقرر؟ (ليسا دائماً الشخص نفسه)', 'ما المشكلة التي يحلها، وما مدى إلحاحها؟', 'ماذا يستخدم اليوم بدلاً منك؟', 'أين يبحث: أي منصات وعمليات بحث، ومن يثق به؟', 'ما الذي يجعله يتردد: السعر أم الثقة أم التوصيل أم التوقيت؟', 'ما الذي يقنعه في النهاية؟'] },
        { h: 'من أين تأتي الإجابات؟', ul: ['أفضل عملائك: من هم ولماذا اختاروك', 'فريق المبيعات وخدمة العملاء: الأسئلة التي يسمعونها كل يوم', 'تقييمات نشاطك ونشاط منافسيك', 'كلمات البحث التي يستخدمها الناس لمنتجك بالعربية والإنجليزية'] },
        { h: 'من الوصف إلى الاستهداف', p: ['استخدم الوصف لكتابة الرسالة أولاً، ثم ترجمه إلى استهداف: المواقع، واللغات، والاهتمامات، وقوائم العملاء، والجماهير المشابهة. وفي كثير من المنصات ينجح الاستهداف الواسع حين يخاطب المحتوى الشخص المناسب بوضوح، فدع الإعلان يقوم بجزء من الاستهداف.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can a business have more than one target audience?', a: 'Yes, but give each one its own message and, where it matters, its own campaign. One message for everyone usually speaks to no one.' },
        { q: 'Is a buyer persona the same as a target audience?', a: 'A persona is a short, human description of one typical buyer within the audience. It helps writers and designers picture who they are speaking to.' },
      ],
      ar: [
        { q: 'هل يمكن أن يكون للنشاط أكثر من جمهور مستهدف؟', a: 'نعم، لكن امنح كل جمهور رسالته، وحملته الخاصة حين يهم ذلك. الرسالة الواحدة للجميع لا تخاطب أحداً غالباً.' },
        { q: 'هل شخصية المشتري هي الجمهور المستهدف؟', a: 'شخصية المشتري وصف قصير وإنساني لمشترٍ نموذجي داخل الجمهور، يساعد الكتّاب والمصممين على تخيّل من يخاطبون.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'content-marketing'],
    terms: ['target-audience', 'lookalike-audience', 'kpi'],
    keywords: { en: ['how to define target audience', 'target audience in marketing', 'target audience for ads'], ar: ['الجمهور المستهدف', 'الجمهور المستهدف في التسويق', 'الجمهور المستهدف في الحملات الإعلانية', 'كيف احدد الجمهور المستهدف'] },
  },
  {
    slug: 'how-to-set-up-meta-snapchat-tiktok-pixels',
    published: LIVE, updated: LIVE,
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'How to Set Up the Meta, Snapchat and TikTok Pixels | SayTamm', ar: 'كيف تثبّت بكسل ميتا وسناب شات وتيك توك على متجرك؟ | قول تم' },
    desc: { en: 'What a pixel does, how to install the Meta, Snapchat and TikTok pixels on a website or a Salla or Zid store, which events to set up and how to check they work.', ar: 'ماذا يفعل البكسل، وكيف تثبّت بكسل ميتا وسناب شات وتيك توك على موقعك أو متجرك في سلة أو زد، وأي الأحداث تجهّز، وكيف تتأكد أنها تعمل.' },
    h1: { en: 'How to set up the Meta, Snapchat and TikTok pixels', ar: 'كيف تثبّت بكسل ميتا وسناب شات وتيك توك؟' },
    answer: {
      en: 'A pixel is a piece of code on your website that tells an ad platform when people view a product, add to cart or buy. Create the pixel in each platform’s events manager, install it through your store’s marketing integrations or a tag manager, set up the key events, place a test order and confirm each platform records it. Where available, add the server-side connection (Meta’s Conversions API) as well.',
      ar: 'البكسل كود على موقعك يخبر المنصة الإعلانية متى يشاهد الناس منتجاً أو يضيفونه للسلة أو يشترون. أنشئ البكسل في مدير الأحداث لكل منصة، وثبّته عبر تكاملات التسويق في متجرك أو أداة إدارة الوسوم، وجهّز الأحداث الأساسية، ونفّذ طلباً تجريبياً وتأكد أن كل منصة سجلته. وأضف الربط من الخادم حيث يتوفر (مثل واجهة التحويلات من ميتا).',
    },
    body: {
      en: [
        { h: 'Why pixels matter', ul: ['They show which ads lead to purchases or leads', 'They let the platforms optimise delivery towards buyers', 'They build audiences of visitors and buyers for retargeting and lookalikes'] },
        { h: 'Installation, step by step', ol: ['Create the pixel in Meta Events Manager, Snapchat Ads Manager and TikTok Events Manager, under your own business accounts', 'Install it: on Salla, Zid or Shopify through the store’s marketing apps or integrations; on a custom site through a tag manager or the site code', 'Set up the standard events: view content, add to cart, initiate checkout, purchase, and lead where relevant', 'Add Meta’s Conversions API through your platform’s integration, so events also arrive from the server', 'Place a test order and check each platform’s test tools show the events'] },
        { h: 'Common mistakes', ul: ['Pixels created in an agency’s or freelancer’s account', 'The purchase event firing twice, or on the wrong page', 'Missing purchase value or currency', 'Nobody checking events after a store update'] },
      ],
      ar: [
        { h: 'لماذا يهم البكسل؟', ul: ['يُظهر أي إعلانات تقود إلى مشتريات أو عملاء', 'يسمح للمنصات بتوجيه العرض نحو المشترين', 'يبني جماهير من الزوار والمشترين لإعادة الاستهداف والجماهير المشابهة'] },
        { h: 'التثبيت خطوة بخطوة', ol: ['أنشئ البكسل في مدير أحداث ميتا، ومدير إعلانات سناب شات، ومدير أحداث تيك توك، ضمن حسابات أعمالك أنت', 'ثبّته: في سلة أو زد أو شوبيفاي عبر تطبيقات أو تكاملات التسويق في المتجر، وفي الموقع الخاص عبر أداة إدارة الوسوم أو كود الموقع', 'جهّز الأحداث القياسية: مشاهدة المحتوى، والإضافة للسلة، وبدء الدفع، والشراء، والعميل المحتمل حيث يلزم', 'أضف واجهة التحويلات من ميتا عبر تكامل منصتك، لتصل الأحداث من الخادم أيضاً', 'نفّذ طلباً تجريبياً وتأكد أن أدوات الاختبار في كل منصة تُظهر الأحداث'] },
        { h: 'أخطاء شائعة', ul: ['بكسل منشأ في حساب الوكالة أو المستقل', 'حدث الشراء يُسجل مرتين أو في الصفحة الخطأ', 'قيمة الشراء أو العملة غير مرسلة', 'لا أحد يراجع الأحداث بعد تحديث المتجر'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do I need all three pixels?', a: 'Install the pixel for every platform you advertise on, or plan to soon. A pixel collects audiences even before you start spending.' },
        { q: 'Why do the platforms show different numbers from my store?', a: 'Each platform counts with its own rules and attribution window. Use the store as the source of truth for orders; we explain this in our article on why ad platforms and your store disagree.' },
      ],
      ar: [
        { q: 'هل أحتاج البكسلات الثلاثة؟', a: 'ثبّت بكسل كل منصة تعلن عليها أو تخطط للإعلان عليها قريباً. فالبكسل يجمع الجماهير حتى قبل أن تبدأ الإنفاق.' },
        { q: 'لماذا تُظهر المنصات أرقاماً مختلفة عن متجري؟', a: 'كل منصة تحسب بقواعدها ونافذة إسنادها. اعتمد المتجر كمصدر للحقيقة في الطلبات، وقد شرحنا ذلك في مقال اختلاف أرقام المنصات عن المتجر.' },
      ],
    },
    services: ['analytics-growth', 'performance-marketing', 'website-development-cro'],
    terms: ['pixel', 'attribution', 'retargeting', 'utm'],
    keywords: { en: ['how to set up Meta pixel', 'Snap Pixel setup', 'TikTok pixel Salla'], ar: ['بكسل سناب شات', 'ربط بكسل تيك توك بسلة', 'انشاء بكسل تيك توك', 'سناب بكسل سلة', 'بكسل فيسبوك'] },
    sources: [
      { label: { en: 'Meta Business Help: set up a Meta Pixel and events', ar: 'مساعدة ميتا للأعمال: إعداد بكسل ميتا والأحداث' }, url: 'https://www.facebook.com/business/help/952192354843755', read: D },
      { label: { en: 'Meta Business Help: about the Conversions API', ar: 'مساعدة ميتا للأعمال: واجهة التحويلات' }, url: 'https://www.facebook.com/business/help/2041148702652965', read: D },
      { label: { en: 'TikTok Ads Help: about TikTok Pixel', ar: 'مساعدة إعلانات تيك توك: بكسل تيك توك' }, url: 'https://ads.tiktok.com/resources/help/article/tiktok-pixel', read: D },
      { label: { en: 'Snapchat Business Help: about the Snap Pixel', ar: 'مساعدة سناب شات للأعمال: بكسل سناب' }, url: 'https://businesshelp.snapchat.com/s/article/snap-pixel-about', read: D },
    ],
  },
  {
    slug: 'sales-funnel-and-customer-journey',
    published: LIVE, updated: LIVE,
    topic: { en: 'Basics', ar: 'أساسيات' },
    title: { en: 'What Is a Sales Funnel? The Customer Journey Explained | SayTamm', ar: 'ما هو قمع المبيعات؟ ورحلة العميل في التسويق | قول تم' },
    desc: { en: 'The sales funnel and customer journey in plain words: the stages from first sight to repeat purchase, the content and ads for each stage, and what to measure.', ar: 'قمع المبيعات ورحلة العميل بكلمات بسيطة: المراحل من أول مشاهدة حتى تكرار الشراء، والمحتوى والإعلانات لكل مرحلة، وماذا تقيس.' },
    h1: { en: 'What is a sales funnel?', ar: 'ما هو قمع المبيعات؟' },
    answer: {
      en: 'A sales funnel describes the stages people pass through before they buy: they notice you, consider you, act, and ideally buy again and recommend you. Each stage needs different content, a different ad objective and a different measure. Real journeys are not straight lines, so use the funnel to check that no stage is missing, not as a fixed path.',
      ar: 'قمع المبيعات يصف المراحل التي يمر بها الناس قبل الشراء: يلاحظونك، ثم يفكرون فيك، ثم يتحركون، والأفضل أن يعودوا للشراء ويوصوا بك. وكل مرحلة تحتاج محتوى مختلفاً وهدفاً إعلانياً مختلفاً ومقياساً مختلفاً. والرحلات الحقيقية ليست خطاً مستقيماً، فاستخدم القمع للتأكد من أنه لا توجد مرحلة ناقصة، لا كمسار ثابت.',
    },
    body: {
      en: [
        { h: 'The stages', ol: ['Awareness: people see you for the first time', 'Consideration: they compare, read reviews and ask questions', 'Conversion: they buy, book or send their details', 'Loyalty: they buy again and recommend you'] },
        { h: 'What each stage needs', ul: ['Awareness: short video, creators, reach campaigns', 'Consideration: product pages, comparisons, reviews, answers on WhatsApp, retargeting', 'Conversion: a clear offer, an easy checkout or form, fast replies', 'Loyalty: after-purchase messages, service, reasons to return'] },
        { h: 'What to measure at each stage', ul: ['Awareness: reach and cost per thousand impressions', 'Consideration: visits, product views, add to cart, messages', 'Conversion: orders or qualified leads and cost per result', 'Loyalty: repeat purchase rate and customer lifetime value'] },
      ],
      ar: [
        { h: 'المراحل', ol: ['الوعي: يراك الناس لأول مرة', 'الاهتمام: يقارنون ويقرؤون التقييمات ويسألون', 'التحويل: يشترون أو يحجزون أو يرسلون بياناتهم', 'الولاء: يعودون للشراء ويوصون بك'] },
        { h: 'ماذا تحتاج كل مرحلة؟', ul: ['الوعي: فيديو قصير، وصنّاع محتوى، وحملات وصول', 'الاهتمام: صفحات منتجات، ومقارنات، وتقييمات، وردود على واتساب، وإعادة استهداف', 'التحويل: عرض واضح، ودفع أو نموذج سهل، ورد سريع', 'الولاء: رسائل ما بعد الشراء، والخدمة، وأسباب للعودة'] },
        { h: 'ماذا تقيس في كل مرحلة؟', ul: ['الوعي: الوصول وتكلفة الألف ظهور', 'الاهتمام: الزيارات، ومشاهدات المنتجات، والإضافة للسلة، والرسائل', 'التحويل: الطلبات أو العملاء المؤهلون وتكلفة النتيجة', 'الولاء: معدل تكرار الشراء والقيمة الدائمة للعميل'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is the funnel still useful when buyers jump between channels?', a: 'Yes, as a checklist. It shows whether you have something for people at every stage, even if they move back and forth between them.' },
        { q: 'Which stage should a small budget focus on?', a: 'Usually the bottom first: people already interested, through search and retargeting. Then widen to awareness as results allow.' },
      ],
      ar: [
        { q: 'هل ما زال القمع مفيداً والمشترون يتنقلون بين القنوات؟', a: 'نعم، كقائمة تحقق. فهو يُظهر هل لديك ما تقدمه للناس في كل مرحلة، حتى لو تنقلوا بين المراحل ذهاباً وإياباً.' },
        { q: 'على أي مرحلة تركز الميزانية الصغيرة؟', a: 'على أسفل القمع أولاً غالباً: المهتمون بالفعل عبر البحث وإعادة الاستهداف. ثم توسّع نحو الوعي كلما سمحت النتائج.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'analytics-growth'],
    terms: ['sales-funnel', 'conversion', 'retargeting', 'ltv'],
    keywords: { en: ['what is a sales funnel', 'customer journey in marketing', 'marketing funnel stages'], ar: ['قمع المبيعات', 'ما هو قمع المبيعات', 'رحلة العميل في التسويق', 'رحلة العميل الرقمية', 'مراحل قمع المبيعات'] },
  },
  {
    slug: 'selling-on-noon-and-amazon',
    published: LIVE, updated: LIVE,
    topic: { en: 'E-commerce', ar: 'التجارة الإلكترونية' },
    title: { en: 'Selling on noon and Amazon, or on Your Own Store? | SayTamm', ar: 'البيع على نون وأمازون: المنصة أم متجرك الخاص؟ | قول تم' },
    desc: { en: 'When selling on noon or Amazon in Saudi Arabia and Egypt makes sense, how it compares with your own store, and how to market your products on a marketplace.', ar: 'متى يكون البيع على نون أو أمازون في السعودية ومصر منطقياً، وكيف يقارن بمتجرك الخاص، وكيف تسوّق منتجاتك داخل منصة البيع.' },
    h1: { en: 'Selling on noon and Amazon: marketplace or your own store?', ar: 'البيع على نون وأمازون: المنصة أم متجرك الخاص؟' },
    answer: {
      en: 'Marketplaces such as noon and Amazon bring buyers who are already shopping, but you compete on price next to similar products, pay the marketplace’s fees and own less of the customer relationship. Your own store keeps the brand and the customer data but needs you to bring the traffic. Many brands use both: the marketplace for reach, the store for loyalty and margin.',
      ar: 'منصات البيع مثل نون وأمازون تجلب مشترين يتسوقون بالفعل، لكنك تنافس في السعر بجوار منتجات مشابهة، وتدفع رسوم المنصة، وتملك جزءاً أقل من علاقتك بالعميل. أما متجرك الخاص فيحفظ العلامة وبيانات العملاء، لكنه يحتاج أن تجلب أنت الزيارات. وكثير من العلامات تستخدم الاثنين: المنصة للوصول، والمتجر للولاء والهامش.',
    },
    body: {
      en: [
        { h: 'Marketplace or own store', ul: ['Marketplace: ready buyers and trust, but more price competition, fees and less customer data', 'Own store: your brand, your data and your margin, but you must bring the traffic', 'Both: list best-sellers on the marketplace and keep bundles, new arrivals and loyalty offers in your store'] },
        { h: 'How to sell more on a marketplace', ol: ['Clear titles with the words buyers search for, in Arabic and English', 'Several good images and complete specifications', 'Competitive delivery and stock that does not run out', 'Reviews from real buyers, answered when needed', 'The marketplace’s own ad placements, tested on your best products'] },
        { h: 'Before you sign up', p: ['Check each marketplace’s current seller requirements and fees in your country on its seller pages, and calculate your margin after fees, delivery and returns before setting prices.'] },
      ],
      ar: [
        { h: 'المنصة أم المتجر الخاص؟', ul: ['المنصة: مشترون جاهزون وثقة، لكن منافسة سعرية أكبر ورسوم وبيانات عملاء أقل', 'المتجر الخاص: علامتك وبياناتك وهامشك، لكن عليك جلب الزيارات', 'الاثنان: اعرض الأكثر مبيعاً على المنصة، واحتفظ بالباقات والوصول الجديد وعروض الولاء في متجرك'] },
        { h: 'كيف تبيع أكثر على المنصة؟', ol: ['عناوين واضحة بالكلمات التي يبحث بها المشترون بالعربية والإنجليزية', 'عدة صور جيدة ومواصفات كاملة', 'توصيل منافس ومخزون لا ينفد', 'تقييمات من مشترين حقيقيين مع الرد عليها عند الحاجة', 'المساحات الإعلانية داخل المنصة، مُختبرة على أفضل منتجاتك'] },
        { h: 'قبل التسجيل', p: ['راجع متطلبات البائعين ورسومهم الحالية في بلدك من صفحات البائعين في كل منصة، واحسب هامشك بعد الرسوم والتوصيل والمرتجعات قبل تحديد الأسعار.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should a new brand start on a marketplace?', a: 'It can be a fast way to test demand. Keep building your own store and social presence alongside it, so the brand does not depend on one platform.' },
        { q: 'Can I advertise inside noon and Amazon?', a: 'Marketplaces offer paid placements in their search results and product pages. Check what each one offers in your country and test on products with healthy margins.' },
      ],
      ar: [
        { q: 'هل تبدأ العلامة الجديدة على منصة بيع؟', a: 'قد تكون طريقة سريعة لاختبار الطلب. واستمر في بناء متجرك وحضورك على السوشيال بجانبها، حتى لا تعتمد علامتك على منصة واحدة.' },
        { q: 'هل يمكنني الإعلان داخل نون وأمازون؟', a: 'تقدم منصات البيع مساحات مدفوعة في نتائج البحث وصفحات المنتجات. راجع ما تقدمه كل منصة في بلدك، واختبر على منتجات بهامش جيد.' },
      ],
    },
    services: ['performance-marketing', 'content-marketing', 'media-production'],
    terms: ['aov', 'conversion-rate', 'roas'],
    keywords: { en: ['selling on noon Saudi Arabia', 'selling on Amazon Egypt', 'marketplace vs own store'], ar: ['البيع على نون', 'البيع على نون السعودية', 'البيع على نون مصر', 'البيع على امازون السعودية', 'البيع على امازون مصر'] },
  },
  {
    slug: 'eid-marketing-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'Eid Marketing Plan: Eid al-Fitr and Eid al-Adha Offers | SayTamm', ar: 'خطة تسويق العيد: عروض عيد الفطر وعيد الأضحى | قول تم' },
    desc: { en: 'How to plan Eid al-Fitr and Eid al-Adha campaigns in Saudi Arabia and Egypt: timing around moving dates, gifting and travel, offers, delivery and content.', ar: 'كيف تخطط لحملات عيد الفطر وعيد الأضحى في السعودية ومصر: التوقيت مع تغير المواعيد، ولحظات الهدايا والسفر، والعروض، والتوصيل، والمحتوى.' },
    h1: { en: 'Eid marketing plan', ar: 'خطة تسويق العيد' },
    answer: {
      en: 'Eid al-Fitr follows Ramadan and Eid al-Adha falls on the 10th of Dhu al-Hijjah, so both move about 11 days earlier each year in the Gregorian calendar and their exact days are announced officially. Plan around the weeks before Eid, when people buy clothes, gifts, sweets and travel, make delivery deadlines clear, and keep a warm message for the days of Eid itself.',
      ar: 'عيد الفطر يأتي بعد رمضان، وعيد الأضحى يوافق العاشر من ذي الحجة، لذلك يتقدم موعدهما نحو 11 يوماً كل عام بالتقويم الميلادي، وتُعلن أيامهما رسمياً. خطط للأسابيع التي تسبق العيد، حين يشتري الناس الملابس والهدايا والحلويات ويحجزون السفر، ووضّح مواعيد التوصيل الأخيرة، واحتفظ برسالة دافئة لأيام العيد نفسها.',
    },
    body: {
      en: [
        { h: 'The moments that matter', ul: ['The last ten days of Ramadan, for Eid al-Fitr clothes, gifts and sweets', 'The days before Eid al-Adha, for travel, family gatherings and food', 'Last delivery dates before Eid', 'The Eid days themselves: greetings rather than hard selling'] },
        { h: 'A practical timeline', ol: ['Six weeks before: decide offers, stock and delivery capacity', 'Four weeks before: produce creative and plan the content calendar', 'Two weeks before: launch ads and messages to your list', 'Final days: push the last delivery date and gift options', 'Eid: a greeting, fast replies and reduced selling'] },
        { h: 'Content that fits the season', ul: ['Gift guides by budget or recipient', 'Ready-for-Eid bundles', 'Real family and gathering moments, filmed with consent', 'Arabic copy written natively in the warm tone of the occasion'] },
      ],
      ar: [
        { h: 'اللحظات المهمة', ul: ['العشر الأواخر من رمضان، لملابس عيد الفطر وهداياه وحلوياته', 'الأيام التي تسبق عيد الأضحى، للسفر والتجمعات العائلية والطعام', 'آخر موعد للتوصيل قبل العيد', 'أيام العيد نفسها: تهنئة لا بيع مباشر'] },
        { h: 'جدول زمني عملي', ol: ['قبل ستة أسابيع: حدد العروض والمخزون وقدرة التوصيل', 'قبل أربعة أسابيع: أنتج المحتوى وخطط تقويم النشر', 'قبل أسبوعين: أطلق الإعلانات والرسائل لقائمتك', 'الأيام الأخيرة: ركّز على آخر موعد للتوصيل وخيارات الهدايا', 'العيد: تهنئة، ورد سريع، وبيع أقل'] },
        { h: 'محتوى يناسب الموسم', ul: ['أدلة هدايا حسب الميزانية أو الشخص', 'باقات جاهزة للعيد', 'لحظات عائلية وتجمعات حقيقية مصوّرة بموافقة أصحابها', 'نص عربي مكتوب أصلاً بنبرة المناسبة الدافئة'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why do Eid dates change every year?', a: 'They follow the Hijri lunar calendar, which is about 11 days shorter than the Gregorian year. Official announcements confirm the exact days.' },
        { q: 'Should Eid campaigns continue during the Eid holiday?', a: 'Keep greetings and customer service running, and lighter selling. Delivery and staffing are often reduced, so set expectations clearly.' },
      ],
      ar: [
        { q: 'لماذا تتغير مواعيد العيد كل عام؟', a: 'لأنها تتبع التقويم الهجري القمري، وهو أقصر من السنة الميلادية بنحو 11 يوماً. وتؤكد الإعلانات الرسمية الأيام بالتحديد.' },
        { q: 'هل تستمر حملات العيد خلال إجازته؟', a: 'استمر في التهنئة وخدمة العملاء، مع بيع أخف. وغالباً ما يقل التوصيل وعدد العاملين، فوضّح التوقعات للعملاء.' },
      ],
    },
    services: ['content-marketing', 'performance-marketing', 'social-media-marketing'],
    terms: ['cpm', 'creative-fatigue', 'aov'],
    keywords: { en: ['Eid marketing plan', 'Eid al-Adha offers', 'Eid al-Fitr campaign ideas'], ar: ['عروض عيد الاضحى', 'عروض عيد الفطر', 'حملات عيد الفطر', 'خطة تسويق العيد', 'افكار حملات العيد'] },
  },
  {
    slug: 'back-to-school-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'Back-to-School Marketing: Plan and Offer Ideas | SayTamm', ar: 'تسويق العودة للمدارس: خطة وأفكار عروض | قول تم' },
    desc: { en: 'How retailers and services in Saudi Arabia and Egypt can plan back-to-school campaigns: timing from the official calendar, bundles, parents’ needs and content.', ar: 'كيف يخطط التجار ومقدمو الخدمات في السعودية ومصر لحملات العودة للمدارس: التوقيت من التقويم الرسمي، والباقات، واحتياجات الأهل، والمحتوى.' },
    h1: { en: 'Back-to-school marketing', ar: 'تسويق العودة للمدارس' },
    answer: {
      en: 'Back to school is a planned purchase made mainly by parents: supplies, uniforms, bags, electronics, transport and services. Take the start date from each country’s official school calendar, launch two to four weeks before it, sell bundles and lists rather than single items, make delivery and stock clear, and speak to the parent’s time and budget.',
      ar: 'العودة للمدارس شراء مخطط يقوم به الأهل غالباً: أدوات وزي وحقائب وأجهزة ومواصلات وخدمات. خذ موعد البداية من التقويم الدراسي الرسمي في كل بلد، وانطلق قبله بأسبوعين إلى أربعة، وبِع باقات وقوائم لا منتجات منفردة، ووضّح التوصيل والمخزون، وخاطب وقت ولي الأمر وميزانيته.',
    },
    body: {
      en: [
        { h: 'Who buys and what they need', ul: ['Parents with a list, a budget and little time', 'Students who influence the choice of bags, devices and style', 'Schools and teachers for bulk supplies', 'Families planning transport, tuition and activities'] },
        { h: 'Offer ideas', ul: ['Ready bundles by grade or by list', 'Order online and collect, or fast delivery before the first day', 'Instalment options where you offer them', 'A second-child or sibling offer', 'Name labels, wrapping or other small services'] },
        { h: 'Timing', p: ['School start dates differ between Saudi Arabia and Egypt and from year to year. Take them from the official academic calendar, start teasing two to four weeks before, and keep the final week for last-minute buyers.'] },
      ],
      ar: [
        { h: 'من يشتري وماذا يحتاج؟', ul: ['أولياء أمور معهم قائمة وميزانية ووقت قليل', 'طلاب يؤثرون في اختيار الحقائب والأجهزة والشكل', 'مدارس ومعلمون لشراء الأدوات بالجملة', 'عائلات تخطط للمواصلات والدروس والأنشطة'] },
        { h: 'أفكار عروض', ul: ['باقات جاهزة حسب الصف أو القائمة', 'اطلب عبر الإنترنت واستلم من الفرع، أو توصيل سريع قبل أول يوم', 'خيارات التقسيط حيث تقدمها', 'عرض للطفل الثاني أو للإخوة', 'ملصقات الأسماء والتغليف وخدمات صغيرة مشابهة'] },
        { h: 'التوقيت', p: ['تختلف مواعيد بدء الدراسة بين السعودية ومصر ومن عام لآخر. خذها من التقويم الدراسي الرسمي، وابدأ التشويق قبلها بأسبوعين إلى أربعة، واحتفظ بالأسبوع الأخير لمن يشتري في اللحظة الأخيرة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which businesses benefit from back to school?', a: 'Stationery, bags, uniforms, shoes, electronics, transport, tutoring, food and services that save parents time all have a reason to take part.' },
        { q: 'Which channels work best for parents?', a: 'Search and maps for people looking for a list or a shop nearby, Snapchat and Instagram for reach, and WhatsApp for quick questions and orders.' },
      ],
      ar: [
        { q: 'أي الأنشطة تستفيد من العودة للمدارس؟', a: 'القرطاسية والحقائب والزي والأحذية والأجهزة والمواصلات والدروس والطعام والخدمات التي توفر وقت الأهل، كلها لديها سبب للمشاركة.' },
        { q: 'أي القنوات تناسب أولياء الأمور؟', a: 'البحث والخرائط لمن يبحث عن قائمة أو محل قريب، وسناب شات وإنستغرام للوصول، وواتساب للأسئلة والطلبات السريعة.' },
      ],
    },
    services: ['performance-marketing', 'content-marketing', 'social-media-marketing'],
    terms: ['aov', 'cpa', 'reach'],
    keywords: { en: ['back to school marketing', 'back to school offers Saudi Arabia', 'back to school campaign ideas'], ar: ['عروض العودة للمدارس', 'العودة للمدارس عروض', 'حملات العودة للمدارس', 'افكار عروض العودة للمدارس'] },
  },
  {
    slug: 'motion-graphics-for-ads',
    published: LIVE, updated: LIVE,
    topic: { en: 'Production', ar: 'الإنتاج' },
    title: { en: 'Motion Graphics for Ads: When It Works, How to Brief It | SayTamm', ar: 'الموشن جرافيك في الإعلانات: متى ينجح وكيف تكتب البريف؟ | قول تم' },
    desc: { en: 'When a motion graphics ad beats filmed video, the formats and lengths for each platform, how to brief a motion piece, and where AI motion tools help.', ar: 'متى يتفوق إعلان الموشن جرافيك على الفيديو المصوّر، والصيغ والمدد لكل منصة، وكيف تكتب بريف الموشن، وأين تفيد أدوات الموشن بالذكاء الاصطناعي.' },
    h1: { en: 'Motion graphics for ads', ar: 'الموشن جرافيك في الإعلانات' },
    answer: {
      en: 'Motion graphics work best when the idea is a process, a number, a service or a digital product that is hard to film, or when you need many versions quickly. Keep it short, make the message readable without sound, design it for vertical screens first, and brief it with one message, a script, the brand assets and every size you need.',
      ar: 'الموشن جرافيك ينجح أكثر حين تكون الفكرة عملية أو رقماً أو خدمة أو منتجاً رقمياً يصعب تصويره، أو حين تحتاج نسخاً كثيرة بسرعة. اجعله قصيراً، ورسالته مقروءة دون صوت، وصمّمه للشاشة العمودية أولاً، واكتب البريف برسالة واحدة وسيناريو وملفات الهوية وكل المقاسات المطلوبة.',
    },
    body: {
      en: [
        { h: 'When motion beats filmed video', ul: ['Explaining a service, an app or a process', 'Showing numbers, processes or comparisons', 'Brands without a physical product to film', 'Many versions for testing in several languages'] },
        { h: 'Formats and lengths', ul: ['Vertical 9:16 for TikTok, Snapchat, Reels and Shorts', 'Square or 4:5 for feeds', 'Horizontal 16:9 for YouTube and websites', 'Short versions of 6 to 15 seconds for ads, longer for explainers'] },
        { h: 'A motion brief', ol: ['The one message and the audience', 'The script or storyboard, scene by scene', 'Brand assets: logo files, colours, fonts and any characters', 'Voice-over or music, and the language', 'Every size and length you need', 'Where it will run and the call to action'] },
        { h: 'Where AI tools fit', p: ['AI tools can speed up ideas, backgrounds and variations. Keep the brand rules in the final cut, check rights for every asset, and never use AI people presented as real customers or staff.'] },
      ],
      ar: [
        { h: 'متى يتفوق الموشن على الفيديو المصوّر؟', ul: ['شرح خدمة أو تطبيق أو عملية', 'عرض أرقام أو خطوات أو مقارنات', 'علامات ليس لديها منتج ملموس يُصوَّر', 'نسخ كثيرة للاختبار بعدة لغات'] },
        { h: 'الصيغ والمدد', ul: ['عمودي 9:16 لتيك توك وسناب شات والريلز وShorts', 'مربع أو 4:5 للخلاصات', 'أفقي 16:9 ليوتيوب والمواقع', 'نسخ قصيرة من 6 إلى 15 ثانية للإعلانات، وأطول للفيديوهات الشارحة'] },
        { h: 'بريف الموشن', ol: ['الرسالة الواحدة والجمهور', 'السيناريو أو القصة المصوّرة مشهداً مشهداً', 'ملفات الهوية: الشعار والألوان والخطوط وأي شخصيات', 'التعليق الصوتي أو الموسيقى واللغة', 'كل المقاسات والمدد المطلوبة', 'أين سيُعرض والدعوة للإجراء'] },
        { h: 'أين تقف أدوات الذكاء الاصطناعي؟', p: ['أدوات الذكاء الاصطناعي تسرّع الأفكار والخلفيات والنسخ. لكن حافظ على قواعد الهوية في النسخة النهائية، وتأكد من حقوق كل عنصر، ولا تستخدم أشخاصاً مولّدين يُقدَّمون كعملاء أو موظفين حقيقيين.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is motion graphics cheaper than filming?', a: 'Often for explainers and versions, because there is no shoot. Complex animation or character work can take longer than a simple shoot, so compare the brief, not the format.' },
        { q: 'Can one motion piece work on every platform?', a: 'Plan it as a system: one idea, built in vertical, square and horizontal, with versions of different lengths.' },
      ],
      ar: [
        { q: 'هل الموشن جرافيك أرخص من التصوير؟', a: 'غالباً في الفيديوهات الشارحة والنسخ المتعددة، لأنه لا يحتاج تصويراً. لكن الرسوم المعقدة أو الشخصيات قد تستغرق وقتاً أطول من تصوير بسيط، فقارن البريف لا الصيغة.' },
        { q: 'هل يعمل فيديو موشن واحد على كل المنصات؟', a: 'خطط له كنظام: فكرة واحدة تُبنى عمودياً ومربعاً وأفقياً، بنسخ مختلفة المدة.' },
      ],
    },
    services: ['media-production', 'content-marketing', 'branding'],
    terms: ['creative-fatigue', 'ab-test', 'brand-guidelines'],
    keywords: { en: ['motion graphics ad', 'motion graphics video for marketing', 'explainer video Saudi Arabia'], ar: ['موشن جرافيك', 'اعلان موشن جرافيك', 'اعلان موشن جرافيك احترافي', 'موشن جرافيك بالذكاء الاصطناعي', 'فيديو موشن جرافيك تسويقي'] },
  },
  {
    slug: 'startup-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'Startup Marketing: Where to Start on a Small Budget | SayTamm', ar: 'التسويق للشركات الناشئة: من أين تبدأ بميزانية صغيرة؟ | قول تم' },
    desc: { en: 'A practical marketing approach for startups in Saudi Arabia and Egypt: find first customers, choose one channel, measure from day one, know when to scale.', ar: 'طريقة تسويق عملية للشركات الناشئة في السعودية ومصر: اكسب أول العملاء، واختر قناة واحدة، وقِس من اليوم الأول، واعرف متى تتوسع.' },
    h1: { en: 'Marketing for startups', ar: 'التسويق للشركات الناشئة' },
    answer: {
      en: 'Early-stage marketing is about learning who buys and why, cheaply. Win the first customers directly, through your network, conversations and one channel where they already are; set up measurement from day one; test messages before scaling spend; and invest in paid growth only once you know the cost to win a customer and what that customer is worth.',
      ar: 'التسويق في المرحلة المبكرة هدفه أن تتعلم بتكلفة قليلة من يشتري ولماذا. اكسب أول العملاء مباشرة عبر شبكتك والمحادثات وقناة واحدة يوجدون فيها أصلاً، وجهّز القياس من اليوم الأول، واختبر الرسائل قبل زيادة الإنفاق، ولا تستثمر في النمو المدفوع إلا بعد أن تعرف تكلفة اكتساب العميل وقيمته.',
    },
    body: {
      en: [
        { h: 'The first stage: learn', ul: ['Talk to the first customers and write down their words', 'Find the problem they pay to solve', 'Test two or three messages on a landing page or in small ads', 'Pick one channel where your buyers already spend time'] },
        { h: 'The second stage: build the base', ul: ['A clear website or landing page with one action', 'Tracking and pixels installed from the start', 'A simple brand identity that can grow', 'Content that answers buyers’ questions, for search and AI answers'] },
        { h: 'The third stage: scale what works', p: ['When the cost to win a customer is lower than what they bring, increase spend step by step, add a second channel, and keep measuring the business result rather than vanity numbers.'] },
      ],
      ar: [
        { h: 'المرحلة الأولى: تعلّم', ul: ['تحدث مع أول العملاء واكتب كلماتهم', 'اعرف المشكلة التي يدفعون لحلها', 'اختبر رسالتين أو ثلاثاً في صفحة هبوط أو إعلانات صغيرة', 'اختر قناة واحدة يقضي فيها مشتروك وقتهم أصلاً'] },
        { h: 'المرحلة الثانية: ابنِ الأساس', ul: ['موقع أو صفحة هبوط واضحة بفعل واحد', 'القياس والبكسل مثبتان من البداية', 'هوية بسيطة قابلة للنمو', 'محتوى يجيب عن أسئلة المشترين، للبحث وإجابات الذكاء الاصطناعي'] },
        { h: 'المرحلة الثالثة: وسّع ما ينجح', p: ['حين تصبح تكلفة اكتساب العميل أقل مما يحققه، زِد الإنفاق خطوة بخطوة، وأضف قناة ثانية، واستمر في قياس النتيجة التجارية لا الأرقام الشكلية.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should a startup hire an agency or build a team?', a: 'Early on, a founder or a small team close to customers learns fastest. An agency helps when you need specialist skills, production or scale that a small team cannot cover.' },
        { q: 'How much should a startup spend on marketing?', a: 'Enough to learn, in small tests, until you know your customer acquisition cost and lifetime value. Our marketing budget article shows how to work it out from your targets.' },
      ],
      ar: [
        { q: 'هل تتعاقد الشركة الناشئة مع وكالة أم تبني فريقاً؟', a: 'في البداية، المؤسس أو فريق صغير قريب من العملاء يتعلم أسرع. وتفيد الوكالة حين تحتاج مهارات متخصصة أو إنتاجاً أو توسعاً لا يغطيه فريق صغير.' },
        { q: 'كم تنفق الشركة الناشئة على التسويق؟', a: 'ما يكفي للتعلم بتجارب صغيرة، حتى تعرف تكلفة اكتساب العميل وقيمته الدائمة. ويشرح مقالنا عن ميزانية التسويق كيف تحسبها من أهدافك.' },
      ],
    },
    services: ['digital-marketing-strategy', 'branding', 'website-development-cro', 'analytics-growth'],
    terms: ['cac', 'ltv', 'ab-test', 'landing-page'],
    keywords: { en: ['marketing for startups', 'startup marketing Saudi Arabia', 'startup marketing small budget'], ar: ['التسويق للشركات الناشئة', 'التسويق الالكتروني للشركات الناشئة', 'تسويق الشركات الناشئة بميزانية صغيرة'] },
  },
  {
    slug: 'perfume-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'Perfume Marketing Online: Selling a Scent on a Screen | SayTamm', ar: 'تسويق العطور أونلاين: كيف تبيع رائحة عبر الشاشة؟ | قول تم' },
    desc: { en: 'How perfume and oud brands in Saudi Arabia and the Gulf can sell online: describing a scent, samples, creators, gifting seasons, bundles and product pages.', ar: 'كيف تبيع علامات العطور والعود في السعودية والخليج عبر الإنترنت: وصف الرائحة، والعينات، وصنّاع المحتوى، ومواسم الهدايا، والباقات، وصفحات المنتجات.' },
    h1: { en: 'Perfume marketing online: how to sell a scent on a screen', ar: 'تسويق العطور أونلاين: كيف تبيع رائحة عبر الشاشة؟' },
    answer: {
      en: 'People cannot smell through a screen, so perfume marketing sells the feeling and lowers the risk. Describe each scent in words people use (fresh, woody, oud, musky) with notes and occasions, film real reactions, offer samples or discovery sets, use creators people trust, and plan around gifting seasons such as Ramadan, Eid and National Day.',
      ar: 'لا يستطيع الناس شمّ العطر عبر الشاشة، لذلك يبيع تسويق العطور الإحساس ويقلل المخاطرة. صِف كل عطر بكلمات يستخدمها الناس (منعش، خشبي، عود، مسكي) مع المكونات والمناسبات، وصوّر ردود فعل حقيقية، وقدّم عينات أو مجموعات تجربة، واستعن بصنّاع محتوى يثق بهم الجمهور، وخطط حول مواسم الهدايا مثل رمضان والعيد واليوم الوطني.',
    },
    body: {
      en: [
        { h: 'Making a scent understandable', ul: ['A short scent family: fresh, floral, woody, oud, musky, sweet', 'Top, heart and base notes in plain words', 'When to wear it: daily, evenings, occasions, seasons', 'Who it suits, and which of your scents it resembles'] },
        { h: 'Reducing the risk of buying blind', ul: ['Samples or a discovery set that credits its price against a full bottle', 'Clear return or exchange terms', 'Reviews that describe the scent, not only the delivery', 'Gift wrapping and a card for gifting'] },
        { h: 'Content and channels', ul: ['Vertical video of real first reactions, with consent', 'Creators who explain why they wear it', 'Snapchat and TikTok for reach in Saudi Arabia and the Gulf', 'Search ads for people looking for a specific scent or brand'] },
      ],
      ar: [
        { h: 'كيف تجعل الرائحة مفهومة؟', ul: ['عائلة العطر باختصار: منعش، زهري، خشبي، عود، مسكي، حلو', 'المكونات العليا والوسطى والقاعدية بكلمات بسيطة', 'متى يُستخدم: يومياً، أو مساءً، أو في المناسبات، أو حسب الموسم', 'لمن يناسب، وأي عطورك يشبه'] },
        { h: 'قلّل مخاطرة الشراء دون تجربة', ul: ['عينات أو مجموعة تجربة يُحتسب سعرها من الزجاجة الكاملة', 'شروط واضحة للاسترجاع أو الاستبدال', 'تقييمات تصف الرائحة لا التوصيل وحده', 'تغليف هدايا وبطاقة إهداء'] },
        { h: 'المحتوى والقنوات', ul: ['فيديو عمودي لردود فعل حقيقية عند التجربة الأولى، بموافقة أصحابها', 'صنّاع محتوى يشرحون لماذا يستخدمونه', 'سناب شات وتيك توك للوصول في السعودية والخليج', 'إعلانات البحث لمن يبحث عن عطر أو علامة بعينها'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do samples really increase perfume sales?', a: 'They remove the main barrier, which is not being able to smell the product. Track how many sample buyers return for a full bottle to judge the offer.' },
        { q: 'When are the busiest seasons for perfume?', a: 'Gifting seasons: Ramadan and Eid, National Day and Founding Day in Saudi Arabia, White Friday, and weddings. Plan stock and creative ahead of each.' },
      ],
      ar: [
        { q: 'هل تزيد العينات مبيعات العطور فعلاً؟', a: 'هي تزيل العائق الأكبر، وهو عدم القدرة على شم المنتج. تتبع عدد من اشترى العينة ثم عاد للزجاجة الكاملة لتحكم على العرض.' },
        { q: 'ما أكثر مواسم العطور ازدحاماً؟', a: 'مواسم الهدايا: رمضان والعيد، واليوم الوطني ويوم التأسيس في السعودية، والجمعة البيضاء، والأعراس. جهّز المخزون والمحتوى قبل كل موسم.' },
      ],
    },
    services: ['media-production', 'performance-marketing', 'influencer-marketing', 'content-marketing'],
    terms: ['aov', 'ugc', 'creative-fatigue'],
    keywords: { en: ['perfume marketing online', 'how to sell perfume online Saudi Arabia', 'oud brand marketing'], ar: ['تسويق العطور', 'تسويق العطور اون لاين', 'طرق تسويق العطور', 'عبارات تسويق العطور', 'فن تسويق العطور'] },
  },
  {
    slug: 'fashion-brand-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sectors', ar: 'القطاعات' },
    title: { en: 'How to Market a Clothing Brand Online | SayTamm', ar: 'كيف تسوّق براند ملابس أونلاين؟ | قول تم' },
    desc: { en: 'How clothing brands in Egypt and Saudi Arabia can grow online: product drops, sizing confidence, short video, creators, retargeting and returning customers.', ar: 'كيف تنمو علامات الملابس في مصر والسعودية عبر الإنترنت: الإصدارات، والثقة في المقاسات، والفيديو القصير، وصنّاع المحتوى، وإعادة الاستهداف، والعملاء العائدون.' },
    h1: { en: 'How to market a clothing brand online', ar: 'كيف تسوّق براند ملابس أونلاين؟' },
    answer: {
      en: 'Clothing sells online when buyers can picture it on themselves and trust the size. Show every piece on real bodies in short video, give clear size guides and easy exchanges, launch in drops that create a reason to buy now, work with creators whose style matches yours, retarget people who viewed products, and treat returning customers as the core of growth.',
      ar: 'الملابس تُباع أونلاين حين يتخيلها المشتري على نفسه ويثق في المقاس. اعرض كل قطعة على أجسام حقيقية بفيديو قصير، وقدّم دليل مقاسات واضحاً واستبدالاً سهلاً، وأطلق المجموعات على دفعات تعطي سبباً للشراء الآن، واعمل مع صنّاع محتوى يشبه أسلوبهم أسلوبك، وأعد استهداف من شاهد المنتجات، واعتبر العملاء العائدين أساس النمو.',
    },
    body: {
      en: [
        { h: 'Help buyers picture it', ul: ['Each piece worn by real people of different sizes', 'Short videos showing movement, fabric and fit', 'Styling ideas: three ways to wear one piece', 'Detail shots of fabric and finish'] },
        { h: 'Remove the size doubt', ul: ['A size guide in centimetres for each piece', 'The model’s height and the size they wear', 'Clear, easy exchange terms', 'Reviews that mention fit'] },
        { h: 'Grow with drops and returning customers', ol: ['Launch collections in drops with a date', 'Tease to your list and followers before the drop', 'Retarget viewers and cart abandoners during the drop', 'Message past buyers first, with early access', 'Measure repeat purchase rate, not only new orders'] },
        { h: 'See the work', p: ['The SayTamm team’s work for fashion and beauty brands is on the Work page, with how each result was measured.'] },
      ],
      ar: [
        { h: 'ساعد المشتري على تخيّلها', ul: ['كل قطعة يرتديها أشخاص حقيقيون بمقاسات مختلفة', 'فيديوهات قصيرة تُظهر الحركة والقماش والقصّة', 'أفكار تنسيق: ثلاث طرق لارتداء قطعة واحدة', 'لقطات قريبة للقماش واللمسة النهائية'] },
        { h: 'أزل الشك في المقاس', ul: ['دليل مقاسات بالسنتيمتر لكل قطعة', 'طول العارض والمقاس الذي يرتديه', 'شروط استبدال واضحة وسهلة', 'تقييمات تذكر المقاس والقصّة'] },
        { h: 'انمُ بالإصدارات والعملاء العائدين', ol: ['أطلق المجموعات على دفعات بموعد محدد', 'شوّق قائمتك ومتابعيك قبل الإصدار', 'أعد استهداف من شاهد المنتجات ومن ترك السلة خلال الإصدار', 'راسل المشترين السابقين أولاً بوصول مبكر', 'قِس معدل تكرار الشراء، لا الطلبات الجديدة وحدها'] },
        { h: 'شاهد الأعمال', p: ['أعمال فريق قول تم لعلامات الأزياء والتجميل موجودة في صفحة «أعمالنا»، مع طريقة قياس كل نتيجة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which platform is best for a clothing brand?', a: 'Instagram and TikTok for style and discovery, Snapchat for reach in Saudi Arabia, Facebook and Instagram ads for scale in Egypt, and search for people looking for a specific item.' },
        { q: 'How do I reduce returns in fashion?', a: 'Better size guides, true-to-life photos and video, fit notes in reviews, and quick answers to size questions before the order.' },
      ],
      ar: [
        { q: 'ما أنسب منصة لبراند ملابس؟', a: 'إنستغرام وتيك توك للأسلوب والاكتشاف، وسناب شات للوصول في السعودية، وإعلانات فيسبوك وإنستغرام للتوسع في مصر، والبحث لمن يبحث عن قطعة بعينها.' },
        { q: 'كيف أقلل المرتجعات في الملابس؟', a: 'دليل مقاسات أفضل، وصور وفيديو مطابقان للواقع، وملاحظات القصّة في التقييمات، وإجابات سريعة عن أسئلة المقاس قبل الطلب.' },
      ],
    },
    services: ['media-production', 'performance-marketing', 'influencer-marketing', 'social-media-marketing'],
    terms: ['retargeting', 'ltv', 'aov', 'ugc'],
    keywords: { en: ['how to market a clothing brand', 'fashion brand marketing Egypt', 'clothing brand marketing Saudi Arabia'], ar: ['تسويق براند ملابس', 'كيف اسوق براند ملابس', 'تسويق متجر ملابس اون لاين', 'تسويق الملابس'] },
  },
];
