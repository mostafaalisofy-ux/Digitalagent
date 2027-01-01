// Deepened articles (SEO + GEO, D-059). Each entry adds sections and FAQs to an existing article without rewriting it, and moves
// its `updated` date. The new sections go before the article's closing "SayTamm" section. Same copy rules as articles.ts:
// approved company facts only, no market statistics or prices without a cited source, no guarantees, no "best/leading".
// Worked examples use round illustrative numbers and say so. Arabic is written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  // ─────────────────────────────────────────────────────────────── 1. Agency pricing
  'digital-marketing-agency-pricing': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Retainer, project fee or performance fee: which one fits you?', p: [
          'A monthly retainer fits work that never really ends: running ads, publishing content, improving SEO. You pay for a team’s time and attention every month, so the scope should say what that time produces.',
          'A project fee fits work with a clear finish line: a website, a brand identity, a launch campaign or a film. Ask for the deliverables, the number of revision rounds and what happens after delivery, such as hosting or support.',
          'A performance-linked fee sounds fair, but it only works when both sides trust the measurement and the agency controls enough of the result. If your stock, prices or website change without notice, a fee tied to sales can become a dispute instead of an incentive.',
        ] },
        { h: 'What a monthly retainer should spell out', ul: [
          'The channels covered, for example Meta, Snapchat and Google, and those that are not',
          'Production per month: how many designs, videos and shoots, and in which languages',
          'Who does the work: the roles on your account and how senior they are',
          'How often you meet, and what each report contains',
          'Response times for approvals and urgent changes',
          'What costs extra: new landing pages, influencer fees, paid tools or extra shoots',
        ] },
        { h: 'How to work out your real monthly cost', p: ['The agency fee is only one line. Before you compare quotes, add up everything the plan needs each month:'], ol: [
          'The agency fee for strategy, management and reporting',
          'The ad budget paid to the platforms, separate from the fee',
          'Production that is not in the retainer, such as photo shoots, models or locations',
          'Influencer or creator fees, if the plan uses them',
          'Tools and subscriptions, such as a store app, a CRM or a design library',
          'Your own team’s time to approve content and answer customers',
        ] },
        { h: 'When a performance-linked fee makes sense', ul: [
          'Tracking is already reliable and checked against the store or CRM',
          'You agree a starting baseline before the work begins',
          'The agency can influence the offer, the landing page and the creative, not only the bids',
          'The fee has a base that covers the work, so the team is not paid only in good months',
          'Both sides agree in writing how returns, cancellations and offline sales are counted',
        ] },
        { h: 'How to read two quotes side by side', p: [
          'Put the quotes in one table: fee, what is included, production volume, the people on your account, contract length and notice period. A quote that is cheaper because it includes less is not cheaper.',
          'Then ask each agency the same question: what will you do in the first 30 days, and how will we know it is working? The answer tells you more about the price than the number on the page.',
        ] },
      ],
      ar: [
        { h: 'اشتراك شهري أم مبلغ للمشروع أم أتعاب مرتبطة بالنتائج؟', p: [
          'الاشتراك الشهري يناسب العمل الذي لا ينتهي فعلاً: إدارة الإعلانات، ونشر المحتوى، وتحسين الظهور في محركات البحث. أنت تدفع مقابل وقت فريق واهتمامه كل شهر، لذلك يجب أن يوضح العرض ماذا ينتج هذا الوقت.',
          'المبلغ المقطوع يناسب العمل الذي له نهاية واضحة: موقع إلكتروني، أو هوية بصرية، أو حملة إطلاق، أو فيلم. اسأل عن المخرجات، وعدد جولات التعديل، وما يحدث بعد التسليم مثل الاستضافة أو الدعم.',
          'الأتعاب المرتبطة بالنتائج تبدو عادلة، لكنها تنجح فقط عندما يثق الطرفان في طريقة القياس، وتملك الوكالة تأثيراً كافياً على النتيجة. فإذا تغيّر المخزون أو الأسعار أو الموقع دون إشعار، قد تتحول الأتعاب المرتبطة بالمبيعات إلى خلاف بدل أن تكون حافزاً.',
        ] },
        { h: 'ما الذي يجب أن يحدده الاشتراك الشهري؟', ul: [
          'القنوات المشمولة، مثل Meta وSnapchat وGoogle، والقنوات غير المشمولة',
          'حجم الإنتاج الشهري: عدد التصاميم والفيديوهات وجلسات التصوير، وبأي لغة',
          'من سيعمل على حسابك: الأدوار المخصصة لك ومستوى خبرتها',
          'عدد الاجتماعات، وما يحتويه كل تقرير',
          'مدة الرد على الاعتمادات والتعديلات العاجلة',
          'ما يُحاسب عليه بشكل إضافي: صفحات هبوط جديدة، أو أتعاب المؤثرين، أو أدوات مدفوعة، أو تصوير إضافي',
        ] },
        { h: 'كيف تحسب تكلفتك الشهرية الحقيقية؟', p: ['أتعاب الوكالة بند واحد فقط. قبل أن تقارن العروض، اجمع كل ما تحتاجه الخطة شهرياً:'], ol: [
          'أتعاب الوكالة مقابل الاستراتيجية والإدارة والتقارير',
          'الميزانية الإعلانية التي تُدفع للمنصات، منفصلة عن الأتعاب',
          'الإنتاج غير المشمول في الاشتراك، مثل جلسات التصوير أو العارضين أو مواقع التصوير',
          'أتعاب المؤثرين وصنّاع المحتوى إن كانت الخطة تعتمد عليهم',
          'الأدوات والاشتراكات، مثل تطبيقات المتجر أو نظام إدارة العملاء أو مكتبة التصاميم',
          'وقت فريقك في اعتماد المحتوى والرد على العملاء',
        ] },
        { h: 'متى تكون الأتعاب المرتبطة بالنتائج منطقية؟', ul: [
          'عندما يكون التتبّع موثوقاً، ويُطابق مع بيانات المتجر أو نظام العملاء',
          'عندما تتفقان على نقطة بداية واضحة قبل بدء العمل',
          'عندما تستطيع الوكالة التأثير في العرض وصفحة الهبوط والإعلانات، لا في المزايدة فقط',
          'عندما يكون للأتعاب حد أساسي يغطي العمل، فلا يُدفع للفريق في الأشهر الجيدة فقط',
          'عندما يتفق الطرفان كتابةً على طريقة احتساب المرتجعات والإلغاءات والمبيعات خارج الإنترنت',
        ] },
        { h: 'كيف تقرأ عرضين جنباً إلى جنب؟', p: [
          'ضع العروض في جدول واحد: الأتعاب، وما يشمله كل عرض، وحجم الإنتاج، والأشخاص المخصصون لحسابك، ومدة العقد، ومدة الإشعار. العرض الأرخص لأنه يقدم أقل ليس أرخص فعلاً.',
          'ثم اسأل كل وكالة السؤال نفسه: ماذا ستفعلون في أول 30 يوماً، وكيف سنعرف أن العمل ينجح؟ الإجابة تخبرك عن السعر أكثر مما يخبرك الرقم المكتوب.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why do quotes for the same brief differ so much?', a: 'Because agencies price different things: the seniority of the team, the volume of production, how many channels they manage and how much reporting they do. Ask each one to list the deliverables and the people on your account, then compare like with like.' },
        { q: 'Should set-up be charged separately?', a: 'It often is, and that can be fair: auditing tracking, building accounts and preparing the first creatives take time before any monthly routine starts. What matters is that set-up has clear deliverables and is not repeated every month.' },
        { q: 'What contract length is reasonable for a first engagement?', a: 'A short first period with a clear review point is safer for both sides than a long contract signed on trust. SayTamm’s Tamm Sprint, for example, runs for 30 days with no long-term contract, and the client decides on day 30 whether to continue.' },
      ],
      ar: [
        { q: 'لماذا تختلف العروض كثيراً على الطلب نفسه؟', a: 'لأن الوكالات تسعّر أشياء مختلفة: مستوى خبرة الفريق، وحجم الإنتاج، وعدد القنوات التي تديرها، وحجم التقارير. اطلب من كل وكالة قائمة بالمخرجات والأشخاص المخصصين لحسابك، ثم قارن الشيء بمثله.' },
        { q: 'هل يُحاسب على التأسيس بشكل منفصل؟', a: 'غالباً نعم، وقد يكون ذلك عادلاً: مراجعة التتبّع، وتجهيز الحسابات، وإعداد أول الإعلانات تحتاج وقتاً قبل أن يبدأ العمل الشهري المعتاد. المهم أن تكون للتأسيس مخرجات واضحة، وألا يتكرر كل شهر.' },
        { q: 'ما مدة العقد المناسبة لأول تعاون؟', a: 'فترة أولى قصيرة مع نقطة مراجعة واضحة أكثر أماناً للطرفين من عقد طويل يُوقَّع على الثقة. برنامج Tamm Sprint من قول تم مثلاً مدته 30 يوماً بلا عقد طويل، ويقرر العميل في اليوم الثلاثين هل يكمل.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 2. Choosing an agency
  'how-to-choose-a-digital-marketing-agency': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'What to prepare before you contact any agency', ul: [
          'The one business number you want to move, and where it is measured today',
          'Your recent figures: orders, leads or revenue, and what you spend on ads now',
          'Access you can share later: the ad accounts, the store or website, and analytics',
          'A realistic monthly range for the fee and, separately, for the ad budget',
          'Who on your side approves content, and how quickly',
        ] },
        { h: 'How to compare three agencies fairly', ol: [
          'Send all three the same written brief, so their answers can be compared',
          'Hold a first call and notice who asks about your business before talking about themselves',
          'Ask for a written proposal with scope, team, timeline and how results will be measured',
          'Look at real work and ask how one of the figures in it was measured',
          'Speak to one current or past client of each, if they can arrange it',
          'Decide on the plan and the people, not on the presentation',
        ] },
        { h: 'What a good proposal contains', ul: [
          'Your objective restated in the agency’s own words, with the number it will be judged on',
          'A first-month plan: audit, tracking, first tests',
          'The channels chosen, and why the others were left out',
          'Deliverables per month and the roles doing the work',
          'The reporting rhythm and what each report ends with',
          'The fee, the ad budget kept separate, the contract length and the notice period',
        ] },
        { h: 'Questions to ask an agency’s past clients', ul: [
          'What changed in your business after the first three months?',
          'How did they behave when a campaign did not work?',
          'Were the reports useful for making decisions?',
          'Did the people you met at the start stay on your account?',
          'Would you hire them again for the same job?',
        ] },
        { h: 'In-house team, freelancers or an agency?', p: [
          'An in-house team knows your business best and moves fastest on daily work, but it is hard to hire every skill: strategy, design, video, media buying, SEO and analytics. Freelancers can be excellent for one skill, but someone still has to connect their work to one plan.',
          'An agency gives you several skills planned together and measured against the same number. Many brands mix the three: an in-house marketer who owns the objective, an agency for strategy, creative and media, and specialists for one-off projects.',
        ] },
      ],
      ar: [
        { h: 'ماذا تجهّز قبل أن تتواصل مع أي وكالة؟', ul: [
          'الرقم التجاري الوحيد الذي تريد تحريكه، وأين يُقاس اليوم',
          'أرقامك الحالية: الطلبات أو العملاء المحتملون أو الإيراد، وما تنفقه على الإعلانات الآن',
          'الصلاحيات التي ستشاركها لاحقاً: الحسابات الإعلانية، والمتجر أو الموقع، وأدوات التحليل',
          'نطاقاً شهرياً واقعياً للأتعاب، ونطاقاً منفصلاً للميزانية الإعلانية',
          'من يعتمد المحتوى من جهتك، وبأي سرعة',
        ] },
        { h: 'كيف تقارن بين ثلاث وكالات بعدل؟', ol: [
          'أرسل للثلاث الملخص المكتوب نفسه، لتكون الإجابات قابلة للمقارنة',
          'اعقد مكالمة أولى، ولاحظ من يسأل عن عملك قبل أن يتحدث عن نفسه',
          'اطلب عرضاً مكتوباً فيه النطاق والفريق والجدول الزمني وطريقة قياس النتائج',
          'راجع أعمالاً حقيقية، واسأل كيف قيس رقم واحد منها',
          'تحدث مع عميل حالي أو سابق لكل وكالة إن أمكن ترتيب ذلك',
          'قرّر بناءً على الخطة والأشخاص، لا على العرض التقديمي',
        ] },
        { h: 'ماذا يحتوي العرض الجيد؟', ul: [
          'هدفك مُعاداً بكلمات الوكالة، مع الرقم الذي ستُحاسَب عليه',
          'خطة الشهر الأول: المراجعة، والتتبّع، وأول الاختبارات',
          'القنوات المختارة، ولماذا استُبعدت القنوات الأخرى',
          'المخرجات الشهرية والأدوار التي ستنفذها',
          'إيقاع التقارير، وبماذا ينتهي كل تقرير',
          'الأتعاب، والميزانية الإعلانية منفصلة عنها، ومدة العقد، ومدة الإشعار',
        ] },
        { h: 'أسئلة تسألها لعملاء الوكالة السابقين', ul: [
          'ما الذي تغيّر في عملك بعد أول ثلاثة أشهر؟',
          'كيف تصرّفوا عندما لم تنجح حملة؟',
          'هل كانت التقارير مفيدة لاتخاذ القرار؟',
          'هل بقي الأشخاص الذين قابلتهم في البداية على حسابك؟',
          'هل ستتعامل معهم مرة أخرى في العمل نفسه؟',
        ] },
        { h: 'فريق داخلي أم مستقلون أم وكالة؟', p: [
          'الفريق الداخلي يعرف عملك أكثر من غيره، ويتحرك أسرع في العمل اليومي، لكن من الصعب توظيف كل المهارات: الاستراتيجية، والتصميم، والفيديو، وشراء الإعلانات، وتحسين محركات البحث، والتحليلات. والمستقلون قد يكونون ممتازين في مهارة واحدة، لكن يبقى من يربط عملهم بخطة واحدة.',
          'الوكالة تمنحك عدة مهارات مخططة معاً ومقيسة على الرقم نفسه. وكثير من العلامات تجمع الثلاثة: مسؤول تسويق داخلي يملك الهدف، ووكالة للاستراتيجية والإبداع والإعلانات، ومتخصصون للمشاريع المنفردة.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How many agencies should I compare?', a: 'Three is usually enough. Fewer gives you no comparison; more turns the process into a pitch contest and wastes everyone’s time, including yours.' },
        { q: 'Should I ask agencies for free sample work?', a: 'A short paid test is fairer and more useful than free spec work. Free samples are made without your data and show presentation skills more than results. A first month with clear deliverables shows how the team actually works.' },
        { q: 'What should the first month deliver?', a: 'A tracking audit and fixes, a plan tied to your business number, the first creative and audience tests, and a report that explains what was learned and what happens next.' },
      ],
      ar: [
        { q: 'كم وكالة يجب أن أقارن؟', a: 'ثلاث وكالات تكفي غالباً. الأقل لا يعطيك مقارنة، والأكثر يحوّل الأمر إلى مسابقة عروض تقديمية ويضيّع وقت الجميع، ومنهم أنت.' },
        { q: 'هل أطلب من الوكالات عملاً تجريبياً مجانياً؟', a: 'اختبار قصير مدفوع أعدل وأفيد من عمل مجاني. العينات المجانية تُصنع دون بياناتك، وتُظهر مهارة العرض أكثر من النتائج. أما شهر أول بمخرجات واضحة فيُظهر كيف يعمل الفريق فعلاً.' },
        { q: 'ماذا يجب أن يقدّم الشهر الأول؟', a: 'مراجعة للتتبّع وإصلاحه، وخطة مرتبطة برقمك التجاري، وأول اختبارات للإعلانات والجماهير، وتقريراً يشرح ما تعلّمناه وما الخطوة التالية.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 3. Snapchat ads cost (Saudi Arabia)
  'snapchat-ads-cost-saudi-arabia': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A worked example: from your margin to a daily budget', p: [
          'Illustrative numbers only. Say an order brings you SAR 120 of profit before advertising. If you are willing to spend up to SAR 60 to win an order, that is your target cost per order.',
          'To judge a test you need enough orders to see a pattern, not two or three lucky ones. If you want around 30 orders from a test at SAR 60 each, the test needs about SAR 1,800 of ad spend. Spread over two weeks, that is roughly SAR 130 a day.',
          'If that daily figure feels too high, the answer is not a smaller budget spread thin. It is a narrower test: one offer, one audience, two or three creatives, and a clear decision at the end.',
        ] },
        { h: 'Snapchat ad formats and what they ask of your production', ul: [
          'Single image or video ads: the simplest start; vertical, full screen, with sound',
          'Story ads: a series of snaps people can swipe through, good for a range of products',
          'Collection ads: a video with product tiles below it, made for online stores',
          'Dynamic ads: built automatically from your product catalogue, so the catalogue must be clean',
          'AR lenses: memorable for brand campaigns, but they need more production time and budget',
        ] },
        { h: 'Bidding and campaign goals on Snapchat', p: [
          'Choose the goal that matches the result you want: website purchases or app installs for sales, leads for forms, and awareness only when reach itself is the aim. The goal tells Snapchat whom to show the ad to.',
          'Most accounts start with automatic bidding, which lets Snapchat find results within the budget. Once you know what a result usually costs, a target cost can keep spend closer to your number, at the risk of buying fewer results.',
        ] },
        { h: 'Set up tracking before you spend', ol: [
          'Install the Snap Pixel on your site, or connect it through your store platform',
          'Add the Conversions API where possible, so purchases are counted even when browsers block cookies',
          'Test the key events: view content, add to cart, start checkout and purchase',
          'Compare a few test orders in the store with what Snapchat reports before launching',
        ] },
        { h: 'When Snapchat is the wrong channel', p: [
          'Snapchat works well for products people buy on impulse or discover visually, and for audiences who use the app every day. It is a weaker first choice for complex B2B services, for products people research for weeks, or when you cannot produce vertical video regularly. In those cases, Google Search or LinkedIn may be the better place to start.',
        ] },
      ],
      ar: [
        { h: 'مثال عملي: من هامش الربح إلى الميزانية اليومية', p: [
          'الأرقام هنا للتوضيح فقط. لنفترض أن الطلب الواحد يحقق لك 120 ريالاً ربحاً قبل الإعلان. إذا كنت مستعداً لإنفاق 60 ريالاً كحد أقصى للحصول على الطلب، فهذه هي التكلفة المستهدفة للطلب.',
          'لتحكم على اختبار تحتاج عدداً كافياً من الطلبات ليظهر نمط واضح، لا طلبين أو ثلاثة بالصدفة. فإذا أردت نحو 30 طلباً من الاختبار بتكلفة 60 ريالاً للطلب، يحتاج الاختبار نحو 1,800 ريال من الإنفاق الإعلاني. وعلى أسبوعين يصبح ذلك نحو 130 ريالاً يومياً.',
          'وإذا بدا لك هذا الرقم اليومي مرتفعاً، فالحل ليس ميزانية أصغر موزعة على كل شيء، بل اختبار أضيق: عرض واحد، وجمهور واحد، وإعلانان أو ثلاثة، وقرار واضح في النهاية.',
        ] },
        { h: 'صيغ إعلانات سناب شات وما تتطلبه من إنتاج', ul: [
          'إعلانات الصورة أو الفيديو المنفرد: أسهل بداية؛ عمودية وبكامل الشاشة ومع صوت',
          'إعلانات القصص: سلسلة سنابات يتنقل بينها المستخدم، مناسبة لعرض مجموعة منتجات',
          'إعلانات المجموعة: فيديو تحته مربعات للمنتجات، مصممة للمتاجر الإلكترونية',
          'الإعلانات الديناميكية: تُبنى تلقائياً من كتالوج منتجاتك، لذلك يجب أن يكون الكتالوج منظماً',
          'عدسات الواقع المعزز: لا تُنسى في حملات العلامة التجارية، لكنها تحتاج وقتاً وميزانية إنتاج أكبر',
        ] },
        { h: 'المزايدة وأهداف الحملات على سناب شات', p: [
          'اختر الهدف الذي يطابق النتيجة التي تريدها: المشتريات من الموقع أو تثبيت التطبيق للمبيعات، وجمع العملاء المحتملين للنماذج، والوعي فقط عندما يكون الوصول نفسه هو الهدف. فالهدف يخبر سناب شات لمن يعرض الإعلان.',
          'تبدأ معظم الحسابات بالمزايدة التلقائية، التي تترك لسناب شات البحث عن النتائج ضمن الميزانية. وبعد أن تعرف تكلفة النتيجة المعتادة، تساعدك التكلفة المستهدفة على إبقاء الإنفاق قريباً من رقمك، مع احتمال الحصول على نتائج أقل.',
        ] },
        { h: 'جهّز التتبّع قبل أن تنفق', ol: [
          'ثبّت Snap Pixel على موقعك، أو اربطه من منصة متجرك',
          'أضف Conversions API قدر الإمكان، لتُحتسب المشتريات حتى عندما تحجب المتصفحات ملفات الارتباط',
          'اختبر الأحداث الأساسية: مشاهدة المنتج، والإضافة إلى السلة، وبدء الدفع، والشراء',
          'قارن عدة طلبات تجريبية في المتجر مع ما يعرضه سناب شات قبل الإطلاق',
        ] },
        { h: 'متى لا يكون سناب شات القناة المناسبة؟', p: [
          'ينجح سناب شات مع المنتجات التي تُشترى باندفاع أو تُكتشف بصرياً، ومع الجماهير التي تستخدم التطبيق يومياً. لكنه خيار أول أضعف للخدمات المعقدة بين الشركات، أو للمنتجات التي يبحث عنها الناس أسابيع قبل الشراء، أو عندما لا تستطيع إنتاج فيديو عمودي بانتظام. وفي هذه الحالات قد يكون بحث Google أو LinkedIn بداية أفضل.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How long should a Snapchat test run?', a: 'Long enough to collect a readable number of results, which usually means at least a week and often two. Ending a test after two days usually judges the learning phase, not the ad.' },
        { q: 'Can I use the same video on Snapchat and TikTok?', a: 'You can start from the same idea and footage, but edit for each app: the opening seconds, the text on screen and the sound style should feel native to where it plays. A video that looks like an ad from another platform is easy to skip.' },
        { q: 'Does Snapchat work for B2B companies?', a: 'Sometimes, for recruitment or for brands whose buyers are also everyday Snapchat users. For most B2B leads, Google Search and LinkedIn are a better first test.' },
      ],
      ar: [
        { q: 'كم مدة اختبار إعلانات سناب شات؟', a: 'مدة كافية لجمع عدد مقروء من النتائج، وهذا يعني غالباً أسبوعاً على الأقل، وأحياناً أسبوعين. إنهاء الاختبار بعد يومين يحكم غالباً على مرحلة التعلّم لا على الإعلان.' },
        { q: 'هل أستخدم الفيديو نفسه على سناب شات وتيك توك؟', a: 'يمكنك أن تبدأ من الفكرة واللقطات نفسها، لكن عدّل لكل تطبيق: الثواني الأولى، والنص على الشاشة، وأسلوب الصوت يجب أن تبدو طبيعية في المكان الذي تُعرض فيه. الفيديو الذي يبدو إعلاناً من منصة أخرى يسهل تخطيه.' },
        { q: 'هل يناسب سناب شات الشركات التي تبيع لشركات؟', a: 'أحياناً، في التوظيف مثلاً، أو للعلامات التي يستخدم مشتروها سناب شات يومياً. أما لمعظم العملاء المحتملين بين الشركات، فبحث Google وLinkedIn اختبار أول أفضل.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 4. Facebook & Instagram ads cost
  'facebook-instagram-ads-cost': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A worked example: what a “good” cost per order means for you', p: [
          'Illustrative numbers only. If your average order is worth EGP 1,500 and leaves EGP 450 after product, shipping and fees, then any cost per order under EGP 450 is profitable on the first order, and anything above it loses money unless the customer buys again.',
          'That is why a cost per order that is “good” for one store is a loss for another. Work out your own break-even number first, then judge Meta’s results against it, not against what other advertisers say they pay.',
        ] },
        { h: 'Automated campaigns or manual set-up?', p: [
          'Meta’s automated options, such as Advantage+ campaigns, let the system choose audiences and placements from your goal and creative. They often work well for stores with clean tracking and enough purchases for the system to learn from.',
          'Manual set-up gives more control over who sees which message, and it helps when you are testing a new offer or a narrow audience. Many accounts run both: automation for steady sales, and controlled tests to find the next winning message.',
        ] },
        { h: 'Message and WhatsApp campaigns', p: [
          'Many buyers in Saudi Arabia and Egypt prefer to ask a question before they buy. Click-to-WhatsApp and Messenger campaigns are judged by the cost per conversation and, more importantly, by how many conversations turn into orders.',
          'Those campaigns only pay off when someone answers fast, in the customer’s dialect, with price and delivery details ready. A cheap conversation that waits hours for a reply is an expensive lost sale.',
        ] },
        { h: 'Why costs rise in season, and how to plan for it', ul: [
          'More advertisers compete in Ramadan, White Friday, Saudi National Day and the back-to-school season, so each result usually costs more',
          'Prepare creative and offers before the season starts, not during it',
          'Warm up your audience in the weeks before with content and smaller campaigns',
          'Agree in advance how much of the season budget goes to new customers and how much to people who already know you',
        ] },
        { h: 'Common mistakes that waste budget', ul: [
          'Changing the campaign every day before it has had time to learn',
          'Judging ads by likes and comments instead of the result you paid for',
          'Sending traffic to a slow page or one that does not match the ad',
          'Running the same creative for weeks until people stop noticing it',
          'Leaving the pixel and Conversions API unchecked, so the system optimises on wrong data',
        ] },
      ],
      ar: [
        { h: 'مثال عملي: ماذا تعني تكلفة طلب «جيدة» بالنسبة لك؟', p: [
          'الأرقام هنا للتوضيح فقط. إذا كان متوسط الطلب عندك 1,500 جنيه، ويتبقى منه 450 جنيهاً بعد تكلفة المنتج والشحن والعمولات، فأي تكلفة للطلب أقل من 450 جنيهاً مربحة من أول طلب، وأي تكلفة أعلى منها تخسر ما لم يشترِ العميل مرة أخرى.',
          'لهذا فتكلفة الطلب «الجيدة» لمتجر قد تكون خسارة لمتجر آخر. احسب أولاً رقم التعادل الخاص بك، ثم احكم على نتائج Meta مقارنة به، لا مقارنة بما يقول المعلنون الآخرون إنهم يدفعونه.',
        ] },
        { h: 'حملات مؤتمتة أم إعداد يدوي؟', p: [
          'خيارات Meta المؤتمتة، مثل حملات Advantage+، تترك للنظام اختيار الجماهير وأماكن الظهور بناءً على هدفك وإعلاناتك. وغالباً ما تنجح مع المتاجر التي لديها تتبّع سليم وعدد كافٍ من المشتريات يتعلم منه النظام.',
          'أما الإعداد اليدوي فيعطي تحكماً أكبر في من يرى أي رسالة، ويفيد عند اختبار عرض جديد أو جمهور محدد. وكثير من الحسابات تجمع الاثنين: الأتمتة للمبيعات المستقرة، والاختبارات المضبوطة لاكتشاف الرسالة الناجحة التالية.',
        ] },
        { h: 'حملات الرسائل وواتساب', p: [
          'يفضّل كثير من المشترين في السعودية ومصر أن يسألوا قبل الشراء. لذلك تُقيَّم حملات النقر إلى واتساب وماسنجر بتكلفة المحادثة، والأهم بعدد المحادثات التي تتحول إلى طلبات.',
          'هذه الحملات لا تُجدي إلا عندما يرد أحد بسرعة، وبلهجة العميل، ومع تفاصيل السعر والتوصيل جاهزة. المحادثة الرخيصة التي تنتظر الرد ساعات هي بيعة ضائعة غالية.',
        ] },
        { h: 'لماذا ترتفع التكاليف في المواسم، وكيف تستعد؟', ul: [
          'يزداد عدد المعلنين في رمضان والجمعة البيضاء واليوم الوطني السعودي وموسم العودة إلى المدارس، فترتفع تكلفة النتيجة غالباً',
          'جهّز الإعلانات والعروض قبل بدء الموسم، لا أثناءه',
          'سخّن جمهورك في الأسابيع السابقة بمحتوى وحملات أصغر',
          'اتفق مسبقاً على حصة ميزانية الموسم للعملاء الجدد، وحصتها لمن يعرفونك بالفعل',
        ] },
        { h: 'أخطاء شائعة تهدر الميزانية', ul: [
          'تغيير الحملة كل يوم قبل أن تأخذ وقتها في التعلّم',
          'الحكم على الإعلانات بالإعجابات والتعليقات بدل النتيجة التي دفعت مقابلها',
          'إرسال الزوار إلى صفحة بطيئة أو لا تطابق الإعلان',
          'تشغيل الإعلان نفسه أسابيع حتى يتوقف الناس عن ملاحظته',
          'ترك البكسل وConversions API دون مراجعة، فيُحسّن النظام على بيانات خاطئة',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why did my cost per result suddenly double?', a: 'Common causes are a busy season with more advertisers, creative that people have seen too often, a change in the offer or the landing page, or a tracking problem that hides real results. Check tracking first, then refresh the creative before changing the budget.' },
        { q: 'Should I advertise on Instagram only, or on Facebook too?', a: 'Let the results decide. Starting with both and the automatic placements usually finds cheaper results; you can then exclude a placement if the data shows it brings poor customers.' },
        { q: 'Who should own the ad account?', a: 'You should. Ask the agency to work inside your Business Manager with partner access, so the account, the pixel and the history stay yours if you change agencies.' },
      ],
      ar: [
        { q: 'لماذا تضاعفت تكلفة النتيجة فجأة؟', a: 'من الأسباب الشائعة: موسم مزدحم بالمعلنين، أو إعلانات رآها الجمهور كثيراً، أو تغيير في العرض أو صفحة الهبوط، أو مشكلة في التتبّع تخفي النتائج الحقيقية. راجع التتبّع أولاً، ثم جدّد الإعلانات قبل أن تغيّر الميزانية.' },
        { q: 'هل أعلن على إنستغرام فقط أم على فيسبوك أيضاً؟', a: 'دع النتائج تقرر. البدء بالاثنين مع أماكن الظهور التلقائية يجد غالباً نتائج أرخص، ثم يمكنك استبعاد مكان ظهور إذا أظهرت البيانات أنه يجلب عملاء ضعفاء.' },
        { q: 'باسم من يجب أن يكون الحساب الإعلاني؟', a: 'باسمك أنت. اطلب من الوكالة أن تعمل داخل مدير أعمالك بصلاحية شريك، ليبقى الحساب والبكسل والسجل ملكاً لك إذا غيّرت الوكالة.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 5. What is performance marketing
  'what-is-performance-marketing': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'The metrics that matter, and what each one tells you', ul: [
          'Cost per acquisition (CPA): what you pay for one order or lead; compare it with what that customer is worth',
          'Return on ad spend (ROAS): revenue divided by ad spend; it is not profit, because it ignores product, shipping and other costs',
          'Conversion rate: the share of visitors who buy or submit a form; it shows whether the page and offer work',
          'Click-through rate (CTR): the share of people who click the ad; it shows whether the message stops them',
          'Average order value (AOV): what a typical order is worth; raising it makes every click more valuable',
          'Customer lifetime value: what a customer brings over time; it tells you how much a first order can cost',
        ] },
        { h: 'A 30-day plan to start', ol: [
          'Week 1: audit tracking, fix what is broken, and work out the real cost per order you can afford',
          'Week 2: launch a few clear tests, one offer and two or three creatives per audience',
          'Week 3: keep what works, replace what does not, and check platform numbers against the store',
          'Week 4: review the month against the business number and decide what to scale next',
        ] },
        { h: 'Reading results honestly: platform data versus store data', p: [
          'Each platform counts the sales it believes it caused, so Meta, Snapchat, TikTok and Google together often report more sales than the store actually received. That is not fraud; it is how attribution works.',
          'The honest check is simple: compare what the platforms report with the orders and revenue in your store or CRM for the same period. When the two move together, you can trust the platform data for daily decisions.',
        ] },
        { h: 'When performance marketing will not fix the problem', ul: [
          'The offer or the price is not competitive',
          'Stock runs out, or delivery is slow and expensive',
          'The website is slow, confusing or hard to pay on',
          'Nobody answers questions on WhatsApp or the phone',
          'Reviews and the product itself disappoint customers',
        ] },
        { h: 'What to expect from a performance marketing partner', ul: [
          'One business number agreed at the start, and every report measured against it',
          'The ad accounts, pixels and data kept in your name',
          'Creative made for each platform, not one design resized everywhere',
          'Honest notes when a test fails, and a clear next step',
          'Reports that end with a decision, not only with charts',
        ] },
      ],
      ar: [
        { h: 'المؤشرات المهمة، وماذا يخبرك كل منها', ul: [
          'تكلفة الاستحواذ (CPA): ما تدفعه مقابل طلب أو عميل محتمل واحد؛ قارنها بقيمة هذا العميل لك',
          'العائد على الإنفاق الإعلاني (ROAS): الإيرادات مقسومة على الإنفاق الإعلاني؛ وهو ليس ربحاً لأنه يتجاهل تكلفة المنتج والشحن وغيرها',
          'معدل التحويل: نسبة الزوار الذين يشترون أو يرسلون نموذجاً؛ يوضح هل تعمل الصفحة والعرض',
          'معدل النقر (CTR): نسبة من ينقرون على الإعلان؛ يوضح هل توقفهم الرسالة',
          'متوسط قيمة الطلب (AOV): قيمة الطلب المعتاد؛ ورفعها يجعل كل نقرة أكثر قيمة',
          'القيمة الدائمة للعميل: ما يحققه العميل على مدى الوقت؛ وتخبرك بالتكلفة المقبولة لأول طلب',
        ] },
        { h: 'خطة 30 يوماً للبداية', ol: [
          'الأسبوع الأول: مراجعة التتبّع وإصلاح الأخطاء، وحساب التكلفة الحقيقية للطلب التي تستطيع تحملها',
          'الأسبوع الثاني: إطلاق اختبارات قليلة وواضحة، بعرض واحد وإعلانين أو ثلاثة لكل جمهور',
          'الأسبوع الثالث: الإبقاء على ما ينجح، واستبدال ما لا ينجح، ومطابقة أرقام المنصات مع المتجر',
          'الأسبوع الرابع: مراجعة الشهر مقارنة بالرقم التجاري، وتحديد ما نوسّعه بعد ذلك',
        ] },
        { h: 'قراءة النتائج بصدق: بيانات المنصات مقابل بيانات المتجر', p: [
          'كل منصة تحتسب المبيعات التي تعتقد أنها سببتها، لذلك تُظهر Meta وSnapchat وTikTok وGoogle معاً مبيعات أكثر مما استلمه المتجر فعلاً في أحيان كثيرة. هذا ليس غشاً، بل طريقة عمل الإسناد.',
          'والتحقق الصادق بسيط: قارن ما تعرضه المنصات بالطلبات والإيرادات في متجرك أو نظام العملاء للفترة نفسها. وعندما يتحرك الرقمان معاً، يمكنك الاعتماد على بيانات المنصات في القرارات اليومية.',
        ] },
        { h: 'متى لا يحل التسويق بالأداء المشكلة؟', ul: [
          'عندما لا يكون العرض أو السعر منافساً',
          'عندما ينفد المخزون، أو يكون التوصيل بطيئاً ومكلفاً',
          'عندما يكون الموقع بطيئاً أو مربكاً أو صعب الدفع',
          'عندما لا يرد أحد على الأسئلة في واتساب أو الهاتف',
          'عندما تخيّب التقييمات أو المنتج نفسه آمال العملاء',
        ] },
        { h: 'ماذا تتوقع من شريك التسويق بالأداء؟', ul: [
          'رقماً تجارياً واحداً يُتفق عليه من البداية، وكل تقرير يُقاس عليه',
          'بقاء الحسابات الإعلانية والبكسل والبيانات باسمك',
          'إعلانات مصممة لكل منصة، لا تصميماً واحداً يُعاد تحجيمه في كل مكان',
          'ملاحظات صادقة عندما يفشل اختبار، مع خطوة تالية واضحة',
          'تقارير تنتهي بقرار، لا برسوم بيانية فقط',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is a good ROAS?', a: 'It depends on your margin. Your break-even ROAS is 1 divided by your margin after product and delivery costs: with a 25% margin it is 4, with a 50% margin it is 2. A ROAS above your break-even point makes money on the first order; below it, you need repeat purchases to profit.' },
        { q: 'Should I advertise on every platform at once?', a: 'No. Start where your buyers already are and where you can produce good creative, usually one or two platforms, then add channels once the first ones are measured and working.' },
        { q: 'Who should own the ad accounts and data?', a: 'The business should. An agency should work inside your accounts with partner access, so the history, audiences and pixels stay with you whatever happens to the relationship.' },
      ],
      ar: [
        { q: 'ما العائد على الإنفاق الإعلاني (ROAS) الجيد؟', a: 'يعتمد على هامشك. عائد التعادل يساوي 1 مقسوماً على هامشك بعد تكلفة المنتج والتوصيل: مع هامش 25% يكون 4، ومع هامش 50% يكون 2. والعائد الأعلى من نقطة التعادل يربح من أول طلب، أما الأقل منها فتحتاج معه إلى تكرار الشراء لتربح.' },
        { q: 'هل أعلن على كل المنصات مرة واحدة؟', a: 'لا. ابدأ حيث يوجد مشتروك بالفعل، وحيث تستطيع إنتاج إعلانات جيدة، وغالباً تكون منصة أو اثنتين، ثم أضف قنوات بعد أن تُقاس الأولى وتنجح.' },
        { q: 'باسم من يجب أن تكون الحسابات الإعلانية والبيانات؟', a: 'باسم النشاط التجاري نفسه. يجب أن تعمل الوكالة داخل حساباتك بصلاحية شريك، ليبقى السجل والجماهير والبكسل معك مهما حدث في العلاقة.' },
      ],
    },
  },
};
