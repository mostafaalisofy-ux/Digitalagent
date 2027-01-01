// Deepened articles, batch 4 (SEO + GEO, D-062): five held articles, deepened and opened to search.
// Same rules as deepen.ts: approved facts only, no market statistics or prices without a cited source, no guarantees,
// illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN4: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  // ─────────────────────────────────────────────────────────────── 1. Increase online store sales
  'increase-online-store-sales': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A worked example: which lever to pull first', p: [
          'Illustrative numbers only. A store with 10,000 visits a month, a 1.5% conversion rate and an average order of SAR 300 makes 150 orders and SAR 45,000 in sales.',
          'Raising conversion to 2% with a clearer checkout gives 200 orders and SAR 60,000, without buying a single extra visit. Raising the average order to SAR 340 with bundles adds another SAR 8,000 on top. Doubling traffic would also grow sales, but usually costs far more than fixing the first two.',
          'Run the same sum on your own numbers. The lever that moves sales most for the least cost is where to start.',
        ] },
        { h: 'Product pages that sell', ul: [
          'A title that says what it is, for whom, and the one attribute buyers care about most',
          'Photos from several angles, in use, and at true scale',
          'A short video where movement, texture or fit matters',
          'Sizes, dimensions or specs in a clear table, with a size guide where needed',
          'Delivery time and returns stated near the buy button',
          'Real reviews, including photos from customers when they agree',
        ] },
        { h: 'Build trust before the first order', p: [
          'New visitors do not know you yet. Show the things that reduce risk: a clear returns policy, real contact details, payment methods people recognise, delivery partners they know and reviews from real customers. In Saudi Arabia and Egypt, a visible WhatsApp option for questions often helps a hesitant buyer decide.',
        ] },
        { h: 'Turn first orders into repeat customers', ol: [
          'Confirm the order and the delivery date clearly, in the customer’s language',
          'Check in after delivery and make returns easy if something is wrong',
          'Ask for a review once the product has been used',
          'Suggest a related product at the right time, such as a refill or an accessory',
          'Reward repeat customers with early access or a small thank-you, not constant discounts',
        ] },
        { h: 'Watch these numbers every week', ul: [
          'Visits by source: ads, search, social and direct',
          'Conversion rate on mobile and desktop separately',
          'Average order value and the share of orders with more than one item',
          'Repeat purchase rate and time between orders',
          'Returns and cancellations, and their main reasons',
        ] },
      ],
      ar: [
        { h: 'مثال عملي: بأي رافعة تبدأ؟', p: [
          'الأرقام هنا للتوضيح فقط. متجر يستقبل 10,000 زيارة شهرياً، بمعدل تحويل 1.5% ومتوسط طلب 300 ريال، يحقق 150 طلباً و45,000 ريال مبيعات.',
          'رفع معدل التحويل إلى 2% بخطوات دفع أوضح يعطي 200 طلب و60,000 ريال، دون شراء زيارة إضافية واحدة. ورفع متوسط الطلب إلى 340 ريالاً بالباقات يضيف 8,000 ريال أخرى. ومضاعفة الزيارات ستنمّي المبيعات أيضاً، لكنها تكلّف غالباً أكثر بكثير من إصلاح الأمرين الأولين.',
          'طبّق الحساب نفسه على أرقامك. والرافعة التي تحرك المبيعات أكثر بأقل تكلفة هي نقطة البداية.',
        ] },
        { h: 'صفحات منتجات تبيع', ul: [
          'عنوان يقول ما المنتج، ولمن، وأهم صفة يهتم بها المشتري',
          'صور من عدة زوايا، وأثناء الاستخدام، وبحجم حقيقي',
          'فيديو قصير حين تكون الحركة أو الملمس أو المقاس مهماً',
          'المقاسات أو الأبعاد أو المواصفات في جدول واضح، مع دليل مقاسات عند الحاجة',
          'مدة التوصيل وسياسة الاسترجاع بجانب زر الشراء',
          'تقييمات حقيقية، ومعها صور من العملاء عندما يوافقون',
        ] },
        { h: 'ابنِ الثقة قبل أول طلب', p: [
          'الزائر الجديد لا يعرفك بعد. اعرض ما يقلل المخاطرة: سياسة استرجاع واضحة، وبيانات تواصل حقيقية، وطرق دفع يعرفها الناس، وشركات توصيل مألوفة، وتقييمات من عملاء حقيقيين. وفي السعودية ومصر يساعد خيار واتساب الظاهر للأسئلة كثيراً المشتري المتردد على اتخاذ القرار.',
        ] },
        { h: 'حوّل الطلب الأول إلى عميل دائم', ol: [
          'أكّد الطلب وموعد التوصيل بوضوح، وبلغة العميل',
          'تواصل بعد التوصيل، واجعل الاسترجاع سهلاً إذا كان هناك خطأ',
          'اطلب التقييم بعد استخدام المنتج',
          'اقترح منتجاً مكمّلاً في الوقت المناسب، مثل عبوة جديدة أو ملحق',
          'كافئ العملاء المتكررين بوصول مبكر أو شكر بسيط، لا بخصومات دائمة',
        ] },
        { h: 'راقب هذه الأرقام كل أسبوع', ul: [
          'الزيارات حسب المصدر: الإعلانات، والبحث، ومنصات التواصل، والزيارات المباشرة',
          'معدل التحويل على الجوال والكمبيوتر كلاً على حدة',
          'متوسط قيمة الطلب، ونسبة الطلبات التي فيها أكثر من منتج',
          'نسبة تكرار الشراء، والمدة بين الطلبات',
          'المرتجعات والإلغاءات، وأهم أسبابها',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I spend on ads or on fixing the store first?', a: 'Fix the obvious problems first, such as slow pages, hidden delivery costs or a long checkout, then advertise. Ads multiply whatever happens on the site; sending more visitors to a store that loses them only makes the loss bigger.' },
        { q: 'Do discounts increase sales?', a: 'They can in the short term, but frequent discounts teach customers to wait and cut your margin. Bundles, free delivery above a threshold and better product pages often lift sales without lowering prices.' },
        { q: 'How quickly can store sales improve?', a: 'Checkout and product page fixes can show results within weeks once traffic is steady. Repeat purchases and search traffic take longer to build, usually months.' },
      ],
      ar: [
        { q: 'هل أنفق على الإعلانات أم أصلح المتجر أولاً؟', a: 'أصلح المشكلات الواضحة أولاً، مثل الصفحات البطيئة أو تكاليف التوصيل المخفية أو خطوات الدفع الطويلة، ثم أعلن. فالإعلانات تضاعف ما يحدث في الموقع، وإرسال زوار أكثر إلى متجر يخسرهم يكبّر الخسارة فقط.' },
        { q: 'هل تزيد الخصومات المبيعات؟', a: 'قد تزيدها على المدى القصير، لكن الخصومات المتكررة تعلّم العملاء الانتظار وتقلّص هامشك. والباقات، والتوصيل المجاني فوق حد معين، وصفحات المنتجات الأفضل، ترفع المبيعات كثيراً دون خفض الأسعار.' },
        { q: 'متى تتحسن مبيعات المتجر؟', a: 'إصلاحات الدفع وصفحات المنتجات قد تُظهر نتائج خلال أسابيع عندما تكون الزيارات مستقرة. أما تكرار الشراء وزيارات البحث فتحتاج وقتاً أطول لتُبنى، وغالباً أشهراً.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 2. Google Ads for beginners
  'google-ads-for-beginners': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'How to structure your first Search campaign', ol: [
          'One campaign per goal or product line, with its own budget',
          'Ad groups of closely related keywords, such as one product type each',
          'Two or three responsive search ads per ad group, each repeating the group’s main keyword',
          'A landing page per ad group that matches what people searched for',
          'Location and language settings that match where your customers are and how they search',
        ] },
        { h: 'Match types and negative keywords, simply', p: [
          'Match types decide how closely a search must match your keyword. Exact match shows your ad for searches with the same meaning; phrase match includes the meaning of your phrase with words around it; broad match reaches related searches and works best once conversions are tracked and Smart Bidding can learn.',
          'Negative keywords stop your ad from showing for searches you do not want. Read the search terms report every week in the first months and add negatives for anything irrelevant, such as jobs, free, used or a competitor you do not want to bid on.',
        ] },
        { h: 'What decides your cost per click', p: [
          'Google runs an auction for each search. Besides your bid, Google looks at the quality of the ad and the page: how likely people are to click, how relevant the ad is to the search, and how useful the landing page is. A more relevant ad and page can win better positions at a lower cost than a higher bid alone.'
        ], ul: [
          'Keep each ad group tight, so ads can repeat the exact words people searched',
          'Send people to the page that answers their search, not the home page',
          'Make the page fast and clear on a phone',
        ] },
        { h: 'Assets that make ads bigger and more useful', ul: [
          'Sitelinks to key pages, such as best sellers, offers or contact',
          'Callouts for benefits like free delivery or cash on delivery, when they are true',
          'Call assets for businesses where customers prefer to phone',
          'Structured snippets listing product types, brands or services',
        ] },
        { h: 'When to add Shopping, Performance Max and YouTube', p: [
          'Once Search brings conversions you can trust, add Shopping for an online store with a clean product feed in Google Merchant Center. Performance Max can then extend reach across Google’s channels, using your conversion data to find more customers. Keep watching what it brings in terms of new customers and orders, not only reported conversions.',
        ] },
      ],
      ar: [
        { h: 'كيف تبني أول حملة بحث؟', ol: [
          'حملة لكل هدف أو خط منتجات، بميزانيتها الخاصة',
          'مجموعات إعلانية من كلمات متقاربة جداً، مثل نوع منتج واحد لكل مجموعة',
          'إعلانان أو ثلاثة من إعلانات البحث المتجاوبة لكل مجموعة، يكرر كل منها الكلمة الأساسية للمجموعة',
          'صفحة هبوط لكل مجموعة تطابق ما بحث عنه الناس',
          'إعدادات موقع ولغة تطابق مكان عملائك وطريقة بحثهم',
        ] },
        { h: 'أنواع المطابقة والكلمات السلبية ببساطة', p: [
          'أنواع المطابقة تحدد مدى قرب البحث من كلمتك. المطابقة التامة تعرض إعلانك لعمليات البحث التي تحمل المعنى نفسه، ومطابقة العبارة تشمل معنى عبارتك مع كلمات حولها، والمطابقة الواسعة تصل إلى عمليات بحث مرتبطة، وتنجح أكثر بعد إعداد تتبّع التحويلات لتتعلم استراتيجيات عروض الأسعار الذكية.',
          'أما الكلمات السلبية فتمنع ظهور إعلانك لعمليات بحث لا تريدها. راجع تقرير عبارات البحث كل أسبوع في الأشهر الأولى، وأضف كلمات سلبية لكل ما لا يناسبك، مثل وظائف أو مجاني أو مستعمل أو منافس لا تريد المزايدة عليه.',
        ] },
        { h: 'ما الذي يحدد تكلفة النقرة؟', p: [
          'تعقد Google مزاداً لكل عملية بحث. وإلى جانب عرض السعر، تنظر Google إلى جودة الإعلان والصفحة: احتمال نقر الناس، ومدى ارتباط الإعلان بالبحث، ومدى فائدة صفحة الهبوط. والإعلان والصفحة الأكثر ارتباطاً قد يحصلان على مراكز أفضل بتكلفة أقل من رفع السعر وحده.'
        ], ul: [
          'اجعل كل مجموعة إعلانية محددة، لتكرر الإعلانات الكلمات نفسها التي بحث عنها الناس',
          'أرسل الناس إلى الصفحة التي تجيب عن بحثهم، لا إلى الصفحة الرئيسية',
          'اجعل الصفحة سريعة وواضحة على الجوال',
        ] },
        { h: 'أصول إعلانية تجعل الإعلان أكبر وأنفع', ul: [
          'روابط أقسام الموقع لصفحات مهمة، مثل الأكثر مبيعاً أو العروض أو التواصل',
          'عبارات مميزة لمزايا مثل التوصيل المجاني أو الدفع عند الاستلام، عندما تكون صحيحة',
          'أصول الاتصال للنشاطات التي يفضّل عملاؤها الاتصال',
          'مقتطفات منظمة تعدد أنواع المنتجات أو العلامات أو الخدمات',
        ] },
        { h: 'متى تضيف حملات التسوق وPerformance Max ويوتيوب؟', p: [
          'بعد أن تجلب حملات البحث تحويلات يمكن الوثوق بها، أضف حملات التسوق للمتجر الإلكتروني بخلاصة منتجات منظمة في Google Merchant Center. ثم يمكن لحملات Performance Max أن توسّع الوصول عبر قنوات Google مستعينةً ببيانات تحويلاتك للعثور على عملاء أكثر. وتابِع ما تجلبه من عملاء جدد وطلبات فعلية، لا التحويلات المعلنة فقط.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I bid on my own brand name?', a: 'Often yes, because it is usually cheap and stops competitors from taking the top spot when people search for you. Watch it separately from other campaigns so it does not flatter the overall results.' },
        { q: 'Can I run Google Ads without a website?', a: 'Some formats allow calls or messages without a site, but most campaigns work far better with a fast, relevant landing page. Without one, you cannot track or improve much of what happens after the click.' },
        { q: 'How long before Google Ads results are clear?', a: 'Expect a few weeks to gather enough clicks and conversions to judge keywords and ads, and longer for automated bidding to settle. Review the search terms and costs weekly, and the results against your business goal monthly.' },
      ],
      ar: [
        { q: 'هل أزايد على اسم علامتي التجارية؟', a: 'غالباً نعم، لأن تكلفتها منخفضة عادةً، وتمنع المنافسين من أخذ المركز الأول حين يبحث الناس عنك. وتابِعها منفصلة عن الحملات الأخرى حتى لا تجمّل النتائج الإجمالية.' },
        { q: 'هل يمكن تشغيل إعلانات Google دون موقع إلكتروني؟', a: 'بعض الصيغ تتيح الاتصال أو المراسلة دون موقع، لكن أغلب الحملات تنجح أكثر بكثير مع صفحة هبوط سريعة ومناسبة. ودونها لن تستطيع تتبّع أو تحسين كثير مما يحدث بعد النقرة.' },
        { q: 'متى تتضح نتائج إعلانات Google؟', a: 'توقّع عدة أسابيع لجمع نقرات وتحويلات كافية للحكم على الكلمات والإعلانات، ومدة أطول لاستقرار عروض الأسعار التلقائية. راجع عبارات البحث والتكاليف أسبوعياً، والنتائج مقارنة بهدفك التجاري شهرياً.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 3. SEO for online stores
  'seo-for-online-stores': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Keyword research for a store, in plain terms', ol: [
          'List how customers describe each product, in Arabic and English, including dialect words',
          'Check the searches Google suggests as you type, and the questions under “People also ask”',
          'Look at Search Console for searches already bringing impressions to your store',
          'Group words by intent: product names for product pages, broader terms for category pages, questions for guides',
          'Give each page one main topic, so pages do not compete with each other',
        ] },
        { h: 'Category pages are often your biggest opportunity', p: [
          'Many buyers search for a type of product rather than a single item, such as “women’s abayas” or “office chairs”. A category page that names the category clearly, has a short helpful introduction, shows the right products first and links to related categories can rank for those wider searches.',
          'Keep the introduction useful rather than stuffed with keywords: a few lines on how to choose, what is included and delivery details help both shoppers and search engines.',
        ] },
        { h: 'Technical points that matter for stores', ul: [
          'One address per product, even when it appears in several categories',
          'Variants such as colour and size handled without creating many near-identical pages',
          'Filter and sort pages kept out of the index when they create endless combinations',
          'Out-of-stock products kept live with a clear status and alternatives, unless they are gone for good',
          'A sitemap submitted in Search Console and kept up to date',
          'Product structured data with price, availability and reviews, matching what the page shows',
        ] },
        { h: 'Reviews and fresh content', p: [
          'Genuine customer reviews add useful words, answer questions and build trust. Ask for reviews after delivery, reply to them, and show them on product pages. Fresh, specific content, such as new arrivals, buying guides and seasonal collections, also gives search engines more reasons to visit and rank the store.',
        ] },
        { h: 'Appearing in AI answers as well as search', p: [
          'AI assistants increasingly answer shopping questions by summarising sources. Clear product facts, honest comparisons and guides that answer real questions make a store easier to cite. Write the key facts in plain sentences, keep them consistent across the site, and make sure search engines and AI crawlers are allowed to read the pages.',
        ] },
      ],
      ar: [
        { h: 'البحث عن الكلمات المفتاحية للمتجر ببساطة', ol: [
          'اكتب كيف يصف العملاء كل منتج بالعربية والإنجليزية، ومعها كلمات اللهجة',
          'راجع عمليات البحث التي يقترحها Google أثناء الكتابة، والأسئلة في قسم «أسئلة ذات صلة»',
          'افتح Search Console لترى عمليات البحث التي تجلب ظهوراً لمتجرك بالفعل',
          'جمّع الكلمات حسب النية: أسماء المنتجات لصفحات المنتجات، والكلمات الأعم لصفحات الأقسام، والأسئلة للأدلة',
          'خصّص لكل صفحة موضوعاً رئيسياً واحداً، حتى لا تتنافس الصفحات فيما بينها',
        ] },
        { h: 'صفحات الأقسام فرصتك الأكبر غالباً', p: [
          'كثير من المشترين يبحثون عن نوع منتج لا عن منتج واحد، مثل «عبايات نسائية» أو «كراسي مكتب». وصفحة القسم التي تسمّي القسم بوضوح، ولها مقدمة قصيرة مفيدة، وتعرض المنتجات المناسبة أولاً، وتربط بالأقسام القريبة، قد تتصدر عمليات البحث الأوسع هذه.',
          'واجعل المقدمة مفيدة لا محشوة بالكلمات: أسطر قليلة عن طريقة الاختيار وما يشمله المنتج وتفاصيل التوصيل تفيد المتسوق ومحركات البحث معاً.',
        ] },
        { h: 'نقاط تقنية مهمة للمتاجر', ul: [
          'عنوان واحد لكل منتج، حتى لو ظهر في عدة أقسام',
          'التعامل مع الخيارات مثل اللون والمقاس دون إنشاء صفحات كثيرة متشابهة',
          'إبعاد صفحات الفلاتر والترتيب عن الأرشفة عندما تنتج تركيبات لا نهاية لها',
          'إبقاء المنتجات النافدة منشورة بحالة واضحة وبدائل، ما لم تنتهِ نهائياً',
          'خريطة موقع مُرسلة في Search Console ومحدّثة باستمرار',
          'بيانات منظمة للمنتجات بالسعر والتوفر والتقييمات، مطابقة لما تعرضه الصفحة',
        ] },
        { h: 'التقييمات والمحتوى المتجدد', p: [
          'التقييمات الحقيقية من العملاء تضيف كلمات مفيدة، وتجيب عن الأسئلة، وتبني الثقة. اطلب التقييمات بعد التوصيل، ورد عليها، واعرضها في صفحات المنتجات. والمحتوى المتجدد والمحدد، مثل الوصول الجديد وأدلة الشراء والتشكيلات الموسمية، يمنح محركات البحث أسباباً أكثر لزيارة المتجر وترتيبه.',
        ] },
        { h: 'الظهور في إجابات الذكاء الاصطناعي إلى جانب البحث', p: [
          'تجيب مساعدات الذكاء الاصطناعي عن أسئلة التسوق بشكل متزايد عبر تلخيص المصادر. والحقائق الواضحة عن المنتجات، والمقارنات الصادقة، والأدلة التي تجيب عن أسئلة حقيقية، تجعل المتجر أسهل في الاستشهاد به. اكتب الحقائق الأساسية بجمل بسيطة، واجعلها متسقة في كل الموقع، وتأكد أن محركات البحث وزواحف الذكاء الاصطناعي مسموح لها بقراءة الصفحات.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I write product descriptions in Arabic, English or both?', a: 'Write in the languages your customers search in. For most stores in Saudi Arabia and Egypt that means Arabic first, with English where buyers use English names. Each language version should be written natively, not machine-translated.' },
        { q: 'Do blog articles help a store rank?', a: 'Yes, when they answer real buying questions and link to the right products and categories. Articles written only to add keywords rarely help.' },
        { q: 'Is it worth paying for SEO if I already run ads?', a: 'They work together. Ads bring sales now; SEO builds visits that keep coming without paying per click. Data from ads also shows which searches convert, which guides your SEO priorities.' },
      ],
      ar: [
        { q: 'هل أكتب أوصاف المنتجات بالعربية أم الإنجليزية أم الاثنتين؟', a: 'اكتب باللغات التي يبحث بها عملاؤك. ولأغلب المتاجر في السعودية ومصر يعني ذلك العربية أولاً، مع الإنجليزية حين يستخدم المشترون الأسماء الإنجليزية. ويجب أن تُكتب كل لغة أصلاً، لا بترجمة آلية.' },
        { q: 'هل تساعد مقالات المدونة المتجر في الترتيب؟', a: 'نعم، عندما تجيب عن أسئلة شراء حقيقية وتربط بالمنتجات والأقسام المناسبة. أما المقالات المكتوبة لإضافة الكلمات فقط فنادراً ما تفيد.' },
        { q: 'هل يستحق تحسين الظهور الدفع إذا كنت أعلن بالفعل؟', a: 'الاثنان يعملان معاً. الإعلانات تجلب المبيعات الآن، وتحسين الظهور يبني زيارات مستمرة دون دفع مقابل كل نقرة. وبيانات الإعلانات تُظهر أيضاً أي عمليات البحث تتحول إلى مبيعات، فتوجّه أولويات تحسين الظهور.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 4. WhatsApp Business for sales
  'whatsapp-business-for-sales': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Set up the business profile properly', ul: [
          'The business name exactly as customers know it, and a clear profile photo, usually the logo',
          'A short description, the website, the address if you have a shop, and opening hours',
          'A catalogue with photos, prices and short descriptions for your main products',
          'A greeting message for first-time chats and an away message for after hours',
          'Quick replies for the questions you answer every day',
        ] },
        { h: 'Reply scripts that move a chat toward an order', ol: [
          'Greet by name when you can, and ask one question to understand the need',
          'Share the right catalogue item or a photo, with price and delivery time',
          'Answer the main doubt directly: size, colour, payment or returns',
          'Offer the next step clearly: an order link, a payment method or a confirmation',
          'Confirm the order in writing and tell the customer what happens next',
        ] },
        { h: 'Rules to respect', p: [
          'WhatsApp is personal, so trust matters more than reach. Only message people who agreed to hear from you, make it easy for them to stop, and follow WhatsApp’s business and commerce policies.',
          'On the WhatsApp Business Platform, conversations follow Meta’s rules: within a set time after a customer messages you, you can reply freely; outside that window, businesses use approved message templates. Check Meta’s current documentation before you plan automated campaigns.',
        ] },
        { h: 'Measure WhatsApp as a sales channel', ul: [
          'Number of new chats per day, and where they came from',
          'Average time to first reply, especially in evenings and weekends',
          'Share of chats that become orders',
          'Orders and revenue from WhatsApp, recorded in the store or CRM',
          'Reasons chats end without an order, to fix the offer or the replies',
        ] },
        { h: 'When to move from the app to the Platform', ul: [
          'Several people need to answer the same number',
          'Chat volume is too high to handle without routing or automation',
          'You need chats linked to your CRM or store orders',
          'You want order updates and confirmations sent automatically',
        ] },
      ],
      ar: [
        { h: 'جهّز ملف النشاط التجاري كما يجب', ul: [
          'اسم النشاط كما يعرفه العملاء تماماً، وصورة حساب واضحة، وغالباً الشعار',
          'وصف قصير، والموقع الإلكتروني، والعنوان إن كان لديك محل، ومواعيد العمل',
          'كتالوج بالصور والأسعار والأوصاف القصيرة لمنتجاتك الرئيسية',
          'رسالة ترحيب لأول محادثة، ورسالة غياب خارج أوقات العمل',
          'ردود سريعة للأسئلة التي تجيب عنها كل يوم',
        ] },
        { h: 'نصوص ردود تقود المحادثة إلى طلب', ol: [
          'رحّب بالعميل باسمه إن أمكن، واطرح سؤالاً واحداً لفهم حاجته',
          'شارك المنتج المناسب من الكتالوج أو صورة له، مع السعر ومدة التوصيل',
          'أجب عن الشك الأساسي مباشرة: المقاس، أو اللون، أو الدفع، أو الاسترجاع',
          'اعرض الخطوة التالية بوضوح: رابط الطلب، أو طريقة الدفع، أو التأكيد',
          'أكّد الطلب كتابةً، وأخبر العميل بما سيحدث بعد ذلك',
        ] },
        { h: 'قواعد يجب احترامها', p: [
          'واتساب قناة شخصية، لذلك الثقة فيها أهم من الوصول. لا تراسل إلا من وافق على استقبال رسائلك، واجعل إيقافها سهلاً، والتزم بسياسات واتساب للأعمال والتجارة.',
          'وعلى منصة واتساب للأعمال تخضع المحادثات لقواعد Meta: خلال مدة محددة بعد أن يراسلك العميل يمكنك الرد بحرية، وخارج هذه المدة تستخدم الأنشطة التجارية قوالب رسائل معتمدة. راجع وثائق Meta الحالية قبل التخطيط لحملات مؤتمتة.',
        ] },
        { h: 'قِس واتساب كقناة مبيعات', ul: [
          'عدد المحادثات الجديدة يومياً، ومن أين جاءت',
          'متوسط وقت الرد الأول، خصوصاً في المساء والعطل',
          'نسبة المحادثات التي تتحول إلى طلبات',
          'الطلبات والإيرادات القادمة من واتساب، مسجّلة في المتجر أو نظام العملاء',
          'أسباب انتهاء المحادثات دون طلب، لإصلاح العرض أو الردود',
        ] },
        { h: 'متى تنتقل من التطبيق إلى المنصة؟', ul: [
          'عندما يحتاج عدة أشخاص إلى الرد على الرقم نفسه',
          'عندما يصبح عدد المحادثات أكبر من أن يُدار دون توزيع أو أتمتة',
          'عندما تحتاج ربط المحادثات بنظام العملاء أو طلبات المتجر',
          'عندما تريد إرسال تحديثات الطلبات وتأكيداتها تلقائياً',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I use my personal number for WhatsApp Business?', a: 'You can, but a separate number for the business is easier to manage, share with a team later and move to the Business Platform if you grow.' },
        { q: 'What is the green tick, and do I need it?', a: 'Verification badges are offered by Meta under its own eligibility rules and programmes. They can add trust, but they are not needed to sell well on WhatsApp; fast, clear replies matter far more.' },
        { q: 'Should I add a WhatsApp button to my website?', a: 'Yes, if someone can answer quickly. A WhatsApp button helps buyers who have one question before ordering, but an unanswered chat costs more trust than having no button at all.' },
      ],
      ar: [
        { q: 'هل أستخدم رقمي الشخصي لواتساب للأعمال؟', a: 'يمكنك ذلك، لكن رقماً منفصلاً للنشاط التجاري أسهل في الإدارة، وفي مشاركته مع فريق لاحقاً، وفي نقله إلى منصة الأعمال إذا كبرت.' },
        { q: 'ما العلامة الخضراء، وهل أحتاجها؟', a: 'شارات التوثيق تقدمها Meta وفق شروط وبرامج خاصة بها. قد تضيف ثقة، لكنها ليست ضرورية للبيع الجيد على واتساب؛ فالردود السريعة الواضحة أهم بكثير.' },
        { q: 'هل أضيف زر واتساب إلى موقعي؟', a: 'نعم، إذا كان هناك من يرد بسرعة. فزر واتساب يساعد المشتري الذي لديه سؤال واحد قبل الطلب، لكن المحادثة التي لا يرد عليها أحد تكلّف من الثقة أكثر من عدم وجود الزر أصلاً.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 5. How to set a marketing budget
  'how-to-set-a-marketing-budget': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A worked example: from target to budget', p: [
          'Illustrative numbers only. A store wants 300 orders a month. Each order leaves SAR 90 after product and delivery costs, and customers buy about twice in the first year, so the store decides it can pay up to SAR 70 to win a new order.',
          'Media budget: 300 × SAR 70 = SAR 21,000 a month. Add production for new ads, the agency or team, tools and a test budget of around a tenth, and the store has a full monthly figure it can check against what the business can carry.',
        ] },
        { h: 'Splitting the budget across channels', ul: [
          'Search, to catch people already looking for what you sell',
          'Social and video, to create demand and reach new buyers',
          'Retargeting, to bring back visitors who did not buy yet',
          'Your own channels, such as email and WhatsApp, to bring customers back',
          'A test share for new channels or ideas, judged after a fixed period',
        ] },
        { h: 'Budgets by stage of the business', p: [
          'A new brand usually spends more on reaching new people and on production, because nobody knows it yet and it needs content to test. A growing brand shifts toward the channels that already bring profitable customers. An established brand protects repeat customers and spends on new channels carefully, with clear tests.',
        ] },
        { h: 'A simple budget sheet to keep', ol: [
          'Monthly targets: orders or qualified leads, and revenue',
          'Planned spend by channel, and actual spend',
          'Results by channel from your own systems',
          'Cost per result by channel, compared with what you can afford',
          'Decisions for next month: what grows, what shrinks, what is tested',
        ] },
        { h: 'Signs the budget needs to change', ul: [
          'Cost per result keeps rising for several weeks on a channel',
          'A channel delivers cheaply but its customers rarely buy again',
          'Stock, prices or the season change',
          'A test channel beats your current channels on cost and quality',
        ] },
      ],
      ar: [
        { h: 'مثال عملي: من الهدف إلى الميزانية', p: [
          'الأرقام هنا للتوضيح فقط. متجر يريد 300 طلب شهرياً. يتبقى من كل طلب 90 ريالاً بعد تكلفة المنتج والتوصيل، ويشتري العملاء نحو مرتين في السنة الأولى، فيقرر المتجر أنه يستطيع دفع حتى 70 ريالاً للحصول على طلب جديد.',
          'الميزانية الإعلانية: 300 × 70 ريالاً = 21,000 ريال شهرياً. أضف الإنتاج للإعلانات الجديدة، والوكالة أو الفريق، والأدوات، وميزانية اختبار تقارب العُشر، فيصبح لدى المتجر رقم شهري كامل يقارنه بما يستطيع النشاط تحمّله.',
        ] },
        { h: 'توزيع الميزانية على القنوات', ul: [
          'البحث، للوصول إلى من يبحث بالفعل عما تبيعه',
          'منصات التواصل والفيديو، لصنع الطلب والوصول إلى مشترين جدد',
          'إعادة الاستهداف، لإعادة الزوار الذين لم يشتروا بعد',
          'قنواتك الخاصة، مثل البريد وواتساب، لإعادة العملاء',
          'حصة اختبار لقنوات أو أفكار جديدة، يُحكم عليها بعد مدة محددة',
        ] },
        { h: 'الميزانية حسب مرحلة النشاط', p: [
          'العلامة الجديدة تنفق عادةً أكثر على الوصول إلى أشخاص جدد وعلى الإنتاج، لأن أحداً لا يعرفها بعد، وتحتاج محتوى تختبره. والعلامة النامية تتجه إلى القنوات التي تجلب عملاء مربحين بالفعل. أما العلامة الراسخة فتحمي عملاءها المتكررين، وتنفق على القنوات الجديدة بحذر وباختبارات واضحة.',
        ] },
        { h: 'جدول ميزانية بسيط تحتفظ به', ol: [
          'الأهداف الشهرية: الطلبات أو العملاء المحتملون المؤهلون، والإيرادات',
          'الإنفاق المخطط لكل قناة، والإنفاق الفعلي',
          'النتائج لكل قناة من أنظمتك أنت',
          'تكلفة النتيجة لكل قناة، مقارنة بما تستطيع تحمّله',
          'قرارات الشهر القادم: ما ينمو، وما يقل، وما يُختبر',
        ] },
        { h: 'علامات تدل على أن الميزانية تحتاج إلى تغيير', ul: [
          'ارتفاع تكلفة النتيجة باستمرار لعدة أسابيع في قناة ما',
          'قناة تجلب نتائج رخيصة لكن عملاءها نادراً ما يشترون مجدداً',
          'تغيّر المخزون أو الأسعار أو الموسم',
          'قناة اختبار تتفوق على قنواتك الحالية في التكلفة والجودة',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should the budget be monthly or yearly?', a: 'Plan the year to cover seasons and big launches, then manage it month by month. Monthly reviews let you move money toward what works without waiting for the year to end.' },
        { q: 'How much of the budget should go to testing?', a: 'A small, fixed share, often around a tenth, is enough to try new channels or ideas without risking the core results. Judge each test against a clear goal after an agreed period.' },
        { q: 'What if I cannot afford the budget the calculation gives?', a: 'Narrow the plan instead of spreading a small budget everywhere: fewer products, one market or one channel, and a target you can reach. A focused plan that works is easier to grow than a thin one that never shows results.' },
      ],
      ar: [
        { q: 'هل تكون الميزانية شهرية أم سنوية؟', a: 'خطّط للسنة لتغطي المواسم والإطلاقات الكبيرة، ثم أدرها شهراً بشهر. فالمراجعة الشهرية تتيح نقل المال نحو ما ينجح دون انتظار نهاية السنة.' },
        { q: 'كم نسبة الميزانية المخصصة للاختبار؟', a: 'حصة صغيرة ثابتة، غالباً نحو العُشر، تكفي لتجربة قنوات أو أفكار جديدة دون المخاطرة بالنتائج الأساسية. واحكم على كل اختبار مقارنة بهدف واضح بعد مدة متفق عليها.' },
        { q: 'ماذا لو لم أستطع تحمّل الميزانية التي يعطيها الحساب؟', a: 'ضيّق الخطة بدل توزيع ميزانية صغيرة على كل شيء: منتجات أقل، أو سوق واحد، أو قناة واحدة، وهدف تستطيع بلوغه. فالخطة المركزة التي تنجح أسهل في التوسع من خطة ضعيفة لا تُظهر نتائج أبداً.' },
      ],
    },
  },
};
