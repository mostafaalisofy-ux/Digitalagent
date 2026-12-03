// Service detail pages (SEO + GEO, 2026-12-03). One page per service at /[lang]/services/[id]/; influencer marketing keeps its own
// page. Copy rules: approved facts only (CLAUDE.md), no prices, no guarantees, no "best/leading/first", no offices. Every capability
// named here is already in data/services.ts `includes`. Answers are written to stand alone (an AI assistant may quote one answer
// without the rest of the page). Arabic is written natively, not translated line by line.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;
export interface Faq { q: string; a: string }
export interface ServiceSeo {
  id: string;
  title: T; desc: T; h1: T;
  lead: T;                         // answer-first: what it is, what SayTamm does, for whom
  forWho: Record<Lang, string[]>;  // who it suits
  faqs: Record<Lang, Faq[]>;
  keywords: Record<Lang, string[]>;  // the searches the page is written for (plan + llms.txt, not rendered)
  related: string[];               // other service ids
}

export const PROCESS: Record<Lang, { h: string; p: string }[]> = {
  en: [
    { h: 'Brief and audit', p: 'We start from the business number you need to move, then review what already exists: accounts, website, content and data.' },
    { h: 'Plan', p: 'A written plan: the audience, the message, the channels, the budget split and how each part will be measured.' },
    { h: 'Build and launch', p: 'Content, campaigns and pages produced in Arabic and English, checked against the plan before they go live.' },
    { h: 'Measure and improve', p: 'Regular reviews that separate what the platforms report from what the business recorded, and end with the next decision.' },
  ],
  ar: [
    { h: 'البريف والمراجعة', p: 'نبدأ من الرقم الذي تريد تحريكه في عملك، ثم نراجع ما هو موجود: الحسابات والموقع والمحتوى والبيانات.' },
    { h: 'الخطة', p: 'خطة مكتوبة تحدد الجمهور والرسالة والقنوات وتوزيع الميزانية وطريقة قياس كل جزء.' },
    { h: 'التنفيذ والإطلاق', p: 'محتوى وحملات وصفحات تُنتج بالعربية والإنجليزية، وتُراجع مقابل الخطة قبل الإطلاق.' },
    { h: 'القياس والتحسين', p: 'مراجعات دورية تفصل بين ما تسجله المنصات وما سجله عملك فعلاً، وتنتهي بالقرار التالي.' },
  ],
};

export const SERVICE_SEO: ServiceSeo[] = [
  {
    id: 'digital-marketing-strategy',
    title: { en: 'Digital Marketing Strategy for Brands in Saudi Arabia & Egypt | SayTamm', ar: 'استراتيجية التسويق الرقمي للشركات في السعودية ومصر | قول تم' },
    desc: { en: 'A written digital marketing plan that ties every channel and every riyal to one business objective: research, positioning, channel mix, budget model and a 90-day roadmap.', ar: 'خطة تسويق رقمي مكتوبة تربط كل قناة وكل ريال بهدف واحد لعملك: دراسة السوق، والتموضع، ومزيج القنوات، ونموذج الميزانية، وخارطة طريق لتسعين يوماً.' },
    h1: { en: 'Digital marketing strategy', ar: 'استراتيجية التسويق الرقمي' },
    lead: {
      en: 'A digital marketing strategy decides where growth will come from before the budget is spent. SayTamm writes it as a plan you can act on: who you sell to, what you offer them, which channels carry the message, how the budget is split and the number each channel is accountable for, with a 90-day roadmap. We build it for brands selling in Saudi Arabia, Egypt and the Gulf, in Arabic and English.',
      ar: 'استراتيجية التسويق الرقمي تحدد مصدر النمو قبل إنفاق الميزانية. في قول تم نكتبها خطةً قابلة للتنفيذ: لمن تبيع، وماذا تقدّم له، وأي القنوات تحمل الرسالة، وكيف تتوزع الميزانية، والرقم المطلوب من كل قناة، مع خارطة طريق لتسعين يوماً. نبنيها للعلامات التي تبيع في السعودية ومصر والخليج، بالعربية والإنجليزية.',
    },
    forWho: {
      en: ['A brand entering Saudi Arabia, Egypt or another Gulf market', 'A business spending on ads without a clear plan for what each channel should deliver', 'A launch, a relaunch or a season such as Ramadan that needs a plan before production starts'],
      ar: ['علامة تدخل السوق السعودي أو المصري أو سوقاً خليجياً آخر', 'نشاط ينفق على الإعلانات دون خطة واضحة لما يجب أن تحققه كل قناة', 'إطلاق أو إعادة إطلاق أو موسم مثل رمضان يحتاج خطة قبل بدء الإنتاج'],
    },
    faqs: {
      en: [
        { q: 'What does a digital marketing strategy include?', a: 'At SayTamm it includes market and competitor research, a profile of your highest-value customer, a positioning statement and value proposition, a messaging framework, a channel priority plan with a budget allocation model, seasonal planning such as Ramadan and National Day, and a written plan with a 90-day roadmap.' },
        { q: 'How is a strategy different from a media plan?', a: 'A media plan says where ads will run and what they cost. A strategy comes first: it decides the audience, the offer, the message and what each channel must achieve, so the media plan has a target to be judged against.' },
        { q: 'Do you plan for Saudi Arabia and Egypt separately?', a: 'Yes. Buying behaviour, platforms, seasons and language differ by market, so research and the channel plan are done for each market you compete in, from Saudi Arabia and the Gulf to Egypt.' },
        { q: 'Can SayTamm also carry out the plan?', a: 'Yes. The same team handles creative, content, paid media, SEO, websites and analytics, so the plan is executed and measured by the people who wrote it. You can also take the plan and run it in-house.' },
      ],
      ar: [
        { q: 'ماذا تشمل استراتيجية التسويق الرقمي؟', a: 'في قول تم تشمل دراسة السوق والمنافسين، وملف العميل الأعلى قيمة، وبيان التموضع والقيمة المقدّمة، وإطار الرسائل، وخطة أولويات القنوات مع نموذج توزيع الميزانية، والتخطيط الموسمي مثل رمضان واليوم الوطني، وخطة مكتوبة مع خارطة طريق لتسعين يوماً.' },
        { q: 'ما الفرق بين الاستراتيجية وخطة الإعلانات؟', a: 'خطة الإعلانات تحدد أين تظهر الإعلانات وكم تكلف. الاستراتيجية تأتي قبلها: تحدد الجمهور والعرض والرسالة وما يجب أن تحققه كل قناة، فيصبح لخطة الإعلانات هدف تُقاس عليه.' },
        { q: 'هل تخططون للسوق السعودي والمصري بشكل منفصل؟', a: 'نعم. سلوك الشراء والمنصات والمواسم واللغة تختلف من سوق لآخر، لذلك تُعد الدراسة وخطة القنوات لكل سوق تنافس فيه، من السعودية والخليج إلى مصر.' },
        { q: 'هل تنفذ قول تم الخطة أيضاً؟', a: 'نعم. الفريق نفسه يتولى الإبداع والمحتوى والإعلانات وتحسين محركات البحث والمواقع والتحليلات، فتُنفَّذ الخطة وتُقاس بأيدي من كتبها. ويمكنك أيضاً استلام الخطة وتنفيذها بفريقك.' },
      ],
    },
    keywords: { en: ['digital marketing strategy Saudi Arabia', 'marketing plan Egypt', 'go-to-market strategy KSA'], ar: ['استراتيجية تسويق رقمي', 'خطة تسويق إلكتروني', 'خطة تسويقية لشركة في السعودية', 'دراسة سوق مصر'] },
    related: ['performance-marketing', 'content-marketing', 'analytics-growth'],
  },
  {
    id: 'branding',
    title: { en: 'Branding & Visual Identity in Arabic and English | SayTamm', ar: 'تصميم الهوية التجارية وبناء العلامة بالعربية والإنجليزية | قول تم' },
    desc: { en: 'Brand strategy, naming, tone of voice, logo and visual identity system, developed in Arabic and English together, with brand guidelines your team can use.', ar: 'استراتيجية العلامة، والتسمية، ونبرة الصوت، والشعار ونظام الهوية البصرية، تُطوَّر بالعربية والإنجليزية معاً، مع دليل هوية يستخدمه فريقك.' },
    h1: { en: 'Branding and visual identity', ar: 'الهوية التجارية وبناء العلامة' },
    lead: {
      en: 'Branding at SayTamm starts with positioning and ends with a system your team can use every day. We define what the brand stands for and how it differs, then design the logo, the visual identity and the tone of voice, in Arabic and English together, so neither language reads like a translation of the other.',
      ar: 'بناء العلامة في قول تم يبدأ بالتموضع وينتهي بنظام يستخدمه فريقك كل يوم. نحدد ما تمثله العلامة وبماذا تختلف، ثم نصمم الشعار والهوية البصرية ونبرة الصوت بالعربية والإنجليزية معاً، حتى لا تبدو إحدى اللغتين ترجمة للأخرى.',
    },
    forWho: {
      en: ['A new business that needs a name, a logo and a voice before launch', 'An established brand whose identity no longer fits its market or its customers', 'A brand expanding between Egypt and the Gulf that needs Arabic and English to work as one'],
      ar: ['نشاط جديد يحتاج اسماً وشعاراً وصوتاً قبل الإطلاق', 'علامة قائمة لم تعد هويتها تناسب سوقها أو عملاءها', 'علامة تتوسع بين مصر والخليج وتحتاج العربية والإنجليزية أن تعملا كواحد'],
    },
    faqs: {
      en: [
        { q: 'What does a branding project include?', a: 'Brand strategy (market and competitor analysis, positioning and differentiation), naming and tagline when needed, messaging and tone-of-voice guidelines, the logo with its variations and a visual identity system, and brand guidelines with an asset library.' },
        { q: 'Why develop Arabic and English together?', a: 'A name, a tagline or a tone that works in one language can fail in the other. Developing both at the same time keeps the meaning, the rhythm and the visual weight consistent across Arabic and English.' },
        { q: 'Do you start with the logo?', a: 'No. Positioning comes first: who the brand is for, what it promises and how it differs. The logo and visual identity are designed to express that decision.' },
        { q: 'What do we receive at the end?', a: 'The approved identity files and brand guidelines that explain how to use the logo, colours, typography and tone of voice, so your team and other suppliers apply the brand consistently.' },
      ],
      ar: [
        { q: 'ماذا يشمل مشروع بناء الهوية؟', a: 'استراتيجية العلامة (تحليل السوق والمنافسين والتموضع والتمايز)، والتسمية والشعار اللفظي عند الحاجة، وإرشادات الرسائل ونبرة الصوت، والشعار وصيغه ونظام الهوية البصرية، ودليل الهوية مع مكتبة الأصول.' },
        { q: 'لماذا تُطوَّر العربية والإنجليزية معاً؟', a: 'الاسم أو الشعار اللفظي أو النبرة التي تنجح في لغة قد تفشل في الأخرى. تطوير اللغتين في الوقت نفسه يحافظ على المعنى والإيقاع والثقل البصري متسقاً بين العربية والإنجليزية.' },
        { q: 'هل تبدؤون بالشعار؟', a: 'لا. التموضع يأتي أولاً: لمن العلامة، وبماذا تعد، وبماذا تختلف. ثم يُصمم الشعار والهوية البصرية للتعبير عن هذا القرار.' },
        { q: 'ماذا نستلم في النهاية؟', a: 'ملفات الهوية المعتمدة ودليل هوية يشرح استخدام الشعار والألوان والخطوط ونبرة الصوت، حتى يطبق فريقك وموردوك العلامة بشكل متسق.' },
      ],
    },
    keywords: { en: ['branding agency Saudi Arabia', 'visual identity design Egypt', 'Arabic brand identity'], ar: ['تصميم هوية تجارية', 'شركة تصميم هوية بصرية', 'تصميم شعار وهوية', 'بناء العلامة التجارية'] },
    related: ['content-marketing', 'social-media-marketing', 'website-development-cro'],
  },
  {
    id: 'social-media-marketing',
    title: { en: 'Social Media Marketing & Management | SayTamm', ar: 'إدارة حسابات التواصل الاجتماعي والتسويق عبر السوشيال ميديا | قول تم' },
    desc: { en: 'Platform-native social content, bilingual community management and monthly reporting for brands in Saudi Arabia, Egypt and the Gulf, measured by what it moves.', ar: 'محتوى بلغة كل منصة، وإدارة للمجتمع بالعربية والإنجليزية، وتقارير شهرية للعلامات في السعودية ومصر والخليج، يُقاس بما يحققه.' },
    h1: { en: 'Social media marketing', ar: 'التسويق عبر منصات التواصل الاجتماعي' },
    lead: {
      en: 'Social media marketing at SayTamm means content made for each platform, a monthly calendar built around each market’s cultural moments, community management in Arabic and English, and a monthly report on what the content moved. Creator and influencer campaigns are part of the same plan when they suit the objective.',
      ar: 'التسويق عبر منصات التواصل في قول تم يعني محتوى يُصنع لكل منصة، وتقويماً شهرياً مبنياً على المناسبات الثقافية في كل سوق، وإدارة للمجتمع بالعربية والإنجليزية، وتقريراً شهرياً عما حققه المحتوى. وحملات المؤثرين وصنّاع المحتوى جزء من الخطة نفسها حين تناسب الهدف.',
    },
    forWho: {
      en: ['A brand posting regularly without knowing what the posts achieve', 'A business that needs one team for design, copy, short video and replies', 'A brand present in both Saudi Arabia and Egypt that needs each market’s tone and moments'],
      ar: ['علامة تنشر بانتظام دون أن تعرف ماذا يحقق النشر', 'نشاط يحتاج فريقاً واحداً للتصميم والكتابة والفيديو القصير والرد', 'علامة حاضرة في السعودية ومصر وتحتاج نبرة كل سوق ومناسباته'],
    },
    faqs: {
      en: [
        { q: 'What does social media management include?', a: 'Channel audits with audience and competitor analysis, a social strategy and monthly content calendar, bilingual design, copy and short-form video, community management in Arabic and English, creator campaigns where they fit, and a monthly performance report.' },
        { q: 'Which platforms do you work on?', a: 'The platforms your customers use. In Saudi Arabia and Egypt that usually means Instagram, TikTok, Snapchat, Facebook, X and LinkedIn for B2B, and we plan content natively for each rather than reposting the same piece everywhere.' },
        { q: 'How do you measure social media results?', a: 'Against the objective agreed at the start, such as enquiries, store visits or sales, alongside platform metrics. The monthly report says what moved and what changes next month.' },
        { q: 'Do you write in Saudi or Egyptian dialect?', a: 'When it suits the brand and the audience, yes. Content is written natively in Arabic and English, and the choice between Modern Standard Arabic and a local dialect is made per brand and per market.' },
      ],
      ar: [
        { q: 'ماذا تشمل إدارة حسابات التواصل الاجتماعي؟', a: 'تدقيق القنوات مع تحليل الجمهور والمنافسين، واستراتيجية المنصات وتقويم محتوى شهري، وتصميماً وكتابة وفيديو قصيراً بلغتين، وإدارة المجتمع بالعربية والإنجليزية، وحملات صنّاع المحتوى حين تناسب، وتقرير أداء شهرياً.' },
        { q: 'على أي منصات تعملون؟', a: 'على المنصات التي يستخدمها عملاؤك. في السعودية ومصر يعني ذلك غالباً إنستغرام وتيك توك وسناب شات وفيسبوك وإكس، ولينكدإن لقطاع الأعمال، ونخطط المحتوى بلغة كل منصة بدلاً من نشر القطعة نفسها في كل مكان.' },
        { q: 'كيف تقيسون نتائج السوشيال ميديا؟', a: 'مقابل الهدف المتفق عليه في البداية، مثل الطلبات أو زيارات المتجر أو المبيعات، إلى جانب مقاييس المنصات. ويوضح التقرير الشهري ما الذي تحرك وما الذي يتغير في الشهر التالي.' },
        { q: 'هل تكتبون باللهجة السعودية أو المصرية؟', a: 'نعم حين تناسب العلامة والجمهور. المحتوى يُكتب أصلاً بالعربية والإنجليزية، والاختيار بين الفصحى واللهجة المحلية يُحدد لكل علامة ولكل سوق.' },
      ],
    },
    keywords: { en: ['social media agency Saudi Arabia', 'social media management Egypt', 'social media marketing Riyadh'], ar: ['إدارة حسابات التواصل الاجتماعي', 'شركة سوشيال ميديا في السعودية', 'إدارة صفحات السوشيال ميديا في مصر', 'تسويق عبر السوشيال ميديا'] },
    related: ['content-marketing', 'influencer-marketing', 'media-production'],
  },
  {
    id: 'content-marketing',
    title: { en: 'Content Marketing & Arabic Content Writing | SayTamm', ar: 'تسويق المحتوى وكتابة المحتوى العربي والإنجليزي | قول تم' },
    desc: { en: 'A content plan built around the questions buyers ask before they decide, written natively in Arabic and English, with seasonal content for Ramadan, National Day and Founding Day.', ar: 'خطة محتوى مبنية على الأسئلة التي يطرحها المشتري قبل قراره، تُكتب أصلاً بالعربية والإنجليزية، مع محتوى المواسم مثل رمضان واليوم الوطني ويوم التأسيس.' },
    h1: { en: 'Content marketing', ar: 'تسويق المحتوى' },
    lead: {
      en: 'Content marketing is content that earns attention and moves a buyer closer to a decision. SayTamm builds the plan around the questions your buyers ask before they buy, writes each piece natively in Arabic and English with one clear message, and reviews what every piece moved so the next plan is better than the last.',
      ar: 'تسويق المحتوى هو محتوى يكسب الانتباه ويقرّب المشتري من قراره. في قول تم نبني الخطة حول الأسئلة التي يطرحها عملاؤك قبل الشراء، ونكتب كل قطعة أصلاً بالعربية والإنجليزية برسالة واحدة واضحة، ونراجع ما حققته كل قطعة لتكون الخطة التالية أفضل من سابقتها.',
    },
    forWho: {
      en: ['A brand whose content looks good but does not bring enquiries', 'A business that needs Arabic content written natively, not translated', 'A brand planning Ramadan, National Day or Founding Day campaigns'],
      ar: ['علامة محتواها جميل لكنه لا يجلب طلبات', 'نشاط يحتاج محتوى عربياً مكتوباً أصلاً لا مترجماً', 'علامة تخطط لحملات رمضان أو اليوم الوطني أو يوم التأسيس'],
    },
    faqs: {
      en: [
        { q: 'What is the difference between content marketing and social media posting?', a: 'Posting fills a calendar. Content marketing starts from what buyers need to know before they decide, gives each piece one job, and is judged by what it moved, on social media, the website, email or ads.' },
        { q: 'Is the Arabic content translated from English?', a: 'No. Each language is written natively. Arabic copy follows Arabic structure and punctuation, and local dialects such as Saudi and Gulf Arabic are used where they suit the brand.' },
        { q: 'Do you plan seasonal content?', a: 'Yes. Ramadan, Saudi National Day, Founding Day and each market’s own moments are planned in advance, so the content is ready before the season starts.' },
        { q: 'How do you know if content is working?', a: 'Each piece has one message and one action. We review what each piece moved, such as clicks, enquiries or sales where they can be measured, and feed the result into the next content plan.' },
      ],
      ar: [
        { q: 'ما الفرق بين تسويق المحتوى والنشر على السوشيال ميديا؟', a: 'النشر يملأ التقويم. أما تسويق المحتوى فيبدأ مما يحتاج المشتري أن يعرفه قبل قراره، ويعطي كل قطعة مهمة واحدة، ويُقاس بما حققته، على منصات التواصل أو الموقع أو البريد أو الإعلانات.' },
        { q: 'هل المحتوى العربي مترجم من الإنجليزية؟', a: 'لا. كل لغة تُكتب أصلاً. المحتوى العربي يتبع بنية العربية وعلامات ترقيمها، وتُستخدم اللهجات المحلية مثل السعودية والخليجية حين تناسب العلامة.' },
        { q: 'هل تخططون لمحتوى المواسم؟', a: 'نعم. رمضان واليوم الوطني السعودي ويوم التأسيس ومناسبات كل سوق تُخطط مسبقاً، ليكون المحتوى جاهزاً قبل بدء الموسم.' },
        { q: 'كيف أعرف أن المحتوى ينجح؟', a: 'لكل قطعة رسالة واحدة وفعل واحد. نراجع ما حققته كل قطعة، مثل النقرات أو الطلبات أو المبيعات حيث يمكن قياسها، ونبني على النتيجة خطة المحتوى التالية.' },
      ],
    },
    keywords: { en: ['content marketing agency Saudi Arabia', 'Arabic content writing', 'Ramadan content plan'], ar: ['تسويق المحتوى', 'كتابة محتوى تسويقي', 'شركة كتابة محتوى عربي', 'خطة محتوى رمضان'] },
    related: ['social-media-marketing', 'seo', 'digital-marketing-strategy'],
  },
  {
    id: 'media-production',
    title: { en: 'Video Production, Product Photography & Motion for Social | SayTamm', ar: 'إنتاج الفيديو والتصوير الإعلاني والموشن جرافيك | قول تم' },
    desc: { en: 'Product photography, short-form video, motion and campaign key visuals, each produced for the platform and aspect ratio it will run in: 1:1, 4:5 and 9:16.', ar: 'تصوير المنتجات، والفيديو القصير، والموشن، والتصاميم الرئيسية للحملات، كل قطعة تُنتج للمنصة والمقاس الذي ستُعرض فيه: 1:1 و4:5 و9:16.' },
    h1: { en: 'Media production', ar: 'الإنتاج الإعلامي' },
    lead: {
      en: 'Media production at SayTamm is photography, video and motion made for the feed it will run in. Each piece is planned for its platform and its aspect ratio, 1:1, 4:5 or 9:16, so it is ready for organic posts and for ads without being cropped into shape afterwards.',
      ar: 'الإنتاج الإعلامي في قول تم هو تصوير وفيديو وموشن يُصنع للمنصة التي سيُعرض عليها. كل قطعة تُخطط لمنصتها ومقاسها، 1:1 أو 4:5 أو 9:16، فتكون جاهزة للنشر وللإعلانات دون قصّها لاحقاً لتناسب المكان.',
    },
    forWho: {
      en: ['A restaurant, café or retail brand that needs a steady supply of short video', 'A product brand that needs photography and motion for its store and ads', 'A campaign that needs key visuals in every format at once'],
      ar: ['مطعم أو مقهى أو علامة تجزئة تحتاج فيديو قصيراً بشكل مستمر', 'علامة منتجات تحتاج تصويراً وموشن لمتجرها وإعلاناتها', 'حملة تحتاج تصاميمها الرئيسية بكل المقاسات مرة واحدة'],
    },
    faqs: {
      en: [
        { q: 'What types of media do you produce?', a: 'Product photography, short-form video for feed and story formats, motion and animated social formats, campaign key visuals and packaging presentation visuals.' },
        { q: 'Why produce for each aspect ratio?', a: 'A video framed for 16:9 loses its subject when cropped to 9:16. Planning the shot for each format keeps the product and the message in frame on every platform.' },
        { q: 'Is the content made for ads or for organic posts?', a: 'Both. Pieces are planned with the ad tests in mind, such as several opening hooks for the same video, so the same production serves the content calendar and the paid campaigns.' },
        { q: 'Can we see examples?', a: 'Yes. The Work in motion page shows client films, ads, reels, motion posts and logo animation produced by the SayTamm team.' },
      ],
      ar: [
        { q: 'ما أنواع المحتوى المرئي التي تنتجونها؟', a: 'تصوير المنتجات، والفيديو القصير لصيغ المنشورات والقصص، والموشن والصيغ المتحركة لمنصات التواصل، والتصاميم الرئيسية للحملات، وتصاميم عرض التغليف.' },
        { q: 'لماذا يُنتج لكل مقاس على حدة؟', a: 'الفيديو المصور بمقاس 16:9 يفقد عنصره الأساسي حين يُقص إلى 9:16. تخطيط اللقطة لكل مقاس يُبقي المنتج والرسالة داخل الإطار على كل منصة.' },
        { q: 'هل المحتوى للإعلانات أم للنشر العادي؟', a: 'للاثنين. تُخطط القطع مع مراعاة اختبارات الإعلانات، مثل عدة افتتاحيات للفيديو نفسه، فيخدم الإنتاج الواحد تقويم المحتوى والحملات المدفوعة معاً.' },
        { q: 'هل يمكن رؤية أمثلة؟', a: 'نعم. صفحة «أعمالنا بالفيديو» تعرض أفلام عملاء وإعلانات وريلز ومنشورات متحركة وتحريك شعارات من إنتاج فريق قول تم.' },
      ],
    },
    keywords: { en: ['video production Riyadh', 'product photography Saudi Arabia', 'motion graphics agency Egypt', 'reels production'], ar: ['إنتاج فيديو إعلاني', 'تصوير منتجات', 'موشن جرافيك', 'تصوير ريلز للمطاعم'] },
    related: ['social-media-marketing', 'performance-marketing', 'content-marketing'],
  },
  {
    id: 'performance-marketing',
    title: { en: 'Performance Marketing: Google, Meta, Snapchat & TikTok Ads | SayTamm', ar: 'إدارة الإعلانات الممولة: جوجل وسناب شات وتيك توك وميتا | قول تم' },
    desc: { en: 'Paid search and paid social for brands in Saudi Arabia and Egypt, planned, tested and scaled against revenue: Google Ads, Meta, Snapchat, TikTok and LinkedIn.', ar: 'إعلانات البحث ومنصات التواصل للعلامات في السعودية ومصر، تُخطط وتُختبر وتتوسع وفق الإيراد: إعلانات جوجل وميتا وسناب شات وتيك توك ولينكدإن.' },
    h1: { en: 'Performance marketing and paid ads', ar: 'التسويق بالأداء والإعلانات الممولة' },
    lead: {
      en: 'Performance marketing is paid advertising managed against a business result, such as sales, qualified leads or revenue, rather than reach. SayTamm plans and runs Google Ads, Meta (Facebook and Instagram), Snapchat, TikTok and LinkedIn campaigns in Arabic and English, tests creative before budgets scale, and moves budget toward what is working.',
      ar: 'التسويق بالأداء هو إعلانات مدفوعة تُدار وفق نتيجة تجارية، مثل المبيعات أو العملاء المؤهلين أو الإيراد، لا وفق الوصول. في قول تم نخطط وندير حملات إعلانات جوجل وميتا (فيسبوك وإنستغرام) وسناب شات وتيك توك ولينكدإن بالعربية والإنجليزية، ونختبر المحتوى الإعلاني قبل رفع الميزانيات، ونحرك الميزانية نحو ما ينجح.',
    },
    forWho: {
      en: ['An online store that needs sales, not just traffic', 'A real estate, education or B2B business that needs qualified leads', 'A brand spending on several platforms without a clear view of which one pays back'],
      ar: ['متجر إلكتروني يحتاج مبيعات لا زيارات فقط', 'نشاط عقاري أو تعليمي أو موجه للشركات يحتاج عملاء مؤهلين', 'علامة تنفق على عدة منصات دون رؤية واضحة لأيها يعود بالنتيجة'],
    },
    faqs: {
      en: [
        { q: 'Which ad platforms do you manage?', a: 'Google Ads (Search, Display, Shopping and YouTube), Meta (Facebook and Instagram), Snapchat, TikTok and LinkedIn for B2B lead generation, with cross-platform retargeting.' },
        { q: 'What is ROAS, and is it the same as profit?', a: 'ROAS (return on ad spend) is revenue divided by ad spend. A ROAS of 4 means 4 in revenue for each 1 spent on ads. It is not profit: product cost, delivery, returns and fees still have to be paid from that revenue.' },
        { q: 'Do you guarantee results?', a: 'No agency can honestly guarantee sales from ads. Results depend on the offer, the price, the landing page and how fast enquiries are answered. We agree the target and how it will be measured before launch, and report against it.' },
        { q: 'Who owns the ad accounts?', a: 'You do. Campaigns run in ad accounts in your name, so the data, audiences and history stay with your business.' },
      ],
      ar: [
        { q: 'ما المنصات الإعلانية التي تديرونها؟', a: 'إعلانات جوجل (البحث والشبكة الإعلانية والتسوق ويوتيوب)، وميتا (فيسبوك وإنستغرام)، وسناب شات، وتيك توك، ولينكدإن لتوليد العملاء في قطاع الأعمال، مع إعادة الاستهداف بين المنصات.' },
        { q: 'ما هو العائد على الإنفاق الإعلاني ROAS، وهل هو الربح؟', a: 'العائد على الإنفاق الإعلاني هو الإيراد مقسوماً على الإنفاق الإعلاني. عائد 4 يعني 4 من الإيراد مقابل كل 1 أُنفق على الإعلانات. وهو ليس ربحاً: تكلفة المنتج والتوصيل والمرتجعات والرسوم تُدفع من هذا الإيراد.' },
        { q: 'هل تضمنون النتائج؟', a: 'لا يمكن لأي وكالة أن تضمن بصدق مبيعات من الإعلانات. النتيجة تعتمد على العرض والسعر وصفحة الهبوط وسرعة الرد على الطلبات. نتفق على الهدف وطريقة قياسه قبل الإطلاق، ونرفع التقارير مقابله.' },
        { q: 'لمن تكون الحسابات الإعلانية؟', a: 'لك. تعمل الحملات في حسابات إعلانية باسمك، فتبقى البيانات والجماهير والسجل ملكاً لعملك.' },
      ],
    },
    keywords: { en: ['performance marketing agency Saudi Arabia', 'Google Ads agency Riyadh', 'Snapchat ads agency KSA', 'Meta ads agency Egypt', 'TikTok ads management'], ar: ['شركة إدارة إعلانات ممولة', 'إدارة حملات سناب شات', 'شركة إعلانات جوجل في السعودية', 'إدارة إعلانات فيسبوك وإنستغرام في مصر', 'إعلانات تيك توك'] },
    related: ['analytics-growth', 'media-production', 'website-development-cro'],
  },
  {
    id: 'seo',
    title: { en: 'SEO Services in Arabic & English, Saudi Arabia & Egypt | SayTamm', ar: 'خدمات SEO وتحسين محركات البحث بالعربية والإنجليزية | قول تم' },
    desc: { en: 'Technical SEO, Arabic and English keyword research focused on buying intent, on-page optimisation and a correct bilingual setup, with a monthly report on the enquiries organic search brings.', ar: 'تحسين تقني، وبحث كلمات مفتاحية بالعربية والإنجليزية بنية الشراء، وتحسين الصفحات، وإعداد صحيح للموقع ثنائي اللغة، مع تقرير شهري عن الطلبات التي يجلبها البحث.' },
    h1: { en: 'SEO: search engine optimisation', ar: 'تحسين محركات البحث SEO' },
    lead: {
      en: 'SEO puts your website in front of buyers who are already searching. SayTamm reviews the technical health of your site, researches the Arabic and English searches that signal buying intent, optimises titles, content and internal links, sets up Arabic and English pages so search engines read them correctly, and reports monthly on organic visibility and the enquiries it brings. We also structure pages so AI assistants such as ChatGPT, Gemini and Google AI Overviews can understand and cite them.',
      ar: 'تحسين محركات البحث يضع موقعك أمام من يبحث بالفعل. في قول تم نراجع الصحة التقنية لموقعك، ونبحث عن الكلمات العربية والإنجليزية التي تدل على نية الشراء، ونحسّن العناوين والمحتوى والروابط الداخلية، ونُعد الصفحات العربية والإنجليزية لتقرأها محركات البحث بشكل صحيح، ونرفع تقريراً شهرياً عن الظهور في البحث والطلبات التي يجلبها. ونبني الصفحات أيضاً بطريقة تفهمها أدوات الذكاء الاصطناعي مثل ChatGPT وGemini وملخصات جوجل وتستشهد بها.',
    },
    forWho: {
      en: ['A business whose website gets little traffic from Google', 'A bilingual site where the Arabic and English pages compete with each other or are not indexed', 'A brand that wants to appear when buyers ask AI assistants for recommendations'],
      ar: ['نشاط لا يجلب موقعه زيارات تذكر من جوجل', 'موقع ثنائي اللغة تتنافس فيه الصفحات العربية والإنجليزية أو لا تُفهرس', 'علامة تريد الظهور حين يسأل المشترون أدوات الذكاء الاصطناعي عن ترشيحات'],
    },
    faqs: {
      en: [
        { q: 'How long does SEO take to show results?', a: 'Technical fixes can be picked up within weeks, but steady organic growth usually takes several months, depending on competition, the site’s history and how much useful content it publishes. We report monthly so progress is visible.' },
        { q: 'Why is Arabic SEO different?', a: 'Arabic searchers use different words, spellings and dialects for the same need, and Arabic pages need correct right-to-left markup and their own titles. Keyword research is done in Arabic, not translated from English.' },
        { q: 'What is GEO, and do you do it?', a: 'GEO (generative engine optimisation) means making your pages easy for AI assistants to understand, trust and cite: clear answers, structured data, consistent facts about your business and pages that are open to their crawlers. It is part of how we structure pages for SEO.' },
        { q: 'Do you build links?', a: 'We focus on technical health, useful content and accurate listings that earn visibility. We do not buy links or use tactics that put a site at risk with search engines.' },
      ],
      ar: [
        { q: 'متى تظهر نتائج تحسين محركات البحث؟', a: 'الإصلاحات التقنية قد تُلتقط خلال أسابيع، أما النمو المستقر في البحث فيحتاج عادة عدة أشهر، حسب المنافسة وتاريخ الموقع وكمية المحتوى المفيد الذي ينشره. نرفع تقريراً شهرياً ليكون التقدم واضحاً.' },
        { q: 'لماذا يختلف تحسين البحث بالعربية؟', a: 'الباحث العربي يستخدم كلمات وتهجئات ولهجات مختلفة للحاجة نفسها، والصفحات العربية تحتاج ترميزاً صحيحاً من اليمين إلى اليسار وعناوين خاصة بها. لذلك يُجرى بحث الكلمات بالعربية لا يُترجم من الإنجليزية.' },
        { q: 'ما هو GEO وهل تقدمونه؟', a: 'GEO أو تحسين الظهور في محركات الذكاء الاصطناعي يعني جعل صفحاتك سهلة الفهم والثقة والاستشهاد لأدوات الذكاء الاصطناعي: إجابات واضحة، وبيانات منظمة، وحقائق ثابتة عن عملك، وصفحات مفتوحة لزواحفها. وهو جزء من طريقة بنائنا للصفحات.' },
        { q: 'هل تبنون روابط خارجية؟', a: 'نركز على الصحة التقنية والمحتوى المفيد والقوائم الدقيقة التي تكسب الظهور. ولا نشتري روابط ولا نستخدم أساليب تعرّض الموقع لعقوبات محركات البحث.' },
      ],
    },
    keywords: { en: ['SEO agency Saudi Arabia', 'Arabic SEO services', 'SEO company Egypt', 'GEO generative engine optimisation'], ar: ['شركة سيو في السعودية', 'خدمات تحسين محركات البحث', 'سيو عربي', 'شركة SEO في مصر', 'الظهور في ChatGPT'] },
    related: ['content-marketing', 'website-development-cro', 'analytics-growth'],
  },
  {
    id: 'website-development-cro',
    title: { en: 'Website Development & CRO in Arabic and English | SayTamm', ar: 'تصميم وتطوير المواقع وصفحات الهبوط وتحسين التحويل | قول تم' },
    desc: { en: 'Fast bilingual websites and landing pages, built right-to-left and left-to-right around one objective, ready for conversion tracking and A/B testing.', ar: 'مواقع وصفحات هبوط سريعة بلغتين، تُبنى من اليمين إلى اليسار ومن اليسار إلى اليمين حول هدف واحد، وجاهزة لقياس التحويل واختبارات A/B.' },
    h1: { en: 'Website development and CRO', ar: 'تطوير المواقع وتحسين التحويل' },
    lead: {
      en: 'SayTamm builds fast, lightweight websites and landing pages in Arabic and English, each page designed around one objective, a clear offer and a short path to contact. Forms and buttons are ready for conversion tracking from day one, and landing pages and offers are A/B tested to raise the share of visits that become enquiries and sales.',
      ar: 'في قول تم نبني مواقع وصفحات هبوط سريعة وخفيفة بالعربية والإنجليزية، كل صفحة مصممة حول هدف واحد وعرض واضح وطريق قصير للتواصل. النماذج والأزرار جاهزة لقياس التحويل من اليوم الأول، وتُختبر صفحات الهبوط والعروض لرفع نسبة الزيارات التي تتحول إلى طلبات ومبيعات.',
    },
    forWho: {
      en: ['A business running ads to a homepage instead of a landing page', 'A brand that needs a bilingual site where Arabic is designed, not mirrored as an afterthought', 'A site that gets visits but few enquiries'],
      ar: ['نشاط يوجّه إعلاناته إلى الصفحة الرئيسية بدلاً من صفحة هبوط', 'علامة تحتاج موقعاً بلغتين تُصمم فيه العربية أصلاً لا تُعكس في النهاية', 'موقع يجلب زيارات وقليلاً من الطلبات'],
    },
    faqs: {
      en: [
        { q: 'What is CRO?', a: 'Conversion rate optimisation (CRO) is improving the share of visitors who take the action you want, such as sending an enquiry or buying. It works through clearer offers, shorter paths, faster pages and testing versions against each other.' },
        { q: 'Why does a landing page matter for ads?', a: 'A landing page built for one offer and one action removes the distractions of a homepage. The visitor sees what the ad promised and one clear way to respond.' },
        { q: 'Do you build Arabic and English versions?', a: 'Yes. Pages are built right-to-left and left-to-right, with separate Arabic and English pages linked correctly for search engines, so both languages are complete and indexable.' },
        { q: 'Is the site ready for tracking?', a: 'Yes. Enquiry forms, WhatsApp and call buttons are set up so conversions can be measured in analytics and in the ad platforms.' },
      ],
      ar: [
        { q: 'ما هو تحسين معدل التحويل CRO؟', a: 'تحسين معدل التحويل هو رفع نسبة الزوار الذين يقومون بالفعل المطلوب، مثل إرسال طلب أو الشراء. ويتم عبر عروض أوضح، ومسارات أقصر، وصفحات أسرع، واختبار النسخ مقابل بعضها.' },
        { q: 'لماذا تهم صفحة الهبوط في الإعلانات؟', a: 'صفحة الهبوط المبنية لعرض واحد وفعل واحد تزيل مشتتات الصفحة الرئيسية. يرى الزائر ما وعد به الإعلان وطريقة واحدة واضحة للتجاوب.' },
        { q: 'هل تبنون نسخة عربية وأخرى إنجليزية؟', a: 'نعم. تُبنى الصفحات من اليمين إلى اليسار ومن اليسار إلى اليمين، بصفحات عربية وإنجليزية منفصلة ومرتبطة بشكل صحيح لمحركات البحث، فتكون اللغتان كاملتين وقابلتين للفهرسة.' },
        { q: 'هل يكون الموقع جاهزاً للقياس؟', a: 'نعم. تُعد نماذج الطلب وأزرار واتساب والاتصال ليمكن قياس التحويلات في أدوات التحليل وفي المنصات الإعلانية.' },
      ],
    },
    keywords: { en: ['website development Saudi Arabia', 'landing page design', 'CRO agency', 'bilingual website Arabic English'], ar: ['تصميم مواقع في السعودية', 'تصميم صفحة هبوط', 'تحسين معدل التحويل', 'تصميم موقع عربي إنجليزي', 'تصميم مواقع في مصر'] },
    related: ['seo', 'performance-marketing', 'analytics-growth'],
  },
  {
    id: 'analytics-growth',
    title: { en: 'Marketing Analytics, Tracking Set-up & Reporting | SayTamm', ar: 'تحليلات التسويق وإعداد التتبع والتقارير | قول تم' },
    desc: { en: 'A measurement plan, tracking set-up and checks for website and ad-platform conversions, and reports that separate platform-attributed results from total business results.', ar: 'خطة قياس، وإعداد التتبع والتحقق من تحويلات الموقع والمنصات الإعلانية، وتقارير تفصل بين النتائج المنسوبة من المنصات ونتائج العمل الإجمالية.' },
    h1: { en: 'Analytics and growth', ar: 'التحليلات والنمو' },
    lead: {
      en: 'Analytics at SayTamm starts with a measurement plan: the number each channel is accountable for. We set up and check tracking for website and ad-platform conversions, and write reports that separate what the platforms attribute to themselves from what the business actually recorded, ending with the next budget decision.',
      ar: 'التحليلات في قول تم تبدأ بخطة قياس: الرقم الذي تُحاسَب عليه كل قناة. نُعد التتبع ونتحقق من تحويلات الموقع والمنصات الإعلانية، ونكتب تقارير تفصل بين ما تنسبه المنصات لنفسها وما سجله عملك فعلاً، وتنتهي بقرار الميزانية التالي.',
    },
    forWho: {
      en: ['A business where each ad platform claims more sales than the store recorded', 'A team without reliable conversion tracking on its website', 'Management that needs reports ending in decisions, not dashboards'],
      ar: ['نشاط تنسب فيه كل منصة إعلانية لنفسها مبيعات أكثر مما سجله المتجر', 'فريق ليس لديه قياس موثوق للتحويلات على موقعه', 'إدارة تحتاج تقارير تنتهي بقرارات لا لوحات أرقام'],
    },
    faqs: {
      en: [
        { q: 'Why do ad platforms report more sales than our store?', a: 'Each platform attributes a sale to itself when its ad was seen or clicked within its own window, so the same sale can be counted by several platforms. Comparing platform figures with the store’s own records shows the real total.' },
        { q: 'What is a measurement plan?', a: 'A short document that names the business objective, the number each channel is responsible for, how each number is tracked and where it is reported. It is agreed before campaigns start.' },
        { q: 'What do your reports include?', a: 'Results against the agreed objective, platform-attributed and total business results shown separately, what changed, and the recommended next budget decision.' },
        { q: 'Can you fix existing tracking?', a: 'Yes. We check the current set-up on the website and in the ad platforms, correct what is missing or double-counted, and confirm that conversions are recorded before reporting on them.' },
      ],
      ar: [
        { q: 'لماذا تُظهر المنصات الإعلانية مبيعات أكثر مما سجله متجرنا؟', a: 'كل منصة تنسب البيع لنفسها إذا شوهد إعلانها أو نُقر عليه خلال نافذتها الزمنية، فيمكن أن تحسب عدة منصات البيع نفسه. مقارنة أرقام المنصات بسجلات المتجر نفسه تُظهر الإجمالي الحقيقي.' },
        { q: 'ما هي خطة القياس؟', a: 'وثيقة قصيرة تحدد الهدف التجاري، والرقم المسؤولة عنه كل قناة، وطريقة تتبع كل رقم، وأين يُعرض. ويُتفق عليها قبل بدء الحملات.' },
        { q: 'ماذا تتضمن تقاريركم؟', a: 'النتائج مقابل الهدف المتفق عليه، والنتائج المنسوبة من المنصات والنتائج الإجمالية للعمل كلٌّ على حدة، وما الذي تغير، والقرار المقترح للميزانية التالية.' },
        { q: 'هل يمكنكم إصلاح التتبع الحالي؟', a: 'نعم. نراجع الإعداد الحالي في الموقع والمنصات الإعلانية، ونصحح الناقص أو المحسوب مرتين، ونتأكد من تسجيل التحويلات قبل رفع التقارير عنها.' },
      ],
    },
    keywords: { en: ['marketing analytics agency', 'conversion tracking set-up', 'GA4 set-up Saudi Arabia', 'marketing reporting'], ar: ['تحليلات التسويق', 'إعداد تتبع التحويلات', 'إعداد GA4', 'تقارير الحملات الإعلانية'] },
    related: ['performance-marketing', 'website-development-cro', 'digital-marketing-strategy'],
  },
];

export const serviceSeo = (id: string) => SERVICE_SEO.find((s) => s.id === id);
