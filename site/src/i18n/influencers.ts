// Copy for the influencer & creator marketing service (page /[lang]/influencer-marketing/ and the home section).
import type { Lang } from '../config/site';

const COPY = {
  en: {
    title: 'Influencer & creator marketing — SayTamm',
    desc: '16,250 creators across 21 campaigns: openings, launches, relaunches and rebrands, run end to end by SayTamm.',
    eyebrow: 'Influencer & creator marketing',
    h1: ['Creators who', 'move people.'],
    intro: 'We run creator campaigns around one business moment: a new branch, a launch, a relaunch or a rebrand. We take them from the first shortlist to the final report, with a handful of voices or with thousands.',
    cta: 'Plan a creator campaign', seeAll: 'See every campaign',
    stats: {
      creators: 'creators activated', campaigns: 'campaigns', followers: 'combined creator followers',
      followersNote: (n: number) => `Across the ${n} campaigns with confirmed follower figures`,
      fast: 'creators in 2 days', fastNote: 'Tim Hortons, relaunch in Kuwait',
      big: 'creators in one campaign', bigNote: 'Burger Boutique',
    },
    reel: 'Straight from the feed', reelTitle: 'Real content from our creator campaigns.',
    method: 'How we run it', methodTitle: 'One message. Thousands of voices.',
    steps: [['Select', 'Creators whose reach, niche and audience fit the brand: from micro-creators to known names.'], ['Brief', 'One clear message, and the freedom to say it in their own voice.'], ['Coordinate', 'Invitations, visits, on-site activations and product seeding.'], ['Follow up', 'Every piece of content checked and followed through to delivery.'], ['Report', 'What went live, who it reached, and what to do next.']],
    featured: 'Case studies', featuredTitle: 'Campaigns that filled the feed.',
    k: { creators: 'Creators', duration: 'Duration', followers: 'Combined followers', goal: 'Goal', market: 'Market', message: 'Campaign message' },
    all: 'All campaigns', allTitle: (n: number) => `${n} brands. ${n} campaigns.`,
    end: 'Your launch, in thousands of voices.', endBody: 'Tell us the moment: an opening, a launch, a new line. We will tell you which creators, how many, and what to expect.',
    note: 'Figures as recorded for each campaign. Follower counts are the sum of the participating creators’ followers at the time and are shown only where the figure is confirmed.',
    home: { eyebrow: 'Influencer & creator marketing', title: ['16,250 creators.', 'One message each time.'], body: 'Openings, launches and relaunches for brands such as Tim Hortons, McDonald’s, Bath & Body Works and Talabat.', link: 'See the campaigns' },
    svc: 'See the campaigns',
  },
  ar: {
    title: 'التسويق عبر المؤثرين وصنّاع المحتوى — قول تم',
    desc: '16,250 صانع محتوى في 21 حملة: افتتاحات وإطلاقات وإعادة إطلاق وتغيير هوية، تديرها قول تم من البداية إلى النهاية.',
    eyebrow: 'التسويق عبر المؤثرين وصنّاع المحتوى',
    h1: ['صنّاع محتوى', 'يحرّكون الناس.'],
    intro: 'نبني حملات صنّاع المحتوى حول لحظة تجارية واحدة: فرع جديد، أو إطلاق، أو إعادة إطلاق، أو هوية جديدة. ونديرها من أول قائمة مرشحين حتى التقرير الأخير، بعدد قليل من الأصوات أو بالآلاف.',
    cta: 'خطّط حملة مؤثرين', seeAll: 'شاهد كل الحملات',
    stats: {
      creators: 'صانع محتوى شاركوا', campaigns: 'حملة', followers: 'مجموع متابعي صنّاع المحتوى',
      followersNote: (n: number) => `في ${n} حملات أُكّدت أرقام متابعيها`,
      fast: 'صانع محتوى في يومين', fastNote: 'تيم هورتنز، إعادة الإطلاق في الكويت',
      big: 'صانع محتوى في حملة واحدة', bigNote: 'برجر بوتيك',
    },
    reel: 'من المنصات مباشرة', reelTitle: 'محتوى حقيقي من حملات صنّاع المحتوى.',
    method: 'كيف نديرها', methodTitle: 'رسالة واحدة. آلاف الأصوات.',
    steps: [['الاختيار', 'صنّاع محتوى يتطابق وصولهم وتخصصهم وجمهورهم مع العلامة، من الحسابات الصغيرة إلى الأسماء المعروفة.'], ['الموجز', 'رسالة واحدة واضحة، وحرية أن يقولها كلٌّ بأسلوبه.'], ['التنسيق', 'الدعوات والزيارات والتفعيلات في الموقع وإرسال المنتجات.'], ['المتابعة', 'مراجعة كل محتوى ومتابعته حتى النشر.'], ['التقرير', 'ما نُشر، ومن وصل إليه، وما الخطوة التالية.']],
    featured: 'دراسات حالة', featuredTitle: 'حملات ملأت المنصات.',
    k: { creators: 'صنّاع المحتوى', duration: 'المدة', followers: 'مجموع المتابعين', goal: 'الهدف', market: 'السوق', message: 'رسالة الحملة' },
    all: 'كل الحملات', allTitle: (n: number) => `${n} علامة. ${n} حملة.`,
    end: 'إطلاقك، بآلاف الأصوات.', endBody: 'أخبرنا باللحظة: افتتاح، أو إطلاق، أو خط جديد. ونخبرك بصنّاع المحتوى المناسبين، وعددهم، وما تتوقعه.',
    note: 'الأرقام كما سُجّلت لكل حملة. عدد المتابعين هو مجموع متابعي صنّاع المحتوى المشاركين وقتها، ولا يُعرض إلا حين يكون الرقم مؤكداً.',
    home: { eyebrow: 'التسويق عبر المؤثرين وصنّاع المحتوى', title: ['16,250 صانع محتوى.', 'ورسالة واحدة في كل مرة.'], body: 'افتتاحات وإطلاقات وإعادة إطلاق لعلامات مثل تيم هورتنز وماكدونالدز وباث آند بودي وركس وطلبات.', link: 'شاهد الحملات' },
    svc: 'شاهد الحملات',
  },
};
export const inf = (lang: Lang) => COPY[lang];
