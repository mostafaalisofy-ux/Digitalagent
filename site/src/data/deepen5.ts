// Deepened articles, batch 5 (SEO + GEO, 2026-12-24, D-068): ten held articles with the highest buyer intent, deepened and opened.
// Same rules as deepen.ts: approved facts only, no market statistics or prices without a cited source, no guarantees,
// illustrative examples labelled as such, Arabic written natively.
import type { Lang } from '../config/site';
import type { Block } from './articles';

type Faq = { q: string; a: string };
export const DEEPEN5: Record<string, { updated: string; body: Record<Lang, Block[]>; faqs: Record<Lang, Faq[]> }> = {

  'ad-campaign-management': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'What a manager does every week', ol: [
          'Checks that tracking still records purchases and leads correctly, because a broken pixel misleads every later decision',
          'Reads cost per result and result volume for each campaign, ad set and creative, not only the account total',
          'Moves budget toward what is producing results and reduces what is not, in gradual steps',
          'Pauses tired creative and adds new versions, each testing one idea',
          'Reads comments and messages, which often explain why a campaign is or is not working',
          'Writes a short note: what changed, why, and what will be decided next',
        ] },
        { h: 'What to agree before campaigns start', ul: [
          'The one number that matters: orders, qualified leads or revenue',
          'The maximum you can pay for that result and still make money',
          'Who owns the ad accounts, pixel and page. They should be yours',
          'How often you receive a report and who approves creative',
          'What happens when results are weak: what changes, and after how long',
        ] },
      ],
      ar: [
        { h: 'ماذا يفعل مدير الحملة كل أسبوع؟', ol: [
          'يتأكد أن القياس ما زال يسجّل المشتريات والعملاء بشكل صحيح، لأن بكسل معطلاً يضلل كل قرار بعده',
          'يقرأ تكلفة النتيجة وعدد النتائج لكل حملة ومجموعة إعلانية وتصميم، لا إجمالي الحساب فقط',
          'ينقل الميزانية نحو ما يأتي بنتائج ويقلل ما لا يأتي بها، على خطوات متدرجة',
          'يوقف التصاميم التي استُهلكت ويضيف نسخاً جديدة، كل منها يختبر فكرة واحدة',
          'يقرأ التعليقات والرسائل، وكثيراً ما تفسر لماذا تنجح الحملة أو لا',
          'يكتب ملاحظة قصيرة: ما الذي تغيّر ولماذا وما القرار القادم',
        ] },
        { h: 'ما الذي تتفق عليه قبل بدء الحملات؟', ul: [
          'الرقم الواحد المهم: الطلبات أو العملاء المؤهلون أو الإيراد',
          'أقصى ما تقدر على دفعه مقابل تلك النتيجة وتبقى رابحاً',
          'من يملك الحسابات الإعلانية والبكسل والصفحة. يجب أن تكون ملكك',
          'كل كم يصلك تقرير ومن يعتمد المحتوى',
          'ماذا يحدث إذا كانت النتائج ضعيفة: ما الذي يتغير وبعد كم من الوقت',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'How long before a campaign can be judged?', a: 'Long enough to collect a reasonable number of results. Judging after a day or two usually means judging noise, so agree a review point in advance that fits your budget and sales volume.' },
        { q: 'What access should I give an agency?', a: 'Give role-based access to your own business manager and accounts rather than sharing passwords, and keep yourself as the admin.' },
      ],
      ar: [
        { q: 'بعد كم يمكن الحكم على الحملة؟', a: 'بعد ما تجمع عدداً معقولاً من النتائج. الحكم بعد يوم أو يومين غالباً حكم على ضجيج، لذلك اتفق على موعد مراجعة يناسب ميزانيتك وحجم مبيعاتك.' },
        { q: 'ما الصلاحيات التي أعطيها للوكالة؟', a: 'امنح صلاحيات حسب الدور على مدير أعمالك وحساباتك أنت بدل مشاركة كلمات المرور، وابقَ أنت المدير الأعلى.' },
      ],
    },
  },

  'facebook-instagram-sponsored-ads': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Before you spend anything', ul: [
          'A business portfolio and an ad account that are yours, with two-factor authentication on',
          'The Meta pixel on your store or site, with a test purchase to confirm it records the value',
          'A payment method and a spending limit you can check',
          'A clear offer and a landing page that says the same thing as the ad',
          'Someone who answers messages quickly if you run click-to-message ads',
        ] },
        { h: 'Choosing the objective', ul: [
          'Sales: when you have an online store and purchases are tracked',
          'Leads: when you sell a service and want a form or a conversation',
          'Messages: when customers usually ask before they buy, common with WhatsApp',
          'Awareness or traffic: useful for a new brand, but they are not proof of demand',
        ] },
      ],
      ar: [
        { h: 'قبل أن تنفق أي شيء', ul: [
          'محفظة أعمال وحساب إعلاني باسمك أنت، مع تفعيل المصادقة الثنائية',
          'بكسل Meta على متجرك أو موقعك، مع طلب تجريبي للتأكد أنه يسجل قيمة الشراء',
          'وسيلة دفع وحد إنفاق تستطيع مراجعته',
          'عرض واضح وصفحة هبوط تقول ما يقوله الإعلان',
          'شخص يرد على الرسائل بسرعة إن كنت تعلن للمحادثة',
        ] },
        { h: 'اختيار هدف الحملة', ul: [
          'المبيعات: عندما يكون لديك متجر إلكتروني والمشتريات مقاسة',
          'العملاء المحتملون: عندما تبيع خدمة وتريد نموذجاً أو محادثة',
          'الرسائل: عندما يسأل العملاء عادة قبل الشراء، وهذا شائع مع واتساب',
          'الوعي أو الزيارات: مفيدة لعلامة جديدة، لكنها ليست دليلاً على وجود طلب',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Why was my ad rejected?', a: 'Usually because of the content or the landing page: restricted products, exaggerated claims, personal attributes or a page that does not match. Read the reason shown, fix it and request a review.' },
      ],
      ar: [
        { q: 'لماذا رُفض إعلاني؟', a: 'غالباً بسبب المحتوى أو صفحة الهبوط: منتجات مقيّدة، أو ادعاءات مبالغ فيها، أو الإشارة لصفات شخصية، أو صفحة لا تطابق الإعلان. اقرأ السبب المعروض وأصلحه واطلب مراجعة.' },
      ],
    },
  },

  'how-to-define-your-target-audience': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A filled-in example', p: ['Illustrative only. A store selling modest workwear for women might write it like this:'], ul: [
          'Who: working women who want to look polished without spending long choosing',
          'Problem: most options are either formal and hot, or casual and not suited to the office',
          'Trigger: a new job, a new season or a work event',
          'Doubt before buying: fit and fabric, and whether returns are easy',
          'Where they see it: Instagram and TikTok, and recommendations from colleagues',
          'Message: comfortable, office-ready pieces with a clear size guide and easy exchange',
        ] },
        { h: 'Test it against real sales', p: ['A written audience is a guess until orders confirm it. After a few weeks, compare who you described with who bought: city, age range in the platform reports, the products they chose and the questions they asked. Change the description, then the ads, to match what you learn.'] },
      ],
      ar: [
        { h: 'مثال مكتمل', p: ['للتوضيح فقط. متجر يبيع ملابس عمل محتشمة للنساء قد يكتبها هكذا:'], ul: [
          'من: نساء عاملات يردن مظهراً أنيقاً دون وقت طويل في الاختيار',
          'المشكلة: أغلب الخيارات إما رسمية وحارة، أو كاجوال لا تناسب المكتب',
          'الدافع: وظيفة جديدة أو موسم جديد أو مناسبة عمل',
          'التردد قبل الشراء: المقاس والقماش، وسهولة الاسترجاع',
          'أين ترى الإعلان: إنستغرام وتيك توك، وتوصيات الزميلات',
          'الرسالة: قطع مريحة تناسب المكتب، بدليل مقاسات واضح واستبدال سهل',
        ] },
        { h: 'اختبر الوصف أمام المبيعات الفعلية', p: ['وصف الجمهور المكتوب تخمين حتى تؤكده الطلبات. بعد بضعة أسابيع قارن من وصفت بمن اشترى: المدينة، والفئة العمرية في تقارير المنصة، والمنتجات التي اختاروها، والأسئلة التي سألوها. غيّر الوصف ثم الإعلانات بحسب ما تعلمت.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I target narrow interests or broad audiences?', a: 'Test both. Broad audiences with strong, specific creative often work well because the ad itself selects the buyer, while narrow audiences help when your product suits a very defined group.' },
      ],
      ar: [
        { q: 'هل أستهدف اهتمامات ضيقة أم جمهوراً واسعاً؟', a: 'اختبر الاثنين. الجمهور الواسع مع تصميم قوي ومحدد ينجح كثيراً لأن الإعلان نفسه يختار المشتري، والجمهور الضيق يفيد عندما يناسب منتجك فئة محددة جداً.' },
      ],
    },
  },

  'landing-page-that-converts': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'What to put at the top of the page', ul: [
          'One headline that repeats the promise of the ad',
          'One line that says who it is for and what they get',
          'The price or a clear way to get it',
          'One main button, and only one job for it',
          'A real photo or video of the product or the work',
        ] },
        { h: 'Speed and mobile first', p: ['Most visitors from social ads arrive on a phone, often on mobile data. Test the page on your own phone: time how long it takes to show the headline, try the button with one hand and complete the form. Heavy images, pop-ups and long forms are the usual reasons visitors leave.'] },
      ],
      ar: [
        { h: 'ماذا تضع في أعلى الصفحة؟', ul: [
          'عنوان واحد يكرر وعد الإعلان',
          'سطر يقول لمن هي وماذا سيحصلون عليه',
          'السعر أو طريقة واضحة للحصول عليه',
          'زر رئيسي واحد بمهمة واحدة',
          'صورة أو فيديو حقيقي للمنتج أو العمل',
        ] },
        { h: 'السرعة والموبايل أولاً', p: ['أغلب زوار إعلانات التواصل يأتون من الهاتف، وكثيراً ببيانات الشبكة. جرّب الصفحة على هاتفك: احسب متى يظهر العنوان، واضغط الزر بيد واحدة، وأكمل النموذج. الصور الثقيلة والنوافذ المنبثقة والنماذج الطويلة هي الأسباب المعتادة لخروج الزائر.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do I need a separate landing page for each ad?', a: 'Not for each ad, but each offer or product should lead to a page that matches it. Sending every ad to the home page makes visitors search for what they were promised.' },
      ],
      ar: [
        { q: 'هل أحتاج صفحة هبوط لكل إعلان؟', a: 'ليس لكل إعلان، لكن كل عرض أو منتج يستحق صفحة تطابقه. إرسال كل الإعلانات إلى الصفحة الرئيسية يجبر الزائر على البحث عمّا وُعد به.' },
      ],
    },
  },

  'why-ad-platforms-and-your-store-disagree': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A simple way to check', p: ['Illustrative numbers only. In one month the store records 200 orders, while Meta reports 150 purchases and Google reports 90. Added together that is 240, more than the store sold, because both can claim the same order.'], ul: [
          'Use the store’s own total as the truth for how many orders exist',
          'Use each platform’s figure to compare its own campaigns, not to add up',
          'Record a source on each order where you can, using UTM links',
          'Watch blended return: total store revenue divided by total ad spend, over the same period',
        ] },
      ],
      ar: [
        { h: 'طريقة بسيطة للتحقق', p: ['الأرقام للتوضيح فقط. في شهر يسجّل المتجر 200 طلب، بينما تقرير Meta يقول 150 عملية شراء وتقرير Google يقول 90. مجموعهما 240، أكثر مما باعه المتجر، لأن المنصتين قد تحسبان الطلب نفسه.'], ul: [
          'اعتمد إجمالي المتجر كحقيقة لعدد الطلبات',
          'استخدم رقم كل منصة للمقارنة بين حملاتها، لا لجمعه مع غيره',
          'سجّل مصدر كل طلب ما أمكن باستخدام روابط UTM',
          'راقب العائد المجمّع: إجمالي إيراد المتجر مقسوماً على إجمالي الإنفاق الإعلاني في الفترة نفسها',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does the gap mean the platform is lying?', a: 'No. It means each platform credits a sale it touched, with its own time windows and rules. The figures are estimates for optimisation, not the store’s accounts.' },
      ],
      ar: [
        { q: 'هل يعني الفرق أن المنصة تكذب؟', a: 'لا. يعني أن كل منصة تنسب لنفسها عملية شاركت فيها، بنوافذ زمنية وقواعد خاصة بها. الأرقام تقديرات للتحسين، وليست دفاتر المتجر.' },
      ],
    },
  },

  'cac-vs-ltv': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Use margin, not revenue', p: ['A customer who spends SAR 900 over a year is not worth SAR 900 if the product and delivery cost most of it. Work with the margin that remains after product cost, delivery, payment fees and returns. Illustrative example: SAR 900 of orders with a 40% margin leaves SAR 360 of value to weigh against what it cost to win the customer.'] },
        { h: 'Ways to improve the ratio', ul: [
          'Raise the average order with bundles and useful add-ons',
          'Bring first-time buyers back with useful follow-up, not only discounts',
          'Cut the cost of returns with clearer sizes and descriptions',
          'Improve checkout so fewer paid visitors are lost',
          'Test creative so the same budget brings more buyers',
        ] },
      ],
      ar: [
        { h: 'احسب بالهامش لا بالإيراد', p: ['العميل الذي ينفق 900 ريال خلال سنة لا تساوي قيمته 900 ريال إذا كان المنتج والتوصيل يأكلان معظمها. احسب بالهامش المتبقي بعد تكلفة المنتج والتوصيل ورسوم الدفع والمرتجعات. مثال توضيحي: طلبات بقيمة 900 ريال بهامش 40% تترك 360 ريالاً تُقارن بما كلفك كسب العميل.'] },
        { h: 'طرق تحسين النسبة', ul: [
          'ارفع متوسط الطلب بالباقات والإضافات المفيدة',
          'أعد المشترين لأول مرة بمتابعة مفيدة، لا بالخصومات وحدها',
          'قلّل تكلفة المرتجعات بمقاسات ووصف أوضح',
          'حسّن خطوات الدفع ليضيع عدد أقل من الزوار المدفوعين',
          'اختبر التصاميم لتجلب الميزانية نفسها مشترين أكثر',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Over what period should LTV be calculated?', a: 'Use a period you can actually observe, such as 6 or 12 months. A short, real number is more useful than a long guess.' },
      ],
      ar: [
        { q: 'على أي مدة أحسب قيمة العميل؟', a: 'استخدم مدة تستطيع رصدها فعلاً، مثل 6 أو 12 شهراً. رقم قصير وحقيقي أنفع من تخمين طويل.' },
      ],
    },
  },

  'how-to-write-a-marketing-brief': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A filled-in example', p: ['Illustrative only.'], ul: [
          'Business: an online store for home fragrances in Saudi Arabia',
          'Objective: more orders in the next three months, especially before the season',
          'Audience: people who buy gifts and people who scent their homes daily',
          'Current situation: ads run but the cost per order is rising',
          'What we have: product photos, a Salla store and an ad account in our name',
          'Budget and timing: a monthly ad budget and a season date to plan around',
          'Decision maker: one person who approves creative within two days',
        ] },
        { h: 'Send these with the brief', ul: ['Access to the ad accounts and analytics, by role', 'The last few months of sales by product', 'Margins, or at least which products you can discount', 'What has been tried and what happened'] },
      ],
      ar: [
        { h: 'مثال مكتمل', p: ['للتوضيح فقط.'], ul: [
          'النشاط: متجر إلكتروني لمعطرات المنزل في السعودية',
          'الهدف: طلبات أكثر خلال ثلاثة أشهر، وخصوصاً قبل الموسم',
          'الجمهور: من يشتري الهدايا ومن يعطّر بيته يومياً',
          'الوضع الحالي: الإعلانات شغالة لكن تكلفة الطلب ترتفع',
          'ما لدينا: صور المنتجات ومتجر على سلة وحساب إعلاني باسمنا',
          'الميزانية والتوقيت: ميزانية إعلانية شهرية وتاريخ موسم نخطط حوله',
          'صاحب القرار: شخص واحد يعتمد المحتوى خلال يومين',
        ] },
        { h: 'أرسل هذه مع البريف', ul: ['صلاحية الحسابات الإعلانية وأدوات التحليل بحسب الدور', 'مبيعات الأشهر الأخيرة حسب المنتج', 'هوامش الربح، أو على الأقل المنتجات التي تقدر على خصمها', 'ما جُرّب سابقاً وما حدث'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Who should write the brief?', a: 'The person who knows the business goal and can approve decisions. An agency can help sharpen it, but it cannot know your margins or priorities without you.' },
      ],
      ar: [
        { q: 'من يكتب البريف؟', a: 'من يعرف هدف العمل ويقدر على اتخاذ القرار. الوكالة تساعد في صقله، لكنها لا تعرف هوامشك ولا أولوياتك من دونك.' },
      ],
    },
  },

  'social-media-content-plan': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'A sample week', p: ['A starting point to adapt, not a rule.'], ul: [
          'Monday: answer a question buyers ask before they order',
          'Tuesday: show the product being used or made',
          'Wednesday: a customer story or review, with permission',
          'Thursday: an offer or new arrival with one clear action',
          'Weekend: something light that shows your brand’s personality',
        ] },
        { h: 'Make the plan survive real life', ul: [
          'Film several videos in one session rather than one a day',
          'Keep two or three posts ready for days when nothing is ready',
          'Name one person who approves, with a deadline',
          'Leave room for occasions and news, and drop a planned post without guilt',
        ] },
      ],
      ar: [
        { h: 'أسبوع نموذجي', p: ['نقطة بداية تعدّلها، لا قاعدة.'], ul: [
          'الاثنين: أجب عن سؤال يسأله المشترون قبل الطلب',
          'الثلاثاء: أظهر المنتج أثناء الاستخدام أو التصنيع',
          'الأربعاء: قصة عميل أو تقييم، بعد إذنه',
          'الخميس: عرض أو منتج جديد بإجراء واحد واضح',
          'نهاية الأسبوع: شيء خفيف يُظهر شخصية علامتك',
        ] },
        { h: 'اجعل الخطة تصمد أمام الواقع', ul: [
          'صوّر عدة فيديوهات في جلسة واحدة بدل فيديو كل يوم',
          'جهّز منشورين أو ثلاثة للأيام التي لا يكون فيها شيء جاهز',
          'سمِّ شخصاً واحداً يعتمد، بموعد نهائي',
          'اترك مساحة للمناسبات والأحداث، واحذف منشوراً مخططاً دون حرج',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I write captions in dialect or Standard Arabic?', a: 'Match the voice to the platform and audience: dialect for everyday social content, Modern Standard Arabic where trust and formality matter. Pick one and stay consistent within a series.' },
      ],
      ar: [
        { q: 'هل أكتب التعليقات بالعامية أم بالفصحى؟', a: 'اختر الصوت بحسب المنصة والجمهور: العامية لمحتوى التواصل اليومي، والفصحى حيث تهم الثقة والرسمية. اختر واحداً وثبّت عليه داخل السلسلة.' },
      ],
    },
  },

  'social-media-kpis-beyond-likes': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Which number answers which question', ul: [
          'Are new people seeing us? Reach to non-followers',
          'Is the content worth keeping? Saves and shares',
          'Did they stay? Watch time and the drop-off point in videos',
          'Did it start a conversation? Comments and messages',
          'Did it bring buyers? Link clicks, profile visits and orders from tagged links',
        ] },
        { h: 'Tag your links', p: ['Add UTM parameters to the links in your bio, stories and ads so your analytics shows which channel and campaign each visit came from. Without this, social traffic is often counted as “direct” and its value disappears from your reports.'] },
      ],
      ar: [
        { h: 'أي رقم يجيب عن أي سؤال؟', ul: [
          'هل يشاهدنا أناس جدد؟ الوصول لغير المتابعين',
          'هل المحتوى يستحق الاحتفاظ؟ مرات الحفظ والمشاركة',
          'هل أكملوا المشاهدة؟ وقت المشاهدة ونقطة الانسحاب في الفيديو',
          'هل بدأ محادثة؟ التعليقات والرسائل',
          'هل جلب مشترين؟ نقرات الرابط وزيارات الملف الشخصي والطلبات من الروابط المعلّمة',
        ] },
        { h: 'علّم روابطك', p: ['أضف معاملات UTM إلى روابط البايو والقصص والإعلانات ليُظهر تحليل موقعك من أي قناة وحملة جاءت كل زيارة. من دون ذلك تُحسب زيارات التواصل غالباً «مباشرة» وتختفي قيمتها من تقاريرك.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I delete posts with low numbers?', a: 'Usually not. Look for the pattern across several posts and change the next ones; one weak post says little by itself.' },
      ],
      ar: [
        { q: 'هل أحذف المنشورات ضعيفة الأرقام؟', a: 'غالباً لا. ابحث عن النمط في عدة منشورات وغيّر القادمة؛ منشور ضعيف واحد لا يقول الكثير.' },
      ],
    },
  },

  'real-estate-marketing': {
    updated: '2026-12-24',
    body: {
      en: [
        { h: 'Qualify before the sales team calls', p: ['A form that asks two or three useful questions saves time for both sides. For property these might be the budget range, the preferred area and whether the buyer is looking to live in the property or invest. Too many questions lower the number of leads, so keep only the ones that change what the salesperson does.'] },
        { h: 'What each project needs', ul: [
          'A page per project with plans, location, payment options and real photos',
          'Honest renders clearly marked as renders, not as finished units',
          'A WhatsApp route answered during the hours people actually enquire',
          'A simple record of each lead: source, stage and next step',
        ] },
      ],
      ar: [
        { h: 'أهّل العميل قبل أن يتصل فريق المبيعات', p: ['نموذج يسأل سؤالين أو ثلاثة مفيدة يوفر وقت الطرفين. في العقار قد تكون: نطاق الميزانية، والحي المفضل، وهل يريد المشتري السكن أم الاستثمار. كثرة الأسئلة تقلل عدد العملاء، فاحتفظ فقط بما يغيّر تصرف موظف المبيعات.'] },
        { h: 'ما يحتاجه كل مشروع', ul: [
          'صفحة لكل مشروع بالمخططات والموقع وخيارات الدفع وصور حقيقية',
          'تصاميم تخيلية صادقة يُكتب عليها أنها تخيلية، لا كأنها وحدات جاهزة',
          'قناة واتساب يُرَدّ عليها في الساعات التي يسأل فيها الناس فعلاً',
          'سجل بسيط لكل عميل: المصدر والمرحلة والخطوة القادمة',
        ] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which platforms work for real estate?', a: 'It depends on the project and the buyer. Search ads catch people already looking, while Meta, Snapchat and TikTok build interest; measure each by qualified leads and site visits, not form fills alone.' },
      ],
      ar: [
        { q: 'أي المنصات تناسب العقار؟', a: 'بحسب المشروع والمشتري. إعلانات البحث تلتقط من يبحث بالفعل، وMeta وسناب شات وتيك توك تبني الاهتمام؛ قِس كل منصة بالعملاء المؤهلين والزيارات الميدانية، لا بعدد النماذج وحدها.' },
      ],
    },
  },
};
