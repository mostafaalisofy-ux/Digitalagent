// Insights, batch 4 (2026-12-03): the next topics in the calendar plus searches confirmed with Google autocomplete in Saudi Arabia
// and Egypt. Platform figures and legal rules come only from the platform's or regulator's own pages (see `sources`), with the date read.
// No market statistics, no prices of our own, no guarantees.
import type { Article } from './articles';
const D = '2026-12-03'; // the day the sources were read
const LIVE = '2026-12-22'; // the day the site went live: published and updated dates

export const BATCH4: Article[] = [
  {
    slug: 'saudi-national-day-marketing-plan',
    published: LIVE, updated: LIVE,
    topic: { en: 'Seasons', ar: 'المواسم' },
    title: { en: 'Saudi National Day Marketing Plan (23 September) | SayTamm', ar: 'خطة تسويق اليوم الوطني السعودي (23 سبتمبر) | قول تم' },
    desc: { en: 'How brands can plan Saudi National Day campaigns: the date, a timeline, content ideas that feel genuine, offers that fit, and how to treat national symbols.', ar: 'كيف تخطط العلامات لحملات اليوم الوطني السعودي: التاريخ، والجدول الزمني، وأفكار محتوى صادقة، وعروض مناسبة، والتعامل مع الرموز الوطنية.' },
    h1: { en: 'Saudi National Day marketing plan', ar: 'خطة تسويق اليوم الوطني السعودي' },
    answer: {
      en: 'Saudi National Day falls on 23 September every year and marks the unification of the Kingdom. Plan it as a season: fix the message and any offer six to eight weeks ahead, make content about real people, places and pride rather than a green filter on every post, treat national symbols with respect, and keep it distinct from Founding Day in February.',
      ar: 'اليوم الوطني السعودي يوافق 23 سبتمبر من كل عام، ويحتفي بذكرى توحيد المملكة. خطط له كموسم: ثبّت الرسالة وأي عرض قبله بستة إلى ثمانية أسابيع، واصنع محتوى عن أناس وأماكن حقيقية وعن الفخر، لا مجرد لون أخضر على كل منشور، وتعامل مع الرموز الوطنية باحترام، واجعله مختلفاً عن يوم التأسيس في فبراير.',
    },
    body: {
      en: [
        { h: 'National Day is not Founding Day', p: ['National Day on 23 September celebrates the unification of the Kingdom; Founding Day on 22 February remembers the founding of the Saudi state. National Day content usually speaks of unity, pride, achievement and the country today; Founding Day leans on heritage and roots. One campaign reused for both weakens each.'] },
        { h: 'A practical timeline', ol: ['Eight weeks before: decide the objective, the message and whether an offer fits the brand', 'Five weeks before: brief creative, creators and production', 'Three weeks before: approve content, set up landing pages and tracking', 'The week of 23 September: publish, reply fast, refresh ads as costs rise', 'After: review what moved, while the numbers are fresh'] },
        { h: 'Content ideas that feel genuine', ul: ['Stories of the people behind the brand in Saudi Arabia, with their consent', 'Places the brand serves, filmed for real', 'A limited edition or packaging made for the day', 'Customer stories in their own words', 'A message of thanks rather than a discount, where an offer does not fit'] },
        { h: 'Respect national symbols', p: ['The Saudi flag carries the Shahada, so it is treated differently from decoration. Check the official guidance before using the flag, the emblem or other national symbols in commercial content, and avoid placing them on products or in ways that could be disrespected.'] },
      ],
      ar: [
        { h: 'اليوم الوطني ليس يوم التأسيس', p: ['اليوم الوطني في 23 سبتمبر يحتفي بتوحيد المملكة، ويوم التأسيس في 22 فبراير يستذكر تأسيس الدولة السعودية. محتوى اليوم الوطني يتحدث غالباً عن الوحدة والفخر والإنجاز والوطن اليوم، ومحتوى يوم التأسيس يستند إلى التراث والجذور. والحملة الواحدة المكررة للمناسبتين تُضعف كلاً منهما.'] },
        { h: 'جدول زمني عملي', ol: ['قبل ثمانية أسابيع: حدد الهدف والرسالة، وهل يناسب العرض علامتك', 'قبل خمسة أسابيع: جهّز البريف للإبداع وصنّاع المحتوى والإنتاج', 'قبل ثلاثة أسابيع: اعتمد المحتوى، وجهّز صفحات الهبوط والقياس', 'أسبوع 23 سبتمبر: انشر، ورد بسرعة، وجدّد الإعلانات مع ارتفاع التكلفة', 'بعد المناسبة: راجع ما حقق نتيجة والأرقام ما زالت حاضرة'] },
        { h: 'أفكار محتوى صادقة', ul: ['قصص من يقف خلف العلامة في السعودية، بموافقتهم', 'أماكن تخدمها العلامة، مصوّرة على حقيقتها', 'إصدار محدود أو تغليف خاص بالمناسبة', 'قصص العملاء بكلماتهم', 'رسالة شكر بدل الخصم، حين لا يناسب العرض علامتك'] },
        { h: 'احترم الرموز الوطنية', p: ['العلم السعودي يحمل الشهادتين، لذلك لا يُعامل كعنصر زينة. راجع التوجيهات الرسمية قبل استخدام العلم أو الشعار أو غيرهما من الرموز الوطنية في محتوى تجاري، وتجنب وضعها على المنتجات أو في مواضع قد تُمتهن فيها.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'When is Saudi National Day?', a: 'On 23 September every year. It marks the unification of the Kingdom of Saudi Arabia.' },
        { q: 'How early should a National Day campaign start?', a: 'Planning six to eight weeks ahead leaves time for creative, creators and approvals. Publishing usually peaks in the days around 23 September.' },
      ],
      ar: [
        { q: 'متى اليوم الوطني السعودي؟', a: 'في 23 سبتمبر من كل عام، ويوافق ذكرى توحيد المملكة العربية السعودية.' },
        { q: 'متى نبدأ التحضير لحملة اليوم الوطني؟', a: 'التخطيط قبل ستة إلى ثمانية أسابيع يترك وقتاً للإبداع وصنّاع المحتوى والاعتمادات. ويبلغ النشر ذروته عادة في الأيام المحيطة بـ 23 سبتمبر.' },
      ],
    },
    services: ['content-marketing', 'social-media-marketing', 'media-production', 'influencer-marketing'],
    terms: ['creative-fatigue', 'cpm', 'reach'],
    keywords: { en: ['Saudi National Day marketing', 'National Day campaign ideas', 'Saudi National Day 23 September'], ar: ['اليوم الوطني السعودي', 'افكار اليوم الوطني السعودي', 'عروض اليوم الوطني', 'حملات اليوم الوطني', 'اليوم الوطني السعودي متى'] },
    sources: [{ label: { en: 'Saudi Press Agency: National Day coverage, 23 September 2026', ar: 'وكالة الأنباء السعودية: تغطية اليوم الوطني، 23 سبتمبر 2026' }, url: 'https://www.spa.gov.sa/N2682496', read: D }],
  },
  {
    slug: 'how-to-measure-an-influencer-campaign',
    published: LIVE, updated: LIVE,
    topic: { en: 'Creators', ar: 'صنّاع المحتوى' },
    title: { en: 'How to Measure an Influencer Campaign: Beyond Views | SayTamm', ar: 'كيف تقيس حملة المؤثرين؟ ما بعد المشاهدات | قول تم' },
    desc: { en: 'How to measure influencer campaigns in Saudi Arabia and Egypt: set the goal first, track each creator with links and codes, and compare cost per result.', ar: 'كيف تقيس حملات المؤثرين وصنّاع المحتوى في السعودية ومصر: حدد الهدف أولاً، وتتبع كل صانع محتوى بروابط وأكواد، وقارن تكلفة كل نتيجة.' },
    h1: { en: 'How to measure an influencer campaign', ar: 'كيف تقيس حملة المؤثرين؟' },
    answer: {
      en: 'Decide what the campaign is for before choosing creators: awareness, visits or sales. Give each creator their own tracked link and discount code, ask for screenshots of their story and post statistics, and compare creators by cost per result, not by follower count. Count the value of content you can reuse in ads as well.',
      ar: 'حدد غاية الحملة قبل اختيار صنّاع المحتوى: وعي أم زيارات أم مبيعات. أعطِ كل صانع محتوى رابطاً متتبعاً وكود خصم خاصاً به، واطلب لقطات من إحصاءات القصص والمنشورات، وقارن بينهم بتكلفة النتيجة لا بعدد المتابعين. واحسب أيضاً قيمة المحتوى الذي يمكنك إعادة استخدامه في الإعلانات.',
    },
    body: {
      en: [
        { h: 'Pick the measure that matches the goal', ul: ['Awareness: reach, views and how many people saw the content more than once', 'Consideration: link clicks, profile visits, saves and replies', 'Sales: orders and revenue from each creator’s link or code', 'Bookings or leads: forms, calls and WhatsApp chats by source'] },
        { h: 'Track every creator separately', ol: ['A link with UTM tags for each creator', 'A unique discount code for each creator', 'Story and post statistics shared as screenshots within a few days', 'A sheet with fee, deliverables, dates and results per creator'] },
        { h: 'Compare fairly', p: ['Divide each creator’s fee by the results they produced to get cost per click, per order or per booking. A smaller creator with a loyal audience can beat a larger one. Some buyers see a creator and order later or through search, so also watch total sales and branded searches during the campaign.'] },
        { h: 'Content has a second life', p: ['If your agreement allows it, creator content can run as ads from your account or theirs. Agree reuse rights, platforms and duration in writing before filming.'] },
      ],
      ar: [
        { h: 'اختر المقياس الذي يطابق الهدف', ul: ['الوعي: الوصول والمشاهدات وعدد من رأى المحتوى أكثر من مرة', 'الاهتمام: النقرات على الرابط، وزيارات الحساب، والحفظ، والردود', 'المبيعات: الطلبات والإيراد من رابط أو كود كل صانع محتوى', 'الحجوزات أو العملاء المحتملون: النماذج والمكالمات ومحادثات واتساب حسب المصدر'] },
        { h: 'تتبع كل صانع محتوى على حدة', ol: ['رابط بعلامات UTM لكل صانع محتوى', 'كود خصم مختلف لكل صانع محتوى', 'لقطات من إحصاءات القصص والمنشورات خلال أيام من النشر', 'جدول فيه الأجر والمخرجات والمواعيد والنتائج لكل صانع محتوى'] },
        { h: 'قارن بعدل', p: ['اقسم أجر كل صانع محتوى على النتائج التي حققها لتعرف تكلفة النقرة أو الطلب أو الحجز. وقد يتفوق صانع محتوى أصغر بجمهور مخلص على آخر أكبر. وبعض المشترين يرون صانع المحتوى ثم يطلبون لاحقاً أو عبر البحث، فراقب أيضاً إجمالي المبيعات وعمليات البحث باسم علامتك خلال الحملة.'] },
        { h: 'للمحتوى حياة ثانية', p: ['إذا سمح الاتفاق، يمكن تشغيل محتوى صانع المحتوى كإعلان من حسابك أو من حسابه. اتفق كتابياً على حقوق إعادة الاستخدام والمنصات والمدة قبل التصوير.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are follower counts a good way to choose creators?', a: 'Not on their own. Look at who the audience is, how they respond, past brand content and the results of earlier campaigns, then test before committing a large budget.' },
        { q: 'How soon can I judge an influencer campaign?', a: 'Clicks and codes show within days. Sales influenced later, through search or a store visit, take longer, so review again a few weeks after the campaign ends.' },
      ],
      ar: [
        { q: 'هل عدد المتابعين طريقة جيدة لاختيار صنّاع المحتوى؟', a: 'ليس وحده. انظر إلى من هم الجمهور، وكيف يتفاعلون، ومحتواهم السابق مع العلامات، ونتائج حملاتهم السابقة، ثم اختبر قبل الالتزام بميزانية كبيرة.' },
        { q: 'متى يمكنني الحكم على حملة المؤثرين؟', a: 'النقرات والأكواد تظهر خلال أيام. أما المبيعات التي تأتي لاحقاً عبر البحث أو زيارة المتجر فتحتاج وقتاً أطول، فراجع مرة أخرى بعد أسابيع من انتهاء الحملة.' },
      ],
    },
    services: ['influencer-marketing', 'analytics-growth', 'performance-marketing'],
    terms: ['reach', 'utm', 'cpa', 'attribution'],
    keywords: { en: ['measure influencer campaign', 'influencer marketing KPIs', 'influencer ROI Saudi Arabia'], ar: ['قياس حملات المؤثرين', 'حملات المؤثرين', 'مؤشرات اداء المؤثرين', 'تسويق المشاهير'] },
  },
  {
    slug: 'social-media-kpis-beyond-likes',
    published: LIVE, updated: LIVE,
    topic: { en: 'Measurement', ar: 'القياس' },
    title: { en: 'Social Media KPIs That Matter More Than Likes | SayTamm', ar: 'مؤشرات السوشيال ميديا: ما الذي يهم أكثر من الإعجابات؟ | قول تم' },
    desc: { en: 'Which social media metrics show business results: reach, saves, shares, profile actions, clicks, messages, leads and sales, and how to report them monthly.', ar: 'أي مؤشرات السوشيال ميديا تُظهر نتيجة تجارية: الوصول والحفظ والمشاركة وأفعال الحساب والنقرات والرسائل والعملاء والمبيعات، وكيف تُعرض في تقرير شهري.' },
    h1: { en: 'Social media KPIs that matter more than likes', ar: 'مؤشرات أداء السوشيال ميديا: ما الذي يهم أكثر من الإعجابات؟' },
    answer: {
      en: 'Likes show that a post was seen and liked, not that it moved the business. Track a chain instead: reach (did the right people see it), saves, shares and replies (did it matter to them), profile visits, link clicks and messages (did they act), and leads or sales by source (did it pay). Report the chain monthly, with one decision at the end.',
      ar: 'الإعجابات تقول إن المنشور شوهد وأعجب، لا إنه حرّك العمل. تتبع سلسلة بدلاً منها: الوصول (هل رآه الجمهور المناسب)، والحفظ والمشاركة والردود (هل كان مهماً له)، وزيارات الحساب والنقرات والرسائل (هل تحرك)، والعملاء أو المبيعات حسب المصدر (هل أثمر). واعرض السلسلة في تقرير شهري ينتهي بقرار واحد.',
    },
    body: {
      en: [
        { h: 'The chain from attention to sales', ol: ['Reach and views: how many people saw the content', 'Saves, shares and replies: signals that the content was useful or worth passing on', 'Profile visits, link clicks and messages: people taking a step towards you', 'Leads, bookings and orders by source: the business result'] },
        { h: 'Why likes mislead', ul: ['They are the easiest action, so they say little about intent', 'Content made to collect likes can drift away from what sells', 'Bought or giveaway engagement inflates them without customers'] },
        { h: 'A monthly report that leads to decisions', ul: ['The business number first: enquiries, bookings or sales from social', 'The three posts or videos that moved it, and why', 'What did not work and will stop', 'The test for next month'] },
      ],
      ar: [
        { h: 'السلسلة من الانتباه إلى البيع', ol: ['الوصول والمشاهدات: كم شخصاً رأى المحتوى', 'الحفظ والمشاركة والردود: إشارات أن المحتوى مفيد أو يستحق أن يُنقل', 'زيارات الحساب والنقرات والرسائل: خطوة من الناس نحوك', 'العملاء والحجوزات والطلبات حسب المصدر: النتيجة التجارية'] },
        { h: 'لماذا تضلل الإعجابات؟', ul: ['هي أسهل فعل، فلا تقول الكثير عن نية الشراء', 'المحتوى المصنوع لجمع الإعجابات قد يبتعد عما يبيع', 'التفاعل المشترى أو تفاعل المسابقات يضخّمها دون عملاء'] },
        { h: 'تقرير شهري يقود إلى قرار', ul: ['الرقم التجاري أولاً: الاستفسارات أو الحجوزات أو المبيعات من السوشيال', 'أكثر ثلاثة منشورات أو فيديوهات حرّكته، ولماذا', 'ما لم ينجح وسيتوقف', 'تجربة الشهر القادم'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is a good engagement rate?', a: 'It varies by platform, audience and format, so compare your account with itself over time and focus on whether engagement leads to messages, visits and sales.' },
        { q: 'How do I link social media to sales?', a: 'Use tracked links, codes or a “how did you hear about us” question, label WhatsApp chats by source, and record the source of every lead or order.' },
      ],
      ar: [
        { q: 'ما معدل التفاعل الجيد؟', a: 'يختلف حسب المنصة والجمهور والصيغة، لذلك قارن حسابك بنفسه عبر الوقت، وركّز على ما إذا كان التفاعل يقود إلى رسائل وزيارات ومبيعات.' },
        { q: 'كيف أربط السوشيال ميديا بالمبيعات؟', a: 'استخدم روابط متتبعة أو أكواداً أو سؤال «كيف عرفتنا؟»، وصنّف محادثات واتساب حسب المصدر، وسجّل مصدر كل عميل أو طلب.' },
      ],
    },
    services: ['social-media-marketing', 'analytics-growth', 'content-marketing'],
    terms: ['engagement-rate', 'reach', 'impressions', 'kpi'],
    keywords: { en: ['social media KPIs', 'social media metrics that matter', 'measure social media ROI'], ar: ['مؤشرات اداء السوشيال ميديا', 'قياس السوشيال ميديا', 'kpi السوشيال ميديا', 'تقرير السوشيال ميديا'] },
  },
  {
    slug: 'linkedin-ads-for-b2b',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'LinkedIn Ads for B2B: When and How to Use Them | SayTamm', ar: 'إعلانات لينكدإن للشركات: متى تستخدمها وكيف؟ | قول تم' },
    desc: { en: 'When LinkedIn ads make sense for B2B companies in Saudi Arabia and Egypt, how job, company and seniority targeting works, and turning clicks into meetings.', ar: 'متى تناسب إعلانات لينكدإن شركات الخدمات للأعمال في السعودية ومصر، وكيف يعمل الاستهداف بالوظيفة والشركة والمستوى الوظيفي، وكيف تتحول النقرات إلى اجتماعات.' },
    h1: { en: 'LinkedIn ads for B2B companies', ar: 'إعلانات لينكدإن للشركات' },
    answer: {
      en: 'LinkedIn ads suit B2B companies whose buyers can be described by job, company and seniority, such as decision-makers in a sector. Clicks usually cost more than on consumer platforms, so they pay off when a customer is worth a lot. Offer something useful in exchange for contact details, qualify leads quickly, and measure meetings and deals, not clicks.',
      ar: 'إعلانات لينكدإن تناسب الشركات التي تبيع لشركات أخرى ويمكن وصف مشتريها بالوظيفة والشركة والمستوى الوظيفي، مثل أصحاب القرار في قطاع معين. والنقرة فيها أغلى عادة من المنصات الاستهلاكية، لذلك تُجدي حين تكون قيمة العميل كبيرة. قدّم شيئاً مفيداً مقابل بيانات التواصل، وأهّل العملاء بسرعة، وقِس الاجتماعات والصفقات لا النقرات.',
    },
    body: {
      en: [
        { h: 'When LinkedIn is the right channel', ul: ['You sell to companies, not consumers', 'Your buyer has a clear job title, function or seniority', 'A single customer is worth enough to justify higher click costs', 'Your sales team can follow up within a day'] },
        { h: 'How targeting works', p: ['LinkedIn lets advertisers target by professional attributes such as job title, job function, seniority, company, company size and industry, as well as location. Start with a defined list of target companies or roles, and keep the audience large enough to deliver.'] },
        { h: 'From click to meeting', ol: ['Offer something worth the contact details: a guide, a benchmark of your own, an assessment or a short consultation', 'Use LinkedIn’s lead forms or a short landing page', 'Qualify each lead within a day by phone or email', 'Record every lead, meeting and deal in a CRM with its source'] },
      ],
      ar: [
        { h: 'متى يكون لينكدإن القناة المناسبة؟', ul: ['حين تبيع لشركات لا لأفراد', 'حين يكون لمشتريك مسمى وظيفي أو قسم أو مستوى واضح', 'حين تكفي قيمة العميل الواحد لتبرير تكلفة النقرة الأعلى', 'حين يستطيع فريق المبيعات المتابعة خلال يوم'] },
        { h: 'كيف يعمل الاستهداف؟', p: ['يتيح لينكدإن للمعلنين الاستهداف بصفات مهنية مثل المسمى الوظيفي والقسم والمستوى الوظيفي والشركة وحجمها والقطاع، إضافة إلى الموقع. ابدأ بقائمة محددة من الشركات أو الأدوار المستهدفة، وأبقِ الجمهور كبيراً بما يكفي ليصل الإعلان.'] },
        { h: 'من النقرة إلى الاجتماع', ol: ['قدّم شيئاً يستحق بيانات التواصل: دليلاً، أو مقارنة من بياناتك، أو تقييماً، أو استشارة قصيرة', 'استخدم نماذج العملاء في لينكدإن أو صفحة هبوط قصيرة', 'أهّل كل عميل خلال يوم بالهاتف أو البريد', 'سجّل كل عميل واجتماع وصفقة في نظام العملاء مع مصدرها'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Are LinkedIn ads worth it in Saudi Arabia and Egypt?', a: 'They can be for B2B companies with valuable customers and a clear buyer profile. Test with a defined audience and judge by qualified meetings and deals.' },
        { q: 'Should I use LinkedIn or Google Ads for B2B?', a: 'Google Ads reaches people already searching for a solution; LinkedIn reaches the right roles before they search. Many B2B plans use both, with different messages.' },
      ],
      ar: [
        { q: 'هل تستحق إعلانات لينكدإن في السعودية ومصر؟', a: 'قد تستحق للشركات التي تبيع لشركات ولديها عملاء ذوو قيمة عالية ومشترٍ واضح المواصفات. اختبر بجمهور محدد واحكم بالاجتماعات والصفقات المؤهلة.' },
        { q: 'لينكدإن أم إعلانات جوجل للشركات؟', a: 'إعلانات جوجل تصل إلى من يبحث عن حل بالفعل، ولينكدإن يصل إلى الأدوار المناسبة قبل أن تبحث. وكثير من خطط الشركات تستخدم الاثنين برسائل مختلفة.' },
      ],
    },
    services: ['performance-marketing', 'content-marketing', 'website-development-cro', 'analytics-growth'],
    terms: ['cpc', 'cpa', 'landing-page', 'conversion'],
    keywords: { en: ['LinkedIn ads B2B', 'LinkedIn ads Saudi Arabia', 'B2B lead generation LinkedIn'], ar: ['اعلانات لينكد ان', 'مدير اعلانات لينكد ان', 'شركات تسويق b2b', 'تسويق الشركات على لينكد ان'] },
    sources: [{ label: { en: 'LinkedIn: ad targeting options', ar: 'لينكدإن: خيارات استهداف الإعلانات' }, url: 'https://business.linkedin.com/advertise/ads/targeting', read: D }],
  },
  {
    slug: 'brand-identity-design',
    published: LIVE, updated: LIVE,
    topic: { en: 'Brand', ar: 'الهوية' },
    title: { en: 'Brand Identity Design: What a Full Identity Includes | SayTamm', ar: 'تصميم الهوية التجارية: ماذا تشمل الهوية الكاملة؟ | قول تم' },
    desc: { en: 'What a complete brand identity includes beyond the logo, how the design process works, what to ask for, and where AI logo tools help or fall short.', ar: 'ماذا تشمل الهوية التجارية الكاملة بعد الشعار، وكيف تسير عملية التصميم، وماذا تطلب، وأين تفيد أدوات الشعارات بالذكاء الاصطناعي وأين تقصر.' },
    h1: { en: 'Brand identity design: what a complete identity includes', ar: 'تصميم الهوية التجارية: ماذا تشمل الهوية الكاملة؟' },
    answer: {
      en: 'A complete brand identity is a system, not a logo: a clear position and message, the logo in its versions, colours with exact codes, typefaces for Arabic and English, an image and layout style, a tone of voice, and guidelines with ready templates. It should start from strategy and be tested on real uses before it is finalised.',
      ar: 'الهوية التجارية الكاملة نظام لا شعار: تموضع ورسالة واضحان، والشعار بنسخه، وألوان بأكوادها الدقيقة، وخطوط للعربية والإنجليزية، وأسلوب للصور والتصميم، ونبرة للكلام، ودليل استخدام بقوالب جاهزة. ويجب أن تبدأ من الاستراتيجية وتُجرّب على استخدامات حقيقية قبل اعتمادها.',
    },
    body: {
      en: [
        { h: 'What a complete identity includes', ul: ['Positioning and key messages', 'Logo, symbol and their versions for dark, light and small sizes', 'Colour palette with codes for screen and print', 'Arabic and English typefaces that work together', 'Photography, illustration and layout style', 'Tone of voice with examples', 'Guidelines and templates for social posts, presentations and documents'] },
        { h: 'How the process usually runs', ol: ['Discovery: the business, the audience and competitors', 'Strategy: position, personality and message', 'Design routes: two or three directions to compare', 'Development: the chosen route tested on real uses', 'Guidelines and files handed over in editable formats'] },
        { h: 'Arabic needs its own design', p: ['An Arabic logo and typography are designed, not typed in a default font next to the English. Check how the name reads, joins and sits beside the Latin version, and test both on a phone screen.'] },
        { h: 'Where AI logo tools fit', p: ['AI tools can help explore ideas quickly. They do not replace strategy, and their output can resemble existing marks. Before you adopt any logo, check that you own the rights and search for similar registered trademarks in each market you sell in.'] },
      ],
      ar: [
        { h: 'ماذا تشمل الهوية الكاملة؟', ul: ['التموضع والرسائل الأساسية', 'الشعار والرمز ونسخهما للخلفيات الداكنة والفاتحة والأحجام الصغيرة', 'لوحة ألوان بأكوادها للشاشة والطباعة', 'خطوط عربية وإنجليزية متناسقة', 'أسلوب الصور والرسوم والتصميم', 'نبرة الكلام مع أمثلة', 'دليل استخدام وقوالب للمنشورات والعروض التقديمية والمستندات'] },
        { h: 'كيف تسير العملية عادة؟', ol: ['الاكتشاف: النشاط والجمهور والمنافسون', 'الاستراتيجية: التموضع والشخصية والرسالة', 'اتجاهات التصميم: اتجاهان أو ثلاثة للمقارنة', 'التطوير: تجربة الاتجاه المختار على استخدامات حقيقية', 'تسليم الدليل والملفات بصيغ قابلة للتعديل'] },
        { h: 'العربية تحتاج تصميمها الخاص', p: ['الشعار والخط العربيان يُصمَّمان، لا يُكتبان بخط افتراضي بجوار الإنجليزي. راجع كيف يُقرأ الاسم وتتصل حروفه ويقف بجانب النسخة اللاتينية، وجرّب الاثنين على شاشة الجوال.'] },
        { h: 'أين تقف أدوات الشعارات بالذكاء الاصطناعي؟', p: ['أدوات الذكاء الاصطناعي تساعد على استكشاف الأفكار بسرعة، لكنها لا تغني عن الاستراتيجية، وقد تشبه نتائجها علامات موجودة. قبل اعتماد أي شعار، تأكد من ملكيتك لحقوقه وابحث عن علامات تجارية مسجلة مشابهة في كل سوق تبيع فيه.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is a logo the same as a brand identity?', a: 'No. The logo is one part. The identity is the full system of colours, type, imagery, voice and rules that makes every touchpoint recognisable.' },
        { q: 'What files should I receive at the end?', a: 'Logo files in vector and image formats for each version, the colour codes, the font names and licences, templates, and a guidelines document.' },
      ],
      ar: [
        { q: 'هل الشعار هو الهوية التجارية؟', a: 'لا. الشعار جزء منها. الهوية هي النظام الكامل من الألوان والخطوط والصور والنبرة والقواعد الذي يجعل كل نقطة تواصل معروفة.' },
        { q: 'ما الملفات التي يجب أن أستلمها في النهاية؟', a: 'ملفات الشعار بصيغ متجهة وصور لكل نسخة، وأكواد الألوان، وأسماء الخطوط وتراخيصها، والقوالب، ودليل الاستخدام.' },
      ],
    },
    services: ['branding', 'content-marketing', 'digital-marketing-strategy'],
    terms: ['brand-guidelines'],
    keywords: { en: ['brand identity design Saudi Arabia', 'complete brand identity', 'branding agency Egypt'], ar: ['تصميم هوية تجارية', 'تصميم هوية بصرية', 'تصميم هوية تجارية كاملة', 'تصميم هوية تجارية في السعودية', 'شركة تصميم هوية تجارية'] },
  },
  {
    slug: 'product-photography-for-online-stores',
    published: LIVE, updated: LIVE,
    topic: { en: 'Production', ar: 'الإنتاج' },
    title: { en: 'Product Photography for Online Stores: A Guide | SayTamm', ar: 'تصوير المنتجات للمتاجر الإلكترونية: دليل عملي | قول تم' },
    desc: { en: 'The product shots every online store needs, how to shoot well with a phone, when to hire a studio, and how photos and short videos raise conversion.', ar: 'اللقطات التي يحتاجها كل متجر إلكتروني، وكيف تصوّر جيداً بالجوال، ومتى تستعين باستوديو، وكيف ترفع الصور والفيديوهات القصيرة معدل التحويل.' },
    h1: { en: 'Product photography for online stores', ar: 'تصوير المنتجات للمتاجر الإلكترونية' },
    answer: {
      en: 'Every product page needs a clean main shot, details, the product in use and a sense of scale, plus a short video where possible. A phone, daylight and a plain background are enough to start. Hire professional production for hero products, campaigns and anything that will run as an ad, and keep the look consistent across the store.',
      ar: 'كل صفحة منتج تحتاج صورة رئيسية نظيفة، ولقطات للتفاصيل، والمنتج أثناء الاستخدام، وما يوضح حجمه، مع فيديو قصير إن أمكن. الجوال وضوء النهار وخلفية بسيطة تكفي للبداية. واستعن بإنتاج احترافي للمنتجات الرئيسية والحملات وكل ما سيُعرض كإعلان، وحافظ على شكل موحد في المتجر كله.',
    },
    body: {
      en: [
        { h: 'The shots every product needs', ol: ['Main shot on a plain background', 'Close-ups of material, texture or key features', 'The product in use or in a real setting', 'Scale: in a hand, on a person or next to a known object', 'What is in the box', 'A short vertical video'] },
        { h: 'Shooting well with a phone', ul: ['Use soft daylight from a window and turn off mixed lights', 'Clean the lens and lock focus and exposure', 'Use a tripod or a steady surface', 'Keep the same background, angle and distance for every product', 'Check your store platform’s recommended image size before shooting'] },
        { h: 'When to hire a studio', p: ['Professional production pays off for best-selling products, campaign launches, ads and products where texture or finish sells, such as jewellery, cosmetics and furniture. The same shoot can deliver photos, short videos for ads and content for social media.'] },
      ],
      ar: [
        { h: 'اللقطات التي يحتاجها كل منتج', ol: ['صورة رئيسية على خلفية بسيطة', 'لقطات قريبة للخامة أو الملمس أو أهم المزايا', 'المنتج أثناء الاستخدام أو في مكان حقيقي', 'الحجم: في اليد أو على شخص أو بجوار شيء معروف', 'محتويات العلبة', 'فيديو قصير عمودي'] },
        { h: 'كيف تصوّر جيداً بالجوال؟', ul: ['استخدم ضوء النهار الناعم من النافذة وأطفئ الإضاءات المختلطة', 'نظّف العدسة وثبّت التركيز والإضاءة', 'استخدم حاملاً ثلاثياً أو سطحاً ثابتاً', 'حافظ على الخلفية والزاوية والمسافة نفسها لكل المنتجات', 'راجع مقاس الصور الموصى به في منصة متجرك قبل التصوير'] },
        { h: 'متى تستعين باستوديو؟', p: ['الإنتاج الاحترافي يُجدي للمنتجات الأكثر مبيعاً، وإطلاق الحملات، والإعلانات، والمنتجات التي يبيعها ملمسها أو لمستها النهائية مثل المجوهرات ومستحضرات التجميل والأثاث. وجلسة التصوير الواحدة يمكن أن تنتج صوراً وفيديوهات قصيرة للإعلانات ومحتوى للسوشيال ميديا.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can AI-generated product photos replace a shoot?', a: 'AI can help with backgrounds and ideas, but buyers need to see the real product. Any image should show the product exactly as it is delivered.' },
        { q: 'Do photos really affect sales?', a: 'Buyers cannot touch the product online, so photos and video answer their questions about size, finish and quality. Clear images reduce doubt and returns.' },
      ],
      ar: [
        { q: 'هل تغني صور المنتجات المولّدة بالذكاء الاصطناعي عن التصوير؟', a: 'الذكاء الاصطناعي يساعد في الخلفيات والأفكار، لكن المشتري يحتاج أن يرى المنتج الحقيقي. ويجب أن تُظهر كل صورة المنتج كما يصل تماماً.' },
        { q: 'هل تؤثر الصور فعلاً في المبيعات؟', a: 'المشتري لا يلمس المنتج عبر الإنترنت، فالصور والفيديو يجيبان عن أسئلته حول الحجم واللمسة النهائية والجودة. والصور الواضحة تقلل التردد والمرتجعات.' },
      ],
    },
    services: ['media-production', 'website-development-cro', 'performance-marketing'],
    terms: ['conversion-rate', 'creative-fatigue'],
    keywords: { en: ['product photography online store', 'ecommerce product photography Riyadh', 'product photos with phone'], ar: ['تصوير منتجات', 'تصوير منتجات احترافي', 'تصوير منتجات بالموبايل', 'تصوير منتجات الرياض', 'تصوير منتجات للمتجر'] },
  },
  {
    slug: 'facebook-instagram-ads-cost',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'How Much Do Facebook and Instagram Ads Cost? | SayTamm', ar: 'كم سعر الإعلان الممول على فيسبوك وإنستغرام؟ | قول تم' },
    desc: { en: 'There is no fixed price for a sponsored post. How Meta’s ad auction sets cost, what drives it up or down, Meta’s own starting guidance, and how to judge spend.', ar: 'لا يوجد سعر ثابت للإعلان الممول. كيف يحدد مزاد ميتا التكلفة، وما الذي يرفعها أو يخفضها، وتوصية ميتا نفسها للبداية، وكيف تحكم على الإنفاق.' },
    h1: { en: 'How much do Facebook and Instagram ads cost?', ar: 'كم سعر الإعلان الممول على فيسبوك وإنستغرام؟' },
    answer: {
      en: 'There is no fixed price: you set a daily or lifetime budget and Meta’s ad auction decides what each result costs. Cost depends on your audience, the quality and relevance of the ad, the bid strategy and the campaign goal. Meta’s own guidance is to start with at least $5 (or the equivalent in your account currency) and run for more than six days, then judge spend by cost per order or lead.',
      ar: 'لا يوجد سعر ثابت: أنت تحدد ميزانية يومية أو إجمالية، ومزاد ميتا الإعلاني يحدد تكلفة كل نتيجة. وتعتمد التكلفة على الجمهور، وجودة الإعلان وملاءمته، واستراتيجية المزايدة، وهدف الحملة. وتوصي ميتا نفسها بالبدء بـ 5 دولارات على الأقل (أو ما يعادلها بعملة حسابك) والتشغيل لأكثر من ستة أيام، ثم الحكم على الإنفاق بتكلفة الطلب أو العميل.',
    },
    body: {
      en: [
        { h: 'Why there is no fixed price', p: ['Meta runs an auction each time an ad can be shown. The ad that offers the most value to the person and the advertiser wins, so the same budget can buy different results for different advertisers.'] },
        { h: 'What moves the cost', ul: ['Audience: age, location and interests change the price; more sought-after audiences can cost more', 'Ad quality and relevance: ads people respond to well tend to cost less per result', 'Bid strategy: spend-based, goal-based or manual', 'Performance goal: awareness, traffic, leads and sales each cost differently', 'Season: busy periods such as Ramadan and White Friday bring more advertisers'] },
        { h: 'Budget types', ul: ['Daily budget: the average you spend per day; Meta may spend more on some days, but over a week it will not exceed seven times the daily budget', 'Lifetime budget: a total for the whole campaign, spread across its dates'] },
        { h: 'How to judge what you spend', p: ['Ignore the “price of a post” and look at the cost of the result you want: cost per message, lead or order, compared with what that customer is worth to you.'] },
      ],
      ar: [
        { h: 'لماذا لا يوجد سعر ثابت؟', p: ['تُجري ميتا مزاداً في كل مرة يمكن فيها عرض إعلان، ويفوز الإعلان الذي يقدم أكبر قيمة للشخص وللمعلن، لذلك قد تشتري الميزانية نفسها نتائج مختلفة لمعلنين مختلفين.'] },
        { h: 'ما الذي يحرك التكلفة؟', ul: ['الجمهور: العمر والموقع والاهتمامات تغيّر السعر، والجماهير الأكثر طلباً قد تكلف أكثر', 'جودة الإعلان وملاءمته: الإعلانات التي يتفاعل معها الناس جيداً تكلف عادة أقل لكل نتيجة', 'استراتيجية المزايدة: حسب الإنفاق، أو حسب الهدف، أو يدوية', 'هدف الأداء: الوعي والزيارات والعملاء والمبيعات تختلف تكلفتها', 'الموسم: الفترات المزدحمة مثل رمضان والجمعة البيضاء تجلب معلنين أكثر'] },
        { h: 'أنواع الميزانية', ul: ['الميزانية اليومية: متوسط ما تنفقه في اليوم؛ وقد تنفق ميتا أكثر في بعض الأيام، لكنها لا تتجاوز خلال الأسبوع سبعة أضعاف الميزانية اليومية', 'الميزانية الإجمالية: مبلغ للحملة كلها يتوزع على مدتها'] },
        { h: 'كيف تحكم على ما تنفقه؟', p: ['تجاهل «سعر البوست» وانظر إلى تكلفة النتيجة التي تريدها: تكلفة الرسالة أو العميل أو الطلب، مقارنة بقيمة هذا العميل لك.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget for a sponsored ad?', a: 'Meta recommends starting with at least $5 and a run of more than six days. The minimum allowed can vary by currency and setting, and Ads Manager shows it when you set the budget.' },
        { q: 'Is boosting a post cheaper than Ads Manager?', a: 'The auction is the same. Ads Manager gives more control over objective, audience and measurement, which usually makes each result cheaper for sales and leads.' },
      ],
      ar: [
        { q: 'ما أقل ميزانية للإعلان الممول؟', a: 'توصي ميتا بالبدء بـ 5 دولارات على الأقل والتشغيل لأكثر من ستة أيام. وقد يختلف الحد الأدنى المسموح حسب العملة والإعدادات، ويُظهره مدير الإعلانات عند تحديد الميزانية.' },
        { q: 'هل ترويج المنشور أرخص من مدير الإعلانات؟', a: 'المزاد واحد. لكن مدير الإعلانات يعطي تحكماً أكبر في الهدف والجمهور والقياس، وهذا يجعل كل نتيجة أرخص عادة في المبيعات والعملاء المحتملين.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'analytics-growth'],
    terms: ['bid-strategy', 'cpm', 'cpa', 'cpc'],
    keywords: { en: ['Facebook ads cost', 'Instagram ads price', 'how much does a sponsored post cost'], ar: ['سعر اعلان ممول فيس بوك', 'كم تكلفة اعلان فيسبوك', 'سعر إعلان ممول انستقرام', 'اقل سعر اعلان ممول', 'تكلفة إعلان ممول على فيسبوك'] },
    sources: [{ label: { en: 'Meta for Business: ad pricing and budgets', ar: 'ميتا للأعمال: تسعير الإعلانات والميزانيات' }, url: 'https://www.facebook.com/business/ads/pricing', read: D }],
  },
  {
    slug: 'google-business-profile-guide',
    published: LIVE, updated: LIVE,
    topic: { en: 'Search and AI', ar: 'البحث والذكاء الاصطناعي' },
    title: { en: 'Google Business Profile: Get Found on Google Maps | SayTamm', ar: 'جوجل بزنس بروفايل: كيف تضيف نشاطك على خرائط جوجل؟ | قول تم' },
    desc: { en: 'How to add, claim and verify a Google Business Profile so customers find you on Search and Maps, and how to keep it strong with photos, posts and reviews.', ar: 'كيف تضيف ملف نشاطك التجاري على جوجل وتطالب به وتوثقه ليجدك العملاء في البحث والخرائط، وكيف تحافظ على قوته بالصور والمنشورات والتقييمات.' },
    h1: { en: 'Google Business Profile: put your business on Google Maps', ar: 'جوجل بزنس بروفايل: كيف تضيف نشاطك على خرائط جوجل؟' },
    answer: {
      en: 'Add your business at business.google.com/add, or claim it if it already appears on Maps, then complete verification. Google says adding or claiming a profile is free. Once verified, fill every field, add real photos, keep hours current, answer reviews and post updates: a complete, active profile helps people who search nearby choose you.',
      ar: 'أضف نشاطك من business.google.com/add، أو طالب به إن كان ظاهراً على الخرائط، ثم أكمل التوثيق. وتقول جوجل إن إضافة الملف أو المطالبة به مجانية. بعد التوثيق، املأ كل الحقول، وأضف صوراً حقيقية، وحدّث المواعيد، ورد على التقييمات، وانشر التحديثات: الملف المكتمل والنشط يساعد من يبحث بالقرب منك على اختيارك.',
    },
    body: {
      en: [
        { h: 'Add or claim your profile', ol: ['Go to business.google.com/add and choose to add your business', 'If your business already shows on Maps without an owner, open it and choose to claim it', 'Enter the name, category, location or service area, phone and website', 'Choose a verification option and follow Google’s instructions'] },
        { h: 'What makes a profile strong', ul: ['The real business name, without added keywords', 'The right main category and a few relevant extra ones', 'Accurate hours, including holidays and Ramadan hours', 'Real photos of the place, team (with consent), products and work', 'Products or services with short descriptions', 'Regular updates and offers'] },
        { h: 'Reviews', p: ['Ask happy customers for a review after a good experience, reply to every review politely, and never buy or exchange reviews. Replies to negative reviews are read by future customers too.'] },
      ],
      ar: [
        { h: 'أضف ملفك أو طالب به', ol: ['ادخل إلى business.google.com/add واختر إضافة نشاطك', 'إذا كان نشاطك ظاهراً على الخرائط دون مالك، افتحه واختر المطالبة به', 'أدخل الاسم والفئة والموقع أو نطاق الخدمة والهاتف والموقع الإلكتروني', 'اختر طريقة التوثيق واتبع الخطوات التي تعرضها جوجل'] },
        { h: 'ما الذي يجعل الملف قوياً؟', ul: ['الاسم الحقيقي للنشاط، دون كلمات مفتاحية مضافة', 'الفئة الرئيسية الصحيحة وبضع فئات إضافية مناسبة', 'مواعيد دقيقة، ومنها مواعيد الإجازات ورمضان', 'صور حقيقية للمكان والفريق (بموافقتهم) والمنتجات والأعمال', 'المنتجات أو الخدمات مع وصف قصير', 'تحديثات وعروض منتظمة'] },
        { h: 'التقييمات', p: ['اطلب من العملاء الراضين تقييماً بعد تجربة جيدة، ورد على كل تقييم بأدب، ولا تشترِ التقييمات ولا تبادلها أبداً. والرد على التقييمات السلبية يقرؤه العملاء القادمون أيضاً.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is Google Business Profile free?', a: 'Yes. Google’s help centre says you can add or claim your business at no charge.' },
        { q: 'Can a business without a shop have a profile?', a: 'Businesses that serve customers at their location can usually set a service area instead of showing an address. Check Google’s eligibility guidelines for your type of business.' },
      ],
      ar: [
        { q: 'هل جوجل بزنس بروفايل مجاني؟', a: 'نعم. يذكر مركز مساعدة جوجل أنه يمكنك إضافة نشاطك أو المطالبة به دون رسوم.' },
        { q: 'هل يمكن لنشاط بلا محل أن يكون له ملف؟', a: 'الأنشطة التي تخدم العملاء في مواقعهم يمكنها عادة تحديد نطاق خدمة بدل إظهار العنوان. راجع إرشادات الأهلية من جوجل لنوع نشاطك.' },
      ],
    },
    services: ['seo', 'content-marketing', 'website-development-cro'],
    terms: ['seo'],
    keywords: { en: ['Google Business Profile Saudi Arabia', 'add business to Google Maps', 'Google My Business Egypt'], ar: ['جوجل بزنس بروفايل', 'جوجل بيزنس', 'اضافة نشاط تجاري على خرائط جوجل', 'توثيق نشاط تجاري في جوجل'] },
    sources: [
      { label: { en: 'Google Business Profile Help: add or claim your profile', ar: 'مساعدة جوجل بزنس بروفايل: إضافة ملفك أو المطالبة به' }, url: 'https://support.google.com/business/answer/2911778', read: D },
      { label: { en: 'Google Business Profile Help: verify your business', ar: 'مساعدة جوجل بزنس بروفايل: توثيق نشاطك' }, url: 'https://support.google.com/business/answer/7107242', read: D },
    ],
  },
  {
    slug: 'email-marketing-guide',
    published: LIVE, updated: LIVE,
    topic: { en: 'Sales', ar: 'المبيعات' },
    title: { en: 'Email Marketing for Stores and Companies: A Guide | SayTamm', ar: 'التسويق عبر البريد الإلكتروني: دليل للمتاجر والشركات | قول تم' },
    desc: { en: 'How to build an email list with consent, the automated emails that sell, what to send and how often, and the consent rules in Saudi Arabia and Egypt.', ar: 'كيف تبني قائمة بريدية بالموافقة، والرسائل الآلية التي تبيع، وماذا ترسل وكل كم، وقواعد الموافقة في السعودية ومصر.' },
    h1: { en: 'Email marketing: a practical guide', ar: 'التسويق عبر البريد الإلكتروني: دليل عملي' },
    answer: {
      en: 'Email works best for customers who already know you: welcome messages, abandoned-cart reminders, post-purchase follow-ups and useful newsletters. Build the list only with consent, show clearly who is sending, and make unsubscribing easy. In Saudi Arabia and Egypt, data protection rules require consent before direct marketing messages.',
      ar: 'البريد الإلكتروني ينجح أكثر مع العملاء الذين يعرفونك: رسائل الترحيب، وتذكير السلات المتروكة، والمتابعة بعد الشراء، والنشرات المفيدة. ابنِ القائمة بالموافقة فقط، وأظهر بوضوح من المرسل، واجعل إلغاء الاشتراك سهلاً. وفي السعودية ومصر، تشترط أنظمة حماية البيانات الموافقة قبل رسائل التسويق المباشر.',
    },
    body: {
      en: [
        { h: 'Emails that sell without feeling like spam', ol: ['Welcome: thank new subscribers and say what they will receive', 'Abandoned cart: a reminder within hours, with the product and a link back', 'After purchase: delivery updates, care tips and a review request', 'Win-back: a reason to return for customers who have gone quiet', 'Newsletter: useful content and new arrivals, on a steady rhythm'] },
        { h: 'Building the list properly', ul: ['A clear sign-up at checkout, in the footer and on landing pages', 'Say what people will receive and how often', 'Never buy lists or add contacts without consent', 'Record when and how each person agreed'] },
        { h: 'The consent rules', p: ['In Saudi Arabia, the executive regulations of the Personal Data Protection Law require consent before direct marketing, a way to stop receiving messages that is as easy as signing up, the sender’s name shown clearly, and stopping without undue delay when consent is withdrawn. In Egypt, the Personal Data Protection Law (No. 151 of 2020) prohibits electronic direct marketing without the person’s consent and other conditions. This is general information, not legal advice.'] },
        { h: 'What to measure', ul: ['Clicks and orders from each email, not only opens', 'Unsubscribes and spam complaints', 'Revenue from automated emails versus newsletters'] },
      ],
      ar: [
        { h: 'رسائل تبيع دون أن تبدو مزعجة', ol: ['الترحيب: اشكر المشترك الجديد وأخبره بما سيصله', 'السلة المتروكة: تذكير خلال ساعات بالمنتج ورابط للعودة', 'بعد الشراء: تحديثات التوصيل ونصائح الاستخدام وطلب تقييم', 'الاستعادة: سبب للعودة للعملاء الذين انقطعوا', 'النشرة: محتوى مفيد ووصول جديد بإيقاع منتظم'] },
        { h: 'بناء القائمة بالطريقة الصحيحة', ul: ['تسجيل واضح عند الدفع وفي أسفل الموقع وفي صفحات الهبوط', 'وضّح ما الذي سيصل للمشترك وكل كم', 'لا تشترِ قوائم ولا تضف أحداً دون موافقته', 'سجّل متى وكيف وافق كل شخص'] },
        { h: 'قواعد الموافقة', p: ['في السعودية، تشترط اللائحة التنفيذية لنظام حماية البيانات الشخصية الحصول على الموافقة قبل التسويق المباشر، وتوفير طريقة لإيقاف الرسائل لا تقل سهولة عن الاشتراك، وذكر اسم الجهة المرسلة بوضوح، والتوقف دون تأخير غير مبرر عند سحب الموافقة. وفي مصر، يحظر قانون حماية البيانات الشخصية (رقم 151 لسنة 2020) الاتصال الإلكتروني بغرض التسويق المباشر دون موافقة الشخص وشروط أخرى. وهذه معلومات عامة لا استشارة قانونية.'] },
        { h: 'ماذا تقيس؟', ul: ['النقرات والطلبات من كل رسالة، لا الفتح وحده', 'إلغاء الاشتراك وبلاغات الرسائل المزعجة', 'الإيراد من الرسائل الآلية مقارنة بالنشرات'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Does email marketing still work in Saudi Arabia and Egypt?', a: 'It works best for existing customers and B2B buyers, alongside WhatsApp and SMS. Automated emails tied to actions, such as an abandoned cart, usually perform best.' },
        { q: 'Can I email customers who bought from me before?', a: 'Check the consent rules in your country. Collect clear consent for marketing at checkout so you can follow up with offers and news.' },
      ],
      ar: [
        { q: 'هل ما زال التسويق بالبريد الإلكتروني ينجح في السعودية ومصر؟', a: 'ينجح أكثر مع العملاء الحاليين والمشترين من الشركات، إلى جانب واتساب والرسائل النصية. والرسائل الآلية المرتبطة بفعل، مثل السلة المتروكة، تحقق عادة أفضل النتائج.' },
        { q: 'هل يمكنني مراسلة عملاء اشتروا مني سابقاً؟', a: 'راجع قواعد الموافقة في بلدك. واجمع موافقة واضحة على الرسائل التسويقية عند الدفع لتتمكن من متابعة العملاء بالعروض والأخبار.' },
      ],
    },
    services: ['content-marketing', 'analytics-growth', 'website-development-cro'],
    terms: ['opt-in', 'ltv', 'conversion-rate'],
    keywords: { en: ['email marketing Saudi Arabia', 'email marketing guide Arabic', 'email consent PDPL'], ar: ['التسويق عبر البريد الإلكتروني', 'ايميل ماركتنج', 'التسويق عبر البريد الالكتروني للمتاجر', 'حماية البيانات الشخصية التسويق'] },
    sources: [
      { label: { en: 'SDAIA: executive regulations of the Personal Data Protection Law (Article 29)', ar: 'سدايا: اللائحة التنفيذية لنظام حماية البيانات الشخصية (المادة 29)' }, url: 'https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL2', read: D },
      { label: { en: 'Egypt MCIT: Personal Data Protection Law No. 151 of 2020', ar: 'وزارة الاتصالات المصرية: قانون حماية البيانات الشخصية رقم 151 لسنة 2020' }, url: 'https://mcit.gov.eg/Upcont/Documents/Reports%20and%20Documents_1232021000_Law_No_151_2020_Personal_Data_Protection.pdf', read: D },
    ],
  },
  {
    slug: 'what-is-ugc-content',
    published: LIVE, updated: LIVE,
    topic: { en: 'Creators', ar: 'صنّاع المحتوى' },
    title: { en: 'What Is UGC Content and How to Use It in Ads | SayTamm', ar: 'ما هو محتوى UGC وكيف تستخدمه في الإعلانات؟ | قول تم' },
    desc: { en: 'What UGC content is, why it works in ads on TikTok, Snapchat and Instagram, how to brief UGC creators, and the rights and rules to agree first.', ar: 'ما هو محتوى UGC، ولماذا ينجح في إعلانات تيك توك وسناب شات وإنستغرام، وكيف تكتب البريف لصانع المحتوى، وما الحقوق والقواعد التي تتفق عليها أولاً.' },
    h1: { en: 'What is UGC content and how to use it in ads', ar: 'ما هو محتوى UGC وكيف تستخدمه في الإعلانات؟' },
    answer: {
      en: 'UGC (user-generated content) is content that looks and sounds like a real customer made it: a phone video of unboxing, using or reviewing a product. Brands now pay UGC creators to make it for ads because it feels native on TikTok, Snapchat and Reels. Brief the problem and the proof, agree usage rights in writing, and never present paid or AI-made content as a real customer.',
      ar: 'محتوى UGC (المحتوى الذي ينتجه المستخدمون) محتوى يبدو كأن عميلاً حقيقياً صنعه: فيديو بالجوال لفتح منتج أو استخدامه أو تقييمه. وأصبحت العلامات تدفع لصنّاع محتوى UGC لإنتاجه للإعلانات لأنه يبدو طبيعياً على تيك توك وسناب شات والريلز. اكتب في البريف المشكلة والدليل، واتفق كتابياً على حقوق الاستخدام، ولا تقدّم محتوى مدفوعاً أو مولّداً بالذكاء الاصطناعي على أنه من عميل حقيقي.',
    },
    body: {
      en: [
        { h: 'Why UGC works in ads', ul: ['It looks like the content people already watch', 'It shows the product in real hands and real homes', 'It is quick to produce in several versions for testing', 'It answers objections in a buyer’s own language'] },
        { h: 'A UGC brief in five lines', ol: ['Who the buyer is and the problem they have', 'The hook for the first two seconds', 'What to show: the product in use and the result', 'The one message and the call to action', 'Format, length and the versions you need'] },
        { h: 'Rights and rules to agree first', ul: ['Where the content can run, for how long and whether it can be edited', 'Whether it runs from your account or as a partnership ad from the creator’s account', 'Clear disclosure that it is paid content where it is published as an advert', 'In Saudi Arabia, check whether the creator needs a Mawthooq licence for how the content is published', 'No AI-generated people presented as real customers'] },
      ],
      ar: [
        { h: 'لماذا ينجح UGC في الإعلانات؟', ul: ['يشبه المحتوى الذي يشاهده الناس أصلاً', 'يُظهر المنتج في أيدٍ حقيقية وبيوت حقيقية', 'سريع الإنتاج بعدة نسخ للاختبار', 'يجيب عن اعتراضات المشتري بلغته'] },
        { h: 'بريف UGC في خمسة أسطر', ol: ['من المشتري وما مشكلته', 'الافتتاحية في أول ثانيتين', 'ماذا يظهر: المنتج أثناء الاستخدام والنتيجة', 'الرسالة الواحدة والدعوة للإجراء', 'الصيغة والمدة والنسخ المطلوبة'] },
        { h: 'حقوق وقواعد تتفق عليها أولاً', ul: ['أين يُعرض المحتوى، وإلى متى، وهل يمكن تعديله', 'هل يُعرض من حسابك أم كإعلان شراكة من حساب صانع المحتوى', 'توضيح أنه محتوى مدفوع حيث يُنشر كإعلان', 'في السعودية، راجع إن كان صانع المحتوى يحتاج ترخيص موثوق حسب طريقة النشر', 'لا أشخاص مولّدين بالذكاء الاصطناعي يُقدَّمون كعملاء حقيقيين'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the difference between UGC creators and influencers?', a: 'Influencers are paid mainly for their audience. UGC creators are paid for the content itself, which usually runs as ads from the brand’s account.' },
        { q: 'How many UGC videos should I test?', a: 'Enough to compare different hooks and angles: several short versions of the same idea often teach more than one polished video.' },
      ],
      ar: [
        { q: 'ما الفرق بين صنّاع محتوى UGC والمؤثرين؟', a: 'المؤثر يُدفع له أساساً مقابل جمهوره، وصانع محتوى UGC يُدفع له مقابل المحتوى نفسه، الذي يُعرض غالباً كإعلان من حساب العلامة.' },
        { q: 'كم فيديو UGC أختبر؟', a: 'ما يكفي لمقارنة افتتاحيات وزوايا مختلفة: عدة نسخ قصيرة للفكرة نفسها تعلّمك غالباً أكثر من فيديو واحد مصقول.' },
      ],
    },
    services: ['influencer-marketing', 'media-production', 'performance-marketing'],
    terms: ['ugc', 'creative-fatigue', 'ab-test'],
    keywords: { en: ['what is UGC content', 'UGC ads', 'UGC creator Saudi Arabia'], ar: ['محتوى ugc', 'ما هو محتوى ugc', 'اعلانات ugc', 'صانع محتوى ugc', 'تصوير محتوى ugc'] },
  },
  {
    slug: 'how-to-market-a-new-product',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'How to Market a New Product: A Six-Step Launch Plan | SayTamm', ar: 'كيف تسوّق لمنتج جديد؟ خطة إطلاق من ست خطوات | قول تم' },
    desc: { en: 'A six-part plan to launch a new product in Saudi Arabia or Egypt: the buyer, the promise, proof, channels, a launch calendar and the numbers to watch.', ar: 'خطة من ست خطوات لتسويق منتج جديد وإطلاقه في السعودية أو مصر: المشتري، والوعد، والدليل، والقنوات، وتقويم الإطلاق، وأول الأرقام التي تراقبها.' },
    h1: { en: 'How to market a new product', ar: 'كيف تسوّق لمنتج جديد؟' },
    answer: {
      en: 'Start with one buyer and one problem, write the product’s promise in a sentence, collect proof before launch, choose two or three channels where that buyer already is, build anticipation for two to four weeks, then launch with a clear offer and watch cost per order and repeat purchases in the first month.',
      ar: 'ابدأ بمشترٍ واحد ومشكلة واحدة، واكتب وعد المنتج في جملة، واجمع الدليل قبل الإطلاق، واختر قناتين أو ثلاثاً يوجد فيها هذا المشتري أصلاً، وابنِ الترقب لأسبوعين إلى أربعة، ثم أطلق بعرض واضح وراقب تكلفة الطلب وتكرار الشراء في الشهر الأول.',
    },
    body: {
      en: [
        { h: 'The six parts', ol: ['The buyer: who needs it most and what they use today instead', 'The promise: one sentence on what changes for them', 'The proof: samples, demonstrations, early users’ feedback (with permission) or tests', 'The channels: two or three where the buyer already spends time or searches', 'The launch calendar: teaser, launch, the first weeks and the first review', 'The numbers: cost per order, conversion rate and repeat purchases'] },
        { h: 'Building anticipation', ul: ['A waiting list or early-access sign-up', 'Behind-the-scenes content from making the product', 'Creators who receive the product before launch', 'A launch-day offer for people who signed up'] },
        { h: 'After launch', p: ['The first month tells you who buys and why. Keep what brings orders at an acceptable cost, change the message or the audience where it does not, and ask the first buyers what convinced them.'] },
      ],
      ar: [
        { h: 'الخطوات الست', ol: ['المشتري: من يحتاج المنتج أكثر، وماذا يستخدم اليوم بدلاً منه', 'الوعد: جملة واحدة عما سيتغير له', 'الدليل: عينات أو عروض أو آراء أوائل المستخدمين (بإذنهم) أو اختبارات', 'القنوات: قناتان أو ثلاث يقضي فيها المشتري وقته أو يبحث', 'تقويم الإطلاق: التشويق، والإطلاق، والأسابيع الأولى، وأول مراجعة', 'الأرقام: تكلفة الطلب، ومعدل التحويل، وتكرار الشراء'] },
        { h: 'بناء الترقب', ul: ['قائمة انتظار أو تسجيل للوصول المبكر', 'محتوى من كواليس صناعة المنتج', 'صنّاع محتوى يستلمون المنتج قبل الإطلاق', 'عرض يوم الإطلاق لمن سجّل'] },
        { h: 'بعد الإطلاق', p: ['الشهر الأول يخبرك من يشتري ولماذا. احتفظ بما يجلب الطلبات بتكلفة مقبولة، وغيّر الرسالة أو الجمهور حيث لا ينجح، واسأل أوائل المشترين عما أقنعهم.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'How long before launch should marketing start?', a: 'Two to four weeks of anticipation suits most consumer products; complex or high-value products may need longer. Plan the content and tracking before that.' },
        { q: 'Should a new product launch with a discount?', a: 'A launch offer can speed up first orders, but a strong promise and proof matter more. Make sure the full price still makes sense after the offer ends.' },
      ],
      ar: [
        { q: 'قبل الإطلاق بكم يبدأ التسويق؟', a: 'أسبوعان إلى أربعة من الترقب تناسب أغلب المنتجات الاستهلاكية، وقد تحتاج المنتجات المعقدة أو عالية القيمة وقتاً أطول. وخطط للمحتوى والقياس قبل ذلك.' },
        { q: 'هل يُطلق المنتج الجديد بخصم؟', a: 'عرض الإطلاق قد يسرّع الطلبات الأولى، لكن الوعد القوي والدليل أهم. وتأكد أن السعر الكامل ما زال منطقياً بعد انتهاء العرض.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'content-marketing', 'influencer-marketing'],
    terms: ['cpa', 'conversion-rate', 'ltv'],
    keywords: { en: ['how to market a new product', 'product launch plan', 'launch a product Saudi Arabia'], ar: ['كيف اسوق لمنتج', 'كيف اسوق منتجاتي', 'اطلاق منتج جديد', 'خطة اطلاق منتج', 'كيف اسوق لمنتج معين'] },
  },
  {
    slug: 'competitor-analysis-in-marketing',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'Competitor Analysis in Marketing: A Practical Method | SayTamm', ar: 'تحليل المنافسين في التسويق: طريقة عملية | قول تم' },
    desc: { en: 'How to analyse competitors’ offers, messages, ads, content and search presence using public tools such as the Meta Ad Library, and turn it into decisions.', ar: 'كيف تحلل عروض المنافسين ورسائلهم وإعلاناتهم ومحتواهم وظهورهم في البحث بأدوات عامة مثل مكتبة إعلانات ميتا، وتحوّل ذلك إلى قرارات.' },
    h1: { en: 'Competitor analysis in marketing', ar: 'تحليل المنافسين في التسويق' },
    answer: {
      en: 'List the five to ten businesses your buyers compare you with, then compare offers and prices, messages, ads, social content, search presence and customer reviews. Public tools help: the Meta Ad Library shows ads currently running across Meta’s apps. End with three decisions: where to differ, what to match and what to ignore.',
      ar: 'اكتب قائمة بخمسة إلى عشرة أنشطة يقارنك بها مشتروك، ثم قارن العروض والأسعار، والرسائل، والإعلانات، ومحتوى السوشيال، والظهور في البحث، وتقييمات العملاء. والأدوات العامة تساعد: مكتبة إعلانات ميتا تعرض الإعلانات الجارية حالياً على تطبيقات ميتا. واختم بثلاثة قرارات: أين تختلف، وماذا تجاري، وماذا تتجاهل.',
    },
    body: {
      en: [
        { h: 'What to compare', ul: ['Offer: products, prices, delivery, returns and guarantees', 'Message: the promise on the homepage and in ads', 'Ads: formats, angles and how long ads keep running', 'Content: platforms, frequency and what gets responses', 'Search: which searches they appear for', 'Reviews: what customers praise and complain about'] },
        { h: 'Tools you can use for free', ul: ['Meta Ad Library: search a brand to see its active ads across Meta’s apps', 'Google search and Maps: search the way your buyers do, in Arabic and English', 'The competitors’ own sites, stores and social accounts', 'Customer reviews on Google, stores and marketplaces'] },
        { h: 'Turn it into decisions', p: ['A long spreadsheet is not the goal. Write three lines: where you will be clearly different, what you must match to be considered, and what you will ignore. Repeat the review every quarter.'] },
      ],
      ar: [
        { h: 'ماذا تقارن؟', ul: ['العرض: المنتجات والأسعار والتوصيل والاسترجاع والضمانات', 'الرسالة: الوعد في الصفحة الرئيسية وفي الإعلانات', 'الإعلانات: الصيغ والزوايا ومدة استمرار الإعلانات', 'المحتوى: المنصات ووتيرة النشر وما يلقى تفاعلاً', 'البحث: عمليات البحث التي يظهرون فيها', 'التقييمات: ما يمدحه العملاء وما يشكون منه'] },
        { h: 'أدوات مجانية يمكنك استخدامها', ul: ['مكتبة إعلانات ميتا: ابحث عن علامة لترى إعلاناتها الجارية على تطبيقات ميتا', 'بحث جوجل والخرائط: ابحث كما يبحث مشتروك بالعربية والإنجليزية', 'مواقع المنافسين ومتاجرهم وحساباتهم على السوشيال', 'تقييمات العملاء على جوجل والمتاجر ومنصات البيع'] },
        { h: 'حوّله إلى قرارات', p: ['الجدول الطويل ليس الهدف. اكتب ثلاثة أسطر: أين ستختلف بوضوح، وما الذي يجب أن تجاريه لتدخل المقارنة، وما الذي ستتجاهله. وكرر المراجعة كل ربع سنة.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Can I see how much competitors spend on ads?', a: 'Not for ordinary commercial ads. The Meta Ad Library shows which ads are running, not their budgets or results.' },
        { q: 'Should I copy a competitor’s ads that run for months?', a: 'Ads that run for a long time may be working, so study the angle and offer. Copying the content itself weakens your brand and can infringe their rights.' },
      ],
      ar: [
        { q: 'هل يمكنني معرفة إنفاق المنافسين على الإعلانات؟', a: 'ليس للإعلانات التجارية العادية. مكتبة إعلانات ميتا تعرض الإعلانات الجارية، لا ميزانياتها ولا نتائجها.' },
        { q: 'هل أنسخ إعلانات منافس تستمر لأشهر؟', a: 'الإعلان الذي يستمر طويلاً قد يكون ناجحاً، فادرس زاويته وعرضه. أما نسخ المحتوى نفسه فيُضعف علامتك وقد يعتدي على حقوقه.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'seo'],
    terms: ['kpi', 'creative-fatigue'],
    keywords: { en: ['competitor analysis marketing', 'analyse competitors ads', 'Meta Ad Library'], ar: ['تحليل المنافسين', 'تحليل المنافسين في التسويق', 'تحليل المنافسين على السوشيال ميديا', 'مكتبة اعلانات فيسبوك'] },
    sources: [{ label: { en: 'Meta Ad Library', ar: 'مكتبة إعلانات ميتا' }, url: 'https://www.facebook.com/ads/library', read: D }],
  },
  {
    slug: 'how-to-set-a-marketing-budget',
    published: LIVE, updated: LIVE,
    topic: { en: 'Planning', ar: 'التخطيط' },
    title: { en: 'How to Set a Digital Marketing Budget From Your Targets | SayTamm', ar: 'كيف تحدد ميزانية التسويق الإلكتروني من أهدافك؟ | قول تم' },
    desc: { en: 'How to set a digital marketing budget by working back from your sales target and the cost you can afford per customer, plus production, team and testing.', ar: 'كيف تحدد ميزانية التسويق الإلكتروني بالرجوع من هدف المبيعات والتكلفة التي تتحملها لكل عميل، مع الإنتاج والفريق والاختبار.' },
    h1: { en: 'How to set a digital marketing budget', ar: 'كيف تحدد ميزانية التسويق الإلكتروني؟' },
    answer: {
      en: 'Work backwards from the target: decide how many orders or leads you need, how much you can afford to pay for each one from your margin and customer value, and multiply to get the media budget. Then add production, the team or agency, tools and a small test budget. Review monthly and move money towards what delivers.',
      ar: 'ابدأ من الهدف وارجع للخلف: حدد عدد الطلبات أو العملاء الذي تحتاجه، وكم تستطيع أن تدفع لكل واحد من هامشك وقيمة العميل، واضرب لتحصل على ميزانية الإعلانات. ثم أضف الإنتاج، والفريق أو الوكالة، والأدوات، وميزانية صغيرة للاختبار. وراجع شهرياً وحرّك المال نحو ما يحقق النتيجة.',
    },
    body: {
      en: [
        { h: 'The calculation', ol: ['Target: orders or qualified leads per month', 'Affordable cost per result: from your margin per order and how often customers buy again', 'Media budget = target results × affordable cost per result', 'Add production: photos, videos and design for the ads and content', 'Add the team or agency fee and tools', 'Keep a test budget for new channels and ideas'] },
        { h: 'Why “a percentage of revenue” is not enough', p: ['A fixed percentage ignores your margin, your stage and your goal. A new brand needs to buy awareness; an established store may need most of its budget on returning customers. Start from the targets, then check the total against what the business can carry.'] },
        { h: 'Review and reallocate', ul: ['Compare cost per result by channel every month', 'Move budget from what is expensive to what delivers', 'Allow seasonal increases for Ramadan, White Friday and national occasions', 'Keep production in the budget: ads tire, and new creative keeps costs down'] },
      ],
      ar: [
        { h: 'الحساب', ol: ['الهدف: عدد الطلبات أو العملاء المؤهلين شهرياً', 'التكلفة المقبولة للنتيجة: من هامشك في الطلب وكم مرة يعود العميل للشراء', 'ميزانية الإعلانات = النتائج المستهدفة × التكلفة المقبولة للنتيجة', 'أضف الإنتاج: الصور والفيديوهات والتصميم للإعلانات والمحتوى', 'أضف أتعاب الفريق أو الوكالة والأدوات', 'احتفظ بميزانية اختبار للقنوات والأفكار الجديدة'] },
        { h: 'لماذا لا تكفي «نسبة من الإيراد»؟', p: ['النسبة الثابتة تتجاهل هامشك ومرحلتك وهدفك. العلامة الجديدة تحتاج أن تشتري الوعي، والمتجر الراسخ قد يحتاج معظم ميزانيته للعملاء العائدين. ابدأ من الأهداف، ثم قارن الإجمالي بما يتحمله العمل.'] },
        { h: 'راجع وأعد التوزيع', ul: ['قارن تكلفة النتيجة لكل قناة كل شهر', 'حرّك الميزانية من المكلف إلى ما يحقق النتيجة', 'اسمح بزيادات موسمية لرمضان والجمعة البيضاء والمناسبات الوطنية', 'أبقِ الإنتاج في الميزانية: الإعلانات تُستهلك، والمحتوى الجديد يُبقي التكلفة منخفضة'] },
      ],
    },
    faqs: {
      en: [
        { q: 'What is the minimum budget to start digital marketing?', a: 'Enough for one or two channels to collect results each week for a month, plus the content they need. The figure depends on your sector’s costs and the value of a customer.' },
        { q: 'Should the agency fee be part of the ad budget?', a: 'Keep them separate. The ad budget is paid to the platforms; the fee pays for planning, creative and management. Ask for both in writing.' },
      ],
      ar: [
        { q: 'ما أقل ميزانية لبدء التسويق الإلكتروني؟', a: 'ما يكفي لقناة أو اثنتين لتجمع نتائج كل أسبوع لمدة شهر، مع المحتوى الذي تحتاجه. ويعتمد الرقم على تكاليف قطاعك وقيمة العميل.' },
        { q: 'هل تدخل أتعاب الوكالة في ميزانية الإعلانات؟', a: 'افصل بينهما. ميزانية الإعلانات تُدفع للمنصات، والأتعاب مقابل التخطيط والإبداع والإدارة. واطلب الاثنين مكتوبين.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing', 'analytics-growth'],
    terms: ['cac', 'ltv', 'cpa', 'roas'],
    keywords: { en: ['digital marketing budget', 'how to set a marketing budget', 'marketing budget Saudi Arabia'], ar: ['ميزانية التسويق', 'ميزانية التسويق الالكتروني', 'كيف احدد ميزانية التسويق', 'ميزانية الاعلانات'] },
  },
  {
    slug: 'youtube-ads-for-beginners',
    published: LIVE, updated: LIVE,
    topic: { en: 'Paid media', ar: 'الإعلانات' },
    title: { en: 'YouTube Ads for Beginners: Formats and How to Start | SayTamm', ar: 'إعلانات يوتيوب للمبتدئين: الصيغ وكيف تبدأ | قول تم' },
    desc: { en: 'YouTube ad formats explained (skippable, non-skippable, bumper, in-feed and Shorts ads), which campaign to start with, and how to make videos that are watched.', ar: 'شرح صيغ إعلانات يوتيوب (القابلة للتخطي وغير القابلة والقصيرة جداً وإعلانات الخلاصة وShorts)، وبأي حملة تبدأ، وكيف تصنع فيديوهات تُشاهد.' },
    h1: { en: 'YouTube ads for beginners', ar: 'إعلانات يوتيوب للمبتدئين' },
    answer: {
      en: 'YouTube ads run through Google Ads, and the video must be hosted on YouTube. The main formats are skippable in-stream, non-skippable in-stream, six-second bumper ads, in-feed video ads and Shorts ads. Most advertisers start with skippable ads or Shorts, put the brand and the hook in the first seconds, and judge results by what viewers do next.',
      ar: 'إعلانات يوتيوب تُدار من إعلانات جوجل، ويجب أن يكون الفيديو مرفوعاً على يوتيوب. والصيغ الأساسية: الإعلانات القابلة للتخطي داخل الفيديو، وغير القابلة للتخطي، وإعلانات «بمبر» القصيرة من ست ثوانٍ، وإعلانات الفيديو في الخلاصة، وإعلانات Shorts. ويبدأ أغلب المعلنين بالإعلانات القابلة للتخطي أو Shorts، ويضعون العلامة والافتتاحية في الثواني الأولى، ويحكمون على النتيجة بما يفعله المشاهد بعدها.',
    },
    body: {
      en: [
        { h: 'The formats', ul: ['Skippable in-stream: plays before or during videos; viewers can skip', 'Non-skippable in-stream: 15 to 60 seconds depending on the campaign type, watched in full', 'Bumper: up to six seconds, cannot be skipped, good for reach and reminders', 'In-feed: appears in YouTube search, home and watch-next, and opens when clicked', 'Shorts ads: vertical ads between Shorts videos', 'Masthead: the top of the YouTube homepage, usually booked in advance'] },
        { h: 'Making a video that is watched', ol: ['Show the brand and the problem in the first five seconds', 'Make it work without sound, with captions', 'Cut vertical versions for Shorts', 'End with one clear action'] },
        { h: 'What to measure', p: ['Views and view rate show attention. For business results, track site visits, searches for your brand, conversions and remarketing to people who watched.'] },
      ],
      ar: [
        { h: 'الصيغ', ul: ['القابلة للتخطي داخل الفيديو: تظهر قبل الفيديوهات أو أثناءها ويمكن للمشاهد تخطيها', 'غير القابلة للتخطي: من 15 إلى 60 ثانية حسب نوع الحملة، وتُشاهد كاملة', 'إعلانات «بمبر»: حتى ست ثوانٍ، لا يمكن تخطيها، وتناسب الوصول والتذكير', 'إعلانات الخلاصة: تظهر في بحث يوتيوب والصفحة الرئيسية والفيديوهات المقترحة، وتُفتح عند النقر', 'إعلانات Shorts: إعلانات عمودية بين فيديوهات Shorts', 'Masthead: أعلى الصفحة الرئيسية ليوتيوب، وتُحجز عادة مسبقاً'] },
        { h: 'كيف تصنع فيديو يُشاهد؟', ol: ['أظهر العلامة والمشكلة في أول خمس ثوانٍ', 'اجعله مفهوماً دون صوت، مع ترجمة نصية', 'جهّز نسخاً عمودية لـ Shorts', 'اختم بفعل واحد واضح'] },
        { h: 'ماذا تقيس؟', p: ['المشاهدات ونسبة المشاهدة تُظهر الانتباه. أما النتيجة التجارية فتتبعها بزيارات الموقع، والبحث باسم علامتك، والتحويلات، وإعادة استهداف من شاهد.'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Do I pay when someone skips my ad?', a: 'Billing depends on the campaign and bidding you choose. In Google Ads, the campaign settings show what you pay for, such as views or impressions.' },
        { q: 'Are YouTube ads good for sales?', a: 'They are strongest at building demand and trust. Pair them with search and remarketing campaigns to turn viewers into buyers.' },
      ],
      ar: [
        { q: 'هل أدفع إذا تخطى أحد إعلاني؟', a: 'طريقة الدفع تعتمد على نوع الحملة والمزايدة التي تختارها. وتُظهر إعدادات الحملة في إعلانات جوجل مقابل ماذا تدفع، مثل المشاهدات أو مرات الظهور.' },
        { q: 'هل تناسب إعلانات يوتيوب المبيعات؟', a: 'قوتها الأكبر في بناء الطلب والثقة. اربطها بحملات البحث وإعادة الاستهداف لتحويل المشاهدين إلى مشترين.' },
      ],
    },
    services: ['performance-marketing', 'media-production', 'analytics-growth'],
    terms: ['cpm', 'impressions', 'retargeting', 'reach'],
    keywords: { en: ['YouTube ads for beginners', 'YouTube ad formats', 'YouTube advertising Saudi Arabia'], ar: ['اعلانات يوتيوب', 'اعلانات يوتيوب الممولة', 'كيف اعمل اعلان على يوتيوب', 'انواع اعلانات يوتيوب'] },
    sources: [{ label: { en: 'Google Ads Help: about video ad formats', ar: 'مساعدة إعلانات جوجل: صيغ إعلانات الفيديو' }, url: 'https://support.google.com/google-ads/answer/2375464', read: D }],
  },
];
