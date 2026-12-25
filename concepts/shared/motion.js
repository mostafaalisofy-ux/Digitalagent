/* SayTamm concepts: «Work in motion» (owner 2026-11-29), shared by chat, os, engine and mix. Reads `motion` from the page's
   <script id="data"> (built from site/src/data/motion.ts), renders into [data-motion], follows <html lang>, plays muted clips
   only on screen, one sound at a time. Media: media/work-motion/<client>/<slug>.mp4|webp (copy of the site's files). */
(() => {
  const D = JSON.parse(document.getElementById('data').textContent).motion; if (!D) return;
  const T = {
    ar: { e: 'أعمالنا بالفيديو', h: ['صُنعت', 'لتُشاهَد.'], p: 'أفلام وإعلانات وريلز وموشن صنعناها لعملائنا، صُوّرت وقُطّعت للمنصات التي تُعرض عليها.', n: (v, c) => `${v} فيديو · ${c} عملاء`, all: 'الكل', snd: 'شغّل الصوت' },
    en: { e: 'Work in motion', h: ['Made to be', 'watched.'], p: 'Films, ads, reels and motion we made for our clients, shot and cut for the platforms they run on.', n: (v, c) => `${v} videos · ${c} clients`, all: 'All', snd: 'Sound on' },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = (ch, s, x) => `media/work-motion/${ch}/${s}.${x}`;
  const css = `
  .mx{--o:#09090D;--g:#17171E;--w:#F5F3FA;--m:#96939F;--p:#6C35FF;--pi:#A78BFA;background:var(--o);color:var(--w);border-radius:28px;padding:clamp(28px,5vw,64px);margin:clamp(40px,6vw,90px) auto;max-width:1240px;overflow:hidden;font-family:inherit;text-align:start}
  .mx *{box-sizing:border-box}.mx h2,.mx p{margin:0}
  .mx__e{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--m)}.mx__e::before{content:'';width:32px;height:4px;background:var(--p)}
  [dir=rtl] .mx__e{letter-spacing:0;text-transform:none}
  .mx__h{font-size:clamp(34px,5.4vw,76px);line-height:1.02;letter-spacing:-.03em;margin-top:14px;font-weight:700}.mx__h em{font-style:normal;color:var(--pi)}[dir=rtl] .mx__h{letter-spacing:0;line-height:1.25}
  .mx__p{color:var(--m);max-width:56ch;margin-top:14px;font-size:17px;line-height:1.6}.mx__n{margin-top:12px;font-weight:700;color:var(--w)}
  .mx__chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:26px}
  .mx__chips button{font:inherit;font-size:13px;font-weight:700;color:var(--w);background:transparent;border:1px solid #2f2d3a;border-radius:99px;padding:6px 14px;cursor:pointer}
  .mx__chips button[aria-pressed=true]{background:var(--p);border-color:var(--p)}
  .mx__rail{display:flex;gap:12px;overflow-x:auto;padding:18px 2px 8px;scroll-snap-type:x mandatory;scrollbar-width:thin}
  .mx__t{flex:0 0 clamp(170px,20vw,230px);aspect-ratio:9/16;position:relative;border-radius:18px;overflow:hidden;background:var(--g);border:1px solid #2a2833;scroll-snap-align:start}
  .mx__t[hidden]{display:none}.mx__t video{width:100%;height:100%;object-fit:cover;display:block}
  .mx__bar{position:absolute;inset-inline:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px;background:linear-gradient(0deg,rgba(9,9,13,.88),transparent)}
  .mx__bar span{font-size:12px;font-weight:700;line-height:1.3}.mx__bar small{display:block;color:var(--pi);font-size:11px}
  .mx__s{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(9,9,13,.6);cursor:pointer;position:relative}
  .mx__s::before{content:'';position:absolute;inset:0;margin:auto;width:13px;height:13px;background:#fff;clip-path:polygon(0 35%,30% 35%,70% 0,70% 100%,30% 65%,0 65%)}
  .mx__s[aria-pressed=true]{background:var(--p);border-color:var(--p)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  let filter = 'all';
  function html(L) {
    const t = T[L], k = (o) => (o ? o[L] : '');
    const tiles = D.chapters.flatMap((ch) => ch.clips.map((c) => `<figure class="mx__t" data-ch="${ch.id}"${filter !== 'all' && filter !== ch.id ? ' hidden' : ''}><video muted loop playsinline preload="none" data-poster="${M(ch.id, c.slug, 'webp')}" src="${M(ch.id, c.slug, 'mp4')}" aria-label="${esc(k(ch.name))} · ${esc(k(c.title))}"></video><figcaption class="mx__bar"><span>${esc(k(c.title))}<small>${esc(k(ch.name))}</small></span><button type="button" class="mx__s" aria-pressed="false" aria-label="${esc(t.snd)}"></button></figcaption></figure>`)).join('');
    return `<p class="mx__e">${esc(t.e)}</p><h2 class="mx__h">${esc(t.h[0])} <em>${esc(t.h[1])}</em></h2><p class="mx__p">${esc(t.p)}</p><p class="mx__n">${esc(t.n(D.total, D.clients))}</p>
      <div class="mx__chips" role="group">${[['all', t.all], ...D.chapters.map((c) => [c.id, k(c.name)])].map(([id, n]) => `<button type="button" data-f="${id}" aria-pressed="${id === filter}">${esc(n)}</button>`).join('')}</div>
      <div class="mx__rail">${tiles}</div>`;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function wire(el) {
    const pio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; pio.unobserve(e.target); } }), { rootMargin: '900px' }) : null;
    el.querySelectorAll('video[data-poster]').forEach((v) => (pio ? pio.observe(v) : (v.poster = v.dataset.poster)));
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: 0.4 });
      el.querySelectorAll('video').forEach((v) => io.observe(v));
    }
    el.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; el.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); el.querySelectorAll('.mx__t').forEach((tl) => { tl.hidden = filter !== 'all' && tl.dataset.ch !== filter; }); el.querySelector('.mx__rail').scrollTo({ left: 0 }); }));
    el.querySelectorAll('.mx__s').forEach((b) => b.addEventListener('click', () => {
      const v = b.closest('.mx__t').querySelector('video'), on = v.muted;
      document.querySelectorAll('.mx__t video').forEach((o) => { if (o !== v) { o.muted = true; o.closest('.mx__t').querySelector('.mx__s').setAttribute('aria-pressed', 'false'); } });
      v.muted = !on; if (on) { v.currentTime = 0; v.play().catch(() => {}); } b.setAttribute('aria-pressed', String(on));
    }));
  }
  function draw() {
    const L = document.documentElement.lang === 'en' ? 'en' : 'ar';
    document.querySelectorAll('[data-motion]').forEach((el) => { if (el.dataset.lang === L) return; el.dataset.lang = L; el.classList.add('mx'); el.innerHTML = html(L); wire(el); });
  }
  window.SayTammMotion = { draw };
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
