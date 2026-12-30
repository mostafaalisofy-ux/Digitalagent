// Sector landing pages (SEO + GEO, 2026-12-25, D-069): /[lang]/industries/[id]/, for searches such as «وكالة تسويق مطاعم» and
// "restaurant marketing agency". A sector gets a page only when SayTamm has published client work in it (data/work.ts). Approved
// facts only: no market statistics, prices, guarantees or offices. Advice is general; quotes are the approved testimonials.
import type { Lang } from '../config/site';
import type { Faq } from './serviceSeo';
type T = Record<Lang, string>;
type L<X> = Record<Lang, X[]>;
export interface Sector {
  id: string; name: T; title: T; desc: T; h1: T; lead: T;
  needs: L<{ h: string; p: string }>;
  services: string[]; work: string[]; motion?: string[]; /** image work shown with every piece, not one cover */ gallery?: string[]; quotes: string[]; cases: string[]; guides: string[];
  faqs: L<Faq>;
}
export const SECTORS: Sector[] = [
  {
    id: 'restaurants',
    name: { en: 'Restaurants & cafés', ar: 'المطاعم والمقاهي' },
    title: { en: 'Restaurant Marketing Agency: Content, Ads & Branding | SayTamm', ar: 'وكالة تسويق مطاعم وكافيهات: محتوى وإعلانات وهوية | قول تم' },
    desc: { en: 'Restaurant and café marketing with real client work: food photography and reels, branding, social media, local ads and Google Maps, in Arabic and English.', ar: 'تسويق المطاعم والكافيهات بأعمال حقيقية لعملائنا: تصوير أطباق وريلز، وهوية، وإدارة منصات التواصل، وإعلانات محلية، وظهور على خرائط جوجل.' },
    h1: { en: 'A marketing agency for restaurants and cafés', ar: 'وكالة تسويق للمطاعم والكافيهات' },
    lead: {
      en: 'SayTamm markets restaurants and cafés: we shoot the food and the place, build the brand, run social media and local ads, and measure the work by orders, bookings and visits. Our published work includes ALTOPIANO, an Italian restaurant, and JORA, a gourmet street food brand.',
      ar: 'تسوّق قول تم للمطاعم والكافيهات: نصوّر الأطباق والمكان، ونبني الهوية، وندير منصات التواصل والإعلانات المحلية، ونقيس العمل بالطلبات والحجوزات والزيارات. ومن أعمالنا المنشورة المطعم الإيطالي ALTOPIANO، وعلامة أكل الشارع الفاخر JORA.',
    },
    needs: {
      en: [
        { h: 'Food that looks like the plate that arrives', p: 'Real dishes, shot in your light and on your tables. A photo that promises more than the kitchen delivers brings one visit and a bad review.' },
        { h: 'Being found nearby', p: 'A complete Google Business Profile, correct hours, a readable menu and answered reviews decide many visits before an ad is seen.' },
        { h: 'Ads around the branch, not the country', p: 'Budgets go to people who can actually come or order, by distance from each branch and by meal time.' },
        { h: 'A reason to return', p: 'New dishes, seasons such as Ramadan and a simple way to stay in touch keep the tables full after the opening weeks.' },
      ],
      ar: [
        { h: 'صورة تشبه الطبق الذي يصل', p: 'أطباق حقيقية تُصوَّر بإضاءتك وعلى طاولاتك. الصورة التي تَعِد بأكثر مما يقدمه المطبخ تجلب زيارة واحدة وتقييماً سيئاً.' },
        { h: 'أن يجدك من حولك', p: 'ملف مكتمل على خرائط جوجل، ومواعيد صحيحة، وقائمة مقروءة، وردود على التقييمات: كلها تحسم زيارات كثيرة قبل أن يظهر أي إعلان.' },
        { h: 'إعلانات حول الفرع لا في البلد كله', p: 'تذهب الميزانية لمن يستطيع الحضور أو الطلب فعلاً، بحسب المسافة من كل فرع ووقت الوجبة.' },
        { h: 'سبب للعودة', p: 'أطباق جديدة، ومواسم مثل رمضان، وطريقة بسيطة للتواصل تُبقي الطاولات ممتلئة بعد أسابيع الافتتاح.' },
      ],
    },
    services: ['media-production', 'social-media-marketing', 'branding', 'performance-marketing', 'influencer-marketing', 'seo'],
    work: ['altopiano-posts', 'jora-identity'], motion: ['altopiano', 'jora'], quotes: ['ALTOPIANO'], cases: [],
    guides: ['restaurant-marketing', 'google-business-profile-guide', 'content-ideas-for-reels-and-tiktok', 'restaurant-marketing-on-delivery-apps', 'influencer-advertising-prices', 'click-to-whatsapp-ads'],
    faqs: {
      en: [
        { q: 'What does a restaurant marketing agency do?', a: 'It makes people nearby notice, choose and return to the restaurant: food photography and video, social media, local ads, Google Maps, branding and creator visits, measured by orders, bookings and visits.' },
        { q: 'Do you handle food photography and video?', a: 'Yes. Media production is one of our services: photography, reels and motion made for the platform they will run on. Our video work for ALTOPIANO and JORA is on the site.' },
        { q: 'Which platforms suit restaurants?', a: 'Instagram and TikTok for appetite, Google Maps and search for people ready to go, and Snapchat in the Gulf. The mix depends on the branch, the menu and the customer.' },
        { q: 'How do you measure restaurant marketing?', a: 'By orders, bookings, calls, direction requests and WhatsApp messages, compared with what was spent. Likes and views are read as signals, not as the result.' },
        { q: 'Can you launch a new restaurant brand?', a: 'Yes, from the logo and packaging to the opening campaign. The JORA identity is an example: a stamp-style logo built to work on paper, packaging and takeaway items.' },
      ],
      ar: [
        { q: 'ماذا تفعل وكالة تسويق المطاعم؟', a: 'تجعل من حول المطعم يلاحظه ويختاره ويعود إليه: تصوير الأطباق والفيديو، وإدارة منصات التواصل، والإعلانات المحلية، وخرائط جوجل، والهوية، وزيارات صنّاع المحتوى، وتُقاس بالطلبات والحجوزات والزيارات.' },
        { q: 'هل تتولون تصوير الأطباق والفيديو؟', a: 'نعم. الإنتاج الإعلامي من خدماتنا: تصوير وريلز وموشن تُنتج للمنصة التي ستُعرض عليها. وأعمال الفيديو لعلامتي ALTOPIANO وJORA معروضة على الموقع.' },
        { q: 'ما المنصات المناسبة للمطاعم؟', a: 'إنستغرام وتيك توك لفتح الشهية، وخرائط جوجل والبحث لمن قرر الخروج، وسناب شات في الخليج. ويختلف المزيج بحسب الفرع والقائمة والعميل.' },
        { q: 'كيف تقيسون تسويق المطعم؟', a: 'بالطلبات والحجوزات والاتصالات وطلبات الاتجاهات ورسائل واتساب، مقارنةً بما أُنفق. أما الإعجابات والمشاهدات فهي إشارات وليست النتيجة.' },
        { q: 'هل يمكنكم إطلاق علامة مطعم جديدة؟', a: 'نعم، من الشعار والتغليف إلى حملة الافتتاح. وهوية JORA مثال على ذلك: شعار بأسلوب الختم يعمل على الورق والتغليف وأدوات الطلب الخارجي.' },
      ],
    },
  },
  {
    id: 'fashion-beauty',
    name: { en: 'Fashion & beauty', ar: 'الأزياء والتجميل' },
    title: { en: 'Fashion & Beauty Marketing Agency for Online Brands | SayTamm', ar: 'وكالة تسويق ملابس وتجميل للعلامات والمتاجر | قول تم' },
    desc: { en: 'Marketing for fashion and beauty brands: campaign visuals, product photography, labels, creator content and paid ads, with real client work.', ar: 'تسويق علامات الأزياء والتجميل: تصاميم حملات، وتصوير منتجات، وعبوات، ومحتوى صنّاع، وإعلانات ممولة، مع أعمال لعملائنا ودراسة حالة بطريقة قياسها.' },
    h1: { en: 'A marketing agency for fashion and beauty brands', ar: 'وكالة تسويق لعلامات الأزياء والتجميل' },
    lead: {
      en: 'SayTamm works with fashion and beauty brands that sell online: campaign ideas, product photography and video, labels, creator content and paid ads, planned around sales. Our published work includes niimee, a fashion store, Celixi, a hair and skin care brand, and Beauty Lab, a natural cosmetics range.',
      ar: 'تعمل قول تم مع علامات الأزياء والتجميل التي تبيع عبر الإنترنت: أفكار حملات، وتصوير وفيديو للمنتجات، وتصميم عبوات، ومحتوى صنّاع، وإعلانات ممولة مخططة حول المبيعات. ومن أعمالنا المنشورة متجر الأزياء niimee، وعلامة العناية بالشعر والبشرة Celixi، ومجموعة Beauty Lab للتجميل الطبيعي.',
    },
    needs: {
      en: [
        { h: 'Remove the size and shade doubt', p: 'Fit on different bodies, real shades in daylight and a clear size guide answer a question that stops many orders.' },
        { h: 'One promise per collection', p: 'A campaign people can repeat in one line, such as niimee’s “Your size. Your style.”, carries further than a list of features.' },
        { h: 'Creative that is refreshed', p: 'Fashion ads tire quickly. New openings and angles keep the same budget working between drops.' },
        { h: 'Margin after returns', p: 'Orders, exchanges and returns are read together, so a campaign is not scaled on sales that come back.' },
      ],
      ar: [
        { h: 'أزل التردد في المقاس والدرجة', p: 'القطعة على أجسام مختلفة، والدرجة الحقيقية في ضوء النهار، ودليل مقاسات واضح: هذه تجيب عن سؤال يوقف كثيراً من الطلبات.' },
        { h: 'وعد واحد لكل مجموعة', p: 'الحملة التي تُقال في سطر واحد، مثل «مقاسك، أسلوبك» لعلامة niimee، تصل أبعد من قائمة مزايا.' },
        { h: 'محتوى يتجدد', p: 'إعلانات الأزياء تُستهلك بسرعة. المداخل والزوايا الجديدة تُبقي الميزانية نفسها فعّالة بين المجموعات.' },
        { h: 'الهامش بعد المرتجعات', p: 'نقرأ الطلبات والاستبدال والمرتجعات معاً، حتى لا تُوسَّع حملة على مبيعات تعود.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'branding', 'influencer-marketing', 'social-media-marketing', 'website-development-cro'],
    work: ['niimee-your-size', 'celixi-plex-range', 'niimee-posts', 'beauty-lab-packaging'], gallery: ['celixi-campaign', 'celixi-hair-routine', 'celixi-pure-routine'], motion: ['niimee'], quotes: ['Musalli Jewelry'], cases: ['fashion-beauty-scale'],
    guides: ['fashion-brand-marketing', 'what-is-ugc-content', 'abandoned-cart-recovery', 'tiktok-ads-for-online-stores', 'perfume-marketing', 'product-photography-for-online-stores'],
    faqs: {
      en: [
        { q: 'How do you market a clothing brand online?', a: 'Start with one clear promise, show the pieces on real bodies, remove the size doubt, then test several ad openings and move budget toward the ones that sell. Track returns as closely as orders.' },
        { q: 'Do you design cosmetic labels and packaging?', a: 'Yes, as part of branding. For Beauty Lab we designed the labels for its natural range, then the product photography and presentation visuals.' },
        { q: 'Do you have results in fashion and beauty?', a: 'Yes. A case study covers two fashion and beauty stores in Egypt, with each figure and how it was measured. It was led by members of the SayTamm team, including work delivered at other agencies.' },
        { q: 'Ads or influencers first?', a: 'Test both in a small, measured way. Creators give content and trust; ads give control over the offer and the measurement.' },
        { q: 'Can you work with a store on Salla or Zid?', a: 'Yes. We connect the pixels and conversions API, then place a test order to confirm that the purchase and its value arrive.' },
      ],
      ar: [
        { q: 'كيف أسوّق علامة ملابس أونلاين؟', a: 'ابدأ بوعد واحد واضح، وأظهر القطع على أجسام حقيقية، وأزل التردد في المقاس، ثم اختبر عدة مداخل إعلانية وانقل الميزانية إلى ما يبيع. وتابع المرتجعات بدقة متابعتك للطلبات.' },
        { q: 'هل تصممون عبوات وملصقات مستحضرات التجميل؟', a: 'نعم، ضمن خدمة الهوية. صممنا لعلامة Beauty Lab ملصقات مجموعتها الطبيعية، ثم تصوير المنتجات وتصاميم العرض.' },
        { q: 'هل لديكم نتائج في الأزياء والتجميل؟', a: 'نعم. تتناول دراسة حالة متجرين للأزياء والتجميل في مصر، مع كل رقم وطريقة قياسه. وهي من مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.' },
        { q: 'الإعلانات أولاً أم المؤثرون؟', a: 'اختبر الاثنين بشكل صغير ومقاس. صنّاع المحتوى يمنحون المادة والثقة، والإعلانات تمنح التحكم في العرض والقياس.' },
        { q: 'هل تعملون مع متاجر سلة وزد؟', a: 'نعم. نربط البكسل وواجهة التحويلات، ثم ننفذ طلباً تجريبياً للتأكد من وصول الشراء وقيمته.' },
      ],
    },
  },
  {
    id: 'construction-industry',
    name: { en: 'Construction & industry', ar: 'مواد البناء والصناعة' },
    title: { en: 'Industrial & Building Materials Marketing Agency (B2B) | SayTamm', ar: 'وكالة تسويق لشركات مواد البناء والصناعة B2B | قول تم' },
    desc: { en: 'B2B marketing for building materials, equipment and factories: technical content buyers understand, LinkedIn and search ads, and enquiries measured by quality.', ar: 'تسويق شركات مواد البناء والمعدات والمصانع: محتوى تقني يفهمه المشتري، وإعلانات لينكدإن والبحث، وطلبات تُقاس بجودتها لا بعددها.' },
    h1: { en: 'A marketing agency for construction and industrial companies', ar: 'وكالة تسويق لشركات مواد البناء والصناعة' },
    lead: {
      en: 'SayTamm markets building materials, equipment and industrial companies to the contractors, engineers and buyers who choose them. We turn one technical benefit at a time into content people understand, and judge the work by qualified enquiries. Our published work includes BITUMAT, DC BLOCK, SIEFCO and Alqimma Equipment.',
      ar: 'تسوّق قول تم لشركات مواد البناء والمعدات والمصانع أمام المقاولين والمهندسين والمشترين الذين يختارونها. نحوّل كل ميزة تقنية إلى محتوى مفهوم، ونحكم على العمل بالطلبات المؤهلة. ومن أعمالنا المنشورة BITUMAT وDC BLOCK وSIEFCO وAlqimma Equipment.',
    },
    needs: {
      en: [
        { h: 'One technical benefit per piece', p: 'Insulation, strength or lead time, each explained alone and shown on the site it is used on. A data sheet in a post persuades nobody.' },
        { h: 'Content for more than one decision maker', p: 'The engineer checks the specification, the buyer checks price and supply, the owner checks trust. Each needs a different answer.' },
        { h: 'Search before feeds', p: 'Someone who types the product name is already buying. Search and a clear product page come first, then LinkedIn to reach named roles.' },
        { h: 'Enquiries that sales can use', p: 'A short form asking for quantity, project and city saves both sides time, and shows which channel brings real projects.' },
      ],
      ar: [
        { h: 'ميزة تقنية واحدة في كل قطعة', p: 'العزل أو المتانة أو مدة التوريد، تُشرح كل منها وحدها وتُعرض في الموقع الذي تُستخدم فيه. نشرة المواصفات داخل منشور لا تقنع أحداً.' },
        { h: 'محتوى لأكثر من صاحب قرار', p: 'المهندس يراجع المواصفة، والمشتري يراجع السعر والتوريد، والمالك يراجع الثقة. ولكل منهم إجابة مختلفة.' },
        { h: 'البحث قبل منصات التواصل', p: 'من يكتب اسم المنتج في البحث يشتري بالفعل. لذلك يأتي البحث وصفحة منتج واضحة أولاً، ثم لينكدإن للوصول إلى مناصب محددة.' },
        { h: 'طلبات يستفيد منها فريق المبيعات', p: 'نموذج قصير يسأل عن الكمية والمشروع والمدينة يوفر وقت الطرفين، ويوضح أي قناة تجلب مشاريع حقيقية.' },
      ],
    },
    services: ['content-marketing', 'social-media-marketing', 'performance-marketing', 'seo', 'website-development-cro', 'branding'],
    work: ['bitumat-posts', 'dc-block-posts', 'siefco-posts', 'alqimma-founding-day'], quotes: ['BITUMAT', 'Alqimma Equipment', 'DC BLOCK'], cases: [],
    guides: ['linkedin-ads-for-b2b', 'keyword-research', 'google-ads-for-beginners', 'landing-page-that-converts', 'how-to-define-your-target-audience', 'founding-day-marketing-plan'],
    faqs: {
      en: [
        { q: 'Does social media work for industrial companies?', a: 'Yes, as proof and reminder. Buyers look you up before they call, so active, clear channels support the sale, while direct enquiries usually start from search and LinkedIn.' },
        { q: 'How do you market building materials?', a: 'Show the product at the scale of the site, explain one benefit at a time, answer specification questions on the website and advertise on the searches contractors and engineers make.' },
        { q: 'How do you measure B2B marketing?', a: 'By qualified enquiries: how many matched a real project, what they cost and how many became quotations. The number of forms alone can mislead.' },
        { q: 'Do you write technical content in Arabic?', a: 'Yes, natively in Arabic and English, with your engineers confirming the specifications before anything is published.' },
        { q: 'Is LinkedIn worth it for a factory?', a: 'It is when you need specific roles, such as project managers or procurement. For urgent, product-name demand, start with search ads.' },
      ],
      ar: [
        { q: 'هل تفيد منصات التواصل الشركات الصناعية؟', a: 'نعم، كدليل وتذكير. المشتري يبحث عنك قبل أن يتصل، فالحسابات النشطة والواضحة تدعم البيع، بينما تبدأ الطلبات المباشرة غالباً من البحث ولينكدإن.' },
        { q: 'كيف تُسوَّق مواد البناء؟', a: 'اعرض المنتج بحجم الموقع الذي يُستخدم فيه، واشرح ميزة واحدة كل مرة، وأجب عن أسئلة المواصفات في الموقع الإلكتروني، وأعلن على ما يبحث عنه المقاولون والمهندسون.' },
        { q: 'كيف تقيسون التسويق بين الشركات B2B؟', a: 'بالطلبات المؤهلة: كم منها طابق مشروعاً حقيقياً، وكم كلّف، وكم تحول إلى عرض سعر. أما عدد النماذج وحده فقد يضلل.' },
        { q: 'هل تكتبون محتوى تقنياً بالعربية؟', a: 'نعم، نكتب بالعربية والإنجليزية من الأصل، ويؤكد مهندسوكم المواصفات قبل النشر.' },
        { q: 'هل يستحق لينكدإن ميزانية من مصنع؟', a: 'نعم عندما تحتاج مناصب محددة مثل مديري المشاريع والمشتريات. أما الطلب العاجل باسم المنتج فابدأ له بإعلانات البحث.' },
      ],
    },
  },
  {
    id: 'technology-electronics',
    name: { en: 'Technology & electronics', ar: 'التقنية والإلكترونيات' },
    title: { en: 'Technology & Electronics Marketing Agency | SayTamm', ar: 'وكالة تسويق لشركات التقنية ومتاجر الإلكترونيات | قول تم' },
    desc: { en: 'Marketing for electronics stores, software and IT companies: launches built on one benefit, performance ads and plain-language content, with client work.', ar: 'تسويق متاجر الإلكترونيات والبرمجيات وشركات التقنية: إطلاقات حول ميزة واحدة، وإعلانات أداء، ومحتوى بلغة بسيطة، مع أعمال منشورة لعملائنا.' },
    h1: { en: 'A marketing agency for technology and electronics brands', ar: 'وكالة تسويق لشركات التقنية والإلكترونيات' },
    lead: {
      en: 'SayTamm markets electronics stores, software and IT companies in language their buyers use. Each launch is built on one benefit, the specifications stay easy to compare, and ads are judged by sales or qualified leads. Our published work includes Tech Hive, Xiaomi, Fatora Plus and TECSPRO.',
      ar: 'تسوّق قول تم لمتاجر الإلكترونيات والبرمجيات وشركات تقنية المعلومات بلغة يستخدمها المشتري. يُبنى كل إطلاق حول ميزة واحدة، وتبقى المواصفات سهلة المقارنة، وتُقاس الإعلانات بالمبيعات أو العملاء المؤهلين. ومن أعمالنا المنشورة Tech Hive وXiaomi وFatora Plus وTECSPRO.',
    },
    needs: {
      en: [
        { h: 'Benefits before specifications', p: 'Lead with what the device or the software changes in the buyer’s day, then give the numbers for those who compare.' },
        { h: 'Help people compare', p: 'High-ticket buyers open several tabs. Clear specs, warranty, delivery and instalment options keep them on yours.' },
        { h: 'The right dialect for the right product', p: 'Gaming speaks everyday dialect; business software needs clear, trusted language. Tech Hive and Fatora Plus do not sound alike.' },
        { h: 'Purchase intent over volume', p: 'With expensive products, budget goes first to people already searching, comparing or returning, not to the widest audience.' },
      ],
      ar: [
        { h: 'الفائدة قبل المواصفات', p: 'ابدأ بما يغيّره الجهاز أو البرنامج في يوم المشتري، ثم قدّم الأرقام لمن يقارن.' },
        { h: 'سهّل المقارنة', p: 'مشتري المنتجات المرتفعة السعر يفتح عدة صفحات. المواصفات الواضحة والضمان والتوصيل وخيارات التقسيط تُبقيه على صفحتك.' },
        { h: 'اللهجة المناسبة لكل منتج', p: 'أجهزة الألعاب تتكلم لهجة يومية، وبرامج الأعمال تحتاج لغة واضحة موثوقة. لذلك لا يتشابه صوت Tech Hive وFatora Plus.' },
        { h: 'نية الشراء قبل الحجم', p: 'مع المنتجات المرتفعة السعر تذهب الميزانية أولاً لمن يبحث أو يقارن أو يعود، لا لأوسع جمهور.' },
      ],
    },
    services: ['performance-marketing', 'social-media-marketing', 'content-marketing', 'media-production', 'seo', 'website-development-cro'],
    work: ['tech-hive-gaming', 'tech-hive-banner', 'xiaomi-wearables', 'fatora-plus-posts', 'tecspro-posts'], motion: ['techhive'], quotes: [], cases: ['electronics-q4'],
    guides: ['performance-max-campaigns', 'seo-for-online-stores', 'linkedin-ads-for-b2b', 'white-friday-black-friday-plan', 'cac-vs-ltv', 'landing-page-that-converts'],
    faqs: {
      en: [
        { q: 'How do you market an electronics store?', a: 'Start with people who are already searching and comparing: search and shopping ads, clear product pages and retargeting. Then widen the audience with launch content built on one benefit per product.' },
        { q: 'Do you work with software and SaaS companies?', a: 'Yes. Our published work includes Fatora Plus, an invoicing platform, and TECSPRO, a business technology provider, both explained in plain language.' },
        { q: 'Do you have a case study in electronics?', a: 'Yes: a high-ticket electronics store in Egypt during a fourth-quarter peak season, with each figure and how it was measured. It was led by members of the SayTamm team, including work delivered at other agencies.' },
        { q: 'Can you write in dialect for gamers?', a: 'Yes. The Tech Hive posts are written in everyday Saudi dialect, with the key specifications in plain view.' },
        { q: 'Which numbers matter for a software company?', a: 'Qualified leads or trials, their cost, and how many become paying customers. Downloads or visits alone do not show whether the marketing works.' },
      ],
      ar: [
        { q: 'كيف أسوّق متجر إلكترونيات؟', a: 'ابدأ بمن يبحث ويقارن بالفعل: إعلانات البحث والتسوق، وصفحات منتجات واضحة، وإعادة استهداف. ثم وسّع الجمهور بمحتوى إطلاق يدور حول ميزة واحدة لكل منتج.' },
        { q: 'هل تعملون مع شركات البرمجيات؟', a: 'نعم. من أعمالنا المنشورة Fatora Plus، وهي منصة فواتير، وTECSPRO لحلول تقنية الأعمال، وكلاهما بلغة بسيطة.' },
        { q: 'هل لديكم دراسة حالة في الإلكترونيات؟', a: 'نعم: متجر إلكترونيات مرتفعة السعر في مصر خلال موسم الربع الرابع، مع كل رقم وطريقة قياسه. وهي من مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.' },
        { q: 'هل تكتبون باللهجة لجمهور الألعاب؟', a: 'نعم. كُتبت منشورات Tech Hive بلهجة سعودية يومية، مع إظهار أهم المواصفات.' },
        { q: 'ما الأرقام المهمة لشركة برمجيات؟', a: 'العملاء المؤهلون أو التجارب، وتكلفتهم، وكم منهم يصبح عميلاً دافعاً. أما التحميلات أو الزيارات وحدها فلا تُظهر إن كان التسويق ناجحاً.' },
      ],
    },
  },
];
export const sector = (id: string) => SECTORS.find((s) => s.id === id)!;
