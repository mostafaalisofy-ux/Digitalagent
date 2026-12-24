// Comparison insight (SEO + GEO, 2026-12-24, D-068): comparison pages with a table are what buyers and AI assistants quote for
// "agency or in-house" questions. Same copy rules as articles.ts: no prices, no statistics, no "best", Arabic written natively.
import type { Article } from './articles';

export const BATCH8: Article[] = [
  {
    slug: 'agency-vs-in-house-vs-freelancer',
    published: '2026-12-24', updated: '2026-12-24',
    topic: { en: 'Choosing an agency', ar: 'اختيار الوكالة' },
    title: { en: 'Agency vs In-House Team vs Freelancer: Which Do You Need? | SayTamm', ar: 'وكالة أم فريق داخلي أم فريلانسر؟ كيف تختار | قول تم' },
    desc: { en: 'Compare a marketing agency, an in-house team and a freelancer: cost shape, speed, range of skills, control and when each one fits.', ar: 'مقارنة بين وكالة التسويق والفريق الداخلي والمستقل: شكل التكلفة، وسرعة البدء، وتنوع المهارات، والتحكم، ومتى يناسبك كل خيار.' },
    h1: { en: 'Marketing agency, in-house team or freelancer: which fits your business?', ar: 'وكالة تسويق أم فريق داخلي أم فريلانسر: أيهم يناسب نشاطك؟' },
    answer: {
      en: 'Choose a freelancer for one defined task, an in-house team when marketing is daily work at the core of your business, and an agency when you need several skills at once without hiring them all. Many companies combine them, with one person inside owning the goal.',
      ar: 'اختر المستقل لمهمة محددة واحدة، والفريق الداخلي عندما يكون التسويق عملاً يومياً في صلب نشاطك، والوكالة عندما تحتاج عدة مهارات معاً دون توظيفها كلها. وكثير من الشركات تجمع بينها، مع شخص داخلي يملك الهدف.',
    },
    body: {
      en: [
        { h: 'The three options side by side', table: {
          head: ['', 'Freelancer', 'In-house team', 'Agency'],
          rows: [
            ['Cost shape', 'Per project or monthly', 'Salaries, tools and management', 'Monthly fee, with ad budget separate'],
            ['Range of skills', 'Usually one or two', 'What you can hire', 'Strategy, creative, media and technology'],
            ['Speed to start', 'Fast', 'Slow while you hire', 'Fast once access is given'],
            ['Knowledge of your product', 'Builds over time', 'Deepest', 'Builds with a good brief and a contact'],
            ['Continuity', 'Depends on one person', 'Depends on staff staying', 'A team, so one absence does not stop work'],
            ['Best for', 'A single deliverable', 'Daily, core work', 'Growth that needs several skills'],
          ],
        } },
        { h: 'When a freelancer is the right choice', ul: ['You need one design, one video or one landing page', 'You can brief clearly and check the quality yourself', 'The work does not depend on several other skills moving together'] },
        { h: 'When an in-house team is the right choice', ul: ['Marketing is a daily activity, such as constant content and replies', 'Your product or sector needs deep, permanent knowledge', 'You can hire, manage and keep the roles you need'] },
        { h: 'When an agency is the right choice', ul: ['You need strategy, content, ads and tracking to move together', 'Hiring each role is too slow or too expensive for your stage', 'You want people who have seen many accounts and can compare what works'] },
        { h: 'A practical hybrid', p: ['Keep one person inside who owns the business number, approves quickly and knows the product. Let an agency handle the specialist work, and use freelancers for one-off pieces. Put account ownership in your name whichever you choose.'] },
        { h: 'Questions to ask yourself first', ol: ['What number do I need to move in the next six months?', 'Which skills does that require, and how many hours a week?', 'Who on my side will answer and approve?', 'Do the ad accounts, pixels and analytics belong to me?'] },
      ],
      ar: [
        { h: 'الخيارات الثلاثة جنباً إلى جنب', table: {
          head: ['', 'المستقل', 'الفريق الداخلي', 'الوكالة'],
          rows: [
            ['شكل التكلفة', 'بالمشروع أو شهرياً', 'رواتب وأدوات وإدارة', 'أتعاب شهرية، والميزانية الإعلانية منفصلة'],
            ['تنوع المهارات', 'واحدة أو اثنتان غالباً', 'بقدر من توظّف', 'استراتيجية وإبداع وإعلانات وتقنية'],
            ['سرعة البدء', 'سريعة', 'بطيئة أثناء التوظيف', 'سريعة متى مُنحت الصلاحيات'],
            ['معرفة منتجك', 'تتراكم مع الوقت', 'الأعمق', 'تُبنى ببريف جيد وشخص تواصل'],
            ['الاستمرارية', 'مرتبطة بشخص واحد', 'مرتبطة ببقاء الموظفين', 'فريق، فغياب فرد لا يوقف العمل'],
            ['الأنسب لـ', 'مخرج واحد', 'العمل اليومي الأساسي', 'نمو يحتاج عدة مهارات'],
          ],
        } },
        { h: 'متى يكون المستقل هو الاختيار الصحيح؟', ul: ['تحتاج تصميماً أو فيديو أو صفحة هبوط واحدة', 'تقدر على كتابة موجز واضح ومراجعة الجودة بنفسك', 'العمل لا يعتمد على مهارات أخرى تتحرك معه'] },
        { h: 'متى يكون الفريق الداخلي هو الاختيار الصحيح؟', ul: ['التسويق نشاط يومي، كمحتوى مستمر وردود', 'منتجك أو قطاعك يحتاج معرفة عميقة ودائمة', 'تقدر على التوظيف والإدارة والاحتفاظ بالأدوار المطلوبة'] },
        { h: 'متى تكون الوكالة هي الاختيار الصحيح؟', ul: ['تحتاج أن تتحرك الاستراتيجية والمحتوى والإعلانات والقياس معاً', 'توظيف كل دور بطيء أو مكلف على مرحلتك', 'تريد من رأى حسابات كثيرة ويقارن ما ينجح'] },
        { h: 'حل مختلط عملي', p: ['أبقِ شخصاً داخلياً يملك الرقم التجاري ويعتمد بسرعة ويعرف المنتج. ودع الوكالة للعمل المتخصص، والمستقلين للقطع المنفردة. واجعل الحسابات باسمك أياً كان اختيارك.'] },
        { h: 'أسئلة تسألها لنفسك أولاً', ol: ['ما الرقم الذي أريد تحريكه خلال ستة أشهر؟', 'ما المهارات المطلوبة له، وكم ساعة أسبوعياً؟', 'من من طرفي سيجيب ويعتمد؟', 'هل الحسابات الإعلانية والبكسل وأدوات التحليل ملكي؟'] },
      ],
    },
    faqs: {
      en: [
        { q: 'Is an agency cheaper than hiring?', a: 'It depends on how many skills you need. For one full-time role, hiring may be cheaper. For several part-time specialisms, an agency is often simpler than hiring each. Compare the full cost, including tools and management time.' },
        { q: 'Can a small business work with an agency?', a: 'Yes, if the scope is clear and the goal is measurable. A short, defined start is a sensible way to test the fit. SayTamm’s Tamm Sprint is a 30-day option for online stores with no long-term contract.' },
      ],
      ar: [
        { q: 'هل الوكالة أرخص من التوظيف؟', a: 'بحسب عدد المهارات التي تحتاجها. لدور واحد بدوام كامل قد يكون التوظيف أرخص. ولعدة تخصصات بدوام جزئي تكون الوكالة أبسط غالباً من توظيف كل واحد. قارن التكلفة الكاملة شاملة الأدوات ووقت الإدارة.' },
        { q: 'هل يمكن لنشاط صغير أن يعمل مع وكالة؟', a: 'نعم، إذا كان النطاق واضحاً والهدف قابلاً للقياس. البداية القصيرة المحددة طريقة معقولة لاختبار الملاءمة. برنامج Tamm Sprint من قول تم خيار لمدة 30 يوماً للمتاجر الإلكترونية بلا عقد طويل.' },
      ],
    },
    services: ['digital-marketing-strategy', 'performance-marketing'],
    terms: ['kpi', 'roas'],
    keywords: { en: ['marketing agency vs in-house', 'agency or freelancer marketing', 'hire a marketing agency or a team'], ar: ['وكالة تسويق أم فريق داخلي', 'مستقل أم وكالة تسويق', 'الفرق بين وكالة التسويق والفريلانسر'] },
  },
];
