// Deepened articles, batch 7 (SEO + GEO, 2026-12-30, D-072): five held buyer-intent articles (store, restaurant, perfume, retention),
// deepened and opened after the Search Console check. Same rules as deepen.ts: approved facts only, no market statistics or prices
// without a cited source, no guarantees, illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN7: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  'product-photography-for-online-stores': {
    updated: '2026-12-30',
    body: {
      en: [
        { h: 'Plan the shoot before the camera', p: ['A short shot list saves more time than better equipment. List the products, the angles each one needs, where every image will be used (product page, ads, social posts, marketplaces) and the sizes each place asks for. Start with the products that bring most of your orders, then work down the catalogue.'], ul: [
          'One row per product: name, colours, sizes and the features a picture must prove',
          'The questions buyers ask on WhatsApp, so a picture can answer them',
          'Vertical, square and wide crops planned at the time of shooting, not after',
          'A file name with the product code, so images do not get mixed up on upload',
        ] },
        { h: 'Editing without misleading', p: ['Edit for consistency: the same white balance, margins and framing across a category. Removing dust or a stray thread is fair. Changing the colour, size or finish of the product is not: it brings returns and complaints. Compare the edited image with the real item in daylight before publishing.'] },
        { h: 'Know whether the new images work', p: ['Change the images on a group of products, keep a similar group as it was, and compare over the same period: add-to-cart rate, orders and return reasons. Sales also move with price, stock and ads, so note what else changed before giving the credit to the photos.'] },
      ],
      ar: [
        { h: 'خطّط للتصوير قبل الكاميرا', p: ['قائمة لقطات قصيرة توفّر وقتاً أكثر من أي معدّات أفضل. اكتب المنتجات، والزوايا التي يحتاجها كل منها، ومكان استخدام كل صورة (صفحة المنتج، الإعلانات، منشورات التواصل، المتاجر الكبرى)، والمقاس الذي يطلبه كل مكان. ابدأ بالمنتجات التي تأتي منها معظم طلباتك، ثم أكمل بقية الكتالوج.'], ul: [
          'سطر لكل منتج: الاسم، والألوان، والمقاسات، والمزايا التي يجب أن تثبتها الصورة',
          'الأسئلة التي يسألها المشترون على واتساب، لتجيب عنها صورة',
          'المقاسات العمودية والمربعة والعريضة تُحسب وقت التصوير لا بعده',
          'اسم ملف يحمل رمز المنتج حتى لا تختلط الصور عند الرفع',
        ] },
        { h: 'عدّل دون تضليل', p: ['عدّل من أجل الاتساق: توازن اللون نفسه والهوامش نفسها والإطار نفسه داخل الفئة الواحدة. إزالة ذرة غبار أو خيط زائد أمر مقبول، أما تغيير لون المنتج أو حجمه أو ملمسه فليس كذلك، لأنه يجلب المرتجعات والشكاوى. قارن الصورة المعدّلة بالمنتج الحقيقي في ضوء النهار قبل نشرها.'] },
        { h: 'اعرف هل نجحت الصور الجديدة', p: ['غيّر صور مجموعة من المنتجات، واترك مجموعة مشابهة كما هي، ثم قارن خلال المدة نفسها: معدل الإضافة إلى السلة، والطلبات، وأسباب الإرجاع. المبيعات تتحرك أيضاً بالسعر والمخزون والإعلانات، فسجّل ما تغيّر غير ذلك قبل أن تنسب الفضل للصور.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How many photos should a product page have?', a: 'Enough to answer the buyer’s questions: what it is, how big it is, what it is made of, how it looks in use and what comes in the box. For a simple product that may be four or five images; for furniture or fashion, usually more.' },
        { q: 'Should I use a white background for everything?', a: 'Use a plain background for the main image and for marketplaces that require it. Add real settings in the other images and in ads, where context helps people picture the product in their life.' },
      ],
      ar: [
        { q: 'كم صورة تحتاجها صفحة المنتج؟', a: 'ما يكفي للإجابة عن أسئلة المشتري: ما هو، وما حجمه، ومِمَّ صُنع، وكيف يبدو عند الاستخدام، وماذا في العلبة. قد تكفي أربع أو خمس صور لمنتج بسيط، وغالباً يحتاج الأثاث أو الأزياء إلى أكثر.' },
        { q: 'هل أستخدم خلفية بيضاء لكل الصور؟', a: 'استخدم خلفية بسيطة للصورة الرئيسية وللمتاجر الكبرى التي تشترطها، وأضف أماكن حقيقية في بقية الصور وفي الإعلانات، فالسياق يساعد المشتري على تخيّل المنتج في حياته.' },
      ],
    },
  },

  'how-to-write-product-descriptions': {
    updated: '2026-12-30',
    body: {
      en: [
        { h: 'Turn features into reasons to buy', p: ['A feature says what the product has; a benefit says why the buyer should care. Write both together. Illustrative example, for an insulated bottle:'], ul: [
          'Feature: double-wall steel. Reason: your drink stays cold on the drive to work (state the hours only if you have tested them)',
          'Feature: wide mouth. Reason: ice cubes fit and it is easy to clean',
          'Feature: 750 ml. Reason: fills a whole gym session without refilling',
        ] },
        { h: 'Answer the objections on the page', p: ['Read your WhatsApp chats, comments and return reasons for the last few months. The repeated questions about size, colour, compatibility, delivery or returns belong in the description or in a short FAQ under it. Every question answered on the page is one a buyer does not have to leave to ask.'] },
        { h: 'Start with the products that matter', p: ['You do not need to rewrite the whole catalogue in a week. Begin with the best sellers, the products you advertise and the pages with many visits and few orders. Change them, note the date, and compare add-to-cart rate and orders before and after, remembering that price, stock and ads also move the numbers.'] },
      ],
      ar: [
        { h: 'حوّل المواصفة إلى سبب للشراء', p: ['المواصفة تقول ما الذي في المنتج، والفائدة تقول لماذا يهم المشتري. اكتب الاثنين معاً. مثال توضيحي لزجاجة حافظة للحرارة:'], ul: [
          'المواصفة: جدار مزدوج من الفولاذ. السبب: يبقى مشروبك بارداً في طريقك إلى العمل (اذكر عدد الساعات فقط إذا اختبرته)',
          'المواصفة: فوهة واسعة. السبب: تتسع لمكعبات الثلج ويسهل تنظيفها',
          'المواصفة: 750 مل. السبب: تكفي تمرينك كاملاً دون إعادة تعبئة',
        ] },
        { h: 'أجب عن الاعتراضات داخل الصفحة', p: ['راجع محادثات واتساب والتعليقات وأسباب الإرجاع في الأشهر الماضية. الأسئلة المتكررة عن المقاس أو اللون أو التوافق أو التوصيل أو الإرجاع مكانها الوصف، أو أسئلة شائعة قصيرة تحته. كل سؤال تجيب عنه الصفحة سؤال لا يضطر المشتري للخروج ليطرحه.'] },
        { h: 'ابدأ بالمنتجات المهمة', p: ['لا تحتاج إلى إعادة كتابة الكتالوج كله في أسبوع. ابدأ بالأكثر مبيعاً، والمنتجات التي تعلن عنها، والصفحات التي تزورها أعداد كبيرة وتطلب منها قلة. غيّرها وسجّل التاريخ، ثم قارن معدل الإضافة إلى السلة والطلبات قبل وبعد، مع تذكّر أن السعر والمخزون والإعلانات تحرّك الأرقام أيضاً.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should the Arabic description be a translation of the English one?', a: 'No. Write each one for its reader, with the words that reader searches for. Keep the facts identical: sizes, materials, warranty and delivery.' },
        { q: 'Do product descriptions help with Google?', a: 'They can. A unique description that uses the words buyers search for gives the page something to rank for. A description copied from the supplier appears on many sites, so it gives search engines little reason to choose yours.' },
      ],
      ar: [
        { q: 'هل يكون الوصف العربي ترجمة للإنجليزي؟', a: 'لا. اكتب كل وصف لقارئه، بالكلمات التي يبحث بها، وأبقِ المعلومات متطابقة: المقاسات والخامات والضمان والتوصيل.' },
        { q: 'هل يساعد وصف المنتج في جوجل؟', a: 'نعم، يمكن أن يساعد. الوصف الأصلي الذي يستخدم كلمات المشترين يعطي الصفحة ما تظهر من أجله. أما الوصف المنسوخ من المورّد فيتكرر في مواقع كثيرة، فلا يجد محرك البحث سبباً لاختيار صفحتك.' },
      ],
    },
  },

  'restaurant-marketing-on-delivery-apps': {
    updated: '2026-12-30',
    body: {
      en: [
        { h: 'Work out the profit per order first', p: ['An app order is not worth the same as an order at the counter. Before any discount or paid placement, subtract from the selling price the food and packaging cost, the app’s commission and fees as written in your contract, your share of the discount and the advertising cost per order. If the result is small or negative, more orders will not fix it. Change the price, the combo or the offer.'] },
        { h: 'A weekly routine that takes an hour', ul: [
          'Read the new reviews and reply to complaints, then fix the cause in the kitchen or packaging',
          'Check cancelled orders and unavailable items',
          'Compare preparation time at busy hours with what the app promises the customer',
          'Look at which dishes are viewed but not ordered, and change the photo or description',
          'Review what each offer or placement cost and how many orders it brought',
        ] },
        { h: 'Turn app customers into your own', p: ['Follow each app’s terms about contacting customers and what you may put in the bag. Where allowed, make your name easy to remember: clear packaging, your Instagram handle and an active Google Business Profile with your menu, hours and photos. People who search your name later can then order, visit or message you directly.'] },
      ],
      ar: [
        { h: 'احسب ربح الطلب أولاً', p: ['طلب التطبيق لا يساوي طلباً من داخل المطعم. قبل أي خصم أو مساحة مدفوعة، اطرح من سعر البيع تكلفة الطعام والتغليف، وعمولة التطبيق ورسومه كما في عقدك، ونصيبك من الخصم، وتكلفة الإعلان لكل طلب. إذا كان الناتج قليلاً أو سالباً فلن تصلحه زيادة الطلبات، بل تعديل السعر أو الوجبة المجمعة أو العرض.'] },
        { h: 'روتين أسبوعي يأخذ ساعة', ul: [
          'اقرأ التقييمات الجديدة ورد على الشكاوى، ثم عالج سببها في المطبخ أو التغليف',
          'راجع الطلبات الملغاة والأصناف غير المتوفرة',
          'قارن وقت التحضير في ساعات الذروة بما يعد به التطبيق العميل',
          'انظر إلى الأطباق التي تُشاهَد ولا تُطلب، وغيّر صورتها أو وصفها',
          'راجع تكلفة كل عرض أو مساحة مدفوعة وعدد الطلبات التي جاءت منها',
        ] },
        { h: 'حوّل عميل التطبيق إلى عميلك', p: ['التزم بشروط كل تطبيق في التواصل مع العملاء وفي ما يمكنك وضعه داخل الكيس. وحيث يُسمح بذلك، اجعل اسمك سهل التذكّر: تغليف واضح، وحسابك على إنستغرام، وملف نشط على جوجل فيه المنيو والمواعيد والصور. من يبحث عن اسمك لاحقاً يستطيع أن يطلب أو يزور أو يراسلك مباشرة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should menu prices on apps differ from the prices in the restaurant?', a: 'It depends on your contract with each app and on local consumer rules, so check both before setting a different price. If you do, be ready to explain it to customers.' },
        { q: 'Should a new restaurant join every delivery app?', a: 'Start with the one or two your customers in the area use, run them well, and add another when the kitchen can handle more orders without delays.' },
      ],
      ar: [
        { q: 'هل تختلف أسعار المنيو في التطبيقات عنها في المطعم؟', a: 'يعتمد ذلك على عقدك مع كل تطبيق وعلى أنظمة حماية المستهلك المحلية، فراجع الاثنين قبل تحديد سعر مختلف. وإن فعلت، فكن مستعداً لتوضيح السبب للعملاء.' },
        { q: 'هل ينضم المطعم الجديد إلى كل تطبيقات التوصيل؟', a: 'ابدأ بتطبيق أو اثنين يستخدمهما عملاؤك في منطقتك، وأدرهما جيداً، ثم أضف غيرهما حين يستطيع المطبخ استقبال طلبات أكثر دون تأخير.' },
      ],
    },
  },

  'perfume-marketing': {
    updated: '2026-12-30',
    body: {
      en: [
        { h: 'A product page that helps someone choose', ul: [
          'The bottle, the box and the size next to a hand, so the volume is clear',
          'Notes and scent family at the top, then when and where to wear it',
          'Concentration as printed on the bottle, without promising how many hours it lasts for everyone',
          'A “if you like this, try that” link between your own scents',
          'Delivery, gift wrapping and the return rule for opened bottles, in plain words',
        ] },
        { h: 'Say what you can prove', p: ['Do not describe your perfume with another brand’s name or claim it is identical to it, and do not promise longevity you have not tested. Ad platforms and local rules also limit some claims and comparisons, so review the copy before it runs. Disclose paid creator content, and check what licence or permit your market requires of creators.'] },
        { h: 'Plan around the seasons of giving', p: ['Ramadan, the two Eids, national days and wedding season change who is buying: often someone choosing for another person. Prepare gift sets, a short “for him, for her, for a parent” guide and early delivery cut-off dates, and have stock and creative ready weeks before the date.'] },
      ],
      ar: [
        { h: 'صفحة منتج تساعد على الاختيار', ul: [
          'الزجاجة والعلبة والحجم بجوار اليد، ليتضح مقدار العبوة',
          'المكونات وعائلة العطر في الأعلى، ثم متى وأين يُستخدم',
          'التركيز كما هو مكتوب على الزجاجة، دون وعد بعدد ساعات ثبات ينطبق على الجميع',
          'رابط «إن أعجبك هذا فجرّب ذاك» بين عطورك أنت',
          'التوصيل وتغليف الهدايا وشرط إرجاع الزجاجة المفتوحة بكلمات بسيطة',
        ] },
        { h: 'قل ما تستطيع إثباته', p: ['لا تصف عطرك باسم علامة أخرى ولا تدّعِ أنه مطابق له، ولا تعد بثبات لم تختبره. منصات الإعلان والأنظمة المحلية تقيّد بعض الادعاءات والمقارنات، فراجع النص قبل نشره. وأفصح عن المحتوى المدفوع مع صنّاع المحتوى، وتأكد من الرخصة أو التصريح الذي يشترطه سوقك عليهم.'] },
        { h: 'خطّط على مواسم الإهداء', p: ['رمضان والعيدان والأيام الوطنية وموسم الأعراس تغيّر من يشتري: كثيراً ما يختار المشتري لشخص آخر. جهّز أطقم هدايا، ودليلاً قصيراً «له، ولها، وللوالدين»، وآخر موعد للتوصيل قبل المناسبة، واجعل المخزون والتصاميم جاهزة قبل التاريخ بأسابيع.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which platform is best for selling perfume?', a: 'It depends on where your buyers spend time and on your budget. Test short videos on the platforms your customers use, add search ads for people already looking, and compare cost per delivered order rather than views.' },
        { q: 'Should I offer discounts on perfume?', a: 'Sometimes, but a discovery set, a gift with purchase or gift wrapping often protects the value of the bottle better than a repeated price cut. Work out the margin of each before offering it.' },
      ],
      ar: [
        { q: 'ما أفضل منصة لبيع العطور؟', a: 'يعتمد على أين يقضي مشتروك وقتهم وعلى ميزانيتك. اختبر الفيديو القصير على المنصات التي يستخدمها عملاؤك، وأضف إعلانات البحث لمن يبحث فعلاً، وقارن تكلفة الطلب المُسلَّم لا عدد المشاهدات.' },
        { q: 'هل أقدّم خصومات على العطور؟', a: 'أحياناً، لكن طقم التجربة أو الهدية مع الشراء أو تغليف الهدايا يحفظ قيمة الزجاجة غالباً أكثر من خصم متكرر. احسب هامش كل خيار قبل طرحه.' },
      ],
    },
  },

  'customer-retention-and-loyalty': {
    updated: '2026-12-30',
    body: {
      en: [
        { h: 'A simple follow-up sequence', p: ['Write the messages once and send them at the right moment, only to customers who agreed to receive them. Illustrative sequence for an online store:'], ul: [
          'After the order: confirmation with the delivery window',
          'After delivery: how to use or care for the product, and who to message if something is wrong',
          'A few days later: ask how it went, and ask for a review',
          'Near the time it runs out or the season returns: a reminder',
          'After a long silence: something useful or new, and an easy way to stop messages',
        ] },
        { h: 'Read the numbers by group', p: ['Group customers by the month of their first order and follow how many of each group buy again. Add the first product and the channel that brought them. You may find that one offer brings many first orders and few second ones, which changes what a new customer is worth to you and how much you can pay to win one.'] },
        { h: 'Win back without training people to wait for discounts', p: ['Start with the reason they stopped: a late delivery, a missing size, no reason to return. Fix that and tell them. Keep discounts for a clear occasion, and measure the message against a similar group that did not receive it, so you know it caused the order.'] },
      ],
      ar: [
        { h: 'سلسلة متابعة بسيطة', p: ['اكتب الرسائل مرة واحدة وأرسلها في وقتها، لمن وافق على استقبالها فقط. سلسلة توضيحية لمتجر إلكتروني:'], ul: [
          'بعد الطلب: تأكيد ومعه موعد التوصيل المتوقع',
          'بعد التسليم: طريقة الاستخدام أو العناية، ولمن يراسل إن حدثت مشكلة',
          'بعد أيام: اسأله عن تجربته واطلب تقييماً',
          'قرب نفاد المنتج أو عودة الموسم: تذكير',
          'بعد غياب طويل: شيء مفيد أو جديد، وطريقة سهلة لإيقاف الرسائل',
        ] },
        { h: 'اقرأ الأرقام على مجموعات', p: ['قسّم العملاء حسب شهر أول طلب، وتابع كم يعود من كل مجموعة ليشتري. وأضف أول منتج والقناة التي جاءت بهم. قد تجد أن عرضاً ما يجلب طلبات أولى كثيرة وثانية قليلة، وهذا يغيّر قيمة العميل الجديد عندك وما يمكنك دفعه لاكتسابه.'] },
        { h: 'استعد العميل دون أن تعوّده انتظار الخصم', p: ['ابدأ بسبب توقفه: توصيل متأخر، أو مقاس غير متوفر، أو لا سبب للعودة. عالج السبب وأخبره. اجعل الخصم لمناسبة واضحة، وقارن نتيجة الرسالة بمجموعة مشابهة لم تستلمها، لتعرف هل هي سبب الطلب.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'May I send WhatsApp messages to everyone who bought from me?', a: 'Only send marketing messages to people who agreed to receive them, make stopping easy, and follow WhatsApp’s business rules and the data protection law in your market.' },
      ],
      ar: [
        { q: 'هل أرسل رسائل واتساب لكل من اشترى مني؟', a: 'أرسل الرسائل التسويقية لمن وافق على استقبالها فقط، واجعل إيقافها سهلاً، والتزم بقواعد واتساب للأعمال وبنظام حماية البيانات في سوقك.' },
      ],
    },
  },
};
