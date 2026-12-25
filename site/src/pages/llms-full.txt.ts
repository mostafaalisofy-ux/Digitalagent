// llms-full.txt (GEO, 2026-12-03): the complete, plain-text version of the site's answers in English and Arabic: services with
// what they include and their FAQs, the markets, the case studies with how each figure was measured, the articles and the glossary.
import { SITE } from '../config/site';
import { serviceHref, articleHref, caseHref, href, sectorHref } from '../i18n/paths';
import { SERVICES } from '../data/services';
import { SERVICE_SEO } from '../data/serviceSeo';
import { PLATFORMS } from '../data/platforms';
import { MARKETS } from '../data/markets';
import { ARTICLES } from '../data/articles';
import { TERMS } from '../data/glossary';
import { CASES, showFigures } from '../data/cases';
import { SECTORS } from '../data/sectors';
import { BRAND_FAQ } from '../data/brandFaq';
const u = (p: string) => new URL(p, SITE.url).href;
const strip = (s: string) => s.replace(/[⁦-⁩]/g, '');
export function GET() {
  const out: string[] = ['# SayTamm (قول تم): full reference', '', 'SayTamm is a digital marketing and performance agency for brands in Saudi Arabia, Egypt and the Gulf. Founded 2021. 30 people. Arabic and English.', ''];
  for (const lang of ['en', 'ar'] as const) {
    out.push(lang === 'en' ? '# English' : '# العربية', '');
    for (const f of BRAND_FAQ[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
    for (const s of SERVICES) {
      const seo = SERVICE_SEO.find((x) => x.id === s.id);
      out.push(`## ${s.name[lang]}`, u(serviceHref(lang, s.id)), '', seo ? seo.lead[lang] : s.summary[lang], '', ...s.includes[lang].map((x) => `- ${x}`), '');
      if (seo) for (const f of seo.faqs[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
    }
    for (const p of PLATFORMS) {
      out.push(`## ${p.h1[lang]}`, u(serviceHref(lang, p.id)), '', p.lead[lang], '', ...[...p.types[lang], ...p.steps[lang], ...p.watch[lang]].map((x) => `- ${x.h}: ${x.p}`), '');
      for (const f of p.faqs[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
    }
    for (const x of SECTORS) { out.push(`## ${x.h1[lang]}`, u(sectorHref(lang, x.id)), '', x.lead[lang], '', ...x.needs[lang].map((n) => `- ${n.h}: ${n.p}`), ''); for (const f of x.faqs[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, ''); }
    for (const m of MARKETS) { out.push(`## ${m.h1[lang]}`, u(href(lang, m.key)), '', m.lead[lang], '', ...m.notes[lang].map((n) => `- ${n.h}: ${n.p}`), ''); for (const f of m.faqs[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, ''); }
    out.push(lang === 'en' ? '## Case studies' : '## دراسات الحالة', lang === 'en' ? 'Results from projects led by members of the SayTamm team, including work delivered at other agencies.' : 'مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.', '');
    for (const c of CASES) {
      out.push(`### ${c.client[lang]}: ${c.headline[lang]}`, u(caseHref(lang, c.slug)), `${c.sector[lang]}${c.market ? ` · ${c.market[lang]}` : ''}${c.period ? ` · ${c.period[lang]}` : ''}`);
      if (showFigures(c)) out.push(...c.kpis.map((k) => `- ${k.label[lang]}: ${k.value}`), `${lang === 'en' ? 'How it was measured' : 'طريقة القياس'}: ${c.evidence.measured[lang]}`);
      out.push('');
    }
    for (const a of ARTICLES) {
      out.push(`## ${a.h1[lang]}`, u(articleHref(lang, a.slug)), '', strip(a.answer[lang]), '');
      for (const b of a.body[lang]) out.push(`### ${b.h}`, ...(b.p ?? []).map(strip), ...(b.ul ?? []).map((x) => `- ${strip(x)}`), ...(b.ol ?? []).map((x, i) => `${i + 1}. ${strip(x)}`), ...(b.table ? [b.table.head, ...b.table.rows].map((r) => `| ${r.join(' | ')} |`) : []), '');
      for (const f of a.faqs[lang]) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
    }
    out.push(lang === 'en' ? '## Glossary' : '## قاموس التسويق', u(href(lang, 'glossary')), '', ...TERMS.map((t) => `- ${t.term[lang]}${t.abbr ? ` (${t.abbr})` : ''}: ${t.def[lang]}`), '');
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
