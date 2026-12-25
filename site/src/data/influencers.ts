// Influencer & creator marketing: 21 campaigns from the owner's influencer portfolio (Drive « Influencer Portfolio.pptx»,
// rebuilt as SayTamm's: docs/influencers/README.md). The owner holds the rights to this work and asked (2026-11-29) for it to be
// published as SayTamm's service, with its case studies, figures and creator videos.
// Figures are copied from the source deck. Follower counts appear only where the source figure is a valid number (7 of 21);
// the others are withheld until the owner confirms them. Totals below are sums of these figures, nothing else.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;

export interface InfluencerCase {
  slug: string; name: T; logo: string; clip?: string;
  goal: T; duration: T; creators: number; plus?: boolean; followers?: number; market?: T; message?: T; story: T; featured?: boolean;
}

export const INFLUENCER_CASES: InfluencerCase[] = [
  { slug: 'tim-hortons', name: { en: 'Tim Hortons', ar: 'تيم هورتنز' }, logo: 'tim-hortons', clip: 'tim-hortons', featured: true,
    goal: { en: 'Relaunch in Kuwait', ar: 'إعادة الإطلاق في الكويت' }, duration: { en: '2 days', ar: 'يومان' }, creators: 1000, followers: 29545229, market: { en: 'Kuwait', ar: 'الكويت' },
    message: { en: 'The first 50 customers get a free coffee every day for a year.', ar: 'أول 50 عميلاً يحصلون على قهوة مجانية كل يوم لمدة عام.' },
    story: { en: 'From creator selection and briefing to content follow-up and reporting. Creators posted in their own style, for followings that trust them.', ar: 'من اختيار صنّاع المحتوى وإعداد الموجز إلى متابعة المحتوى والتقارير. نشر كل صانع محتوى بأسلوبه، لجمهور يثق به.' } },
  { slug: 'dabdoob', name: { en: 'Dabdoob', ar: 'دبدوب' }, logo: 'dabdoob', clip: 'dabdoob', featured: true,
    goal: { en: 'Awareness and buzz', ar: 'الانتشار وصناعة الحديث' }, duration: { en: '4 days', ar: '4 أيام' }, creators: 750, market: { en: 'Saudi Arabia', ar: 'السعودية' },
    message: { en: 'Dabdoob is now in KSA.', ar: 'دبدوب صار في السعودية.' },
    story: { en: 'The first branch in the Kingdom: 750 creators mentioned the brand within four days, so a new name in children’s toys reached homes across KSA.', ar: 'أول فرع في المملكة: ذكر 750 صانع محتوى العلامة خلال أربعة أيام، فوصل اسم جديد في ألعاب الأطفال إلى البيوت في أنحاء السعودية.' } },
  { slug: 'burger-boutique', name: { en: 'Burger Boutique', ar: 'برجر بوتيك' }, logo: 'burger-boutique', clip: 'burger-boutique', featured: true, plus: true,
    goal: { en: 'Keeping the momentum', ar: 'الحفاظ على الزخم' }, duration: { en: '2 weeks', ar: 'أسبوعان' }, creators: 3000,
    story: { en: 'Creator invitations, restaurant visits, content coordination and reporting for a food-led creator campaign.', ar: 'دعوات صنّاع المحتوى وزيارات المطعم وتنسيق المحتوى والتقارير، في حملة محورها الطعام.' } },
  { slug: 'mcdonalds', name: { en: 'McDonald’s', ar: 'ماكدونالدز' }, logo: 'mcdonalds', clip: 'mcdonalds', featured: true,
    goal: { en: 'Buzz', ar: 'صناعة الحديث' }, duration: { en: '1 month', ar: 'شهر' }, creators: 450, followers: 60787998,
    message: { en: 'It’s not about the location. It’s about the brand.', ar: 'المسألة ليست في المكان، بل في العلامة.' },
    story: { en: 'A drive-thru activation: creators visited the location and filmed while ordering, with on-site coordination and reporting.', ar: 'تفعيل في نافذة الطلب من السيارة: زار صنّاع المحتوى الموقع وصوّروا أثناء الطلب، مع تنسيق في الموقع وتقارير.' } },
  { slug: 'bath-body-works', name: { en: 'Bath & Body Works', ar: 'باث آند بودي وركس' }, logo: 'bath-body-works', clip: 'bath-body-works', featured: true,
    goal: { en: 'New line launch', ar: 'إطلاق خط جديد' }, duration: { en: '1 month', ar: 'شهر' }, creators: 1000, followers: 77888819,
    story: { en: 'A month of creator outreach: 400 personalities focused on engaging content, and more than 600 influencers promoted the new “Red Velvet Oud” line.', ar: 'شهر من التواصل مع صنّاع المحتوى: 400 شخصية ركّزت على محتوى جذاب، وأكثر من 600 مؤثر روّجوا لخط «Red Velvet Oud» الجديد.' } },
  { slug: 'talabat', name: { en: 'Talabat', ar: 'طلبات' }, logo: 'talabat', clip: 'talabat', featured: true, plus: true,
    goal: { en: 'Always-on awareness', ar: 'حضور مستمر' }, duration: { en: '1 year, ongoing', ar: 'عام ومستمرة' }, creators: 1000,
    story: { en: 'Sourcing, briefing, coordination and reporting across Talabat’s activations: Talabat Pro with Costa, Talabat Padel and restaurant promotions.', ar: 'اختيار صنّاع المحتوى وإعداد الموجز والتنسيق والتقارير عبر تفعيلات طلبات: Talabat Pro مع كوستا، وطلبات بادل، وعروض المطاعم.' } },
  { slug: 'dominos', name: { en: 'Domino’s Pizza', ar: 'دومينوز بيتزا' }, logo: 'dominos', clip: 'dominos',
    goal: { en: 'Buzz', ar: 'صناعة الحديث' }, duration: { en: '12 days', ar: '12 يوماً' }, creators: 1900,
    story: { en: 'Micro-creators’ own voices connected a global brand with local communities, more naturally than traditional advertising.', ar: 'أصوات صنّاع المحتوى الصغار ربطت علامة عالمية بمجتمعاتها المحلية، بطريقة أقرب من الإعلان التقليدي.' } },
  { slug: 'solia', name: { en: 'Solia', ar: 'سوليا' }, logo: 'solia',
    goal: { en: 'Riyadh launch', ar: 'الافتتاح في الرياض' }, duration: { en: '6 months', ar: '6 أشهر' }, creators: 1500, followers: 80444315, market: { en: 'Saudi Arabia', ar: 'السعودية' },
    message: { en: 'All the way from Kuwait to Riyadh.', ar: 'من الكويت إلى الرياض.' },
    story: { en: 'Food and lifestyle creators invited their audiences to the new branch, and their posts led other Instagram users to share their own visits.', ar: 'دعا صنّاع محتوى الطعام وأسلوب الحياة جمهورهم إلى الفرع الجديد، فشارك مستخدمون آخرون زياراتهم على إنستغرام.' } },
  { slug: 'brands-for-less', name: { en: 'Brands For Less', ar: 'براندز فور لس' }, logo: 'brands-for-less', plus: true,
    goal: { en: 'New branches and lasting buzz', ar: 'فروع جديدة وحديث مستمر' }, duration: { en: 'Ongoing', ar: 'مستمرة' }, creators: 2000, market: { en: 'GCC', ar: 'الخليج' },
    story: { en: 'Creator-led activity that raised visibility, supported clothing sales and amplified new branch openings across GCC markets.', ar: 'نشاط يقوده صنّاع المحتوى رفع الظهور، ودعم مبيعات الملابس، وضاعف أثر افتتاح الفروع في أسواق الخليج.' } },
  { slug: 'pottery-barn', name: { en: 'Pottery Barn', ar: 'بوتري بارن' }, logo: 'pottery-barn', clip: 'pottery-barn',
    goal: { en: 'New branch opening', ar: 'افتتاح فرع جديد' }, duration: { en: '1 day, 3-hour activation', ar: 'يوم واحد، تفعيل 3 ساعات' }, creators: 500, followers: 10666899, market: { en: 'Saudi Arabia', ar: 'السعودية' },
    story: { en: 'Interior design creators led the opening, joined by fashion and beauty voices; the brand kept their content for its own marketing.', ar: 'قاد صنّاع محتوى التصميم الداخلي الافتتاح، ومعهم أصوات من الأزياء والجمال، واحتفظت العلامة بمحتواهم لتسويقها.' } },
  { slug: 'rb', name: { en: 'R&B', ar: 'R&B' }, logo: 'rb',
    goal: { en: 'New branch opening', ar: 'افتتاح فرع جديد' }, duration: { en: '1 day, 2-hour activation', ar: 'يوم واحد، تفعيل ساعتين' }, creators: 500, followers: 60991717,
    story: { en: 'Creators shared their visits to the new store, producing a large volume of user-generated content that kept circulating organically.', ar: 'شارك صنّاع المحتوى زياراتهم للمتجر الجديد، فنتج كمّ كبير من محتوى المستخدمين استمر في الانتشار تلقائياً.' } },
  { slug: 'half-million', name: { en: '½M', ar: '\u2066½M\u2069' }, logo: 'half-million',
    goal: { en: 'New branch opening', ar: 'افتتاح فرع جديد' }, duration: { en: '3 days', ar: '3 أيام' }, creators: 500, followers: 10881780, market: { en: 'Saudi Arabia', ar: 'السعودية' },
    story: { en: 'Creators whose reach and engagement matched the brand’s audience carried the launch and widened its exposure.', ar: 'صنّاع محتوى يتطابق وصولهم وتفاعلهم مع جمهور العلامة حملوا خبر الافتتاح ووسّعوا انتشاره.' } },
  { slug: 'mycolors', name: { en: 'Mycolors', ar: 'ماي كولرز' }, logo: 'mycolors',
    goal: { en: 'Rebrand: Jothen to Mycolors', ar: 'تغيير الاسم: من جوذن إلى ماي كولرز' }, duration: { en: '5 days', ar: '5 أيام' }, creators: 500,
    story: { en: '500 creators told their audiences that Jothen is now Mycolors, to fix the new name in people’s minds.', ar: 'أخبر 500 صانع محتوى جمهورهم أن جوذن أصبحت ماي كولرز، ليثبت الاسم الجديد في الأذهان.' } },
  { slug: 'health-house', name: { en: 'Health House', ar: 'هيلث هاوس' }, logo: 'health-house', clip: 'health-house',
    goal: { en: 'New branch opening', ar: 'افتتاح فرع جديد' }, duration: { en: '1 day, 2-hour activation', ar: 'يوم واحد، تفعيل ساعتين' }, creators: 300,
    story: { en: 'Health, healthy-food and fitness creators, chosen to match the brand’s image, supported the opening.', ar: 'صنّاع محتوى في الصحة والطعام الصحي واللياقة، اختيروا ليناسبوا صورة العلامة، دعموا الافتتاح.' } },
  { slug: 'west-elm', name: { en: 'West Elm', ar: 'ويست إلم' }, logo: 'west-elm',
    goal: { en: 'New branch opening', ar: 'افتتاح فرع جديد' }, duration: { en: '1 day, 3-hour activation', ar: 'يوم واحد، تفعيل 3 ساعات' }, creators: 300, market: { en: 'Saudi Arabia', ar: 'السعودية' },
    story: { en: 'Creators brought attention to the brand’s Instagram account and showed products from the new store.', ar: 'وجّه صنّاع المحتوى الانتباه إلى حساب العلامة على إنستغرام، وعرضوا منتجات من المتجر الجديد.' } },
  { slug: 'mishmash', name: { en: 'Mishmash', ar: 'ميش ماش' }, logo: 'mishmash',
    goal: { en: 'Event', ar: 'فعالية' }, duration: { en: '1 day, 3-hour activation', ar: 'يوم واحد، تفعيل 3 ساعات' }, creators: 300,
    story: { en: 'An event activation with creators across categories, from families to foodies.', ar: 'تفعيل لفعالية مع صنّاع محتوى من فئات متنوعة، من العائلات إلى محبي الطعام.' } },
  { slug: 'izil', name: { en: 'Izil', ar: 'إزيل' }, logo: 'izil',
    goal: { en: 'Awareness', ar: 'الانتشار' }, duration: { en: '1 month', ar: 'شهر' }, creators: 300, market: { en: 'UAE', ar: 'الإمارات' },
    story: { en: 'End to end: a Dubai creator network aligned with the brand, with product seeding, quality control and content followed through to delivery.', ar: 'من البداية إلى النهاية: شبكة صنّاع محتوى في دبي تناسب العلامة، مع إرسال المنتجات وضبط الجودة ومتابعة المحتوى حتى التسليم.' } },
  { slug: 'debenhams', name: { en: 'Debenhams', ar: 'دبنهامز' }, logo: 'debenhams',
    goal: { en: 'Awareness', ar: 'الانتشار' }, duration: { en: '5 days', ar: '5 أيام' }, creators: 100,
    story: { en: 'Makeup artists and beauty micro-creators showed a new beauty collection in a relatable way; top performers then featured the full range.', ar: 'عرض فنانو المكياج وصنّاع محتوى الجمال مجموعة تجميل جديدة بأسلوب قريب، ثم قدّم الأفضل أداءً المجموعة كاملة.' } },
  { slug: 'nessa', name: { en: 'Nessa Beauty', ar: 'نيسا بيوتي' }, logo: 'nessa', clip: 'nessa',
    goal: { en: 'Awareness', ar: 'الانتشار' }, duration: { en: '1 week', ar: 'أسبوع' }, creators: 100,
    story: { en: 'A gifting campaign for awareness and goodwill; many of the creators now love the brand and have become long-term customers.', ar: 'حملة هدايا للانتشار وبناء الانطباع، وكثير من صنّاع المحتوى أحبوا العلامة وأصبحوا عملاء دائمين.' } },
  { slug: 'mazaya', name: { en: 'Mazaya', ar: 'مزايا' }, logo: 'mazaya',
    goal: { en: 'Awareness', ar: 'الانتشار' }, duration: { en: '5 days', ar: '5 أيام' }, creators: 50,
    story: { en: 'Creators’ reach and credibility carried the features and benefits of the products to their audiences.', ar: 'حمل وصول صنّاع المحتوى ومصداقيتهم مزايا المنتجات وفوائدها إلى جمهورهم.' } },
  { slug: 'nomad', name: { en: 'Nomad', ar: 'نوماد' }, logo: 'nomad',
    goal: { en: 'New location', ar: 'موقع جديد' }, duration: { en: '3 days', ar: '3 أيام' }, creators: 200,
    story: { en: 'More than 200 micro-creators visited over three days, filmed, tried the food and invited their followers to come.', ar: 'زار أكثر من 200 صانع محتوى الموقع خلال ثلاثة أيام، صوّروا وجرّبوا الطعام ودعوا متابعيهم للزيارة.' } },
];

// sums of the figures above (no other source)
export const INF_TOTALS = {
  campaigns: INFLUENCER_CASES.length,
  creators: INFLUENCER_CASES.reduce((a, c) => a + c.creators, 0),
  followers: INFLUENCER_CASES.reduce((a, c) => a + (c.followers ?? 0), 0),
  followerCampaigns: INFLUENCER_CASES.filter((c) => c.followers).length,
};
export const infMedia = (f: string) => `/media/influencers/${f}`;
