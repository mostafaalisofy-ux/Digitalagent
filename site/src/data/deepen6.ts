// Deepened articles, batch 6 (SEO + GEO, 2026-12-24, D-068): ten held articles (seasonal and sector searches), deepened and opened.
// Same rules as deepen.ts: approved facts only, no market statistics or prices without a cited source, no guarantees,
// illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN6: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  'clinic-marketing': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'The patient’s questions', ul: [
          'Is this doctor experienced with my problem?',
          'What happens at the visit, and how long does it take?',
          'What is the price or the range, and are there instalments?',
          'Where is the clinic and when is it open?',
          'Can I book or ask on WhatsApp without calling?',
        ] },
        { h: 'Answer fast, then follow up', p: ['Many enquiries are lost in the reply, not in the ad. Agree who answers, how quickly and with what script, record whether each enquiry became a booking and attendance, and review the reasons people did not book.'] },
      ],
      ar: [
        { h: 'أسئلة المريض', ul: [
          'هل هذا الطبيب متمرّس في مشكلتي؟',
          'ماذا يحدث في الزيارة، وكم تستغرق؟',
          'ما السعر أو نطاقه، وهل يوجد تقسيط؟',
          'أين العيادة ومتى تعمل؟',
          'هل أقدر أحجز أو أسأل على واتساب دون اتصال؟',
        ] },
        { h: 'أجب بسرعة ثم تابع', p: ['كثير من الاستفسارات تضيع في الرد لا في الإعلان. حددوا من يرد وخلال كم وبأي نص، وسجّلوا هل تحول كل استفسار إلى حجز وحضور، وراجعوا أسباب عدم الحجز.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do reviews matter for clinics?', a: 'Yes. Patients compare them before booking. Ask satisfied patients for honest reviews, respond politely to criticism and never publish details about a patient.' },
      ],
      ar: [
        { q: 'هل التقييمات مهمة للعيادات؟', a: 'نعم. المرضى يقارنونها قبل الحجز. اطلب من المرضى الراضين تقييماً صادقاً، ورد على النقد بأدب، ولا تنشر أي تفاصيل تخص مريضاً.' },
      ],
    },
  },

  'founding-day-marketing-plan': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Offers and ideas that fit', ul: [
          'A limited edition or packaging inspired by heritage, if it suits the product',
          'A story post about how your brand serves its community',
          'Content that shows real places, crafts or people, with permission',
          'A simple gesture to existing customers, rather than only a discount',
        ] },
        { h: 'Prepare the campaign, not only the post', ul: [
          'Confirm stock and delivery dates before announcing an offer',
          'Update the store banner, landing page and WhatsApp replies together',
          'Have creative approved early, because ad review can take time',
          'Set a budget and a stop date, and compare results with a normal week',
        ] },
      ],
      ar: [
        { h: 'عروض وأفكار تناسب المناسبة', ul: [
          'إصدار محدود أو تغليف مستلهم من التراث إن كان يناسب المنتج',
          'منشور قصصي عن كيف تخدم علامتك مجتمعها',
          'محتوى يظهر أماكن أو حرفاً أو أشخاصاً حقيقيين بإذنهم',
          'لفتة بسيطة لعملائك الحاليين، لا خصم فقط',
        ] },
        { h: 'جهّز الحملة كلها لا المنشور وحده', ul: [
          'تأكد من المخزون ومواعيد التوصيل قبل إعلان العرض',
          'حدّث بنر المتجر وصفحة الهبوط وردود واتساب معاً',
          'اعتمد التصاميم مبكراً، فمراجعة الإعلانات قد تستغرق وقتاً',
          'حدد ميزانية وتاريخ إيقاف، وقارن النتائج بأسبوع عادي',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'When should preparation start?', a: 'Several weeks before 22 February, so there is time for ideas, production, approvals and ad review.' },
      ],
      ar: [
        { q: 'متى يبدأ التجهيز؟', a: 'قبل 22 فبراير بعدة أسابيع، ليتسع الوقت للأفكار والإنتاج والاعتماد ومراجعة الإعلانات.' },
      ],
    },
  },

  'eid-marketing-plan': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Think like the gift buyer', ul: [
          'Show what arrives, how it is wrapped and when it will reach the door',
          'Offer gift bundles at a few price points',
          'State the last order date for delivery before Eid, clearly and early',
          'Allow a gift message and, if possible, a different delivery address',
        ] },
        { h: 'After Eid', p: ['Plan the week after too: exchanges, thank-you messages and a follow-up offer for new customers who bought a gift and may want to return for themselves. The season is a chance to win a customer, not only one order.'] },
      ],
      ar: [
        { h: 'فكّر كمن يشتري هدية', ul: [
          'أظهر ما سيصل وكيف يُغلَّف ومتى يصل إلى الباب',
          'قدّم باقات هدايا بعدة فئات سعرية',
          'أعلن آخر موعد طلب يصل قبل العيد، بوضوح ومبكراً',
          'أتح رسالة إهداء، وعنوان توصيل مختلفاً إن أمكن',
        ] },
        { h: 'ما بعد العيد', p: ['خطّط للأسبوع التالي أيضاً: الاستبدال، ورسائل الشكر، وعرض متابعة للعملاء الجدد الذين اشتروا هدية وقد يعودون لأنفسهم. الموسم فرصة لكسب عميل، لا طلب واحد.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is Eid marketing only for retail?', a: 'No. Restaurants, salons, clinics, travel and services all have Eid demand; the offer and timing differ, but the preparation is the same.' },
      ],
      ar: [
        { q: 'هل تسويق العيد للمتاجر فقط؟', a: 'لا. المطاعم والصالونات والعيادات والسفر والخدمات كلها عليها طلب في العيد؛ يختلف العرض والتوقيت، لكن التجهيز واحد.' },
      ],
    },
  },

  'how-to-write-ad-copy': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Five openings to test', p: ['Illustrative lines for a store that sells desk chairs.'], ul: [
          'The problem: “Back pain by four o’clock?”',
          'The outcome: “A chair you can sit in all day.”',
          'The question: “How old is your office chair?”',
          'The proof: “See why people switch, in thirty seconds.”',
          'The offer: “Delivery and assembly included this week.”',
        ] },
        { h: 'Read it the way the buyer does', p: ['Read the first line on a phone, with the sound off, between two other posts. If it does not say who it is for and why to stop, rewrite that line before anything else. Then check that the landing page repeats the same promise.'] },
      ],
      ar: [
        { h: 'خمس بدايات للاختبار', p: ['أمثلة توضيحية لمتجر يبيع كراسي مكتب.'], ul: [
          'المشكلة: «ظهرك يتعبك قبل العصر؟»',
          'النتيجة: «كرسي تجلس عليه طول اليوم»',
          'السؤال: «كم عمر كرسي مكتبك؟»',
          'الدليل: «شاهد لماذا يغيّر الناس كرسيهم، في 30 ثانية»',
          'العرض: «التوصيل والتركيب علينا هذا الأسبوع»',
        ] },
        { h: 'اقرأه كما يقرأه المشتري', p: ['اقرأ السطر الأول على الهاتف، بلا صوت، بين منشورين آخرين. إن لم يقل لمن هو ولماذا يتوقف عنده، أعد كتابته قبل أي شيء. ثم تأكد أن صفحة الهبوط تكرر الوعد نفسه.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I translate copy from English into Arabic?', a: 'It is better to write it natively. A line that works in English often loses its rhythm or sounds stiff when translated, especially in dialect.' },
      ],
      ar: [
        { q: 'هل أترجم النص من الإنجليزية إلى العربية؟', a: 'الأفضل كتابته عربياً من البداية. السطر الذي ينجح بالإنجليزية كثيراً ما يفقد إيقاعه أو يبدو متكلفاً عند الترجمة، خصوصاً باللهجة.' },
      ],
    },
  },

  'what-is-ugc-content': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Where to find UGC', ul: [
          'Customers who already post about you: ask before using their content',
          'Creators briefed and paid to make it, clearly disclosed where required',
          'Your own team, filming how the product is used, presented as your own content',
        ] },
        { h: 'Test UGC like any other creative', p: ['Run two or three different openings with the same offer and compare watch time, click rate and cost per result. Keep the winners and brief the next round around what worked. UGC that looks authentic but says nothing useful still performs poorly.'] },
      ],
      ar: [
        { h: 'من أين تأتي بمحتوى المستخدمين؟', ul: [
          'عملاء ينشرون عنك بالفعل: استأذنهم قبل استخدام محتواهم',
          'صنّاع محتوى تكلّفهم وتدفع لهم، مع الإفصاح حيث يلزم',
          'فريقك وهو يصوّر استخدام المنتج، ويُقدَّم على أنه محتواك',
        ] },
        { h: 'اختبره كأي تصميم إعلاني', p: ['جرّب بدايتين أو ثلاثاً مختلفة للعرض نفسه وقارن وقت المشاهدة ومعدل النقر وتكلفة النتيجة. احتفظ بالفائزة واكتب موجز الجولة التالية حول ما نجح. المحتوى الذي يبدو طبيعياً ولا يقول شيئاً مفيداً يضعف أداؤه أيضاً.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I use a customer’s video without permission?', a: 'No. Ask for written permission, say where it will appear and for how long, and respect a refusal.' },
      ],
      ar: [
        { q: 'هل أستخدم فيديو عميل دون إذنه؟', a: 'لا. اطلب موافقة مكتوبة، واذكر أين سيظهر وكم من الوقت، واحترم الرفض.' },
      ],
    },
  },

  'furniture-marketing': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Remove the doubts before the order', ul: [
          'Dimensions, materials and colour options shown clearly, with a note that screens shift colour',
          'A photo next to something people know for scale',
          'Delivery areas, assembly and the lead time stated early',
          'The returns and warranty terms in plain language',
        ] },
        { h: 'Seasons and big decisions', p: ['Furniture is often bought around moving, weddings and the big shopping seasons, and the decision can take days. Retargeting, saved carts and a WhatsApp route for measurements help a buyer finish.'] },
      ],
      ar: [
        { h: 'أزل التردد قبل الطلب', ul: [
          'الأبعاد والخامات وألوان الاختيار بوضوح، مع التنبيه أن الشاشات تغيّر درجة اللون',
          'صورة بجانب شيء مألوف لتقدير الحجم',
          'مناطق التوصيل والتركيب ومدة التنفيذ من البداية',
          'شروط الاسترجاع والضمان بلغة بسيطة',
        ] },
        { h: 'المواسم والقرارات الكبيرة', p: ['يُشترى الأثاث غالباً عند الانتقال والزفاف وفي مواسم التسوق الكبرى، وقد يستغرق القرار أياماً. إعادة الاستهداف والسلة المحفوظة وقناة واتساب للمقاسات تساعد المشتري على إتمام الشراء.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are discounts necessary to sell furniture online?', a: 'Not always. Clear value, trust, delivery and a well-chosen product offer can carry a season; test offers against margin before cutting price.' },
      ],
      ar: [
        { q: 'هل الخصومات ضرورية لبيع الأثاث أونلاين؟', a: 'ليس دائماً. القيمة الواضحة والثقة والتوصيل وعرض المنتج المناسب قد تحمل الموسم؛ اختبر العروض أمام الهامش قبل خفض السعر.' },
      ],
    },
  },

  'fashion-brand-marketing': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A content mix that sells clothes', ul: [
          'Fit videos on different body types, with the model’s size stated',
          'Close-ups of fabric and stitching in natural light',
          'Styling ideas: one item, three outfits',
          'Real customer photos, shared with permission',
          'Behind the scenes of a new drop',
        ] },
        { h: 'Keep the numbers honest', p: ['Track orders, returns and exchanges together. A campaign that sells a lot and gets many returns may cost more than it earns; check the margin after returns before scaling it.'] },
      ],
      ar: [
        { h: 'مزيج محتوى يبيع الملابس', ul: [
          'فيديو قياس على أجسام مختلفة، مع ذكر مقاس العارضة',
          'لقطات قريبة للقماش والخياطة بإضاءة طبيعية',
          'أفكار تنسيق: قطعة واحدة بثلاث إطلالات',
          'صور عملاء حقيقيين بإذنهم',
          'كواليس إطلاق مجموعة جديدة',
        ] },
        { h: 'اقرأ الأرقام بصدق', p: ['تابع الطلبات والمرتجعات والاستبدال معاً. حملة تبيع كثيراً وترجع منها طلبات كثيرة قد تكلّف أكثر مما تكسب؛ راجع الهامش بعد المرتجعات قبل توسيعها.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should a new clothing brand use influencers or ads first?', a: 'Usually start with a small, measured test of both: creators give content and reach, ads let you control the offer and measure sales.' },
      ],
      ar: [
        { q: 'هل تبدأ علامة ملابس جديدة بالمؤثرين أم الإعلانات؟', a: 'غالباً ابدأ باختبار صغير ومقاس للاثنين: صنّاع المحتوى يمنحونك مادة ووصولاً، والإعلانات تمنحك التحكم في العرض وقياس المبيعات.' },
      ],
    },
  },

  'marketing-report-template': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A one-page layout you can copy', ol: [
          'The answer first: did we reach the target this month, yes or no, and why',
          'Three numbers: the result (orders or leads), its cost and the spend',
          'A short table by channel with the same three numbers',
          'What we tried and what happened',
          'Decisions for next month, each with an owner and a date',
        ] },
        { h: 'Compare fairly', p: ['Compare a month with the same length of time and note anything unusual, such as a holiday, a stock-out or a price change. A change without its context looks like performance when it may only be the calendar.'] },
      ],
      ar: [
        { h: 'تخطيط من صفحة واحدة تنسخه', ol: [
          'الإجابة أولاً: هل بلغنا الهدف هذا الشهر، نعم أم لا، ولماذا',
          'ثلاثة أرقام: النتيجة (طلبات أو عملاء)، وتكلفتها، والإنفاق',
          'جدول قصير حسب القناة بالأرقام الثلاثة نفسها',
          'ما جرّبناه وما حدث',
          'قرارات الشهر القادم، لكل منها مسؤول وموعد',
        ] },
        { h: 'قارن بعدل', p: ['قارن شهراً بمدة مماثلة، وسجّل ما هو غير معتاد كإجازة أو نفاد مخزون أو تغيير سعر. التغير بلا سياقه يبدو أداءً وقد يكون مجرد تقويم.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should the report include vanity metrics?', a: 'Keep reach or followers only if they explain a result or a decision. Otherwise they belong in an appendix, not on the first page.' },
      ],
      ar: [
        { q: 'هل يتضمن التقرير مؤشرات الزينة؟', a: 'أبقِ الوصول أو المتابعين فقط إن كانت تفسر نتيجة أو قراراً. وإلا فمكانها ملحق لا الصفحة الأولى.' },
      ],
    },
  },

  'youtube-ads-for-beginners': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Plan the first five seconds', ul: [
          'Show the problem or the product immediately, without a long logo intro',
          'Say who it is for in the first line',
          'Make it understandable with the sound off, using captions',
          'End with one clear action',
        ] },
        { h: 'Start small and learn', p: ['Run two or three different openings, compare view-through and clicks, and keep the best one. Link YouTube with your analytics so you can see what viewers do after watching, not only whether they watched.'] },
      ],
      ar: [
        { h: 'خطّط للثواني الخمس الأولى', ul: [
          'أظهر المشكلة أو المنتج فوراً، دون مقدمة شعار طويلة',
          'قل لمن هو في أول سطر',
          'اجعله مفهوماً بلا صوت، مع ترجمة مكتوبة',
          'اختم بإجراء واحد واضح',
        ] },
        { h: 'ابدأ صغيراً وتعلّم', p: ['شغّل بدايتين أو ثلاثاً مختلفة، وقارن إكمال المشاهدة والنقرات، واحتفظ بالأفضل. اربط يوتيوب بأداة التحليل لترى ما يفعله المشاهد بعد المشاهدة، لا إن شاهد فقط.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do I need a channel to run YouTube ads?', a: 'The video ad must be hosted on a YouTube channel, so set one up in your business name and keep access with you.' },
      ],
      ar: [
        { q: 'هل أحتاج قناة لأعلن على يوتيوب؟', a: 'الفيديو الإعلاني يجب أن يكون على قناة يوتيوب، فأنشئ قناة باسم نشاطك واحتفظ بصلاحياتها.' },
      ],
    },
  },

  'brand-identity-design': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Questions to answer before design starts', ul: [
          'Who is the buyer, and what do they compare you with?',
          'What should people feel and remember after seeing the brand?',
          'Where will it appear: store, packaging, social, signage, uniforms?',
          'Which names, colours or symbols must stay or must be avoided?',
          'Who approves, and how many rounds?',
        ] },
        { h: 'Test it in real places', p: ['Before approving, put the identity on a phone screen, a small app icon, a package, a printed invoice and a sign seen from a distance. A logo that only looks good on a large white slide will fail in daily use.'] },
      ],
      ar: [
        { h: 'أسئلة تجيب عنها قبل التصميم', ul: [
          'من المشتري، وبمن يقارنك؟',
          'ما الذي يجب أن يشعر به الناس ويتذكروه بعد رؤية العلامة؟',
          'أين ستظهر: المتجر والتغليف والتواصل واللافتات والزي؟',
          'أي أسماء أو ألوان أو رموز يجب أن تبقى أو تُتجنب؟',
          'من يعتمد، وكم جولة مراجعة؟',
        ] },
        { h: 'اختبرها في أماكنها الحقيقية', p: ['قبل الاعتماد ضع الهوية على شاشة هاتف، وأيقونة تطبيق صغيرة، وعلبة، وفاتورة مطبوعة، ولافتة تُرى من بعيد. الشعار الذي يبدو جميلاً على شريحة بيضاء كبيرة فقط سيفشل في الاستخدام اليومي.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I register the name and logo?', a: 'Check availability before investing in design, and register the trademark in your markets. Our guide to trademark registration explains where to start.' },
      ],
      ar: [
        { q: 'هل أسجل الاسم والشعار؟', a: 'تحقق من توفرهما قبل الاستثمار في التصميم، وسجّل العلامة التجارية في أسواقك. دليلنا عن تسجيل العلامة التجارية يشرح من أين تبدأ.' },
      ],
    },
  },
};
