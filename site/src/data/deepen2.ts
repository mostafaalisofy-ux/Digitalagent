// Deepened articles, batch 2 (SEO + GEO, D-060): five held articles, deepened and opened to search.
// Same rules as deepen.ts: approved facts only, no market statistics or prices without a cited source, no guarantees,
// illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN2: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  // ─────────────────────────────────────────────────────────────── 1. Abandoned cart recovery
  'abandoned-cart-recovery': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Find where people leave before you fix anything', p: [
          'An abandoned cart is a symptom, not a cause. Before writing reminders, look at each stage of your checkout in your store analytics or GA4: product page, cart, shipping details, payment, confirmation. The step where most people leave tells you what to fix first.',
          'Then watch a few real sessions or try the checkout yourself on an ordinary phone, on mobile data, as a first-time customer. Surprises that seem small to the team, such as a delivery fee shown only at the end or a payment page that reloads, are often the whole story.',
        ] },
        { h: 'Write reminders people actually want to read', ul: [
          'Send them only to customers who agreed to receive messages, and make stopping easy',
          'Use the customer’s name and show the product they left, with its picture',
          'Answer one doubt per message: delivery time, sizing, returns or payment options',
          'Keep the link one tap away from the cart, already filled in',
          'Write in the dialect and tone your customers use, not a translated template',
          'Stop after two or three messages; more turns a reminder into spam',
        ] },
        { h: 'A sensible reminder sequence', ol: [
          'Within the first hours: a short reminder with the product and a link back to the cart',
          'The next day: an answer to the most common doubt for that product, such as delivery or sizing',
          'Only if the margin allows and the customer is new: a small, time-limited incentive',
          'Then stop, and let retargeting ads remind people who still browse',
        ] },
        { h: 'Retargeting without annoying people', p: [
          'Show cart abandoners ads with the products they viewed, for a short window, and exclude everyone who has already bought. Limit how often the same person sees the same ad, and change the message after a few days: a review, a delivery promise or a related product works better than the same picture again.',
        ] },
        { h: 'How to tell if recovery is working', ul: [
          'Abandonment rate at each checkout step, before and after each fix',
          'Recovered orders and revenue from reminders, counted in the store, not only in the messaging tool',
          'Unsubscribe and complaint rates, to make sure reminders are not hurting the brand',
          'Whether discounts in reminders are teaching customers to wait',
        ] },
      ],
      ar: [
        { h: 'اعرف أين يغادر العملاء قبل أن تصلح أي شيء', p: [
          'السلة المتروكة عَرَض لا سبب. قبل أن تكتب رسائل التذكير، راجع خطوات الدفع في تحليلات متجرك أو في GA4: صفحة المنتج، ثم السلة، ثم بيانات الشحن، ثم الدفع، ثم التأكيد. والخطوة التي يغادر عندها أكثر العملاء هي ما تصلحه أولاً.',
          'ثم شاهد عدة جلسات حقيقية، أو جرّب الدفع بنفسك على هاتف عادي وبباقة بيانات، كأنك عميل جديد. المفاجآت التي يراها الفريق صغيرة، مثل رسوم توصيل لا تظهر إلا في النهاية أو صفحة دفع تعيد التحميل، تكون أحياناً هي القصة كلها.',
        ] },
        { h: 'اكتب رسائل تذكير يرغب العملاء في قراءتها', ul: [
          'أرسلها فقط لمن وافق على استقبال الرسائل، واجعل إيقافها سهلاً',
          'استخدم اسم العميل، واعرض المنتج الذي تركه مع صورته',
          'أجب عن شك واحد في كل رسالة: مدة التوصيل، أو المقاس، أو الاسترجاع، أو طرق الدفع',
          'اجعل الرابط على بُعد نقرة واحدة من السلة، وهي جاهزة بمحتواها',
          'اكتب باللهجة والأسلوب اللذين يستخدمهما عملاؤك، لا بقالب مترجم',
          'توقّف بعد رسالتين أو ثلاث؛ فالأكثر يحوّل التذكير إلى إزعاج',
        ] },
        { h: 'تسلسل منطقي لرسائل التذكير', ol: [
          'خلال الساعات الأولى: تذكير قصير بالمنتج مع رابط العودة إلى السلة',
          'في اليوم التالي: إجابة عن أكثر شك شائع لهذا المنتج، مثل التوصيل أو المقاس',
          'إذا سمح الهامش وكان العميل جديداً فقط: حافز صغير لمدة محدودة',
          'ثم توقف، ودع إعلانات إعادة الاستهداف تذكّر من ما زال يتصفح',
        ] },
        { h: 'إعادة الاستهداف دون إزعاج', p: [
          'اعرض على من ترك سلته إعلانات بالمنتجات التي شاهدها، لفترة قصيرة، واستبعد كل من اشترى بالفعل. حدّد عدد مرات ظهور الإعلان نفسه للشخص نفسه، وغيّر الرسالة بعد أيام: تقييم عميل، أو وعد توصيل، أو منتج مكمّل ينجح أكثر من الصورة نفسها مرة أخرى.',
        ] },
        { h: 'كيف تعرف أن الاسترجاع ينجح؟', ul: [
          'نسبة الترك عند كل خطوة من خطوات الدفع، قبل كل إصلاح وبعده',
          'الطلبات والإيرادات المستعادة من الرسائل، محسوبة في المتجر لا في أداة الرسائل فقط',
          'نسب إلغاء الاشتراك والشكاوى، للتأكد من أن التذكير لا يضر بالعلامة',
          'هل تعلّم الخصومات في رسائل التذكير العملاءَ أن ينتظروا',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How soon should the first reminder go out?', a: 'Within the first few hours, while the customer still remembers what they wanted. Waiting days usually means the decision has already been made elsewhere.' },
        { q: 'Are abandoned cart emails still worth it if most customers use WhatsApp?', a: 'Use the channel each customer agreed to and actually reads. In many stores in Saudi Arabia and Egypt that is WhatsApp, but email and SMS still reach customers who prefer them; the message matters more than the channel.' },
        { q: 'What is the single most common fix?', a: 'Showing the full cost, including delivery, before the last step. Surprise costs at the end are a common reason shoppers give up.' },
      ],
      ar: [
        { q: 'متى ترسل أول رسالة تذكير؟', a: 'خلال الساعات الأولى، والعميل ما زال يتذكر ما أراده. الانتظار أياماً يعني غالباً أن القرار اتُّخذ في مكان آخر.' },
        { q: 'هل ما زال البريد الإلكتروني مفيداً إذا كان أغلب العملاء على واتساب؟', a: 'استخدم القناة التي وافق عليها كل عميل ويقرؤها فعلاً. في كثير من المتاجر في السعودية ومصر تكون واتساب، لكن البريد والرسائل النصية ما زالت تصل إلى من يفضّلها؛ والرسالة أهم من القناة.' },
        { q: 'ما أكثر إصلاح شائع؟', a: 'إظهار التكلفة الكاملة، ومعها التوصيل، قبل الخطوة الأخيرة. فالتكاليف المفاجئة في النهاية سبب شائع لتراجع المتسوقين.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 2. Restaurant marketing
  'restaurant-marketing': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Start with the map listing, because that is where hungry people look', ul: [
          'Correct name, category, opening hours and phone number, updated for Ramadan and holidays',
          'Fresh photos of the dishes, the place and the entrance, so people recognise it',
          'The menu with prices, or a link to it',
          'Replies to reviews, good and bad, in the customer’s language',
          'Posts for new dishes and offers, so the listing never looks abandoned',
        ] },
        { h: 'A month of content without running out of ideas', ol: [
          'Week 1: the signature dish, filmed from kitchen to table',
          'Week 2: the people, such as the chef or the barista, with their consent',
          'Week 3: a guest favourite or a creator visit, with one clear message',
          'Week 4: an offer or a seasonal dish, with the time and place it applies',
        ], p: ['Repeat the rhythm with new dishes. Regular, real content usually beats occasional expensive shoots.'] },
        { h: 'Working with food creators', ul: [
          'Choose creators whose audience lives near you, not only those with the largest following',
          'Give them one dish and one message to focus on, not the whole menu',
          'Agree in writing on the content, the posting date and whether you can reuse it in ads',
          'In Saudi Arabia, check that paid creators hold the licence the rules require',
          'Measure visits, bookings or orders during the campaign, not only views',
        ] },
        { h: 'Delivery apps: make the listing do the selling', p: [
          'On delivery apps, the photo and the first line of the description decide most orders. Use real photos of the dish as it arrives, name the portion size, group the menu so the best sellers are first, and keep items that are often unavailable off the menu, because cancelled orders hurt your ranking and your reviews.',
        ] },
        { h: 'Measuring what restaurant marketing brings', ul: [
          'Orders on each delivery app, week by week',
          'Bookings and walk-ins on days with and without a campaign',
          'Calls and direction requests from the map listing',
          'Use of a code or a menu item tied to one campaign, so its effect is visible',
        ] },
      ],
      ar: [
        { h: 'ابدأ بخرائط جوجل، فهناك يبحث الجائعون', ul: [
          'اسم صحيح وتصنيف ومواعيد عمل ورقم هاتف، مع تحديثها في رمضان والأعياد',
          'صور حديثة للأطباق والمكان والمدخل، ليعرفه الناس عند الوصول',
          'المنيو بالأسعار، أو رابط له',
          'الرد على التقييمات، الإيجابية والسلبية، بلغة العميل',
          'منشورات للأطباق الجديدة والعروض، حتى لا يبدو الحساب مهجوراً',
        ] },
        { h: 'شهر من المحتوى دون أن تنفد الأفكار', ol: [
          'الأسبوع الأول: الطبق المميز، مصوّراً من المطبخ حتى الطاولة',
          'الأسبوع الثاني: الأشخاص، مثل الشيف أو الباريستا، بموافقتهم',
          'الأسبوع الثالث: طبق يفضّله الضيوف أو زيارة صانع محتوى، برسالة واحدة واضحة',
          'الأسبوع الرابع: عرض أو طبق موسمي، مع الوقت والمكان الذي يسري فيه',
        ], p: ['كرّر هذا الإيقاع مع أطباق جديدة. فالمحتوى الحقيقي المنتظم يتفوّق غالباً على جلسات التصوير المكلفة المتباعدة.'] },
        { h: 'العمل مع صنّاع محتوى الطعام', ul: [
          'اختر صنّاع محتوى يعيش جمهورهم قريباً منك، لا الأكثر متابعين فقط',
          'أعطهم طبقاً واحداً ورسالة واحدة يركّزون عليها، لا المنيو كله',
          'اتفقوا كتابةً على المحتوى وموعد النشر وحق إعادة استخدامه في الإعلانات',
          'في السعودية، تأكد أن صانع المحتوى المدفوع يحمل الترخيص الذي تتطلبه الأنظمة',
          'قِس الزيارات أو الحجوزات أو الطلبات خلال الحملة، لا المشاهدات فقط',
        ] },
        { h: 'تطبيقات التوصيل: اجعل الصفحة هي التي تبيع', p: [
          'في تطبيقات التوصيل، الصورة والسطر الأول من الوصف يحسمان أغلب الطلبات. استخدم صوراً حقيقية للطبق كما يصل، واذكر حجم الوجبة، ورتّب المنيو ليظهر الأكثر مبيعاً أولاً، واحذف الأصناف التي تنفد كثيراً، لأن الطلبات الملغاة تضر بترتيبك وتقييماتك.',
        ] },
        { h: 'كيف تقيس ما يحققه تسويق المطعم؟', ul: [
          'الطلبات على كل تطبيق توصيل، أسبوعاً بأسبوع',
          'الحجوزات والزوار المباشرون في الأيام التي فيها حملة والتي ليس فيها',
          'الاتصالات وطلبات الاتجاهات من صفحة الخرائط',
          'استخدام كود أو صنف من المنيو مرتبط بحملة واحدة، ليظهر أثرها بوضوح',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How often should a restaurant post?', a: 'Regularly enough that the account never looks closed: a few short videos a week usually beat one polished post a month. Consistency and real food matter more than volume.' },
        { q: 'Should a new restaurant spend on ads before opening?', a: 'A small budget to build awareness nearby in the weeks before opening, plus creator visits at launch, helps the first days. Keep most of the budget for after opening, when there are real dishes, photos and reviews to show.' },
        { q: 'Are bad reviews worth answering?', a: 'Yes. A calm, specific reply shows future guests how you treat people, and it often matters more to them than the review itself.' },
      ],
      ar: [
        { q: 'كم مرة يجب أن ينشر المطعم؟', a: 'بانتظام يكفي ليبدو الحساب مفتوحاً دائماً: عدة فيديوهات قصيرة أسبوعياً تتفوّق غالباً على منشور واحد مصقول في الشهر. الاستمرارية والطعام الحقيقي أهم من الكمية.' },
        { q: 'هل ينفق المطعم الجديد على الإعلانات قبل الافتتاح؟', a: 'ميزانية صغيرة لبناء الوعي في المنطقة خلال الأسابيع السابقة للافتتاح، مع زيارات صنّاع المحتوى عند الإطلاق، تساعد في الأيام الأولى. واحتفظ بأغلب الميزانية لما بعد الافتتاح، حين تتوفر أطباق وصور وتقييمات حقيقية تعرضها.' },
        { q: 'هل يستحق التقييم السلبي الرد؟', a: 'نعم. الرد الهادئ والمحدد يُظهر للضيوف القادمين كيف تعامل الناس، وكثيراً ما يهمهم أكثر من التقييم نفسه.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 3. LinkedIn ads for B2B
  'linkedin-ads-for-b2b': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'Which LinkedIn ad format to start with', ul: [
          'Single image ads in the feed: the simplest start, good for a clear offer such as a guide or an assessment',
          'Document ads: let people read a few pages of a guide in the feed, then ask for details to get the rest',
          'Video ads: useful when the product needs showing, or when a founder or expert explains a point',
          'Message ads: direct, but best kept for warm audiences who already know you',
        ] },
        { h: 'A worked example: is LinkedIn affordable for you?', p: [
          'Illustrative numbers only. Say one new client is worth SAR 60,000 in gross profit over a year, and one in five qualified meetings turns into a client. Then a qualified meeting is worth up to SAR 12,000 to you before it stops being profitable.',
          'If one in four leads becomes a qualified meeting, you could afford up to SAR 3,000 per lead and still break even. Few B2B campaigns need anywhere near that, which is why higher click costs can still be good business when the deal is large.',
        ] },
        { h: 'Offers that earn a B2B lead', ul: [
          'A practical guide or checklist for a problem your buyers face this quarter',
          'An assessment or audit of something specific, such as their tracking or their website',
          'A short consultation with a senior person, not a sales pitch',
          'An invitation to a small session or webinar on one clear topic',
        ] },
        { h: 'Common mistakes on LinkedIn', ul: [
          'Targeting too narrowly, so the campaign barely delivers',
          'Asking for a sales meeting in the first ad to people who have never heard of you',
          'Sending clicks to the home page instead of a page made for the offer',
          'Letting leads wait days for a reply',
          'Judging the campaign on clicks instead of meetings and deals',
        ] },
        { h: 'How to report B2B results honestly', p: [
          'B2B deals take time, so a campaign’s value often shows up weeks after the click. Record each lead in a CRM with its source, then report on three levels: leads, qualified meetings and deals won. Judge the channel on the last two, and keep the reporting window long enough for your sales cycle.',
        ] },
      ],
      ar: [
        { h: 'بأي صيغة إعلانية تبدأ على LinkedIn؟', ul: [
          'إعلانات الصورة المنفردة في الصفحة الرئيسية: أسهل بداية، ومناسبة لعرض واضح مثل دليل أو تقييم',
          'إعلانات المستندات: تتيح قراءة صفحات من الدليل داخل الصفحة الرئيسية، ثم تطلب البيانات للحصول على الباقي',
          'إعلانات الفيديو: مفيدة عندما يحتاج المنتج إلى عرض، أو عندما يشرح مؤسس أو خبير فكرة',
          'إعلانات الرسائل: مباشرة، لكن الأفضل حصرها في جمهور يعرفك بالفعل',
        ] },
        { h: 'مثال عملي: هل LinkedIn مناسب لميزانيتك؟', p: [
          'الأرقام هنا للتوضيح فقط. لنفترض أن العميل الجديد يحقق لك 60,000 ريال ربحاً إجمالياً خلال عام، وأن اجتماعاً مؤهلاً من كل خمسة يتحول إلى عميل. إذن يساوي الاجتماع المؤهل لك حتى 12,000 ريال قبل أن يتوقف عن الربحية.',
          'وإذا تحوّل عميل محتمل من كل أربعة إلى اجتماع مؤهل، فيمكنك تحمّل حتى 3,000 ريال للعميل المحتمل وتظل عند نقطة التعادل. وقليل من حملات الشركات يحتاج إلى ما يقارب ذلك، ولهذا قد تبقى تكلفة النقرة المرتفعة صفقة جيدة عندما تكون قيمة العقد كبيرة.',
        ] },
        { h: 'عروض تستحق أن يترك العميل بياناته', ul: [
          'دليل عملي أو قائمة تحقق لمشكلة يواجهها مشتروك هذا الربع',
          'تقييم أو مراجعة لشيء محدد، مثل التتبّع لديهم أو موقعهم الإلكتروني',
          'استشارة قصيرة مع شخص بخبرة كبيرة، لا عرض مبيعات',
          'دعوة إلى جلسة صغيرة أو ندوة إلكترونية عن موضوع واحد واضح',
        ] },
        { h: 'أخطاء شائعة على LinkedIn', ul: [
          'استهداف ضيق جداً، فلا تكاد الحملة تُعرض',
          'طلب اجتماع مبيعات في أول إعلان من أشخاص لم يسمعوا بك',
          'إرسال النقرات إلى الصفحة الرئيسية بدل صفحة مخصصة للعرض',
          'ترك العملاء المحتملين أياماً دون رد',
          'الحكم على الحملة بالنقرات بدل الاجتماعات والصفقات',
        ] },
        { h: 'كيف تكتب تقارير نتائج الشركات بصدق؟', p: [
          'صفقات الشركات تحتاج وقتاً، لذلك تظهر قيمة الحملة كثيراً بعد أسابيع من النقرة. سجّل كل عميل محتمل في نظام إدارة العملاء مع مصدره، ثم اكتب التقرير على ثلاثة مستويات: العملاء المحتملون، والاجتماعات المؤهلة، والصفقات المكسوبة. واحكم على القناة بالمستويين الأخيرين، مع فترة تقرير كافية لدورة البيع لديك.',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'What budget do I need to test LinkedIn ads?', a: 'Enough to collect a meaningful number of leads at the cost per lead you can afford, which depends on your deal size. Work it out from what a client is worth to you, then run one clear offer to one defined audience before adding more.' },
        { q: 'Should the founder post on LinkedIn too?', a: 'It helps. Ads reach people at scale, while a founder’s or expert’s posts build the trust that makes those people answer. The two work best together.' },
        { q: 'How quickly should sales follow up a LinkedIn lead?', a: 'Within one working day. Interest fades fast, so a quick, specific reply gives the lead the best chance of turning into a meeting.' },
      ],
      ar: [
        { q: 'ما الميزانية التي أحتاجها لاختبار إعلانات LinkedIn؟', a: 'ما يكفي لجمع عدد معتبر من العملاء المحتملين بالتكلفة التي تستطيع تحمّلها للعميل، وهي تعتمد على حجم صفقاتك. احسبها من قيمة العميل لك، ثم شغّل عرضاً واحداً واضحاً لجمهور محدد قبل أن تضيف المزيد.' },
        { q: 'هل ينشر المؤسس على LinkedIn أيضاً؟', a: 'هذا يساعد. فالإعلانات تصل إلى الناس على نطاق واسع، ومنشورات المؤسس أو الخبير تبني الثقة التي تجعلهم يردّون. وأفضل النتائج عندما يعمل الاثنان معاً.' },
        { q: 'متى يجب أن يتواصل فريق المبيعات مع العميل المحتمل من LinkedIn؟', a: 'خلال يوم عمل واحد. فالاهتمام يتلاشى بسرعة، والرد السريع والمحدد يمنح العميل المحتمل أفضل فرصة ليتحول إلى اجتماع.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 4. White Friday / Black Friday plan
  'white-friday-black-friday-plan': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A countdown you can actually follow', ol: [
          'Six to eight weeks before: choose products and offers, and check stock and margins',
          'Four weeks before: brief creative for three phases, teaser, launch and last chance',
          'Three weeks before: open early-access sign-ups and start warming up your audience',
          'Two weeks before: test checkout, payment and delivery under higher volume',
          'One week before: final creative approved, customer service rota and replies ready',
          'Launch week: own list first, then ads, with daily reviews of stock, costs and messages',
        ] },
        { h: 'Choosing the right offer for each product', ul: [
          'A straight discount on items with healthy margins and good stock',
          'Bundles that raise the order value without cutting the price of the hero product',
          'A gift with purchase above a basket value you choose',
          'Free delivery when delivery cost is the main reason people hesitate',
          'No offer on products that sell well anyway, or whose margin cannot take it',
        ] },
        { h: 'Plan the budget across the season, not only the day', p: [
          'Costs per result usually rise in the busiest days, when everyone advertises. Spend part of the budget in the weeks before to grow your audience and sign-up list cheaply, then use the launch week to convert the people who already know you.',
          'Keep a reserve for the products that sell fastest, and agree in advance who can move budget during the week and how quickly, so a winning ad is not held back by an approval waiting overnight.',
        ] },
        { h: 'After the week: turn buyers into repeat customers', ul: [
          'Thank buyers and confirm delivery dates clearly',
          'Ask for reviews once orders arrive',
          'Invite new customers to a follow-up offer for their second order',
          'Compare the week’s results with a normal week: orders, new customers, margin and returns',
          'Write down what to change for next year while it is still fresh',
        ] },
        { h: 'Mistakes that cost the most', ul: [
          'Running out of stock on the products the ads are promoting',
          'Discounts that make the order unprofitable once delivery and fees are counted',
          'Messages that wait hours for a reply in the busiest week of the year',
          'The same creative for the whole week while costs keep rising',
        ] },
      ],
      ar: [
        { h: 'عدّ تنازلي يمكنك الالتزام به فعلاً', ol: [
          'قبل ستة إلى ثمانية أسابيع: اختر المنتجات والعروض، وراجع المخزون والهوامش',
          'قبل أربعة أسابيع: جهّز طلبات الإعلانات لثلاث مراحل: التشويق، والإطلاق، والفرصة الأخيرة',
          'قبل ثلاثة أسابيع: افتح التسجيل للوصول المبكر، وابدأ تسخين جمهورك',
          'قبل أسبوعين: اختبر الدفع والسداد والتوصيل تحت ضغط طلبات أعلى',
          'قبل أسبوع: اعتماد نهائي للإعلانات، وجدول لخدمة العملاء وردود جاهزة',
          'أسبوع الإطلاق: قائمتك أولاً ثم الإعلانات، مع مراجعة يومية للمخزون والتكاليف والرسائل',
        ] },
        { h: 'اختيار العرض المناسب لكل منتج', ul: [
          'خصم مباشر على المنتجات ذات الهامش الجيد والمخزون الكافي',
          'باقات ترفع قيمة الطلب دون خفض سعر المنتج الرئيسي',
          'هدية مع الشراء فوق قيمة سلة تحددها',
          'توصيل مجاني عندما تكون تكلفة التوصيل هي سبب التردد الأساسي',
          'لا عرض على المنتجات التي تبيع جيداً بلا خصم، أو التي لا يحتمل هامشها الخصم',
        ] },
        { h: 'خطّط الميزانية على الموسم كله، لا على اليوم فقط', p: [
          'ترتفع تكلفة النتيجة غالباً في أكثر الأيام ازدحاماً، حين يعلن الجميع. أنفق جزءاً من الميزانية في الأسابيع السابقة لتنمية جمهورك وقائمة التسجيل بتكلفة أقل، ثم استخدم أسبوع الإطلاق لتحويل من يعرفونك بالفعل.',
          'واحتفظ باحتياطي للمنتجات الأسرع بيعاً، واتفق مسبقاً على من يستطيع تحريك الميزانية خلال الأسبوع وبأي سرعة، حتى لا يتوقف إعلان ناجح بانتظار موافقة حتى الصباح.',
        ] },
        { h: 'بعد الأسبوع: حوّل المشترين إلى عملاء دائمين', ul: [
          'اشكر المشترين، وأكّد مواعيد التوصيل بوضوح',
          'اطلب التقييمات بعد وصول الطلبات',
          'ادعُ العملاء الجدد إلى عرض لطلبهم الثاني',
          'قارن نتائج الأسبوع بأسبوع عادي: الطلبات، والعملاء الجدد، والهامش، والمرتجعات',
          'دوّن ما ستغيّره في العام القادم ما دامت التفاصيل حاضرة',
        ] },
        { h: 'أكثر الأخطاء تكلفة', ul: [
          'نفاد المخزون في المنتجات التي تروّج لها الإعلانات',
          'خصومات تجعل الطلب خاسراً بعد احتساب التوصيل والعمولات',
          'رسائل تنتظر الرد ساعات في أكثر أسابيع العام ازدحاماً',
          'الإعلانات نفسها طوال الأسبوع بينما التكاليف ترتفع',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I start the offers before Friday itself?', a: 'Most stores now run offers for the whole week or longer, and early access for subscribers rewards your most loyal customers. Decide the dates in advance and keep them clear, so customers know when an offer really ends.' },
        { q: 'Is it worth running ads if my discount is small?', a: 'Sometimes. A small discount with a strong bundle, a gift or free delivery can compete well, especially with customers who already know you. Focus the budget on your own audience rather than competing for everyone.' },
        { q: 'What should I measure after the season?', a: 'Orders, new customers, margin after discounts and delivery, returns, and how many new customers buy again in the following weeks. Revenue alone can hide an unprofitable week.' },
      ],
      ar: [
        { q: 'هل أبدأ العروض قبل يوم الجمعة نفسه؟', a: 'أغلب المتاجر صارت تشغّل العروض أسبوعاً كاملاً أو أكثر، والوصول المبكر للمشتركين يكافئ أوفى عملائك. حدّد التواريخ مسبقاً وأعلنها بوضوح، ليعرف العملاء متى ينتهي العرض فعلاً.' },
        { q: 'هل تستحق الإعلانات إذا كان خصمي صغيراً؟', a: 'أحياناً. فالخصم الصغير مع باقة قوية أو هدية أو توصيل مجاني قد ينافس جيداً، خصوصاً مع العملاء الذين يعرفونك. ركّز الميزانية على جمهورك أنت بدل منافسة الجميع.' },
        { q: 'ماذا أقيس بعد الموسم؟', a: 'الطلبات، والعملاء الجدد، والهامش بعد الخصومات والتوصيل، والمرتجعات، وعدد العملاء الجدد الذين يشترون مجدداً في الأسابيع التالية. فالإيراد وحده قد يخفي أسبوعاً خاسراً.' },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────── 5. AI content writing in Arabic
  'ai-content-writing-arabic': {
    updated: '2026-12-22',
    body: {
      en: [
        { h: 'A brief that gets better Arabic from AI', ul: [
          'Who the reader is: country, age range, what they already know',
          'The dialect or register: Modern Standard Arabic, Saudi, Egyptian or Gulf, and how formal',
          'The single message and the action you want',
          'The facts allowed, pasted in, and an instruction not to add any others',
          'Examples of your brand’s past writing, so the tone matches',
          'Words and claims to avoid, such as superlatives or promises you cannot keep',
        ] },
        { h: 'Signs that Arabic copy was translated, not written', ul: [
          'Sentences that follow English word order and feel long and stiff',
          'Literal idioms that do not exist in Arabic',
          'Mixed dialects in the same piece, or Standard Arabic where the audience expects dialect',
          'English punctuation habits, such as English quotation marks instead of «»',
          'Generic phrases that could belong to any brand in any country',
        ] },
        { h: 'What to check before anything is published', ol: [
          'Every fact, number and name, against a source you trust',
          'That no claim promises results you cannot guarantee',
          'Spelling, grammar and the right dialect for the audience',
          'That the piece says something specific to your brand',
          'Legal or regulatory points for your sector, when they apply',
        ] },
        { h: 'Using AI for SEO and AI answers without hurting your site', p: [
          'Search engines and AI assistants reward content that answers a real question clearly and shows real experience. Pages produced in bulk, with thin or repeated content, rarely help and can weaken how your whole site is judged.',
          'Use AI to research questions, structure the answer and draft, then add what only your team knows: examples from your work, your process and your view. That is the part a reader, a search engine or an AI assistant cannot find anywhere else.',
        ] },
        { h: 'Where human writers matter most', ul: [
          'Headlines, hooks and slogans that carry the brand',
          'Ad copy in dialect, where tone decides whether people stop',
          'Sensitive topics: health, finance, religion and culture',
          'Anything with figures, legal claims or customer quotes',
        ] },
      ],
      ar: [
        { h: 'ملخص يحسّن العربية التي يكتبها الذكاء الاصطناعي', ul: [
          'من القارئ: البلد، والفئة العمرية، وما يعرفه مسبقاً',
          'اللهجة أو المستوى: الفصحى المعاصرة، أو السعودية، أو المصرية، أو الخليجية، ودرجة الرسمية',
          'الرسالة الواحدة، والفعل الذي تريده من القارئ',
          'الحقائق المسموح بها، ملصوقة في الملخص، مع تعليمات بعدم إضافة غيرها',
          'أمثلة من كتابات علامتك السابقة، ليتطابق الأسلوب',
          'كلمات وادعاءات يجب تجنبها، مثل صيغ التفضيل أو الوعود التي لا تستطيع الوفاء بها',
        ] },
        { h: 'علامات تدل على أن النص مترجم لا مكتوب بالعربية', ul: [
          'جمل تتبع ترتيب الكلمات الإنجليزي، فتبدو طويلة وجامدة',
          'تعابير مترجمة حرفياً لا وجود لها في العربية',
          'خلط لهجات في النص نفسه، أو فصحى حيث يتوقع الجمهور اللهجة',
          'عادات ترقيم إنجليزية، مثل علامات التنصيص الإنجليزية بدل «»',
          'عبارات عامة تصلح لأي علامة تجارية في أي بلد',
        ] },
        { h: 'ماذا تراجع قبل أي نشر؟', ol: [
          'كل حقيقة ورقم واسم، مقارنةً بمصدر تثق به',
          'أن لا يعد أي ادعاء بنتائج لا تستطيع ضمانها',
          'الإملاء والنحو، واللهجة المناسبة للجمهور',
          'أن يقول النص شيئاً خاصاً بعلامتك',
          'النقاط القانونية أو التنظيمية في قطاعك عند الحاجة',
        ] },
        { h: 'استخدام الذكاء الاصطناعي في تحسين الظهور دون الإضرار بموقعك', p: [
          'محركات البحث ومساعدات الذكاء الاصطناعي تكافئ المحتوى الذي يجيب عن سؤال حقيقي بوضوح ويُظهر خبرة حقيقية. أما الصفحات المنتجة بالجملة، بمحتوى ضعيف أو مكرر، فنادراً ما تفيد، وقد تُضعف تقييم الموقع كله.',
          'استخدم الذكاء الاصطناعي في البحث عن الأسئلة وترتيب الإجابة والمسودة، ثم أضف ما يعرفه فريقك وحده: أمثلة من عملك، وطريقة عملك، ورأيك. هذا هو الجزء الذي لا يجده القارئ ولا محرك البحث ولا مساعد الذكاء الاصطناعي في أي مكان آخر.',
        ] },
        { h: 'أين يكون الكاتب البشري أهم؟', ul: [
          'العناوين والجمل الافتتاحية والشعارات التي تحمل العلامة',
          'نصوص الإعلانات باللهجة، حيث تحدد النبرة هل يتوقف الناس',
          'الموضوعات الحساسة: الصحة والمال والدين والثقافة',
          'كل ما فيه أرقام أو ادعاءات قانونية أو اقتباسات من عملاء',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which is better for Arabic: Standard Arabic or dialect?', a: 'It depends on the channel and the audience. Websites, articles and formal brand pages usually read best in Modern Standard Arabic; social posts and ads often work better in the dialect your customers speak. Choose one per piece and keep it consistent.' },
        { q: 'Should we tell customers when content was written with AI?', a: 'What matters most is that the content is accurate, useful and reviewed by a person who stands behind it. Follow the rules of each platform and your sector, and never present AI-generated people or quotes as real.' },
        { q: 'Can AI replace a content team?', a: 'It can make a good team faster, especially at research and first drafts. It does not replace the judgement, market knowledge and native writing that make content worth reading.' },
      ],
      ar: [
        { q: 'أيهما أفضل للعربية: الفصحى أم اللهجة؟', a: 'يعتمد على القناة والجمهور. المواقع والمقالات والصفحات الرسمية تُقرأ غالباً أفضل بالفصحى المعاصرة، ومنشورات التواصل والإعلانات تنجح كثيراً باللهجة التي يتحدثها عملاؤك. اختر واحدة لكل نص والتزم بها.' },
        { q: 'هل نخبر العملاء أن المحتوى كُتب بالذكاء الاصطناعي؟', a: 'الأهم أن يكون المحتوى دقيقاً ومفيداً، وأن يراجعه شخص يتحمّل مسؤوليته. اتبع قواعد كل منصة وقطاعك، ولا تقدّم أبداً أشخاصاً أو اقتباسات من صنع الذكاء الاصطناعي على أنها حقيقية.' },
        { q: 'هل يمكن أن يحل الذكاء الاصطناعي محل فريق المحتوى؟', a: 'يمكنه أن يجعل الفريق الجيد أسرع، خصوصاً في البحث والمسودات الأولى. لكنه لا يحل محل التقدير ومعرفة السوق والكتابة الأصيلة التي تجعل المحتوى يستحق القراءة.' },
      ],
    },
  },
};
