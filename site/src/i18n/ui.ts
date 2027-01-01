// All interface copy, EN + AR. Arabic is written for its own composition, reviewed
// for Modern Standard Arabic and Saudi business usage on 2026-11-07.
import type { Lang } from '../config/site';

export const UI = {
  en: {
    meta: {
      homeTitle: 'SayTamm | Digital Marketing & Performance Agency, KSA & Egypt',
      homeDesc: 'SayTamm (قول تم) is a digital marketing & performance agency for brands in Saudi Arabia, Egypt and the Gulf: strategy, content, ads and SEO, measured by sales.',
      servicesTitle: 'Digital Marketing Services: Strategy, Ads, SEO & Web | SayTamm',
      servicesDesc: 'Ten digital marketing services in four disciplines — strategy, creative, media and digital — each planned around one business objective.',
      workTitle: 'Work — Case Studies and Results | SayTamm',
      workDesc: 'SayTamm work by industry, and case studies from e-commerce campaigns in Saudi Arabia and Egypt, with how each result was measured.',
      contactTitle: 'Start a Project | SayTamm',
      contactDesc: 'Tell us your objective, market and timeline. We reply with how we would approach it.',
      aboutTitle: 'About SayTamm | Digital Marketing & Performance Agency',
      aboutDesc: 'Who SayTamm is, how we think and how we work: one team connecting strategy, creative, media and technology to each brand’s business objective.',
      caseSuffix: 'Case study | SayTamm',
    },
    nav: { about: 'About', work: 'Work', motion: 'Videos', services: 'Services', contact: 'Contact', cta: 'Start a project', switch: 'العربية', switchLabel: 'Switch to Arabic', menu: 'Menu', close: 'Close', home: 'SayTamm — home' },
    preview: 'Preview build · not yet live',
    hero: {
      eyebrow: 'Digital marketing & performance agency',
      l1: 'Say it.', l2: 'Tamm it.',
      sub: 'SayTamm brings strategy, creative, media and technology together under one connected approach to growth, with every channel answering to the sales, leads or revenue you set at the start.',
      cta: 'Start a project', cta2: 'Explore our work',
      scroll: 'Selected work below',
    },
    services: { eyebrow: 'Services', title: ['Ten services.', 'One objective.'], intro: 'Every engagement is planned around one business objective. Hire us for a single service, or for the connected plan.', includes: 'Includes', pending: 'Scope to be confirmed', cta: 'Discuss this service', index: 'Disciplines', count: (n: number) => (n === 1 ? '1 service' : `${n} services`) },
    workPage: { eyebrow: 'Work', title: ['Work that', 'moved the number.'], intro: 'Client work across seven industries, and case studies from e-commerce campaigns in Saudi Arabia and Egypt. Each case shows what was measured and where the figure comes from.' },
    contact: {
      eyebrow: 'Start a project', title: ['Tell us about', 'the project.'],
      intro: 'Share your objective, your market and your timeline. We’ll reply with how we would approach it and what we would need from you to start.',
      direct: 'Prefer email?', fields: {
        name: 'Your name', either: 'Email or phone: either one is enough.', more: 'Add more details (optional)', budgetIn: 'Monthly media budget, {c} (optional)', email: 'Email', company: 'Company (optional)', role: 'Your role (optional)', phone: 'Phone', website: 'Website (optional)',
        industry: 'Industry (optional)', market: 'Main market (optional)', timeline: 'When do you want to start? (optional)', choose: 'Choose…',
        services: 'What do you need? (optional)', budget: 'Monthly media budget and currency (optional)', message: 'What are you trying to achieve?', consent: 'I agree that SayTamm may use these details to respond to my enquiry, as described in the',
        privacy: 'privacy notice',
      },
      unsure: 'Not sure yet',
      markets: ['Saudi Arabia', 'UAE', 'Other GCC market', 'Egypt', 'Other MENA market', 'Outside MENA', 'More than one market'],
      timelines: ['As soon as possible', 'Within a month', 'In 1–3 months', 'Later this year', 'Just exploring'],
      
      submit: 'Send enquiry', sending: 'Sending…', copy: 'Copy message', copied: 'Copied',
      errors: { either: 'Add your email or your phone number.', required: 'This field is required.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number, including the country code.', website: 'Enter a full web address, for example https://example.com.', services: 'Choose at least one option.', consent: 'Please confirm to continue.', summary: 'Please fix the highlighted fields.' },
      done: 'Your email app should now be open with your enquiry addressed to info@saytamm.com. Press send there to reach us. If it didn’t open, copy the message and email it to us directly.',
      notice: 'Your enquiry goes straight to our team at info@saytamm.com, and we get back to you.',
      sent: 'Thank you. Your enquiry has reached us, and we will get back to you. Want to talk sooner? Message us on WhatsApp.',
      wa: 'Message us on WhatsApp', waText: 'Hi SayTamm, I just sent an enquiry through your website for',
      failed: 'The form couldn’t send just now, so we opened your email app instead.',
    },
    footer: { line: 'Say it. Tamm it.', desc: 'Digital marketing & performance agency', contact: 'Contact', email: 'Email', nav: 'Explore', lang: 'Language', rights: 'All rights reserved.', privacy: 'Privacy notice' },
    notFound: { title: 'This page didn’t make it.', body: 'The link may be old. Let’s get you somewhere useful.', home: 'Back to home' },
  },
  ar: {
    meta: {
      homeTitle: 'قول تم | وكالة تسويق رقمي وأداء للعلامات في السعودية ومصر',
      homeDesc: 'قول تم وكالة تسويق رقمي وأداء للعلامات في السعودية ومصر والخليج: استراتيجية، ومحتوى عربي، وإعلانات ممولة، وتحسين محركات البحث، ومواقع، تُقاس بالمبيعات والعملاء.',
      servicesTitle: 'خدمات التسويق الرقمي: استراتيجية وإعلانات وSEO ومواقع | قول تم',
      servicesDesc: 'عشر خدمات في أربعة تخصصات: الاستراتيجية والاستشارات، والإبداع والمحتوى، والإعلانات والأداء، والتقنية والقنوات الرقمية.',
      workTitle: 'أعمالنا — دراسات الحالة والنتائج | قول تم',
      workDesc: 'أعمال قول تم حسب القطاع، ودراسات حالة لحملات تجارة إلكترونية في السعودية ومصر، مع طريقة قياس كل نتيجة.',
      contactTitle: 'ابدأ مشروعك | قول تم',
      contactDesc: 'أخبرنا بهدفك وسوقك وجدولك الزمني، ونرد عليك بالطريقة التي نقترحها للعمل.',
      aboutTitle: 'من نحن | قول تم — وكالة تسويق رقمي وأداء',
      aboutDesc: 'من نحن وكيف نفكر وكيف نعمل: فريق واحد يربط الاستراتيجية والإبداع والإعلانات والتقنية بأهداف أعمال كل علامة.',
      caseSuffix: 'دراسة حالة | قول تم',
    },
    nav: { about: 'من نحن', work: 'أعمالنا', motion: 'فيديوهات', services: 'خدماتنا', contact: 'تواصل معنا', cta: 'ابدأ مشروعك', switch: 'English', switchLabel: 'التبديل إلى الإنجليزية', menu: 'القائمة', close: 'إغلاق', home: 'قول تم — الرئيسية' },
    preview: 'نسخة معاينة · لم يُطلق الموقع بعد',
    hero: {
      eyebrow: 'وكالة تسويق رقمي وأداء',
      l1: 'قول.', l2: 'تم.',
      sub: 'في قول تم، نجمع الاستراتيجية والإبداع والإعلانات والتقنية في منظومة واحدة. نفهم أهداف الأعمال، ونبني خطط التسويق، ونحوّلها إلى تنفيذ واضح ونتائج قابلة للقياس.',
      cta: 'ابدأ مشروعك', cta2: 'استكشف أعمالنا',
      scroll: 'تعرّف إلى أعمال مختارة',
    },
    services: { eyebrow: 'خدماتنا', title: ['عشر خدمات.', 'هدف واحد.'], intro: 'نخطط كل تعاون حول هدف تجاري واحد. اطلب خدمة واحدة، أو الخطة المتكاملة.', includes: 'تشمل', pending: 'النطاق بانتظار التأكيد', cta: 'ناقش هذه الخدمة', index: 'التخصصات', count: (n: number) => (n === 1 ? 'خدمة واحدة' : n === 2 ? 'خدمتان' : `${n} خدمات`) },
    workPage: { eyebrow: 'أعمالنا', title: ['أعمال', 'صنعت فرقاً.'], intro: 'أعمال لعملائنا في سبعة قطاعات، ودراسات حالة لحملات تجارة إلكترونية في السعودية ومصر. تذكر كل دراسة ما قيس ومن أين جاء الرقم.' },
    contact: {
      eyebrow: 'ابدأ مشروعك', title: ['حدّثنا', 'عن مشروعك.'],
      intro: 'شاركنا هدفك وسوقك وجدولك الزمني، وسنرد عليك بالطريقة التي نقترحها للعمل، وبما نحتاجه منك لنبدأ.',
      direct: 'تفضّل البريد؟', fields: {
        name: 'الاسم', either: 'البريد أو الجوال: يكفي واحد منهما.', more: 'أضف تفاصيل أكثر (اختياري)', budgetIn: 'الميزانية الإعلانية الشهرية {c} (اختياري)', email: 'البريد الإلكتروني', company: 'الشركة (اختياري)', role: 'المنصب (اختياري)', phone: 'الجوال', website: 'الموقع الإلكتروني (اختياري)',
        industry: 'القطاع (اختياري)', market: 'السوق الرئيسي (اختياري)', timeline: 'متى تريد أن تبدأ؟ (اختياري)', choose: 'اختر…',
        services: 'ماذا تحتاج؟ (اختياري)', budget: 'الميزانية الإعلانية الشهرية والعملة (اختياري)', message: 'ما الهدف الذي تريد تحقيقه؟', consent: 'أوافق على استخدام قول تم لهذه البيانات للرد على طلبي، كما هو موضّح في',
        privacy: 'إشعار الخصوصية',
      },
      unsure: 'لست متأكداً بعد',
      markets: ['السعودية', 'الإمارات', 'سوق خليجي آخر', 'مصر', 'سوق آخر في الشرق الأوسط وشمال أفريقيا', 'خارج المنطقة', 'أكثر من سوق'],
      timelines: ['في أقرب وقت', 'خلال شهر', 'خلال شهر إلى ثلاثة أشهر', 'لاحقاً هذا العام', 'أستكشف الخيارات فقط'],
      
      submit: 'أرسل طلبك', sending: 'جارٍ الإرسال…', copy: 'نسخ الرسالة', copied: 'تم النسخ',
      errors: { either: 'اكتب بريدك الإلكتروني أو رقم جوالك.', required: 'هذا الحقل مطلوب.', email: 'أدخل بريداً إلكترونياً صحيحاً.', phone: 'أدخل رقم هاتف صحيحاً مع رمز الدولة.', website: 'أدخل عنواناً كاملاً، مثل https://example.com.', services: 'اختر خياراً واحداً على الأقل.', consent: 'يرجى التأكيد للمتابعة.', summary: 'يرجى تصحيح الحقول المحددة.' },
      done: 'يُفترض أن تطبيق البريد فُتح الآن ورسالتك موجّهة إلى info@saytamm.com. اضغط «إرسال» هناك لتصلنا. وإن لم يُفتح، انسخ الرسالة وأرسلها إلينا مباشرة.',
      notice: 'يصل طلبك مباشرة إلى فريقنا على info@saytamm.com، ونعاود التواصل معك.',
      sent: 'شكراً، وصلنا طلبك وسنعاود التواصل معك. تريد أن نتحدث أسرع؟ راسلنا على واتساب.',
      wa: 'راسلنا على واتساب', waText: 'مرحباً قول تم، أرسلت للتو طلباً عبر موقعكم باسم',
      failed: 'تعذّر الإرسال من هنا، ففتحنا لك تطبيق البريد بدلاً من ذلك.',
    },
    footer: { line: 'قول. تم.', desc: 'وكالة تسويق رقمي وأداء', contact: 'تواصل', email: 'البريد', nav: 'استكشف', lang: 'اللغة', rights: 'جميع الحقوق محفوظة.', privacy: 'إشعار الخصوصية' },
    notFound: { title: 'هذه الصفحة لم تكتمل.', body: 'ربما الرابط قديم. لنأخذك إلى مكان مفيد.', home: 'العودة للرئيسية' },
  },
} as const;

export type Dict = (typeof UI)['en'];
export const t = (lang: Lang) => UI[lang] as unknown as Dict;
