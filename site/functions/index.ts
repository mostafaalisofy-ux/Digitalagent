// GET / : send each visitor to the home page in their language (owner request, 2026-12-22, D-051).
// 1. A language the visitor chose with the site's language switch (cookie `lang`, set in Header.astro) wins.
// 2. Otherwise the browser's Accept-Language: whichever of Arabic or English it ranks higher.
// 3. Otherwise (no preference, other languages, search crawlers) Arabic, the default language and x-default (D-049).
// 302, not 301, and never cached by shared caches: the answer depends on the visitor. Every page keeps its own URL,
// so search engines index /ar/ and /en/ separately through hreflang; no other URL is redirected by language.
type Ctx = { request: Request };
type Lang = 'ar' | 'en';

function fromCookie(cookie: string | null): Lang | null {
  const m = /(?:^|;\s*)lang=(ar|en)(?:;|$)/.exec(cookie ?? '');
  return m ? (m[1] as Lang) : null;
}

function fromAcceptLanguage(header: string | null): Lang | null {
  let best: { lang: Lang; q: number; i: number } | null = null;
  (header ?? '').split(',').forEach((part, i) => {
    const [tag, ...params] = part.trim().toLowerCase().split(';');
    const base = tag.split('-')[0];
    if (base !== 'ar' && base !== 'en') return;
    const qp = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    const q = qp ? Number(qp.slice(2)) : 1;
    if (!(q > 0)) return;
    if (!best || q > best.q) best = { lang: base, q, i };
  });
  return best ? (best as { lang: Lang }).lang : null;
}

export const onRequestGet = ({ request }: Ctx): Response => {
  const url = new URL(request.url);
  const lang = fromCookie(request.headers.get('cookie')) ?? fromAcceptLanguage(request.headers.get('accept-language')) ?? 'ar';
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${url.origin}/${lang}/${url.search}`,
      Vary: 'Accept-Language, Cookie',
      'Cache-Control': 'private, no-store',
    },
  });
};
