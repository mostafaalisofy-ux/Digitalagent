// «Work in motion» (owner 2026-11-29): client video work from the owner's Drive, chosen in review and approved for the site
// (all client and on-camera consents confirmed by the owner, 2026-11-29). Excluded on purpose: manufacturers' own videos,
// characters owned by others, AI-generated people, government-linked work. Files: public/media/work-motion/<client>/<slug>.mp4
// (540 px wide, up to 20 s, with sound) + .webp poster. Copy describes the work only; no results are claimed here.
import type { Lang } from '../config/site';
type T = Record<Lang, string>;
export type Ratio = '9/16' | '4/5' | '1/1' | '16/9';
export interface Clip { slug: string; title: T; ratio?: Ratio }
export interface Group { title: T; clips: Clip[] }
export interface Chapter { id: string; name: T; sector: T; logo?: string; intro: T; groups: Group[] }

const c = (slug: string, en: string, ar: string, ratio?: Ratio): Clip => ({ slug, title: { en, ar }, ratio });

export const CHAPTERS: Chapter[] = [
  { id: 'altopiano', name: { en: 'Altopiano', ar: 'ألتوبيانو' }, sector: { en: 'Restaurants · Italian dining', ar: 'المطاعم · مطبخ إيطالي' }, logo: '/clients/altopiano-2.webp',
    intro: { en: 'A full year of content for an Italian restaurant: signature food films, weekly reels, a Ramadan series and seasonal pieces, all shot in 4K and cut for the feed.', ar: 'عام كامل من المحتوى لمطعم إيطالي: أفلام طعام رئيسية، وريلز أسبوعية، وسلسلة رمضانية، ومحتوى موسمي، صُوّرت كلها بدقة 4K وقُطّعت للمنصات.' },
    groups: [
      { title: { en: 'Signature films', ar: 'أفلام رئيسية' }, clips: [c('evening-tables', 'Evening Tables', 'طاولات المساء'), c('from-the-grill', 'From the Grill', 'من الشواية'), c('pasta', 'Pasta', 'الباستا'), c('fine-dining', 'Fine Dining', 'تجربة راقية'), c('pizza-for-two', 'Pizza for Two', 'بيتزا لشخصين'), c('empty-plates', 'Empty Plates', 'أطباق فارغة')] },
      { title: { en: 'Weekly reels', ar: 'ريلز أسبوعية' }, clips: [c('fire', 'Fire', 'النار'), c('reel-8', 'Reel 08', 'ريل 08'), c('reel-4', 'Reel 04', 'ريل 04'), c('reel-10', 'Reel 10', 'ريل 10'), c('reel-6', 'Reel 06', 'ريل 06'), c('reel-1', 'Reel 01', 'ريل 01'), c('reel-5', 'Reel 05', 'ريل 05'), c('reel-7', 'Reel 07', 'ريل 07'), c('reel-9', 'Reel 09', 'ريل 09'), c('steak', 'Steak', 'الستيك'), c('coffee', 'Coffee', 'القهوة')] },
      { title: { en: 'Ramadan and seasons', ar: 'رمضان والمواسم' }, clips: [c('iftar', 'Iftar', 'الإفطار'), c('after-iftar', 'After Iftar', 'بعد الإفطار'), c('ramadan-day', 'Ramadan days', 'أيام رمضان'), c('night-vibe', 'Ramadan nights', 'ليالي رمضان'), c('kitchen', 'The kitchen', 'المطبخ'), c('guest-experience', 'The guest', 'تجربة الضيف'), c('sweet', 'Sweets', 'الحلويات'), c('winter', 'Winter', 'الشتاء'), c('roseto', 'Roseto', 'روزيتو')] },
    ] },
  { id: 'techhive', name: { en: 'TechHive', ar: 'تيك هايف' }, sector: { en: 'E-commerce · PC hardware', ar: 'التجارة الإلكترونية · أجهزة الكمبيوتر' }, logo: '/clients/techhive-en.webp',
    intro: { en: 'Motion ads in Arabic and English, two hooks for the same 15-second ad so the data could pick the winner, White Friday and National Day campaigns, and short explainers for gamers.', ar: 'إعلانات موشن بالعربية والإنجليزية، وهوكان مختلفان لنفس إعلان الخمس عشرة ثانية لتحسم البيانات الفائز، وحملات الجمعة البيضاء واليوم الوطني، وفيديوهات شرح قصيرة لمجتمع الألعاب.' },
    groups: [
      { title: { en: 'Ads', ar: 'إعلانات' }, clips: [c('mission-upgrade-ar', 'Mission: Upgrade (AR)', 'مهمة الترقية (عربي)'), c('mission-upgrade-en', 'Mission: Upgrade (EN)', 'مهمة الترقية (إنجليزي)'), c('just-browsing-ar', 'Just browsing (AR)', 'بس أتفرج (عربي)'), c('just-browsing-en', 'Just browsing (EN)', 'بس أتفرج (إنجليزي)'), c('hook-a', '15 s ad · hook A', 'إعلان 15ث · هوك A'), c('hook-b', '15 s ad · hook B', 'إعلان 15ث · هوك B')] },
      { title: { en: 'In the lab', ar: 'داخل المعمل' }, clips: [c('the-build', 'The build, by hand', 'التجميع باليد')] },
      { title: { en: 'Campaigns and explainers', ar: 'حملات وفيديوهات شرح' }, clips: [c('white-friday', 'White Friday', 'الجمعة البيضاء'), c('white-friday-memes', 'White Friday memes', 'ميمز الجمعة البيضاء'), c('national-day', 'National Day · land of gamers', 'اليوم الوطني · أرض القيمرز'), c('why-it-heats', 'Why does it heat up?', 'ليش الجهاز بيسخن؟'), c('cooling', 'Which cooling?', 'أي تبريد يناسبك؟'), c('specs', 'Lost in the specs?', 'ضيعت بين المواصفات؟'), c('fps', '60 vs 80 FPS', '60 مقابل 80 إطاراً', '16/9')] },
    ] },
  { id: 'jora', name: { en: 'Jora', ar: 'جورا' }, sector: { en: 'Restaurants', ar: 'المطاعم' }, logo: '/clients/jora.webp',
    intro: { en: 'Restaurant content shot on location: the oven, the table and the people who come back for it.', ar: 'محتوى مطعم صُوّر في المكان: الفرن، والطاولة، والناس الذين يعودون إليه.' },
    groups: [{ title: { en: 'Reels', ar: 'ريلز' }, clips: [c('jora-general', 'The restaurant', 'المطعم'), c('jora-9198', 'Italian pizza', 'بيتزا إيطالية'), c('jora-0657', 'Night pizza', 'بيتزا الليل'), c('jora-0605', 'The chef', 'الشيف'), c('jora-0662', 'At the table', 'على الطاولة'), c('jora-2543', 'Guests', 'الضيوف'), c('jora-0612', 'Evening', 'المساء')] }] },
  { id: 'niimee', name: { en: 'Niimee', ar: 'نيمي' }, sector: { en: 'E-commerce · Fashion', ar: 'التجارة الإلكترونية · الأزياء' }, logo: '/clients/niimee.svg',
    intro: { en: 'Motion posts and product animation for a fashion store: a week of looks, new arrivals, and «The Dot».', ar: 'منشورات متحركة وتحريك للمنتجات لمتجر أزياء: أسبوع من الإطلالات، ووصول جديد، و«النقطة».' },
    groups: [{ title: { en: 'Motion posts', ar: 'منشورات متحركة' }, clips: [c('the-dot', 'The Dot', 'النقطة', '4/5'), c('week', 'A week of looks', 'أسبوع من الإطلالات'), c('post-16', 'New season', 'موسم جديد'), c('post-10', 'Basics', 'الأساسيات'), c('post-3', 'The edit', 'التشكيلة'), c('a7', 'Shirts', 'القمصان', '4/5'), c('belt', 'Leather belt', 'حزام جلد'), c('bag', 'The bag', 'الحقيبة'), c('look', 'The look', 'الإطلالة')] }] },
  { id: 'chery', name: { en: 'Chery', ar: 'شيري' }, sector: { en: 'Automotive', ar: 'السيارات' }, logo: '/clients/chery.svg',
    intro: { en: 'Launch films for the Saudi market: the car in the places its buyers drive.', ar: 'أفلام إطلاق للسوق السعودي: السيارة في الأماكن التي يقود فيها مشتروها.' },
    groups: [{ title: { en: 'Launch films', ar: 'أفلام الإطلاق' }, clips: [c('chery-a2', 'The city', 'المدينة'), c('chery-a', 'Inside', 'من الداخل'), c('chery-2', 'Arrival', 'الوصول')] }] },
  { id: 'kheir-zaman', name: { en: 'Kheir Zaman', ar: 'خير زمان' }, sector: { en: 'Retail · Supermarkets', ar: 'التجزئة · السوبرماركت' }, logo: '/clients/kheir-zaman.webp',
    intro: { en: 'Weekly offer reels and store tours, filmed in the aisles.', ar: 'ريلز العروض الأسبوعية وجولات داخل الفروع، صُوّرت بين الأرفف.' },
    groups: [{ title: { en: 'Offer reels', ar: 'ريلز العروض' }, clips: [c('kz-11', 'The aisles', 'بين الأرفف'), c('kz-6', 'Special offers', 'عروض خاصة'), c('kz-2', 'Fresh produce', 'الخضار والفاكهة'), c('kz-3', 'Household', 'المنزل'), c('kz-9', 'Weekly picks', 'اختيارات الأسبوع'), c('kz-7', 'Snacks', 'السناكس'), c('kz-1', 'Opening', 'الافتتاح')] }] },
  { id: 'botella', name: { en: 'Botella', ar: 'بوتيلا' }, sector: { en: 'Retail · Gifts and events', ar: 'التجزئة · الهدايا والمناسبات' },
    intro: { en: 'A store tour cut from the footage the team filmed on the floor: balloons, flowers, set-ups and the gifts that leave with a bow on.', ar: 'جولة في المتجر مونتاجها من لقطات صوّرها الفريق داخل الفرع: بالونات، وورد، وتجهيزات، وهدايا تخرج بشريطة.' },
    groups: [{ title: { en: 'Store tour', ar: 'جولة في المتجر' }, clips: [c('store-tour', 'Inside Botella', 'داخل بوتيلا')] }] },
  { id: 'dilava', name: { en: 'Di Lava', ar: 'دي لافا' }, sector: { en: 'Cafés · Specialty coffee', ar: 'المقاهي · القهوة المختصة' },
    intro: { en: 'Short, warm social content for a specialty coffee house in Jeddah.', ar: 'محتوى قصير ودافئ لمقهى قهوة مختصة في جدة.' },
    groups: [{ title: { en: 'Social', ar: 'سوشيال' }, clips: [c('coffee-or-tea', 'Coffee or tea?', 'قهوة أم شاي؟'), c('cold-coffee', 'Cold coffee', 'القهوة الباردة'), c('breakfast', 'Light breakfast', 'فطور خفيف'), c('turkish-coffee', 'Turkish coffee', 'قهوة تركية'), c('croissant', 'Coffee and croissants', 'قهوة وكرواسون'), c('sandwich', 'The sandwich', 'الساندويتش'), c('branch', 'The branch', 'الفرع'), c('dilava', 'Di Lava', 'دي لافا')] }] },
  { id: 'nana', name: { en: 'Nana', ar: 'نعناع' }, sector: { en: 'Quick commerce', ar: 'التوصيل السريع' },
    intro: { en: 'Animated offer reels for a grocery delivery app.', ar: 'ريلز عروض متحركة لتطبيق توصيل البقالة.' },
    groups: [{ title: { en: 'Animated reels', ar: 'ريلز متحركة' }, clips: [c('nana-offers', 'Daily offers', 'عروض يومية'), c('nana-here', 'Nana is here', 'نعناع صار عندك'), c('nana-selfcare', 'Self-care', 'العناية الشخصية')] }] },
  { id: 'logos', name: { en: 'Logo motion', ar: 'تحريك الشعارات' }, sector: { en: 'Branding & identity', ar: 'الهوية والعلامة التجارية' },
    intro: { en: 'Identities brought to life: logo animations for brands, dealerships and launches, plus a National Day outro.', ar: 'هويات تتحرك: تحريك شعارات لعلامات ووكالات سيارات وإطلاقات، وخاتمة لليوم الوطني.' },
    groups: [{ title: { en: 'Logo animations', ar: 'تحريك الشعارات' }, clips: [c('face', 'Face Logo Artistry', 'Face Logo Artistry', '16/9'), c('arkan', 'Arkan', 'أركان', '1/1'), c('soaring-high', 'Soaring High', 'Soaring High', '1/1'), c('momentus', 'Momentus', 'Momentus', '16/9'), c('nxgn', 'NXGN', 'NXGN', '16/9'), c('lexus', 'Lexus Bridgewater', 'Lexus Bridgewater', '16/9'), c('mb-brooklyn', 'MB Brooklyn', 'MB Brooklyn', '16/9'), c('land-rover', 'Land Rover', 'Land Rover'), c('vam', 'VAM', 'VAM'), c('national-day', 'National Day outro', 'خاتمة اليوم الوطني', '16/9')] }] },
];
export const motionSrc = (ch: string, slug: string, ext: 'mp4' | 'webp') => `/media/work-motion/${ch}/${slug}.${ext}`;
