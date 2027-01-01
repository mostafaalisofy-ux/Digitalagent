// Deepened articles, batch 3 (SEO + GEO, D-061): five held articles, deepened and opened to search.
// Same rules as deepen.ts: approved facts only, no market statistics or prices without a cited source, no guarantees,
// illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN3: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  // ─────────────────────────────────────────────────────────────── 1. Social media management: what to expect
  'social-media-management-what-to-expect': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'What the first month should look like', ol: [
          'An audit of your accounts, competitors and what your customers ask in comments and messages',
          'A short strategy: who the content is for, the three or four themes it covers, and the result it serves',
          'Brand rules for content: tone, dialect, colours, fonts and words to avoid',
          'A first monthly calendar, approved before anything is published',
          'Agreed reply times and who answers messages, including weekends and holidays',
        ] },
        { h: 'Content pillars: why every post should serve a purpose', p: [
          'Most accounts that struggle post whatever is ready. A better approach is three or four pillars, each linked to a goal: content that sells, content that answers questions, content that builds trust, and content that shows the people behind the brand.',
          'Each pillar gets its own formats, such as Reels for demonstrations, carousels for comparisons and stories for daily offers. That keeps the calendar varied without becoming random.',
        ] },
        { h: 'Which platforms to manage, and how differently', ul: [
          'Instagram: Reels for reach, carousels for saving and sharing, stories for daily offers and questions',
          'TikTok: native, fast video that feels made for the app, often with people on camera',
          'Snapchat: daily, personal stories and vertical video, strong with younger audiences in Saudi Arabia',
          'X: timely posts around news, sports and occasions, plus customer service',
          'LinkedIn: company news, hiring, expertise and B2B leads',
        ] },
        { h: 'Community management is part of the job, not an extra', p: [
          'Comments and messages are often where sales start. Agree response times, a tone guide, ready answers for common questions, and a clear path for complaints, so nothing sensitive is answered without the right person. Track how many messages turn into orders or bookings, not only how fast they were answered.',
        ] },
        { h: 'How to judge results after three months', ul: [
          'Reach among people who do not follow you yet',
          'Saves, shares and profile visits, which show content people value',
          'Website taps, messages and calls from social',
          'Orders, bookings or leads that came from social, checked against your own systems',
          'Follower growth, as a side effect rather than the goal',
        ] },
      ],
      ar: [
        { h: 'كيف يجب أن يبدو الشهر الأول؟', ol: [
          'مراجعة لحساباتك ومنافسيك وما يسأل عنه عملاؤك في التعليقات والرسائل',
          'استراتيجية مختصرة: لمن المحتوى، والمحاور الثلاثة أو الأربعة التي يغطيها، والنتيجة التي يخدمها',
          'قواعد للمحتوى: النبرة، واللهجة، والألوان، والخطوط، والكلمات التي تُتجنب',
          'أول تقويم شهري، يُعتمد قبل نشر أي شيء',
          'مدد رد متفق عليها، ومن يرد على الرسائل، ومنها أيام العطل والإجازات',
        ] },
        { h: 'محاور المحتوى: لماذا يجب أن يخدم كل منشور هدفاً؟', p: [
          'أغلب الحسابات المتعثرة تنشر ما هو جاهز. والأفضل ثلاثة أو أربعة محاور، كل منها مرتبط بهدف: محتوى يبيع، ومحتوى يجيب عن الأسئلة، ومحتوى يبني الثقة، ومحتوى يُظهر الأشخاص خلف العلامة.',
          'ولكل محور صيغه الخاصة، مثل الريلز للعروض العملية، والكاروسيل للمقارنات، والستوري للعروض اليومية. هكذا يبقى التقويم متنوعاً دون أن يصبح عشوائياً.',
        ] },
        { h: 'أي المنصات تُدار، وكيف يختلف كل منها؟', ul: [
          'إنستغرام: الريلز للوصول، والكاروسيل للحفظ والمشاركة، والستوري للعروض اليومية والأسئلة',
          'تيك توك: فيديو سريع يبدو مصنوعاً للتطبيق، وغالباً مع أشخاص أمام الكاميرا',
          'سناب شات: قصص يومية شخصية وفيديو عمودي، قوي مع الجمهور الأصغر سناً في السعودية',
          'إكس: منشورات في وقتها حول الأخبار والرياضة والمناسبات، مع خدمة العملاء',
          'لينكدإن: أخبار الشركة، والتوظيف، والخبرة، والعملاء المحتملون بين الشركات',
        ] },
        { h: 'إدارة المجتمع جزء من العمل لا إضافة عليه', p: [
          'التعليقات والرسائل هي غالباً المكان الذي تبدأ فيه المبيعات. اتفقوا على مدد الرد، ودليل للنبرة، وإجابات جاهزة للأسئلة الشائعة، ومسار واضح للشكاوى، حتى لا يُرد على أي أمر حساس دون الشخص المناسب. وتابِع عدد الرسائل التي تتحول إلى طلبات أو حجوزات، لا سرعة الرد فقط.',
        ] },
        { h: 'كيف تحكم على النتائج بعد ثلاثة أشهر؟', ul: [
          'الوصول إلى أشخاص لا يتابعونك بعد',
          'الحفظ والمشاركة وزيارات الحساب، وهي تُظهر المحتوى الذي يقدّره الناس',
          'النقر على الموقع والرسائل والاتصالات القادمة من منصات التواصل',
          'الطلبات أو الحجوزات أو العملاء المحتملون القادمون من منصات التواصل، مطابقةً مع أنظمتك',
          'نمو المتابعين، كنتيجة جانبية لا كهدف',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should the agency also run paid promotion?', a: 'Ideally the same team plans both, so the posts that work organically are the ones promoted, and paid reach is measured against the same goal. If ads are run elsewhere, agree how the two teams share results.' },
        { q: 'Who approves content, and how fast?', a: 'One person on your side should approve the monthly calendar in advance and urgent posts within an agreed time. Slow or scattered approvals are a common reason good content goes out late.' },
        { q: 'How long before social media management shows results?', a: 'Expect the first month to set the foundations and the first clear signals, such as better reach and more messages, within two to three months of consistent work. Sales impact depends on the offer, the ads and how fast messages are answered.' },
      ],
      ar: [
        { q: 'هل تدير الوكالة الترويج المدفوع أيضاً؟', a: 'الأفضل أن يخطط الفريق نفسه للاثنين، فيُروَّج للمنشورات التي تنجح عضوياً، ويُقاس الوصول المدفوع على الهدف نفسه. وإذا كانت الإعلانات تُدار في مكان آخر، فاتفقوا على طريقة تبادل النتائج بين الفريقين.' },
        { q: 'من يعتمد المحتوى، وبأي سرعة؟', a: 'شخص واحد من جهتك يعتمد التقويم الشهري مسبقاً، والمنشورات العاجلة خلال مدة متفق عليها. فالاعتمادات البطيئة أو المتفرقة سبب شائع لتأخر نشر المحتوى الجيد.' },
        { q: 'متى تظهر نتائج إدارة منصات التواصل؟', a: 'توقّع أن يضع الشهر الأول الأساس، وأن تظهر أول المؤشرات الواضحة، مثل وصول أفضل ورسائل أكثر، خلال شهرين إلى ثلاثة من العمل المنتظم. أما أثر المبيعات فيعتمد على العرض والإعلانات وسرعة الرد على الرسائل.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 2. Grow Instagram followers
  'grow-instagram-followers': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Fix the profile first: it decides whether people follow', ul: [
          'A profile photo people recognise at a small size, usually the logo',
          'A name field that includes what you do, so people can find you in search',
          'A bio that says what you sell, where you deliver and how to order',
          'One clear link, such as your store, a WhatsApp chat or a menu',
          'Highlights that answer the first questions: prices, delivery, reviews, how to order',
        ] },
        { h: 'Reels that reach people who do not follow you', ul: [
          'Open with the most interesting second: the result, the problem or the question',
          'Keep text on screen short and readable, away from the edges the app covers',
          'Answer one question per Reel, in the language and dialect your buyers use',
          'Use original audio or your own voice when the content is about explaining',
          'End with one clear next step: follow, save, or send a message',
        ] },
        { h: 'Collaborations that bring the right followers', p: [
          'A collaboration with a creator or a brand whose audience matches yours puts you in front of people already likely to care. Instagram’s collaborative posts let the post appear on both accounts, so it reaches both audiences.',
          'Choose partners by audience fit and the quality of their comments, not only follower count, and agree one clear message per collaboration.',
        ] },
        { h: 'A weekly routine that compounds', ol: [
          'Post Reels on a steady rhythm you can keep for months',
          'Share stories daily: offers, behind the scenes, questions and polls',
          'Reply to comments and messages the same day',
          'Engage with your customers’ and partners’ posts, as the brand',
          'Review what reached non-followers last week and make more of it',
        ] },
        { h: 'When to use paid promotion', p: [
          'Paid promotion is most useful after a post has already proved itself organically. Promote it to an audience like your customers and measure profile visits, follows, messages and website taps, rather than likes. Promoting weak posts only makes them reach more people who ignore them.',
        ] },
      ],
      ar: [
        { h: 'أصلح الحساب أولاً: فهو ما يحدد هل يتابعك الناس', ul: [
          'صورة حساب يعرفها الناس حتى بحجم صغير، وغالباً الشعار',
          'حقل اسم يتضمن ما تقدمه، ليجدك الناس في البحث',
          'نبذة تقول ماذا تبيع، وإلى أين توصّل، وكيف يطلب العميل',
          'رابط واحد واضح، مثل المتجر أو محادثة واتساب أو المنيو',
          'هايلايتس تجيب عن أول الأسئلة: الأسعار، والتوصيل، والتقييمات، وطريقة الطلب',
        ] },
        { h: 'ريلز تصل إلى من لا يتابعك', ul: [
          'ابدأ بأكثر ثانية لفتاً للنظر: النتيجة، أو المشكلة، أو السؤال',
          'اجعل النص على الشاشة قصيراً ومقروءاً، بعيداً عن الحواف التي يغطيها التطبيق',
          'أجب عن سؤال واحد في كل ريل، باللغة واللهجة التي يستخدمها مشتروك',
          'استخدم صوتاً أصلياً أو صوتك أنت عندما يكون المحتوى شرحاً',
          'اختم بخطوة تالية واحدة واضحة: تابِع، أو احفظ، أو أرسل رسالة',
        ] },
        { h: 'تعاونات تجلب المتابعين المناسبين', p: [
          'التعاون مع صانع محتوى أو علامة يشبه جمهورها جمهورك يضعك أمام أشخاص مهتمين أصلاً. وخاصية المنشورات المشتركة في إنستغرام تُظهر المنشور على الحسابين معاً، فيصل إلى الجمهورين.',
          'اختر شركاءك بحسب تطابق الجمهور وجودة التعليقات على محتواهم، لا عدد المتابعين فقط، واتفقوا على رسالة واحدة واضحة لكل تعاون.',
        ] },
        { h: 'روتين أسبوعي تتراكم نتائجه', ol: [
          'انشر ريلز بإيقاع ثابت تستطيع الاستمرار عليه شهوراً',
          'شارك ستوري يومياً: عروض، وكواليس، وأسئلة، واستطلاعات',
          'رد على التعليقات والرسائل في اليوم نفسه',
          'تفاعل مع منشورات عملائك وشركائك باسم العلامة',
          'راجع ما وصل إلى غير المتابعين الأسبوع الماضي، واصنع المزيد منه',
        ] },
        { h: 'متى تستخدم الترويج المدفوع؟', p: [
          'الترويج المدفوع أنفع بعد أن يثبت المنشور نجاحه عضوياً. روّج له لجمهور يشبه عملاءك، وقِس زيارات الحساب والمتابعات والرسائل والنقر على الموقع، لا الإعجابات. أما ترويج المنشورات الضعيفة فيوصلها فقط إلى مزيد من الأشخاص الذين يتجاهلونها.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do hashtags still help on Instagram?', a: 'They help Instagram understand the topic of a post, but they are not a growth engine on their own. A few relevant hashtags are enough; the content itself, especially Reels, does most of the work.' },
        { q: 'Is it better to post every day?', a: 'Only if you can keep the quality. A steady rhythm of good Reels each week usually beats daily posts that feel rushed. Stories can be daily because they are lighter to make.' },
        { q: 'Should I switch to a professional account?', a: 'Yes, a business or creator account gives you insights, contact buttons and access to ads and shopping features, which you need to measure and grow properly.' },
      ],
      ar: [
        { q: 'هل ما زالت الهاشتاقات تفيد على إنستغرام؟', a: 'تساعد إنستغرام على فهم موضوع المنشور، لكنها ليست محرك نمو وحدها. عدد قليل من الهاشتاقات المناسبة يكفي، والمحتوى نفسه، وخاصة الريلز، يقوم بأغلب العمل.' },
        { q: 'هل الأفضل أن أنشر كل يوم؟', a: 'فقط إذا استطعت الحفاظ على الجودة. فالإيقاع الثابت من ريلز جيدة كل أسبوع يتفوّق غالباً على منشورات يومية مستعجلة. أما الستوري فيمكن أن تكون يومية لأنها أخف في الإنتاج.' },
        { q: 'هل أحوّل الحساب إلى حساب احترافي؟', a: 'نعم، حساب الأعمال أو صانع المحتوى يمنحك الإحصاءات وأزرار التواصل وإمكانية الإعلانات والتسوق، وتحتاجها كلها للقياس والنمو بشكل صحيح.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 3. Content ideas for Reels and TikTok
  'content-ideas-for-reels-and-tiktok': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'The first second decides everything', ul: [
          'Start with the result, then show how you got there',
          'Ask the question your customer is already asking',
          'Show movement or a surprise in the first frame, not a logo',
          'Put a short line of text on screen for people watching without sound',
          'Cut anything before the interesting part; most people decide fast whether to keep watching',
        ] },
        { h: 'Batch filming: a month of content in one session', ol: [
          'Choose eight to twelve ideas that serve this month’s goal',
          'Write a one-line hook and the three shots each idea needs',
          'Group ideas by location, outfit and props, so you film them back to back',
          'Film extra close-ups and reactions you can reuse in edits',
          'Edit in batches and schedule, leaving room for one or two timely videos',
        ] },
        { h: 'Turn customer questions into a content bank', p: [
          'The best ideas are already in your messages and comments. Keep a running list of every question customers ask about price, sizing, delivery, quality and use. Each question is a Reel; the most frequent ones deserve a series with the same opening, so viewers recognise it.',
        ] },
        { h: 'How to tell which ideas work', ul: [
          'Watch time and completion: did people stay to the end?',
          'Shares and saves: did they find it useful enough to keep or send?',
          'Profile visits, follows and messages after the video',
          'Website taps or orders on the days the video was posted',
          'Repeat the formats that win, and retire those that do not after a fair test',
        ] },
        { h: 'Arabic content that feels native', ul: [
          'Choose the dialect your buyers speak, and keep it consistent in a series',
          'Write on-screen text in natural Arabic, not translated phrases',
          'Use local references, seasons and occasions your audience recognises',
          'Get permission before featuring customers or staff, and keep it on record',
        ] },
      ],
      ar: [
        { h: 'الثانية الأولى تحسم كل شيء', ul: [
          'ابدأ بالنتيجة، ثم اعرض كيف وصلت إليها',
          'اطرح السؤال الذي يسأله عميلك أصلاً',
          'اعرض حركة أو مفاجأة في اللقطة الأولى، لا شعاراً',
          'ضع سطراً قصيراً من النص على الشاشة لمن يشاهد دون صوت',
          'احذف كل ما يسبق الجزء المهم؛ فأغلب الناس يقررون بسرعة هل يكملون المشاهدة',
        ] },
        { h: 'التصوير المجمّع: محتوى شهر في جلسة واحدة', ol: [
          'اختر من ثماني إلى اثنتي عشرة فكرة تخدم هدف هذا الشهر',
          'اكتب جملة افتتاحية من سطر واحد، واللقطات الثلاث التي تحتاجها كل فكرة',
          'جمّع الأفكار حسب المكان والملابس والأدوات، لتصوّرها متتالية',
          'صوّر لقطات قريبة وردود فعل إضافية يمكن إعادة استخدامها في المونتاج',
          'نفّذ المونتاج دفعة واحدة وجدول النشر، واترك مساحة لفيديو أو اثنين حسب المناسبات',
        ] },
        { h: 'حوّل أسئلة العملاء إلى بنك محتوى', p: [
          'أفضل الأفكار موجودة بالفعل في رسائلك وتعليقاتك. احتفظ بقائمة مستمرة لكل سؤال يطرحه العملاء عن السعر، والمقاس، والتوصيل، والجودة، والاستخدام. كل سؤال يصلح ريلز، والأسئلة الأكثر تكراراً تستحق سلسلة بالافتتاحية نفسها ليعرفها المشاهدون.',
        ] },
        { h: 'كيف تعرف أي الأفكار تنجح؟', ul: [
          'مدة المشاهدة ونسبة الإكمال: هل بقي الناس حتى النهاية؟',
          'المشاركة والحفظ: هل وجدوه مفيداً بما يكفي ليحتفظوا به أو يرسلوه؟',
          'زيارات الحساب والمتابعات والرسائل بعد الفيديو',
          'النقر على الموقع أو الطلبات في أيام نشر الفيديو',
          'كرّر الصيغ الناجحة، واترك غير الناجحة بعد اختبار عادل',
        ] },
        { h: 'محتوى عربي يبدو أصيلاً', ul: [
          'اختر اللهجة التي يتحدثها مشتروك، والتزم بها في السلسلة الواحدة',
          'اكتب النص على الشاشة بعربية طبيعية، لا بعبارات مترجمة',
          'استخدم إشارات ومواسم ومناسبات محلية يعرفها جمهورك',
          'احصل على الإذن قبل إظهار العملاء أو الموظفين، واحتفظ به موثّقاً',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How long should a business Reel or TikTok be?', a: 'As long as the idea needs and no longer. Many strong business videos are short, but a clear demonstration or explanation can hold attention for longer if every second earns its place.' },
        { q: 'Do I need professional equipment?', a: 'A recent phone, good light and clear sound are enough for most business content. Clean audio matters more than camera quality when someone is speaking.' },
        { q: 'Should the founder or team appear on camera?', a: 'It often helps, because people trust people. Only feature someone who is comfortable and has agreed, and keep their consent on record.' },
      ],
      ar: [
        { q: 'كم مدة ريلز أو فيديو تيك توك للأعمال؟', a: 'بقدر ما تحتاجه الفكرة فقط. كثير من فيديوهات الأعمال القوية قصيرة، لكن العرض العملي أو الشرح الواضح قد يحافظ على الانتباه مدة أطول إذا كانت كل ثانية في مكانها.' },
        { q: 'هل أحتاج إلى معدات احترافية؟', a: 'هاتف حديث وإضاءة جيدة وصوت واضح تكفي لأغلب محتوى الأعمال. ونقاء الصوت أهم من جودة الكاميرا عندما يتحدث شخص.' },
        { q: 'هل يظهر المؤسس أو الفريق أمام الكاميرا؟', a: 'غالباً يساعد ذلك، لأن الناس يثقون بالناس. لكن لا تُظهر إلا من يرتاح لذلك ووافق عليه، واحتفظ بموافقته موثّقة.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 4. X (Twitter) ads
  'x-twitter-ads': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Ad formats on X and when to use each', ul: [
          'Image ads: one strong picture and a short line, good for offers and announcements',
          'Video ads: for launches and demonstrations; keep the key message in the first seconds',
          'Carousel ads: several images or videos people can swipe, useful for a range of products',
          'Ads around live events and conversations, when the timing is part of the message',
        ] },
        { h: 'Writing for X: short, timely, human', ul: [
          'Lead with the point; long introductions get scrolled past',
          'Tie the post to a moment people are already talking about, when it fits naturally',
          'Write the way your audience writes, in Arabic, English or both, without forcing slang',
          'One clear call to action and one link',
          'Expect replies, and have someone ready to answer them',
        ] },
        { h: 'Planning around moments', p: [
          'X is at its strongest around shared moments: big matches, national days, product launches and breaking news in your sector. Prepare creative for these moments in advance, then adjust the words on the day, so you are quick without being careless.',
          'Avoid joining conversations that are sensitive, political or tragic. Being relevant is useful; being opportunistic damages trust.',
        ] },
        { h: 'Tracking and measurement', ol: [
          'Install the X Pixel or the Conversions API if you want to measure site actions',
          'Use UTM parameters on links, so your analytics shows X traffic separately',
          'Compare X-reported results with orders or leads in your own systems',
          'Judge awareness campaigns by reach and video completion, and sales campaigns by confirmed results',
        ] },
        { h: 'Brand safety on X', p: [
          'Check where your ads may appear and use the brand safety controls available in X Ads Manager. Review replies to your ads regularly, hide or report abuse, and keep a short guide for how the team responds to criticism, so one bad thread does not turn into a crisis.',
        ] },
      ],
      ar: [
        { h: 'صيغ الإعلانات على إكس ومتى تستخدم كلاً منها', ul: [
          'إعلانات الصورة: صورة قوية وسطر قصير، مناسبة للعروض والإعلانات',
          'إعلانات الفيديو: للإطلاقات والعروض العملية؛ ضع الرسالة الأساسية في الثواني الأولى',
          'إعلانات الكاروسيل: عدة صور أو فيديوهات يتنقل بينها المستخدم، مفيدة لمجموعة منتجات',
          'إعلانات حول الأحداث المباشرة والنقاشات، عندما يكون التوقيت جزءاً من الرسالة',
        ] },
        { h: 'الكتابة على إكس: قصيرة، وفي وقتها، وإنسانية', ul: [
          'ابدأ بالفكرة الأساسية؛ فالمقدمات الطويلة يتجاوزها الناس',
          'اربط المنشور بلحظة يتحدث عنها الناس بالفعل، عندما يكون ذلك طبيعياً',
          'اكتب كما يكتب جمهورك، بالعربية أو الإنجليزية أو الاثنتين، دون تكلّف في العامية',
          'دعوة واحدة واضحة لاتخاذ إجراء، ورابط واحد',
          'توقّع الردود، وجهّز من يجيب عنها',
        ] },
        { h: 'التخطيط حول اللحظات', p: [
          'تكون إكس في أقوى حالاتها حول اللحظات المشتركة: المباريات الكبرى، والأيام الوطنية، وإطلاق المنتجات، والأخبار العاجلة في قطاعك. جهّز الإعلانات لهذه اللحظات مسبقاً، ثم عدّل الكلمات في يومها، لتكون سريعاً دون تسرّع.',
          'وتجنّب الدخول في النقاشات الحساسة أو السياسية أو المأساوية. فالحضور في الوقت المناسب مفيد، أما استغلال المواقف فيهدم الثقة.',
        ] },
        { h: 'التتبّع والقياس', ol: [
          'ثبّت X Pixel أو Conversions API إذا أردت قياس الإجراءات على موقعك',
          'استخدم معاملات UTM في الروابط، لتُظهر أدوات التحليل زيارات إكس بشكل منفصل',
          'قارن النتائج التي تعرضها إكس بالطلبات أو العملاء المحتملين في أنظمتك',
          'احكم على حملات الوعي بالوصول ونسبة إكمال الفيديو، وعلى حملات المبيعات بالنتائج المؤكدة',
        ] },
        { h: 'أمان العلامة التجارية على إكس', p: [
          'راجع أين قد تظهر إعلاناتك، واستخدم أدوات أمان العلامة المتاحة في مدير إعلانات إكس. راجع الردود على إعلاناتك بانتظام، وأخفِ الإساءات أو أبلغ عنها، واحتفظ بدليل قصير لطريقة رد الفريق على الانتقادات، حتى لا تتحول سلسلة سلبية واحدة إلى أزمة.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I run X ads in Arabic or English?', a: 'Follow your audience. Many campaigns in Saudi Arabia work best in Arabic, while B2B, technology or international audiences may respond better to English. Testing both versions with the same offer is often the quickest way to know.' },
        { q: 'Is organic posting on X enough without ads?', a: 'It can build a voice and handle customer service, but reach without ads is hard to predict. Ads help when you need a launch or an offer to be seen by a defined audience at a specific time.' },
        { q: 'How do I know if X is worth continuing?', a: 'Compare the cost of confirmed leads or orders from X with your other channels over the same period. If X brings fewer results at a higher cost and no unique audience, move the budget.' },
      ],
      ar: [
        { q: 'هل أعلن على إكس بالعربية أم بالإنجليزية؟', a: 'اتبع جمهورك. كثير من الحملات في السعودية تنجح أكثر بالعربية، بينما قد يستجيب جمهور الشركات والتقنية والجمهور الدولي أفضل بالإنجليزية. واختبار النسختين بالعرض نفسه هو غالباً أسرع طريقة للمعرفة.' },
        { q: 'هل يكفي النشر العادي على إكس دون إعلانات؟', a: 'قد يبني صوتاً للعلامة ويخدم العملاء، لكن الوصول دون إعلانات يصعب توقعه. وتساعد الإعلانات عندما تحتاج أن يرى جمهور محدد إطلاقاً أو عرضاً في وقت محدد.' },
        { q: 'كيف أعرف هل تستحق إكس الاستمرار؟', a: 'قارن تكلفة العملاء المحتملين أو الطلبات المؤكدة من إكس بقنواتك الأخرى في الفترة نفسها. فإذا جلبت إكس نتائج أقل بتكلفة أعلى ودون جمهور لا تصل إليه غيرها، فانقل الميزانية.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 5. What is digital marketing
  'what-is-digital-marketing': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Digital marketing versus traditional marketing', p: [
          'Traditional marketing, such as billboards, print and TV, can reach many people at once and build fame, but it is hard to see exactly who acted because of it. Digital marketing lets you target narrower audiences, change the message quickly and measure each step from seeing an ad to buying.',
          'They are not enemies. Many brands use traditional media for fame and digital channels for action, and a strong brand usually makes digital ads cheaper because people already recognise the name.',
        ] },
        { h: 'How the channels work together', p: [
          'A buyer rarely sees one ad and buys. A typical path might start with a short video on social media, continue with a search on Google, a look at reviews and the website, and end with a message on WhatsApp before the order. Each channel has a different job along the way.'
        ], ul: [
          'Social media and video: discovery and attention',
          'Search and SEO: catching people who are already looking',
          'Website or store: answering questions and taking the order',
          'Email and WhatsApp: bringing customers back for the next purchase',
        ] },
        { h: 'The metrics beginners should know', ul: [
          'Reach: how many different people saw the content',
          'Click-through rate (CTR): the share who clicked',
          'Conversion rate: the share of visitors who bought or enquired',
          'Cost per acquisition (CPA): what one order or lead cost',
          'Return on ad spend (ROAS): revenue divided by ad spend, which is not profit',
        ] },
        { h: 'Building the skills: do it yourself, hire, or partner', p: [
          'A small business can start with a clear offer, one or two social channels, a simple website and basic tracking. As the business grows, the work usually needs more specialised skills: strategy, design and video, media buying, SEO and analytics.',
          'At that point, brands either build an in-house team, hire specialists, or work with an agency that brings those skills under one plan. The right choice depends on budget, how fast you need results and how much you want to manage yourself.',
        ] },
        { h: 'Digital marketing in Saudi Arabia and Egypt', ul: [
          'Mobile first: many people browse and buy on their phones',
          'Video and creators play a large role in discovery',
          'WhatsApp is a common way to ask questions before buying',
          'Arabic content written natively performs differently from translated copy',
          'Seasons such as Ramadan, Eid, White Friday and national days shape the calendar',
        ] },
      ],
      ar: [
        { h: 'التسويق الرقمي مقابل التسويق التقليدي', p: [
          'التسويق التقليدي، مثل اللوحات الإعلانية والمطبوعات والتلفزيون، يصل إلى عدد كبير من الناس دفعة واحدة ويبني الشهرة، لكن يصعب أن ترى بالضبط من تصرّف بسببه. أما التسويق الرقمي فيتيح استهداف جماهير أدق، وتغيير الرسالة بسرعة، وقياس كل خطوة من رؤية الإعلان حتى الشراء.',
          'وهما ليسا خصمين. فكثير من العلامات تستخدم الإعلام التقليدي للشهرة والقنوات الرقمية للفعل، والعلامة القوية تجعل الإعلانات الرقمية أرخص غالباً لأن الناس يعرفون الاسم مسبقاً.',
        ] },
        { h: 'كيف تعمل القنوات معاً؟', p: [
          'نادراً ما يرى المشتري إعلاناً واحداً فيشتري. فقد تبدأ رحلة نموذجية بفيديو قصير على منصات التواصل، ثم بحث على Google، ثم نظرة على التقييمات والموقع، وتنتهي برسالة على واتساب قبل الطلب. ولكل قناة دور مختلف على الطريق.'
        ], ul: [
          'منصات التواصل والفيديو: الاكتشاف ولفت الانتباه',
          'البحث وتحسين الظهور: الوصول إلى من يبحث بالفعل',
          'الموقع أو المتجر: الإجابة عن الأسئلة وتلقي الطلب',
          'البريد الإلكتروني وواتساب: إعادة العملاء للشراء التالي',
        ] },
        { h: 'المؤشرات التي يحتاج المبتدئ إلى معرفتها', ul: [
          'الوصول: عدد الأشخاص المختلفين الذين شاهدوا المحتوى',
          'معدل النقر (CTR): نسبة من نقروا',
          'معدل التحويل: نسبة الزوار الذين اشتروا أو أرسلوا استفساراً',
          'تكلفة الاستحواذ (CPA): تكلفة الطلب أو العميل المحتمل الواحد',
          'العائد على الإنفاق الإعلاني (ROAS): الإيرادات مقسومة على الإنفاق الإعلاني، وهو ليس ربحاً',
        ] },
        { h: 'بناء المهارات: بنفسك، أم بالتوظيف، أم بشريك', p: [
          'يمكن للمشروع الصغير أن يبدأ بعرض واضح، وقناة أو قناتين على منصات التواصل، وموقع بسيط، وتتبّع أساسي. ومع نمو المشروع يحتاج العمل عادةً إلى مهارات أكثر تخصصاً: الاستراتيجية، والتصميم والفيديو، وشراء الإعلانات، وتحسين محركات البحث، والتحليلات.',
          'وعندها تختار العلامات بين بناء فريق داخلي، أو توظيف متخصصين، أو العمل مع وكالة تجمع هذه المهارات في خطة واحدة. والاختيار الصحيح يعتمد على الميزانية، وسرعة النتائج المطلوبة، وحجم ما تريد إدارته بنفسك.',
        ] },
        { h: 'التسويق الرقمي في السعودية ومصر', ul: [
          'الهاتف أولاً: كثيرون يتصفحون ويشترون من هواتفهم',
          'الفيديو وصنّاع المحتوى لهم دور كبير في الاكتشاف',
          'واتساب طريقة شائعة للسؤال قبل الشراء',
          'المحتوى العربي المكتوب أصلاً يؤدي بشكل مختلف عن المترجم',
          'المواسم، مثل رمضان والأعياد والجمعة البيضاء والأيام الوطنية، تشكّل التقويم',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the difference between digital marketing and social media marketing?', a: 'Social media marketing is one part of digital marketing. Digital marketing also includes search, paid ads on other platforms, content, email and messaging, and the website where visits become orders.' },
        { q: 'Which digital marketing channel should I start with?', a: 'The one where your buyers already are and where you can produce good work consistently. For many stores that is Instagram or TikTok plus Google Search; for B2B it is often Google Search and LinkedIn.' },
        { q: 'How much does digital marketing cost?', a: 'It depends on the objective, the channels and the volume of content. A budget usually covers media spend, production, the team or agency and tools. Start with a test you can afford and grow what works.' },
      ],
      ar: [
        { q: 'ما الفرق بين التسويق الرقمي والتسويق عبر منصات التواصل؟', a: 'التسويق عبر منصات التواصل جزء من التسويق الرقمي. فالتسويق الرقمي يشمل أيضاً البحث، والإعلانات المدفوعة على منصات أخرى، والمحتوى، والبريد والرسائل، والموقع الذي تتحول فيه الزيارات إلى طلبات.' },
        { q: 'بأي قناة رقمية أبدأ؟', a: 'بالقناة التي يوجد فيها مشتروك بالفعل، والتي تستطيع إنتاج عمل جيد فيها بانتظام. لكثير من المتاجر تكون إنستغرام أو تيك توك مع بحث Google، وللشركات التي تبيع لشركات تكون غالباً بحث Google ولينكدإن.' },
        { q: 'كم يكلّف التسويق الرقمي؟', a: 'يعتمد على الهدف والقنوات وحجم المحتوى. وتغطي الميزانية عادةً الإنفاق الإعلاني، والإنتاج، والفريق أو الوكالة، والأدوات. ابدأ باختبار تستطيع تحمّله، ثم وسّع ما ينجح.' },
      ],
    },
  },
};
