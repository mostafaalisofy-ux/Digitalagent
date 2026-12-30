// Insights (SEO + GEO, 2026-12-03): evergreen articles for buyers in Saudi Arabia and Egypt. Each article opens with a short answer
// (quotable on its own), uses question-shaped headings, and ends with FAQs. Copy rules: approved company facts only, no market
// statistics or prices without a cited source, no guarantees, no "best/leading". Arabic is written natively.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;
export interface Block { h: string; p?: string[]; ul?: string[]; ol?: string[]; table?: { head: string[]; rows: string[][] } }
export interface Article {
  slug: string; published: string; updated: string;
  topic: T;
  title: T; desc: T; h1: T;
  answer: T;                       // the short answer, first on the page
  body: Record<Lang, Block[]>;
  faqs: Record<Lang, { q: string; a: string }[]>;
  services: string[];              // related service ids
  terms: string[];                 // related glossary term ids
  keywords: Record<Lang, string[]>;
  /** Official sources for any platform figure, date or rule, with the date they were read (rendered and cited in schema). */
  sources?: { label: T; url: string; read: string }[];
}

const BASE: Article[] = [
  {
    slug: 'how-to-choose-a-digital-marketing-agency',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Choosing an agency', ar: 'اختيار الوكالة' },
    title: { en: 'How to Choose a Digital Marketing Agency: 10 Questions | SayTamm', ar: 'كيف تختار شركة تسويق إلكتروني؟ 10 أسئلة قبل التوقيع | قول تم' },
    desc: { en: 'Ten questions to ask a digital marketing agency in Saudi Arabia or Egypt before you sign: goals, measurement, account ownership, content and reporting.', ar: 'عشرة أسئلة تسألها لأي شركة تسويق إلكتروني في السعودية أو مصر قبل التوقيع: الهدف، والقياس، وملكية الحسابات، والمحتوى العربي، والتقارير، والعقد.' },
    h1: { en: 'How to choose a digital marketing agency in Saudi Arabia or Egypt', ar: 'كيف تختار شركة تسويق إلكتروني في السعودية أو مصر؟' },
    answer: {
      en: 'Choose the agency that asks about your business number first, explains how every result will be measured, keeps the ad accounts in your name, writes Arabic natively and shows real work with how its figures were measured. Lists of “best agencies” rank who paid or who published the list; the ten questions below test what matters to your business.',
      ar: 'اختر الوكالة التي تسأل أولاً عن الرقم الذي تريد تحريكه في عملك، وتشرح كيف ستُقاس كل نتيجة، وتُبقي الحسابات الإعلانية باسمك، وتكتب العربية أصلاً لا ترجمة، وتعرض أعمالاً حقيقية مع طريقة قياس أرقامها. قوائم «أفضل الشركات» ترتب من دفع أو من نشر القائمة؛ أما الأسئلة العشرة التالية فتختبر ما يهم عملك فعلاً.',
    },
    body: {
      en: [
        { h: 'Why “best agency” lists are not enough', p: ['Most ranking pages are written by the agencies on them or by directories that sell placement. They are useful for finding names, not for choosing. The right agency is the one whose way of working fits your objective, your market and your budget.'] },
        { h: 'The 10 questions to ask before you sign', ol: [
          'What business number will you be accountable for? Sales, qualified leads or revenue, not followers or reach.',
          'How will that number be measured, and from which source? The store, the CRM or the ad platform.',
          'Whose name are the ad accounts, pixels and analytics in? They should be yours.',
          'Who writes the Arabic content, and is it translated? Native Arabic reads differently from translated copy.',
          'Which markets has the team worked in? Saudi Arabia, Egypt and the Gulf differ in platforms, seasons and buying behaviour.',
          'Can I see real work, with how each figure was measured? A number without its source is a claim.',
          'What does the fee include, and is the ad budget separate? Ask for both in writing.',
          'What happens in the first 30 days? A clear start (audit, plan, tracking) beats a vague promise.',
          'How often will we review results, and what will the report contain? Look for reports that end with a decision.',
          'Will you tell us when something is not working? An agency that never says “no” to a weak offer is not a partner.',
        ] },
        { h: 'Warning signs', ul: ['Guaranteed numbers of sales or leads from ads', 'Ad accounts opened in the agency’s name', 'Results shown without dates, sources or the measurement used', 'One plan for every market and every business', 'Reports that list impressions and likes but never revenue or enquiries'] },
        { h: 'What SayTamm does differently', p: ['SayTamm plans every engagement around one business objective, keeps accounts in the client’s name, writes Arabic and English natively, and shows case studies with how each figure was measured. The team has worked across Saudi Arabia, Egypt, the UAE, Kuwait and Oman.'] },
      ],
      ar: [
        { h: 'لماذا لا تكفي قوائم «أفضل شركة تسويق»؟', p: ['أغلب صفحات الترتيب تكتبها الشركات المذكورة فيها، أو أدلة تبيع أماكن الظهور. هي مفيدة لمعرفة الأسماء، لا للاختيار. الشركة المناسبة هي التي تناسب طريقة عملها هدفك وسوقك وميزانيتك.'] },
        { h: 'الأسئلة العشرة قبل التوقيع', ol: [
          'ما الرقم التجاري الذي ستُحاسَبون عليه؟ المبيعات أو العملاء المؤهلون أو الإيراد، لا المتابعون أو الوصول.',
          'كيف سيُقاس هذا الرقم ومن أي مصدر؟ المتجر أو نظام إدارة العملاء أو المنصة الإعلانية.',
          'باسم من ستكون الحسابات الإعلانية والبكسل وأدوات التحليل؟ يجب أن تكون باسمك.',
          'من يكتب المحتوى العربي، وهل هو مترجم؟ العربية المكتوبة أصلاً تُقرأ بشكل مختلف عن المترجمة.',
          'في أي أسواق عمل الفريق؟ السعودية ومصر والخليج تختلف في المنصات والمواسم وسلوك الشراء.',
          'هل يمكنني رؤية أعمال حقيقية مع طريقة قياس كل رقم؟ الرقم بلا مصدر مجرد ادعاء.',
          'ماذا تشمل الأتعاب، وهل الميزانية الإعلانية منفصلة؟ اطلب الاثنين مكتوبين.',
          'ماذا يحدث في أول 30 يوماً؟ بداية واضحة (مراجعة وخطة وقياس) أفضل من وعد عام.',
          'كل كم سنراجع النتائج، وماذا يتضمن التقرير؟ ابحث عن تقارير تنتهي بقرار.',
          'هل ستخبروننا حين لا ينجح شيء؟ الوكالة التي لا تقول «لا» لعرض ضعيف ليست شريكاً.',
        ] },
        { h: 'علامات تحذير', ul: ['ضمان عدد محدد من المبيعات أو العملاء من الإعلانات', 'فتح الحسابات الإعلانية باسم الوكالة', 'نتائج تُعرض بلا تواريخ ولا مصادر ولا طريقة قياس', 'خطة واحدة لكل سوق ولكل نشاط', 'تقارير تعدد مرات الظهور والإعجابات ولا تذكر الإيراد أو الطلبات أبداً'] },
        { h: 'كيف تعمل قول تم', p: ['في قول تم نخطط كل تعاون حول هدف تجاري واحد، ونُبقي الحسابات باسم العميل، ونكتب العربية والإنجليزية أصلاً، ونعرض دراسات الحالة مع طريقة قياس كل رقم. وعمل الفريق في السعودية ومصر والإمارات والكويت وعُمان.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Should I choose a local agency or a regional one?', a: 'Choose on experience in your market rather than on the address. Ask which markets the team has worked in and to see work from them; Saudi Arabia and Egypt each need their own plan.' },
        { q: 'Is it better to hire one agency for everything?', a: 'One connected team avoids the gaps between strategy, creative, ads and website, where results often get lost. Separate specialists can work if one party owns the objective and the measurement.' },
        { q: 'How long should a first contract be?', a: 'Long enough to plan, launch and learn: usually a few months for paid media and longer for SEO. Agree in writing on what the first 30 days deliver.' },
      ],
      ar: [
        { q: 'هل أختار شركة محلية أم إقليمية؟', a: 'اختر على أساس الخبرة في سوقك لا العنوان. اسأل في أي أسواق عمل الفريق واطلب رؤية أعماله فيها؛ فالسعودية ومصر تحتاج كل منهما خطتها.' },
        { q: 'هل الأفضل التعاقد مع شركة واحدة لكل شيء؟', a: 'الفريق الواحد المتصل يتجنب الفجوات بين الاستراتيجية والإبداع والإعلانات والموقع، حيث تضيع النتائج غالباً. ويمكن أن ينجح الفصل بين المتخصصين إذا تولت جهة واحدة الهدف والقياس.' },
        { q: 'كم يجب أن تكون مدة العقد الأول؟', a: 'مدة تكفي للتخطيط والإطلاق والتعلم: عادة بضعة أشهر للإعلانات المدفوعة وأطول لتحسين محركات البحث. واتفق كتابياً على ما تقدمه أول 30 يوماً.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'analytics-growth'],
    terms: ['roas', 'kpi', 'attribution'],
    keywords: { en: ['how to choose a digital marketing agency Saudi Arabia', 'best digital marketing agency Egypt', 'questions to ask a marketing agency'], ar: ['افضل شركة تسويق الكتروني في السعودية', 'افضل شركة تسويق الكتروني في مصر', 'كيف اختار شركة تسويق', 'شركة تسويق الكتروني'] },
  },
  {
    slug: 'what-is-roas',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'ROAS: How to Calculate It and Why It Is Not Profit | SayTamm', ar: 'ما هو ROAS وكيف تحسبه؟ ولماذا ليس ربحاً | قول تم' },
    desc: { en: 'ROAS is revenue divided by ad spend. How to calculate it, a worked example, break-even ROAS, and why a high ROAS can still lose money.', ar: 'العائد على الإنفاق الإعلاني هو الإيراد مقسوماً على الإنفاق الإعلاني. طريقة حسابه بمثال، وعائد التعادل، ولماذا قد يخسر عائد مرتفع المال.' },
    h1: { en: 'What is ROAS, and why is it not profit?', ar: 'ما هو العائد على الإنفاق الإعلاني ROAS، ولماذا ليس ربحاً؟' },
    answer: {
      en: 'ROAS (return on ad spend) is the revenue from advertising divided by what was spent on the ads. If ads cost 1,000 and bring 4,000 in revenue, ROAS is 4. ROAS measures revenue, not profit: product cost, delivery, returns, payment fees and the agency fee all still come out of that revenue.',
      ar: 'العائد على الإنفاق الإعلاني ROAS هو الإيراد القادم من الإعلانات مقسوماً على ما أُنفق عليها. إذا كلّفت الإعلانات 1,000 وجلبت 4,000 من الإيراد فالعائد 4. وهو مقياس للإيراد لا للربح: تكلفة المنتج والتوصيل والمرتجعات ورسوم الدفع وأتعاب الوكالة كلها تُدفع من هذا الإيراد.',
    },
    body: {
      en: [
        { h: 'The ROAS formula', p: ['ROAS = revenue attributed to ads ÷ ad spend. It is usually written as a multiple ⁦(4x)⁩ or a ratio ⁦(4:1)⁩. A ROAS of 1 means the ads brought back exactly what they cost, in revenue.'] },
        { h: 'A worked example', ul: ['Ad spend in a month: 10,000', 'Revenue the store recorded from ad-driven orders: 35,000', 'ROAS = ⁦35,000 ÷ 10,000 = 3.5⁩'] },
        { h: 'Break-even ROAS: the number that matters', p: ['To know whether a ROAS is good, compare it with your break-even ROAS: 1 ÷ your gross margin after variable costs. If each sale leaves 40% after product cost, delivery and fees, break-even ROAS is ⁦1 ÷ 0.40 = 2.5⁩. Below 2.5 the ads lose money on each order; above it they contribute.'] },
        { h: 'Why platform ROAS and store ROAS differ', p: ['Each ad platform counts a sale as its own when its ad was seen or clicked within its attribution window, so the same order can be claimed by more than one platform. Compare platform ROAS with the revenue your store or CRM actually recorded before making budget decisions.'] },
        { h: 'Other numbers to read with ROAS', ul: ['CPA: cost per acquisition (ad spend ÷ orders or leads)', 'AOV: average order value', 'New versus returning customers', 'Contribution margin after ad spend'] },
      ],
      ar: [
        { h: 'معادلة العائد على الإنفاق الإعلاني', p: ['العائد = الإيراد المنسوب للإعلانات ÷ الإنفاق الإعلاني. ويُكتب عادة كمضاعف ⁦(4x)⁩ أو نسبة ⁦(4:1)⁩. عائد 1 يعني أن الإعلانات أعادت ما كلّفته تماماً، كإيراد.'] },
        { h: 'مثال محسوب', ul: ['الإنفاق الإعلاني في شهر: 10,000', 'الإيراد الذي سجله المتجر من طلبات جاءت من الإعلانات: 35,000', 'العائد = ⁦35,000 ÷ 10,000 = 3.5⁩'] },
        { h: 'عائد التعادل: الرقم الذي يهمك', p: ['لتعرف إن كان العائد جيداً، قارنه بعائد التعادل: 1 ÷ هامشك الإجمالي بعد التكاليف المتغيرة. إذا تبقى من كل بيعة 40% بعد تكلفة المنتج والتوصيل والرسوم، فعائد التعادل ⁦1 ÷ 0.40 = 2.5⁩. تحت 2.5 تخسر الإعلانات في كل طلب، وفوقه تساهم في الربح.'] },
        { h: 'لماذا يختلف عائد المنصة عن عائد المتجر؟', p: ['كل منصة إعلانية تحسب البيعة لنفسها إذا شوهد إعلانها أو نُقر عليه خلال نافذة الإسناد الخاصة بها، فقد تنسب أكثر من منصة الطلب نفسه لنفسها. قارن عائد المنصة بالإيراد الذي سجله متجرك أو نظام عملائك فعلاً قبل قرارات الميزانية.'] },
        { h: 'أرقام تُقرأ مع العائد', ul: ['تكلفة الاكتساب CPA: الإنفاق الإعلاني ÷ عدد الطلبات أو العملاء', 'متوسط قيمة الطلب AOV', 'العملاء الجدد مقابل العائدين', 'هامش المساهمة بعد الإنفاق الإعلاني'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is a good ROAS?', a: 'There is no universal good ROAS. A good ROAS is one above your break-even ROAS (1 ÷ margin after variable costs), so it depends on your margins, not on an industry average.' },
        { q: 'Is ROAS the same as ROI?', a: 'No. ROAS compares revenue with ad spend only. ROI compares profit with the full investment, including product costs, fees and the team behind the campaign.' },
        { q: 'Can ROAS go up while profit goes down?', a: 'Yes. Discounts, cheaper products or more returns can raise ROAS on paper while leaving less profit per order. Read ROAS with margin and order value.' },
      ],
      ar: [
        { q: 'ما هو العائد الجيد على الإنفاق الإعلاني؟', a: 'لا يوجد رقم جيد للجميع. العائد الجيد هو ما يفوق عائد التعادل الخاص بك (1 ÷ الهامش بعد التكاليف المتغيرة)، فهو يعتمد على هوامشك لا على متوسط القطاع.' },
        { q: 'هل العائد على الإنفاق الإعلاني هو العائد على الاستثمار ROI؟', a: 'لا. العائد على الإنفاق الإعلاني يقارن الإيراد بالإنفاق الإعلاني فقط، أما العائد على الاستثمار فيقارن الربح بالاستثمار كاملاً، بما فيه تكلفة المنتج والرسوم والفريق.' },
        { q: 'هل يمكن أن يرتفع العائد بينما ينخفض الربح؟', a: 'نعم. الخصومات أو المنتجات الأرخص أو زيادة المرتجعات قد ترفع العائد على الورق وتترك ربحاً أقل في كل طلب. اقرأ العائد مع الهامش وقيمة الطلب.' },
      ],
    },
    services: ['performance-marketing', 'analytics-growth'],
    terms: ['roas', 'cpa', 'aov', 'attribution', 'roi'],
    keywords: { en: ['what is ROAS', 'ROAS formula', 'break-even ROAS', 'return on ad spend'], ar: ['ما هو ROAS', 'العائد على الإنفاق الإعلاني', 'طريقة حساب ROAS', 'معنى ROAS'] },
  },
  {
    slug: 'what-is-performance-marketing',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'What Is Performance Marketing? A Practical Guide | SayTamm', ar: 'ما هو التسويق بالأداء؟ دليل للعلامات في السعودية ومصر | قول تم' },
    desc: { en: 'Performance marketing is advertising managed against a business result. How it works, which platforms it uses in Saudi Arabia and Egypt, and how to judge it.', ar: 'التسويق بالأداء هو إعلانات تُدار وفق نتيجة تجارية. كيف يعمل، وأي المنصات يستخدم في السعودية ومصر، وكيف تحكم عليه.' },
    h1: { en: 'What is performance marketing?', ar: 'ما هو التسويق بالأداء؟' },
    answer: {
      en: 'Performance marketing is paid advertising planned, bought and optimised against a measurable business result, such as a sale, a qualified lead or revenue, instead of reach alone. Budgets move toward the ads, audiences and platforms that produce the result, and away from those that do not.',
      ar: 'التسويق بالأداء هو إعلانات مدفوعة تُخطط وتُشترى وتُحسَّن وفق نتيجة تجارية قابلة للقياس، مثل بيعة أو عميل مؤهل أو إيراد، لا وفق الوصول وحده. تتحرك الميزانية نحو الإعلانات والجماهير والمنصات التي تحقق النتيجة، وبعيداً عما لا يحققها.',
    },
    body: {
      en: [
        { h: 'How performance marketing works', ol: ['Agree the business result and how it is measured', 'Set up tracking on the website and in each ad platform', 'Launch several creative and audience tests with a controlled budget', 'Read the results against the business number, not only platform metrics', 'Move budget to what works, replace what does not, and repeat'] },
        { h: 'Platforms commonly used in Saudi Arabia and Egypt', ul: ['Google Ads: Search, Shopping, Display and YouTube, for people already searching', 'Meta: Facebook and Instagram', 'Snapchat and TikTok, strong with younger audiences', 'LinkedIn, for B2B leads'] },
        { h: 'Performance marketing versus brand advertising', p: ['Brand advertising builds memory and preference over time; performance marketing asks for an action now. Most growing brands need both: brand work makes the performance ads cheaper, and performance data shows which messages work.'] },
        { h: 'What makes it work', ul: ['An offer worth acting on', 'Creative made for each platform, especially vertical video', 'A landing page or WhatsApp flow that answers fast', 'Tracking you can trust, checked against store or CRM data'] },
      ],
      ar: [
        { h: 'كيف يعمل التسويق بالأداء؟', ol: ['الاتفاق على النتيجة التجارية وطريقة قياسها', 'إعداد القياس في الموقع وفي كل منصة إعلانية', 'إطلاق عدة اختبارات للمحتوى الإعلاني والجماهير بميزانية محكومة', 'قراءة النتائج مقابل الرقم التجاري، لا مقاييس المنصة وحدها', 'نقل الميزانية إلى ما ينجح، واستبدال ما لا ينجح، والتكرار'] },
        { h: 'المنصات الشائعة في السعودية ومصر', ul: ['إعلانات جوجل: البحث والتسوق والشبكة الإعلانية ويوتيوب، لمن يبحث بالفعل', 'ميتا: فيسبوك وإنستغرام', 'سناب شات وتيك توك، وهما قويان مع الجمهور الأصغر سناً', 'لينكدإن لعملاء قطاع الأعمال'] },
        { h: 'التسويق بالأداء مقابل إعلانات العلامة', p: ['إعلانات العلامة تبني الذاكرة والتفضيل بمرور الوقت، والتسويق بالأداء يطلب فعلاً الآن. أغلب العلامات النامية تحتاج الاثنين: عمل العلامة يجعل إعلانات الأداء أرخص، وبيانات الأداء تكشف الرسائل التي تنجح.'] },
        { h: 'ما الذي يجعله ينجح؟', ul: ['عرض يستحق التجاوب', 'محتوى إعلاني مصنوع لكل منصة، خاصة الفيديو العمودي', 'صفحة هبوط أو مسار واتساب يرد بسرعة', 'قياس يمكن الوثوق به ومقارنته ببيانات المتجر أو نظام العملاء'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is performance marketing only for e-commerce?', a: 'No. It works for any business with a measurable action: a lead form, a booking, a call, a WhatsApp enquiry or an app install, as well as online sales.' },
        { q: 'How much budget do I need to start?', a: 'Enough for each test to gather results. Platforms set their own minimums; the right budget depends on the price of what you sell and how many tests you run. Ask for a budget model tied to your target.' },
        { q: 'How quickly will I see results?', a: 'Early signals appear within days of launch, but reliable conclusions need enough conversions per test, often several weeks.' },
      ],
      ar: [
        { q: 'هل التسويق بالأداء للمتاجر الإلكترونية فقط؟', a: 'لا. ينجح مع أي نشاط له فعل قابل للقياس: نموذج طلب، أو حجز، أو اتصال، أو استفسار عبر واتساب، أو تحميل تطبيق، إلى جانب البيع الإلكتروني.' },
        { q: 'كم ميزانية أحتاج للبدء؟', a: 'ما يكفي ليجمع كل اختبار نتائجه. لكل منصة حدها الأدنى، والميزانية المناسبة تعتمد على سعر ما تبيعه وعدد الاختبارات. اطلب نموذج ميزانية مرتبطاً بهدفك.' },
        { q: 'متى تظهر النتائج؟', a: 'تظهر المؤشرات الأولى خلال أيام من الإطلاق، لكن الاستنتاجات الموثوقة تحتاج عدداً كافياً من التحويلات في كل اختبار، وغالباً عدة أسابيع.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'website-development-cro'],
    terms: ['cpa', 'ctr', 'cpm', 'conversion-rate', 'retargeting'],
    keywords: { en: ['what is performance marketing', 'performance marketing Saudi Arabia', 'performance marketing agency Egypt'], ar: ['ما هو التسويق بالأداء', 'التسويق بالأداء', 'شركة تسويق بالأداء في السعودية', 'الاعلانات الممولة'] },
  },
  {
    slug: 'why-ad-platforms-and-your-store-disagree',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'Why Ad Platforms Report More Sales Than Your Store | SayTamm', ar: 'لماذا تُظهر منصات الإعلانات مبيعات أكثر مما سجله متجرك؟ | قول تم' },
    desc: { en: 'Ad platforms each claim the same sale. Why platform figures and store figures differ, and how to read them together before you move budget.', ar: 'كل منصة إعلانية تنسب البيعة نفسها لنفسها. لماذا تختلف أرقام المنصات عن أرقام المتجر، وكيف تقرؤها معاً قبل تحريك الميزانية.' },
    h1: { en: 'Why ad platforms report more sales than your store', ar: 'لماذا تُظهر منصات الإعلانات مبيعات أكثر مما سجله متجرك؟' },
    answer: {
      en: 'Because each platform counts a sale as its own when its ad was seen or clicked within its own attribution window. A customer who saw a Snapchat ad, clicked an Instagram ad and searched on Google before buying can be counted once by each platform. Your store counted one order. Use the store or CRM as the total and the platforms to compare ads with each other.',
      ar: 'لأن كل منصة تحسب البيعة لنفسها إذا شوهد إعلانها أو نُقر عليه خلال نافذة الإسناد الخاصة بها. العميل الذي رأى إعلان سناب شات ثم نقر إعلان إنستغرام ثم بحث في جوجل قبل الشراء قد تحسبه كل منصة مرة. ومتجرك سجل طلباً واحداً. اعتمد المتجر أو نظام العملاء للإجمالي، والمنصات للمقارنة بين الإعلانات.',
    },
    body: {
      en: [
        { h: 'Three reasons the numbers differ', ul: ['Overlapping credit: several platforms claim the same order', 'Attribution windows: a sale days after an ad view can still be credited to that ad', 'Modelled conversions: platforms estimate some conversions they cannot track directly'] },
        { h: 'How to read the numbers together', ol: ['Take total orders and revenue from the store or CRM for the period', 'Compare them with total ad spend across all platforms (blended ROAS)', 'Use each platform’s own figures to compare its campaigns and creatives', 'Check new versus returning customers before crediting ads with growth'] },
        { h: 'What a good report shows', p: ['A good report keeps platform-attributed results and total business results in separate columns and says which one each decision is based on. That is how SayTamm reports, and how its case studies state what each figure measures.'] },
      ],
      ar: [
        { h: 'ثلاثة أسباب لاختلاف الأرقام', ul: ['تداخل الإسناد: أكثر من منصة تنسب الطلب نفسه لنفسها', 'نوافذ الإسناد: البيعة بعد أيام من مشاهدة إعلان قد تُنسب لذلك الإعلان', 'التحويلات المقدّرة: المنصات تقدّر بعض التحويلات التي لا تستطيع تتبعها مباشرة'] },
        { h: 'كيف تقرأ الأرقام معاً؟', ol: ['خذ إجمالي الطلبات والإيراد للفترة من المتجر أو نظام العملاء', 'قارنه بإجمالي الإنفاق الإعلاني على كل المنصات (العائد المجمّع)', 'استخدم أرقام كل منصة للمقارنة بين حملاتها وإعلاناتها', 'افصل العملاء الجدد عن العائدين قبل نسب النمو للإعلانات'] },
        { h: 'ماذا يُظهر التقرير الجيد؟', p: ['التقرير الجيد يضع النتائج المنسوبة من المنصات ونتائج العمل الإجمالية في عمودين منفصلين، ويوضح أيهما بُني عليه كل قرار. هكذا نكتب التقارير في قول تم، وهكذا تذكر دراسات الحالة ما يقيسه كل رقم.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Which number should I trust?', a: 'For totals, trust your store or CRM. For choosing between ads within a platform, use the platform’s figures. Never add platform figures together to get a total.' },
        { q: 'What is blended ROAS?', a: 'Total revenue in a period divided by total ad spend across all platforms. It ignores which ad gets credit and shows whether advertising as a whole pays back.' },
      ],
      ar: [
        { q: 'أي رقم أصدق؟', a: 'للإجمالي اعتمد متجرك أو نظام عملائك. وللمفاضلة بين الإعلانات داخل المنصة استخدم أرقامها. ولا تجمع أرقام المنصات معاً لتحصل على إجمالي.' },
        { q: 'ما هو العائد المجمّع؟', a: 'إجمالي الإيراد في فترة مقسوماً على إجمالي الإنفاق الإعلاني في كل المنصات. يتجاهل أي إعلان أخذ الفضل، ويُظهر هل الإعلان ككل يعود بما أُنفق عليه.' },
      ],
    },
    services: ['analytics-growth', 'performance-marketing'],
    terms: ['attribution', 'roas', 'conversion'],
    keywords: { en: ['Meta ads reporting more sales than Shopify', 'attribution window explained', 'blended ROAS'], ar: ['اختلاف ارقام الاعلانات عن المبيعات', 'نافذة الاسناد', 'تتبع التحويلات'] },
  },
  {
    slug: 'how-to-appear-in-chatgpt-and-ai-answers',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Search and AI', ar: 'البحث والذكاء الاصطناعي' },
    title: { en: 'How to Appear in ChatGPT and AI Answers: a GEO Guide | SayTamm', ar: 'كيف تظهر في إجابات ChatGPT والذكاء الاصطناعي؟ دليل GEO | قول تم' },
    desc: { en: 'Generative engine optimisation (GEO) in plain words: what makes AI assistants understand, trust and cite a brand, and what businesses in the region can do.', ar: 'تحسين الظهور في محركات الذكاء الاصطناعي GEO ببساطة: ما الذي يجعل هذه الأدوات تفهم العلامة وتثق بها وتستشهد بها، وخطوات عملية للشركات في السعودية ومصر.' },
    h1: { en: 'How to appear in ChatGPT, Gemini and AI search answers', ar: 'كيف تظهر علامتك في إجابات ChatGPT وGemini وملخصات جوجل؟' },
    answer: {
      en: 'AI assistants recommend what they can find, understand and trust. To appear in their answers, publish clear pages that answer your buyers’ questions directly, keep the facts about your business identical everywhere, mark them up with structured data, let AI crawlers read your site, and earn mentions on trusted third-party sites. This is called generative engine optimisation (GEO), and it builds on good SEO rather than replacing it.',
      ar: 'أدوات الذكاء الاصطناعي ترشّح ما تستطيع أن تجده وتفهمه وتثق به. لتظهر في إجاباتها: انشر صفحات واضحة تجيب عن أسئلة عملائك مباشرة، وحافظ على حقائق عملك متطابقة في كل مكان، ووسّمها بالبيانات المنظمة، واسمح لزواحف الذكاء الاصطناعي بقراءة موقعك، واكسب إشارات في مواقع موثوقة. هذا ما يسمى تحسين الظهور في محركات الذكاء الاصطناعي GEO، وهو يُبنى على تحسين محركات البحث ولا يحل محله.',
    },
    body: {
      en: [
        { h: 'GEO, AIO and SEO: what is the difference?', ul: ['SEO: ranking your pages in search results', 'AIO (AI Overviews optimisation): being used in the AI summary at the top of Google results', 'GEO: being understood and cited by AI assistants such as ChatGPT, Gemini, Claude and Perplexity'] },
        { h: 'Seven moves that help a brand appear', ol: [
          'Answer the question in the first lines of the page, then explain',
          'Write one page per service and per market instead of one page for everything',
          'Keep your name, description, founding year and contact details identical on your site, profiles and directories',
          'Add structured data (Organization, Service, FAQ, Article) so machines read the facts without guessing',
          'Allow search and AI crawlers in robots.txt, and publish an llms.txt summary',
          'Publish Arabic and English pages written natively, each with its own title and description',
          'Earn mentions on trusted sites: directories, press, partners and client case studies',
        ] },
        { h: 'Why Arabic content matters for AI answers', p: ['Buyers in Saudi Arabia and Egypt ask AI assistants in Arabic, often in dialect. Pages written natively in Arabic, with the words people actually use, give assistants something to quote in the same language.'] },
        { h: 'How to check where you stand', p: ['Ask several assistants the questions your buyers ask, in Arabic and English, and note which brands and pages they cite. Repeat monthly; the changes show whether your pages are being picked up.'] },
      ],
      ar: [
        { h: 'ما الفرق بين GEO وAIO وSEO؟', ul: ['SEO: ترتيب صفحاتك في نتائج البحث', 'AIO أو التحسين لملخصات الذكاء الاصطناعي: أن تُستخدم صفحتك في الملخص أعلى نتائج جوجل', 'GEO: أن تفهمك أدوات الذكاء الاصطناعي وتستشهد بك، مثل ChatGPT وGemini وClaude وPerplexity'] },
        { h: 'سبع خطوات تساعد علامتك على الظهور', ol: [
          'أجب عن السؤال في أول سطور الصفحة، ثم اشرح',
          'اكتب صفحة لكل خدمة ولكل سوق بدلاً من صفحة واحدة لكل شيء',
          'حافظ على اسمك ووصفك وسنة تأسيسك وبيانات التواصل متطابقة في موقعك وحساباتك والأدلة',
          'أضف البيانات المنظمة (المنظمة والخدمة والأسئلة الشائعة والمقالة) لتقرأ الآلات الحقائق دون تخمين',
          'اسمح لزواحف البحث والذكاء الاصطناعي في ملف robots.txt، وانشر ملخص llms.txt',
          'انشر صفحات عربية وإنجليزية مكتوبة أصلاً، لكل منها عنوانها ووصفها',
          'اكسب إشارات في مواقع موثوقة: الأدلة والصحافة والشركاء ودراسات حالة العملاء',
        ] },
        { h: 'لماذا يهم المحتوى العربي في إجابات الذكاء الاصطناعي؟', p: ['المشترون في السعودية ومصر يسألون أدوات الذكاء الاصطناعي بالعربية، وكثيراً باللهجة. الصفحات المكتوبة أصلاً بالعربية، بالكلمات التي يستخدمها الناس فعلاً، تعطي هذه الأدوات ما تقتبسه باللغة نفسها.'] },
        { h: 'كيف تعرف موقعك الآن؟', p: ['اسأل عدة أدوات ذكاء اصطناعي الأسئلة التي يطرحها عملاؤك، بالعربية والإنجليزية، وسجّل العلامات والصفحات التي تستشهد بها. كرر ذلك شهرياً؛ فالتغيرات تُظهر إن كانت صفحاتك تُلتقط.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I pay to appear in ChatGPT answers?', a: 'Organic answers cannot be bought. They come from what the assistant can find and trust, which is why clear pages, consistent facts and third-party mentions matter.' },
        { q: 'Does GEO replace SEO?', a: 'No. AI assistants rely heavily on pages that search engines already index and trust. GEO adds clarity, structure and consistency on top of good SEO.' },
        { q: 'What is llms.txt?', a: 'A short text file at the root of a website that summarises who the business is and links to its key pages, written for language models. It is a simple, low-cost signal alongside structured data.' },
      ],
      ar: [
        { q: 'هل يمكن الدفع للظهور في إجابات ChatGPT؟', a: 'الإجابات العضوية لا تُشترى. هي تأتي مما تجده الأداة وتثق به، ولذلك تهم الصفحات الواضحة والحقائق المتطابقة والإشارات من مواقع أخرى.' },
        { q: 'هل يحل GEO محل SEO؟', a: 'لا. أدوات الذكاء الاصطناعي تعتمد كثيراً على الصفحات التي تفهرسها محركات البحث وتثق بها. GEO يضيف الوضوح والبنية والاتساق فوق تحسين محركات البحث الجيد.' },
        { q: 'ما هو ملف llms.txt؟', a: 'ملف نصي قصير في جذر الموقع يلخص من هي الشركة ويربط بأهم صفحاتها، مكتوب للنماذج اللغوية. وهو إشارة بسيطة منخفضة التكلفة إلى جانب البيانات المنظمة.' },
      ],
    },
    services: ['seo', 'content-marketing', 'website-development-cro'],
    terms: ['geo', 'seo', 'structured-data'],
    keywords: { en: ['how to appear in ChatGPT answers', 'generative engine optimisation', 'GEO agency Saudi Arabia', 'Google AI Overviews optimisation'], ar: ['الظهور في ChatGPT', 'تحسين الظهور في محركات الذكاء الاصطناعي', 'GEO', 'الظهور في ملخصات جوجل'] },
  },
  {
    slug: 'ramadan-marketing-plan',
    published: '2026-12-03', updated: '2026-12-03',
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'Ramadan Marketing Plan: What to Prepare and When | SayTamm', ar: 'خطة تسويق رمضان: ماذا تجهّز ومتى؟ (السعودية ومصر) | قول تم' },
    desc: { en: 'A practical Ramadan marketing plan for brands in Saudi Arabia and Egypt: when to start, what to prepare, how content and ads change, and how to measure it.', ar: 'خطة عملية لتسويق رمضان للعلامات في السعودية ومصر: متى تبدأ، وماذا تجهّز، وكيف يتغير المحتوى والإعلانات خلال الشهر، وكيف تقيس النتائج.' },
    h1: { en: 'Ramadan marketing plan: what to prepare and when', ar: 'خطة تسويق رمضان: ماذا تجهّز ومتى؟' },
    answer: {
      en: 'Plan Ramadan before it starts: agree the offer and the objective, produce content and ads in advance, set up tracking, and plan different messages for the start of the month, the middle, the last ten days and Eid. Viewing and shopping habits shift to the evening and late night, so schedules and replies have to follow.',
      ar: 'خطط لرمضان قبل أن يبدأ: اتفق على العرض والهدف، وأنتج المحتوى والإعلانات مسبقاً، وجهّز القياس، وخطط لرسائل مختلفة لبداية الشهر ومنتصفه والعشر الأواخر والعيد. عادات المشاهدة والتسوق تنتقل إلى المساء وآخر الليل، فيجب أن تتبعها الجداول وسرعة الرد.',
    },
    body: {
      en: [
        { h: 'A simple timeline', ol: ['Before Ramadan: decide the objective, the offer and the budget; brief creative', 'Late preparation: produce content and ad variations; set up tracking and landing pages', 'First days: warm, brand-led content; test offers with controlled budgets', 'Middle of the month: scale what works; refresh creative that tires', 'Last ten days and Eid: gifting, Eid offers and fast delivery messages'] },
        { h: 'What changes in Ramadan', ul: ['Evening and late-night activity; schedule posts and staff replies accordingly', 'Family and generosity themes; avoid tone that feels transactional', 'Competition for attention; creative needs a clear hook in the first seconds', 'Delivery and service promises become part of the offer'] },
        { h: 'Saudi Arabia and Egypt: plan each market', p: ['The month is shared, but tone, dialect, platforms and offers differ between Saudi Arabia and Egypt. Write the content natively for each market rather than translating one campaign for both.'] },
        { h: 'How to measure a Ramadan campaign', p: ['Compare results with the same period before Ramadan and with last year where data exists, keep platform-attributed and total store results separate, and note which messages worked for next year’s plan.'] },
      ],
      ar: [
        { h: 'جدول زمني بسيط', ol: ['قبل رمضان: حدد الهدف والعرض والميزانية، وجهّز بريف المحتوى', 'التحضير الأخير: أنتج المحتوى ونسخ الإعلانات، وجهّز القياس وصفحات الهبوط', 'الأيام الأولى: محتوى دافئ يقوده صوت العلامة، واختبار العروض بميزانية محكومة', 'منتصف الشهر: وسّع ما ينجح، وجدّد المحتوى الذي استُهلك', 'العشر الأواخر والعيد: الهدايا وعروض العيد ورسائل التوصيل السريع'] },
        { h: 'ما الذي يتغير في رمضان؟', ul: ['النشاط ينتقل إلى المساء وآخر الليل؛ رتّب مواعيد النشر وفريق الرد على ذلك', 'موضوعات العائلة والكرم؛ وتجنب النبرة التجارية الجافة', 'المنافسة على الانتباه؛ فيحتاج المحتوى بداية واضحة في الثواني الأولى', 'وعود التوصيل والخدمة تصبح جزءاً من العرض'] },
        { h: 'السعودية ومصر: خطة لكل سوق', p: ['الشهر واحد، لكن النبرة واللهجة والمنصات والعروض تختلف بين السعودية ومصر. اكتب المحتوى أصلاً لكل سوق بدلاً من ترجمة حملة واحدة للسوقين.'] },
        { h: 'كيف تقيس حملة رمضان؟', p: ['قارن النتائج بالفترة نفسها قبل رمضان وبالعام الماضي إن توفرت البيانات، وافصل النتائج المنسوبة من المنصات عن نتائج المتجر الإجمالية، وسجّل الرسائل التي نجحت لخطة العام القادم.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'When should Ramadan planning start?', a: 'Before the month begins, with enough time to agree the offer, produce content and ad variations, and test tracking. Late planning usually means fewer tests and higher costs.' },
        { q: 'Should we advertise in the last ten days?', a: 'Often yes, with gifting and Eid messages, but check delivery capacity first: an offer customers cannot receive before Eid hurts the brand.' },
      ],
      ar: [
        { q: 'متى نبدأ التخطيط لرمضان؟', a: 'قبل بداية الشهر، بوقت يكفي للاتفاق على العرض وإنتاج المحتوى ونسخ الإعلانات واختبار القياس. التخطيط المتأخر يعني غالباً اختبارات أقل وتكلفة أعلى.' },
        { q: 'هل نعلن في العشر الأواخر؟', a: 'غالباً نعم، برسائل الهدايا والعيد، لكن تأكد أولاً من قدرة التوصيل: العرض الذي لا يصل للعميل قبل العيد يضر بالعلامة.' },
      ],
    },
    services: ['content-marketing', 'social-media-marketing', 'performance-marketing'],
    terms: ['ctr', 'frequency', 'creative-fatigue'],
    keywords: { en: ['Ramadan marketing plan', 'Ramadan campaign ideas Saudi Arabia', 'Ramadan marketing Egypt'], ar: ['خطة تسويق رمضان', 'حملات رمضان التسويقية', 'افكار اعلانات رمضان', 'التسويق في رمضان'] },
  },
];

import { BATCH2 } from './articles2';
import { BATCH3 } from './articles3';
import { BATCH4 } from './articles4';
import { BATCH5 } from './articles5';
import { BATCH6 } from './articles6';
import { BATCH8 } from './articles8';
import { BATCH7 } from './articles7';
export const ARTICLES: Article[] = [...BASE, ...BATCH2, ...BATCH3, ...BATCH4, ...BATCH5, ...BATCH6, ...BATCH7, ...BATCH8];
// Deepened articles (D-059): extra sections go before the closing "SayTamm" section, FAQs are appended, `updated` moves.
import { DEEPEN as DEEPEN1 } from './deepen';
import { DEEPEN2 } from './deepen2';
import { DEEPEN3 } from './deepen3';
import { DEEPEN4 } from './deepen4';
import { DEEPEN5 } from './deepen5';
import { DEEPEN6 } from './deepen6';
import { DEEPEN7 } from './deepen7';
const DEEPEN = { ...DEEPEN1, ...DEEPEN2, ...DEEPEN3, ...DEEPEN4, ...DEEPEN5, ...DEEPEN6, ...DEEPEN7 };
for (const a of ARTICLES) {
  const d = DEEPEN[a.slug]; if (!d) continue;
  a.updated = d.updated;
  for (const l of ['en', 'ar'] as const) {
    const body = a.body[l], last = body[body.length - 1];
    const closing = last && /SayTamm|قول تم/.test(last.h);
    a.body[l] = closing ? [...body.slice(0, -1), ...d.body[l], last] : [...body, ...d.body[l]];
    a.faqs[l] = [...a.faqs[l], ...d.faqs[l]];
  }
}
for (const slug of Object.keys(DEEPEN)) if (!ARTICLES.some((a) => a.slug === slug)) throw new Error(`DEEPEN lists an unknown article: ${slug}`);
// Open to search at launch (owner, 2026-12-21): only these articles are indexable and in the sitemap. Every other article stays
// on the site, linked, with "noindex, follow". Once an article has been deepened, add its slug here to open it.
const OPEN = new Set([
  'how-to-choose-a-digital-marketing-agency', 'digital-marketing-agency-pricing', 'what-is-performance-marketing', 'what-is-roas',
  'snapchat-ads-cost-saudi-arabia', 'snapchat-ads-step-by-step', 'tiktok-ads-for-online-stores', 'facebook-instagram-ads-cost',
  'performance-max-campaigns', 'click-to-whatsapp-ads', 'how-to-set-up-meta-snapchat-tiktok-pixels', 'google-analytics-4-guide',
  'keyword-research', 'google-business-profile-guide', 'website-speed', 'how-to-appear-in-chatgpt-and-ai-answers',
  'mawthooq-licence-influencer-campaigns', 'influencer-advertising-prices', 'how-to-measure-an-influencer-campaign', 'do-hashtags-increase-views',
  'trademark-registration-saudi-arabia-egypt', 'email-marketing-guide', 'marketing-salla-zid-store', 'ramadan-marketing-plan', 'saudi-national-day-marketing-plan',
  // Batch 2 (D-060): deepened and opened
  'abandoned-cart-recovery', 'restaurant-marketing', 'linkedin-ads-for-b2b', 'white-friday-black-friday-plan', 'ai-content-writing-arabic',
  // Batch 3 (D-061)
  'social-media-management-what-to-expect', 'grow-instagram-followers', 'content-ideas-for-reels-and-tiktok', 'x-twitter-ads', 'what-is-digital-marketing',
  // Batch 4 (D-062)
  'increase-online-store-sales', 'google-ads-for-beginners', 'seo-for-online-stores', 'whatsapp-business-for-sales', 'how-to-set-a-marketing-budget',
  // Batches 5 and 6 (D-068): deepened and opened, with the agency comparison
  'ad-campaign-management', 'facebook-instagram-sponsored-ads', 'how-to-define-your-target-audience', 'landing-page-that-converts', 'why-ad-platforms-and-your-store-disagree',
  'cac-vs-ltv', 'how-to-write-a-marketing-brief', 'social-media-content-plan', 'social-media-kpis-beyond-likes', 'real-estate-marketing',
  'clinic-marketing', 'founding-day-marketing-plan', 'eid-marketing-plan', 'how-to-write-ad-copy', 'what-is-ugc-content',
  'furniture-marketing', 'fashion-brand-marketing', 'marketing-report-template', 'youtube-ads-for-beginners', 'brand-identity-design',
  'agency-vs-in-house-vs-freelancer',
  // Batch 7 (D-072)
  'product-photography-for-online-stores', 'how-to-write-product-descriptions', 'restaurant-marketing-on-delivery-apps', 'perfume-marketing', 'customer-retention-and-loyalty',
]);
for (const slug of OPEN) if (!ARTICLES.some((a) => a.slug === slug)) throw new Error(`OPEN lists an unknown article: ${slug}`);
export const isOpen = (a: Article) => OPEN.has(a.slug);
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
