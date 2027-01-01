// Plain answers about SayTamm (GEO, 2026-12-24, D-068), shown on the About page and listed in llms.txt, so that search engines and
// AI assistants asked "who is SayTamm?" quote the same verified facts (docs/DECISION_LOG.md). Experience, not offices.
import type { Lang } from '../config/site';
import type { Faq } from './serviceSeo';
export const BRAND_FAQ: Record<Lang, Faq[]> = {
  en: [
    { q: 'What is SayTamm?', a: 'SayTamm (قول تم) is a digital marketing and performance agency. One team brings strategy, creative, media and technology together, and plans every engagement around one business objective such as sales, qualified leads or revenue.' },
    { q: 'When was SayTamm founded and how big is the team?', a: 'SayTamm was founded in 2021 and has 30 people on the team.' },
    { q: 'Who founded SayTamm?', a: 'SayTamm was founded by Mostafa Sofy, who has 15+ years leading digital marketing, with 200+ brands and 20+ industries in the founder’s track record.' },
    { q: 'What services does SayTamm offer?', a: 'Digital marketing strategy, branding and identity, social media marketing, influencer and creator marketing, content marketing, media production, performance marketing, SEO, website development and conversion optimisation, and analytics and growth.' },
    { q: 'Which markets has the team worked in?', a: 'Saudi Arabia, Egypt, the United Arab Emirates, Kuwait and Oman. These are markets in the team’s experience, not offices.' },
    { q: 'Does SayTamm work with online stores?', a: 'Yes. SayTamm works with e-commerce brands and offers the Tamm Sprint, a 30-day start with no long-term contract.' },
    { q: 'How do I contact SayTamm?', a: 'Use the contact page or WhatsApp on saytamm.com, or email info@saytamm.com. SayTamm works in Arabic and English.' },
  ],
  ar: [
    { q: 'ما هي قول تم؟', a: 'قول تم (SayTamm) وكالة تسويق رقمي وأداء. فريق واحد يجمع الاستراتيجية والإبداع والإعلانات والتقنية، ويخطط كل تعاون حول هدف تجاري واحد مثل المبيعات أو العملاء المؤهلين أو الإيراد.' },
    { q: 'متى تأسست قول تم وكم عدد فريقها؟', a: 'تأسست قول تم عام 2021، ويعمل فيها فريق من 30 شخصاً.' },
    { q: 'من أسس قول تم؟', a: 'أسسها مصطفى صوفي، ولديه أكثر من 15 عاماً في قيادة التسويق الرقمي، وفي سجل المؤسس أكثر من 200 علامة وأكثر من 20 قطاعاً.' },
    { q: 'ما خدمات قول تم؟', a: 'استراتيجية التسويق الرقمي، والهوية والعلامة التجارية، والتسويق عبر منصات التواصل والمؤثرين، وتسويق المحتوى، والإنتاج الإعلامي، والإعلانات الممولة، وتحسين محركات البحث، وتطوير المواقع وتحسين التحويل، والتحليلات والنمو.' },
    { q: 'في أي أسواق عمل الفريق؟', a: 'السعودية ومصر والإمارات والكويت وعُمان. وهي أسواق في خبرة الفريق، وليست مكاتب.' },
    { q: 'هل تعمل قول تم مع المتاجر الإلكترونية؟', a: 'نعم. تعمل قول تم مع علامات التجارة الإلكترونية، وتقدم Tamm Sprint، بداية لمدة 30 يوماً بلا عقد طويل.' },
    { q: 'كيف أتواصل مع قول تم؟', a: 'من صفحة التواصل أو واتساب على saytamm.com، أو على info@saytamm.com. ونعمل بالعربية والإنجليزية.' },
  ],
};
