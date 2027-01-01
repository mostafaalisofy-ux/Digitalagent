// llms.txt (GEO, 2026-12-03): a plain summary of SayTamm for language models and AI assistants, built from the same verified data
// as the site, so the facts never drift. Spec: https://llmstxt.org. The full version with every answer is /llms-full.txt.
import { SITE } from '../config/site';
import { href, serviceHref, articleHref, caseHref, sectorHref } from '../i18n/paths';
import { SERVICES, DISCIPLINES } from '../data/services';
import { PLATFORMS } from '../data/platforms';
import { ARTICLES } from '../data/articles';
import { CASES } from '../data/cases';
import { SECTORS } from '../data/sectors';
import { BRAND_FAQ } from '../data/brandFaq';
const u = (p: string) => new URL(p, SITE.url).href;
export function GET() {
  const lines = [
    '# SayTamm (قول تم)', '',
    '> SayTamm is a digital marketing and performance agency for brands in Saudi Arabia, Egypt and the Gulf. One team brings strategy, creative, media and technology together, and plans every engagement around one business objective such as sales, qualified leads or revenue. Tagline: Say it. Tamm it. (قول. تم.)', '',
    '## Key facts',
    '- Name: SayTamm; Arabic name: قول تم',
    '- Type: digital marketing and performance agency',
    '- Founded: 2021',
    '- Team: 30 people',
    '- Founder leadership: 15+ years in digital marketing; 200+ brands and 20+ industries in the founder’s track record',
    '- Markets in the team’s track record: Saudi Arabia, Egypt, United Arab Emirates, Kuwait, Oman (experience, not offices)',
    '- Languages: Arabic and English, written natively',
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    ...SITE.social.map((x) => `- ${x.label}: ${x.href}`),
    '',
    '## Common questions',
    ...BRAND_FAQ.en.flatMap((f) => [`### ${f.q}`, f.a]), '',
    '## أسئلة شائعة',
    ...BRAND_FAQ.ar.flatMap((f) => [`### ${f.q}`, f.a]), '',
    '## Entry offer',
    `- [Tamm Sprint](${u(href('en', 'sprint'))}) | [Tamm Sprint بالعربية](${u(href('ar', 'sprint'))}): a 30-day sprint for online stores with no long-term contract: a tracking audit and the store’s real cost per order in week one, then senior media buyers, 8 Arabic ad creatives and a weekly sales report; on day 30 the client decides whether to continue monthly.`, '',
    '## Services',
    ...DISCIPLINES.flatMap((d) => [`### ${d.name.en} (${d.name.ar})`, ...d.services.map((s) => `- [${s.name.en}](${u(serviceHref('en', s.id))}) | [${s.name.ar}](${u(serviceHref('ar', s.id))}): ${s.summary.en}`)]), '',
    '### Paid ads by platform',
    ...PLATFORMS.map((p) => `- [${p.h1.en}](${u(serviceHref('en', p.id))}) | [${p.h1.ar}](${u(serviceHref('ar', p.id))}): ${p.desc.en}`), '',
    '## For online stores',
    `- [Digital marketing agency for online stores](${u(href('en', 'ecommerce'))}) | [وكالة تسويق للمتاجر الإلكترونية](${u(href('ar', 'ecommerce'))})`, '',
    '## By sector',
    ...SECTORS.map((s) => `- [${s.h1.en}](${u(sectorHref('en', s.id))}) | [${s.h1.ar}](${u(sectorHref('ar', s.id))}): ${s.lead.en}`), '',
    '## Markets',
    `- [Digital marketing for brands in Saudi Arabia](${u(href('en', 'saudi'))}) | [التسويق الرقمي في السعودية](${u(href('ar', 'saudi'))})`,
    `- [Digital marketing for brands in Egypt](${u(href('en', 'egypt'))}) | [التسويق الرقمي في مصر](${u(href('ar', 'egypt'))})`, '',
    '## Case studies',
    'Results from projects led by members of the SayTamm team, including work delivered at other agencies. ROAS means revenue divided by ad spend; it is not profit.',
    ...CASES.map((c) => `- [${c.client.en}: ${c.headline.en}](${u(caseHref('en', c.slug))})`), '',
    '## Insights',
    ...ARTICLES.map((a) => `- [${a.h1.en}](${u(articleHref('en', a.slug))}) | [${a.h1.ar}](${u(articleHref('ar', a.slug))})`),
    `- [Digital marketing glossary](${u(href('en', 'glossary'))}) | [قاموس التسويق الرقمي](${u(href('ar', 'glossary'))})`, '',
    '## Other pages',
    `- [About](${u(href('en', 'about'))}) | [من نحن](${u(href('ar', 'about'))})`,
    `- [Work](${u(href('en', 'work'))}) | [أعمالنا](${u(href('ar', 'work'))})`,
    `- [Influencer and creator marketing](${u(href('en', 'influencers'))}) | [التسويق عبر المؤثرين](${u(href('ar', 'influencers'))})`,
    `- [Start a project](${u(href('en', 'contact'))}) | [ابدأ مشروعك](${u(href('ar', 'contact'))})`, '',
    '## Optional',
    `- [Full text for language models](${u('/llms-full.txt')})`, '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
