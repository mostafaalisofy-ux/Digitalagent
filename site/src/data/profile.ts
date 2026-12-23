// Company profile downloads (D-048): two editions per language. Desktop is the 16:9 v8 (build_profile_v8.py /
// build_profile_v8_ar.py); phone is the 4:5 mobile edition with tappable links (build_profile_v8_mobile.py). Since D-065 these are the
// PDFs exported from the PowerPoint master (handover/profile/final, docs/profile/build_profile_master.sh).
// Links carry both editions in data attributes; the script in Footer.astro gives phones the phone edition (no-JS: desktop).
import type { Lang } from '../config/site';
interface Edition { href: string; file: string; meta: string }
export const PROFILE: Record<Lang, { desktop: Edition; mobile: Edition; toMobile: string; toDesktop: string }> = {
  en: {
    desktop: { href: '/media/SayTamm-Company-Profile.pdf', file: 'SayTamm-Company-Profile.pdf', meta: 'PDF · 32 pages · 5.4 MB' },
    mobile: { href: '/media/SayTamm-Company-Profile-Mobile.pdf', file: 'SayTamm-Company-Profile-Mobile.pdf', meta: 'PDF for phones · 32 pages · 2.8 MB' },
    toMobile: 'Reading on a phone? Get the phone edition', toDesktop: 'On a computer? Get the widescreen edition',
  },
  ar: {
    desktop: { href: '/media/SayTamm-Company-Profile-AR.pdf', file: 'SayTamm-Company-Profile-AR.pdf', meta: '32 صفحة · 5.4 ميجابايت · ملف PDF بالعربية' },
    mobile: { href: '/media/SayTamm-Company-Profile-AR-Mobile.pdf', file: 'SayTamm-Company-Profile-AR-Mobile.pdf', meta: 'نسخة الجوال · 32 صفحة · 2.9 ميجابايت · PDF بالعربية' },
    toMobile: 'تقرأ من الجوال؟ حمّل نسخة الجوال', toDesktop: 'على الكمبيوتر؟ حمّل نسخة الشاشة العريضة',
  },
};
/** attributes for a profile link: desktop by default, both editions in data-* for the switch script */
export const profileAttrs = (lang: Lang, alt = false) => {
  const p = PROFILE[lang];
  const e = alt ? p.mobile : p.desktop;   // the alternative link offers the other edition (no-JS: the phone one)
  return { href: e.href, download: e.file, 'data-profile': alt ? 'alt' : 'main', 'data-cta-id': alt ? 'profile_mobile' : 'profile_desktop',
    'data-d': p.desktop.href, 'data-df': p.desktop.file, 'data-m': p.mobile.href, 'data-mf': p.mobile.file };
};
