// Website v1.0 copy (D-026): the sections that follow the 2026 company profile. English is British;
// Arabic is written natively in professional MSA (not translated line by line), «» quotes, Western digits.
// Facts: only the approved set (2021 · 30 · 15+ · 200+ · 20+ · 5 markets as experience, not offices).
import type { Lang } from '../config/site';
type T = Record<Lang, string>;

export interface Industry {
  id: string; name: T; made: T; desc: T; brands: string;
  layout: 'tri' | 'mix' | 'ge' | 'gf'; images: string[];
}

export const INDUSTRIES: Industry[] = [
  { id: 'automotive', name: { en: 'Automotive', ar: 'السيارات' },
    made: { en: 'Model posts and launch teasers', ar: 'منشورات الطرازات وتشويق الإطلاق' },
    desc: { en: 'Posts for three SUV and sedan models, each built on one short Arabic line, plus a “coming soon” teaser set against the Riyadh skyline.',
            ar: 'منشورات لثلاثة طرازات بين الدفع الرباعي والسيدان، يقوم كلٌّ منها على سطر عربي واحد قصير، وإعلان تشويقي «قريبًا» على خلفية أفق الرياض.' },
    brands: 'Chery Saudi', layout: 'tri', images: ['sp_012', 'sp_013', 'sp_014'] },
  { id: 'electronics', name: { en: 'Consumer electronics', ar: 'الإلكترونيات الاستهلاكية' },
    made: { en: 'Product launches and social', ar: 'إطلاق المنتجات ومنصات التواصل' },
    desc: { en: 'Launch posts for tablets, phones and wearables, written for Arabic feeds and built around one benefit each.',
            ar: 'منشورات إطلاق للأجهزة اللوحية والهواتف والأجهزة القابلة للارتداء، كُتبت لجمهور عربي، وتدور كلٌّ منها حول ميزة واحدة.' },
    brands: 'Xiaomi · POCO', layout: 'ge',
    images: ['post_xiaomi1_1', 'post_xiaomi1_0', 'post_xiaomi2_0', 'post_poco_1', 'post_xiaomi2_1', 'post_xiaomi2_2', 'post_poco_0', 'post_xiaomi1_2', 'post_poco_2'] },
  { id: 'appliances', name: { en: 'Home appliances', ar: 'الأجهزة المنزلية' },
    made: { en: 'Locally made appliances, in real homes', ar: 'أجهزة صُنعت محليًا، في بيوت حقيقية' },
    desc: { en: 'Washing machines, refrigerators and freezers placed in real Saudi rooms, with “made in Saudi” at the centre of every line.',
            ar: 'غسالات وثلاجات ومجمّدات في غرف سعودية حقيقية، و«صُنع في السعودية» في قلب كل رسالة.' },
    brands: 'Zahid Electra', layout: 'tri', images: ['sp_015', 'sp_016', 'sp_017'] },
  { id: 'food', name: { en: 'Food & hospitality', ar: 'المطاعم والضيافة' },
    made: { en: 'Restaurant and hotel content', ar: 'محتوى المطاعم والفنادق' },
    desc: { en: 'Day and night moods for an Italian restaurant, street-food photography and branding for a burger concept, and a Chinese restaurant’s opening season.',
            ar: 'أجواء النهار والليل لمطعم إيطالي، وتصوير وهوية لمفهوم برجر، وموسم افتتاح لمطعم صيني.' },
    brands: 'Altopiano · JORA · Havenue', layout: 'gf',
    images: ['alto4k_d', 'alto4k_a', 'post_havenue_0', 'post_jora1_1', 'post_alto1_5', 'post_jora2_4', 'post_alto2_2', 'post_jora1_0', 'post_havenue_1', 'post_jora2_2', 'post_alto1_4', 'post_jora2_5', 'post_alto2_3', 'post_jora1_2'] },
  { id: 'fashion', name: { en: 'Fashion & beauty', ar: 'الأزياء والتجميل' },
    made: { en: 'Campaigns, labels and product photography', ar: 'حملات وعبوات وتصوير منتجات' },
    desc: { en: 'A one-promise campaign look — your size, your style — plus labels, product photography and a fashion identity.',
            ar: 'حملة بوعد واحد، «مقاسك، أسلوبك»، إلى جانب عبوات وتصوير منتجات وهوية لعلامة أزياء.' },
    brands: 'niimee · Beauty Lab · Somavie · Alia', layout: 'tri', images: ['sp_018', 'sp_019', 'sp_025'] },
  { id: 'technology', name: { en: 'Technology & software', ar: 'التقنية والبرمجيات' },
    made: { en: 'Platform-native social for business', ar: 'محتوى مصمَّم لكل منصة، للشركات' },
    desc: { en: 'Gaming-PC posts in Saudi dialect, and clear, product-led social for software, content and IT services brands.',
            ar: 'منشورات أجهزة الألعاب باللهجة السعودية، ومحتوى واضح يقوده المنتج لعلامات البرمجيات والمحتوى وخدمات تقنية المعلومات.' },
    brands: 'Tech Hive · Siyaq · Fatora Plus · TECSPRO', layout: 'mix', images: ['sp_027', 'cp_siyaq', 'cp_fatora'] },
  { id: 'industry', name: { en: 'Construction & industry', ar: 'البناء والصناعة' },
    made: { en: 'Building materials and equipment', ar: 'مواد البناء والمعدات' },
    desc: { en: 'Industrial products shown at the scale of the sites they are used on, with one technical benefit per post.',
            ar: 'منتجات صناعية تُعرض بحجم المواقع التي تُستخدم فيها، مع ميزة تقنية واحدة في كل منشور.' },
    brands: 'BITUMAT · DC BLOCK · SIEFCO · Alqimma', layout: 'mix', images: ['sp_003', 'cp_dcblock', 'cp_siefco'] },
];

export const JOURNEY: { title: T; text: T; img: string }[] = [
  { img: 'stk_brief', title: { en: 'Brief', ar: 'البريف' }, text: { en: 'The goal in one sentence, and the questions behind it.', ar: 'الهدف في جملة واحدة، والأسئلة التي تقف خلفه.' } },
  { img: 'stk_prep', title: { en: 'Preparation', ar: 'التحضير' }, text: { en: 'Market and competitors, the audience, positioning, the plan.', ar: 'السوق والمنافسون، والجمهور، والتموضع، والخطة.' } },
  { img: 'stk_idea', title: { en: 'Idea', ar: 'الفكرة' }, text: { en: 'One idea strong enough to carry the whole campaign.', ar: 'فكرة واحدة قوية بما يكفي لتحمل الحملة كلها.' } },
  { img: 'stk_production', title: { en: 'Production', ar: 'الإنتاج' }, text: { en: 'Shot and built for the platform it will run on.', ar: 'تصوير وتنفيذ مصمَّمان للمنصة التي سيُعرضان عليها.' } },
  { img: 'stk_content', title: { en: 'Content', ar: 'المحتوى' }, text: { en: 'A language for every platform, in Arabic and English.', ar: 'لغة لكل منصة، بالعربية والإنجليزية.' } },
  { img: 'stk_media', title: { en: 'Media', ar: 'الإعلانات' }, text: { en: 'Hooks tested, budget moved toward what is working.', ar: 'نختبر المداخل، وننقل الميزانية إلى ما يحقق النتيجة.' } },
  { img: 'stk_seo', title: { en: 'SEO', ar: 'تحسين البحث' }, text: { en: 'Found by the people already searching.', ar: 'يجدك من يبحث عنك بالفعل.' } },
  { img: 'stk_reporting', title: { en: 'Reporting', ar: 'التقارير' }, text: { en: 'Reports that end with the next decision.', ar: 'تقارير تنتهي بالقرار التالي.' } },
];

// Client testimonials, one wording per language (owner's text, 2026-12-22; supersedes the English-only quotes, D-025).
// Client names stay in Latin letters in both languages, as in the Arabic profile. Quote marks are added by Quotes.astro.
// Approval gate (owner audit 2026-12-22; all six approved by the owner 2026-12-22, D-057): a quote is shown on the live site only once its client has approved this exact
// wording (`approved: true`). Until then it shows only in preview builds, tagged as pending. `role` (the person's title) is
// added only once the client confirms it, e.g. role: { en: 'Marketing Manager', ar: 'مدير التسويق' }.
export const QUOTES: { q: T; who: string; approved: boolean; role?: T }[] = [
  { who: 'DC BLOCK', approved: true, q: {
    en: 'We barely existed online. A few months in, we were on every platform and getting serious enquiries, not just likes.',
    ar: 'كنا تقريبًا مالنا وجود أونلاين. خلال كم شهر صرنا موجودين على كل المنصات، وبدأت توصلنا استفسارات جادة فعلًا، مش مجرد لايكات.' } },
  { who: 'Musalli Jewelry', approved: true, q: {
    en: 'From branding to campaigns, I never had to chase them. The reach and sales came in above what we expected.',
    ar: 'اشتغلوا معنا من الهوية لين الحملات. أكثر شي عجبني إني ما احتجت أتابع وراهم، وكل شي يوصل مضبوط. والنتيجة في الوصول والمبيعات كانت فوق اللي توقعناه.' } },
  { who: 'Alqimma Equipment', approved: true, q: {
    en: 'We were marketing without a direction. They told us exactly who to target, and the leads started coming from people who actually needed equipment.',
    ar: 'كان عندنا تسويق بس بدون اتجاه. الفريق حدد لنا مين نستهدف وليش، وصارت توصلنا طلبات من عملاء فعلًا يبون معدات، مش أي أحد.' } },
  { who: 'BITUMAT', approved: true, q: {
    en: 'They move before you ask. Our digital presence changed, and qualified leads now come in steadily.',
    ar: 'فريق يبادر قبل لا تطلب. حضورنا الرقمي تغير بشكل واضح، والطلبات المؤهلة صارت توصلنا بانتظام.' } },
  { who: 'ALTOPIANO', approved: true, q: {
    en: 'They got the feel of the restaurant from the first meeting. The content looks like us, and we didn’t have to explain much.',
    ar: 'فهموا روح المطعم من أول اجتماع. المحتوى يشبهنا، وما احتجنا نشرح كثير.' } },
  { who: 'K.S Furniture', approved: true, q: {
    en: 'Our campaigns used to be all over the place. Now there’s a plan, and we saw a return we could measure fairly quickly.',
    ar: 'قبلهم كانت حملاتنا عشوائية. صار فيه ترتيب وخطة، وشفنا عائد نقدر نقيسه خلال وقت قصير.' } },
];

const COPY = {
  en: {
    tammAlt: 'Tamm, the SayTamm character, pointing at the work',
    motion: { bubble: ['Tell us the goal.', 'We take it from there.', 'Say it… <b>Tamm.</b>'], chips: ['Strategy', 'Creative', 'Media', 'Technology'],
      reel: 'Showreel', reelTitle: 'Every brief. Done.', reelNote: 'Real work for our clients across eight sectors. The briefs are illustrative.',
      soundOn: 'Turn sound on', soundOff: 'Mute', svcFilm: 'Our services, in motion',
      studio: { eyebrow: 'Made in our studio', title: 'Short films we write, design and animate in-house.', body: 'Tap one to play it with sound.', play: 'Play with sound', pause: 'Pause', prev: 'Previous', next: 'Next',
        films: [['ep-01_discounts', 'They told you… 01 · Discounts'], ['ep-02_prettypicture', 'They told you… 02 · The pretty picture'], ['ep-03_budget', 'They told you… 03 · Budget'], ['ep-04_audience', 'They told you… 04 · Audience'],
          ['sector-food', 'Food & hospitality · Altopiano'], ['sector-homeappliances', 'Home appliances · Zahid Electra'], ['sector-electronics', 'Consumer electronics · Tech Hive'], ['sector-apps', 'Apps & services · Clean Basket'], ['sector-travel', 'Travel & tourism · Exodus']] } },
    who: { eyebrow: 'Who we are', title: 'A digital marketing & performance agency built to move brands forward.',
      lead: 'SayTamm brings strategy, creative, media and technology together under one connected approach to growth.',
      storyTitle: 'Why we started',
      story: 'We worked inside this industry long enough to see the same gap again and again: between what a client actually needs and what their agency delivers, made wider by slow answers and by marketing that is not tied to a clear goal. So we built SayTamm to close it.',
      mission: ['Our mission', 'To close the gap between what a business needs and what its marketing delivers: fast, direct communication, and work built around one business number.'],
      vision: ['Our vision', 'To make «Tamm» the standard brands in the region expect from their marketing: every brief answered quickly, every campaign judged by what it moves.'],
      name: 'In everyday Gulf Arabic, «qul tamm» is what you hear when a request is as good as done. You tell us the goal; we take responsibility for getting there.',
      card: 'Meet Tamm. He says it; the team Tamms it.' },
    facts: [['20+', 'Industries in the team’s track record'], ['5', 'Markets in the team’s track record'], ['200+', 'Brands in the founder’s track record'], ['15+', 'Years of founder leadership in digital marketing']],
    work: { eyebrow: 'Show me the work', title: 'Work, by industry.', all: 'See all client work', tabs: 'Industries' },
    cases: { eyebrow: 'Case studies', title: 'The work, measured.', body: 'Each figure says what it measures and where it comes from. ROAS is revenue divided by ad spend, not profit.', read: 'Read the case', measured: 'How it was measured', photo: 'Photography on the K.S Furniture and electronics cards: stock, for illustration. Fashion & beauty: the team’s own work.' },
    journey: { eyebrow: 'Working with us', title: 'From the brief to the next decision.' },
    quotes: { eyebrow: 'In their words', title: 'What clients say.' },
    end: { eyebrow: 'Where the team has worked', title: ['Tell us the goal.', 'We take it from there.'],
      body: 'Saudi Arabia, Egypt and the UAE, with work in Kuwait and Oman: markets the team knows first-hand. Experience, not offices.',
      sky: 'Line drawing of landmarks in Egypt, Saudi Arabia and the UAE', email: 'Or email' },
  },
  ar: {
    tammAlt: 'تم، شخصية قول تم، يشير إلى الأعمال',
    motion: { bubble: ['قل لنا الهدف.', 'والباقي علينا.', 'قولها… <b>تم.</b>'], chips: ['الاستراتيجية', 'الإبداع', 'الإعلانات', 'التقنية'],
      reel: 'ريل الأعمال', reelTitle: 'كل بريف. تمّت.', reelNote: 'أعمال حقيقية لعملائنا في ثمانية قطاعات، وصياغة البريفات توضيحية.',
      soundOn: 'شغّل الصوت', soundOff: 'اكتم الصوت', svcFilm: 'خدماتنا، بالحركة',
      studio: { eyebrow: 'من استوديو قول تم', title: 'أفلام قصيرة نكتبها ونصمّمها ونحرّكها داخل الفريق.', body: 'اضغط على أي فيلم لتشغيله بالصوت.', play: 'شغّل بالصوت', pause: 'إيقاف', prev: 'السابق', next: 'التالي',
        films: [['ep-01_discounts', 'قالوا لك… 01 · الخصومات'], ['ep-02_prettypicture', 'قالوا لك… 02 · الصورة الحلوة'], ['ep-03_budget', 'قالوا لك… 03 · الميزانية'], ['ep-04_audience', 'قالوا لك… 04 · الجمهور'],
          ['sector-food', 'المطاعم والضيافة · Altopiano'], ['sector-homeappliances', 'الأجهزة المنزلية · Zahid Electra'], ['sector-electronics', 'الإلكترونيات · Tech Hive'], ['sector-apps', 'الأبلكيشنز والخدمات · Clean Basket'], ['sector-travel', 'السفر والسياحة · Exodus']] } },
    who: { eyebrow: 'من نحن', title: 'وكالة تسويق رقمي وأداء، تحوّل الأفكار إلى تأثير.',
      lead: 'في قول تم، نجمع الاستراتيجية والإبداع والإعلانات والتقنية في منظومة واحدة. نفهم أهداف الأعمال، ونبني خطط التسويق، ونحوّلها إلى تنفيذ واضح ونتائج قابلة للقياس.',
      storyTitle: 'لماذا بدأنا',
      story: 'عملنا داخل هذه الصناعة بما يكفي لنرى الفجوة نفسها تتكرر: بين ما يحتاجه العميل فعلًا وما تقدّمه له وكالته، يوسّعها بطء الرد وتسويق لا يرتبط بهدف واضح. فأسّسنا قول تم لنسدّها.',
      mission: ['رسالتنا', 'أن نسدّ الفجوة بين ما يحتاجه العمل وما يقدّمه له التسويق: تواصل سريع ومباشر، وعمل يُبنى حول رقم تجاري واحد.'],
      vision: ['رؤيتنا', 'أن تصبح «تم» هي المعيار الذي تنتظره العلامات في المنطقة من تسويقها: كل طلب يُجاب بسرعة، وكل حملة تُقاس بما تحققه.'],
      name: 'في اللهجة الخليجية، «قول تم» هي ما تسمعه حين يصبح طلبك في حكم المنجَز. أخبرنا بالهدف، ونحن نتحمّل مسؤولية الوصول إليه.',
      card: 'هذا تم. يقولها، والفريق يُتمّها.' },
    facts: [['20+', 'قطاعًا في سجل الفريق'], ['5', 'أسواق في سجل الفريق'], ['200+', 'علامة في سجل المؤسس'], ['15+', 'عامًا من قيادة المؤسس للتسويق الرقمي']],
    work: { eyebrow: 'أرنا أعمالكم', title: 'أعمالنا حسب القطاع.', all: 'كل أعمال العملاء', tabs: 'القطاعات' },
    cases: { eyebrow: 'دراسات حالة', title: 'العمل، بالأرقام.', body: 'كل رقم يذكر ما يقيسه ومن أين جاء. العائد على الإنفاق الإعلاني (ROAS) هو الإيراد مقسومًا على الإنفاق، وليس ربحًا.', read: 'اقرأ دراسة الحالة', measured: 'كيف قيس الرقم', photo: 'صور بطاقتَي K.S Furniture والإلكترونيات أرشيفية للتوضيح، وصورة الأزياء والتجميل من أعمال الفريق.' },
    journey: { eyebrow: 'العمل معنا', title: 'من البريف إلى القرار التالي.' },
    quotes: { eyebrow: 'بكلمات عملائنا', title: 'ماذا يقول العملاء.' },
    end: { eyebrow: 'حيث عمل الفريق', title: ['أخبرنا بالهدف.', 'والباقي علينا.'],
      body: 'السعودية ومصر والإمارات، إلى جانب أعمال في الكويت وعُمان: أسواق يعرفها الفريق عن قرب. خبرة، لا مكاتب.',
      sky: 'رسم خطي لمعالم من مصر والسعودية والإمارات', email: 'أو راسلنا على' },
  },
} as const;
export const v1 = (lang: Lang) => COPY[lang];
