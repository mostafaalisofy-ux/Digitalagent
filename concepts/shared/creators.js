/* SayTamm concepts: the influencer & creator marketing block (owner 2026-11-29), shared by chat, os, engine and mix.
   Reads `influencers` from the page's <script id="data"> (concepts/chat/data.json, built from site/src/data/influencers.ts),
   renders into any element with [data-creators], follows <html lang> (re-renders on switch), plays the muted clips only on screen.
   Media: media/influencers/ (copy of site/public/media/influencers). No libraries. */
(() => {
  const D = JSON.parse(document.getElementById('data').textContent).influencers; if (!D) return;
  const T = {
    ar: { e: 'التسويق عبر المؤثرين وصنّاع المحتوى', h: ['16,250 صانع محتوى.', 'ورسالة واحدة في كل مرة.'],
      p: 'نبني حملات صنّاع المحتوى حول لحظة تجارية واحدة: افتتاح، أو إطلاق، أو إعادة إطلاق، أو هوية جديدة، وندير كل شيء من الاختيار حتى التقرير.',
      st: [['21', 'حملة'], ['+331M', 'مجموع متابعي صنّاع المحتوى في 7 حملات أُكّدت أرقامها'], ['1,000', 'صانع محتوى في يومين · تيم هورتنز'], ['+3,000', 'صانع محتوى في حملة واحدة · برجر بوتيك']],
      reel: 'محتوى حقيقي من الحملات', cases: 'دراسات حالة', cr: 'صانع محتوى', dur: 'المدة', fol: 'مجموع المتابعين', msg: 'رسالة الحملة', all: '21 علامة وثقت بفريق قول تم', cta: 'خطّط حملة مؤثرين' },
    en: { e: 'Influencer & creator marketing', h: ['16,250 creators.', 'One message each time.'],
      p: 'We build creator campaigns around one business moment, an opening, a launch, a relaunch or a rebrand, and run everything from selection to the final report.',
      st: [['21', 'campaigns'], ['331M+', 'combined creator followers, across the 7 campaigns with confirmed figures'], ['1,000', 'creators in 2 days · Tim Hortons'], ['3,000+', 'creators in one campaign · Burger Boutique']],
      reel: 'Real content from the campaigns', cases: 'Case studies', cr: 'creators', dur: 'Duration', fol: 'Combined followers', msg: 'Campaign message', all: '21 brands that trusted the SayTamm team', cta: 'Plan a creator campaign' },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = (f) => `media/influencers/${f}`, n = (v) => v.toLocaleString('en-US');
  const css = `
  .cx{--o:#09090D;--g:#17171E;--g2:#211F2A;--w:#F5F3FA;--m:#96939F;--p:#6C35FF;--pi:#A78BFA;background:var(--o);color:var(--w);border-radius:28px;padding:clamp(28px,5vw,64px);margin:clamp(40px,6vw,90px) auto;max-width:1240px;overflow:hidden;position:relative;font-family:inherit;text-align:start}
  .cx *{box-sizing:border-box}.cx h2,.cx h3,.cx p{margin:0}
  .cx__e{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--m)}.cx__e::before{content:'';width:32px;height:4px;background:var(--p)}
  [dir=rtl] .cx__e{letter-spacing:0;text-transform:none}
  .cx__h{font-size:clamp(34px,5.4vw,76px);line-height:1.02;letter-spacing:-.03em;margin-top:14px;font-weight:700}.cx__h em{font-style:normal;color:var(--pi)}[dir=rtl] .cx__h{letter-spacing:0;line-height:1.25}
  .cx__p{color:var(--m);max-width:56ch;margin-top:14px;font-size:17px;line-height:1.6}
  .cx__st{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#2a2833;border-block:1px solid #2a2833;margin-top:32px}
  .cx__st div{background:var(--o);padding:22px 14px 22px 0;display:grid;gap:6px;align-content:start}[dir=rtl] .cx__st div{padding:22px 0 22px 14px}
  .cx__st b{font-size:clamp(34px,4.4vw,60px);line-height:.95;letter-spacing:-.04em;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}[dir=rtl] .cx__st b{text-align:right}
  .cx__st div:first-child b{color:var(--pi)}.cx__st span{color:var(--m);font-size:13px;line-height:1.45}
  @media(min-width:860px){.cx__st{grid-template-columns:repeat(4,minmax(0,1fr))}.cx__st div{padding-inline:16px!important}}
  .cx__k{font-size:13px;font-weight:700;color:var(--m);margin-top:40px}
  .cx__reel{display:flex;gap:12px;overflow-x:auto;padding:14px 2px 8px;scroll-snap-type:x mandatory;scrollbar-width:thin}
  .cx__reel figure{margin:0;flex:0 0 clamp(150px,18vw,210px);scroll-snap-align:start;position:relative}
  .cx__reel video{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:18px;display:block;background:var(--g);border:1px solid #2a2833}
  .cx__reel figure:first-child video{border-color:var(--p)}
  .cx__reel figcaption{position:absolute;inset-inline-start:8px;bottom:8px;background:rgba(9,9,13,.78);font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px}
  .cx__cases{display:grid;gap:14px;margin-top:14px}@media(min-width:760px){.cx__cases{grid-template-columns:repeat(3,minmax(0,1fr))}}
  .cx__c{background:var(--g);border:1px solid #2a2833;border-radius:18px;padding:20px;display:grid;gap:8px;align-content:start;transition:border-color .3s,transform .3s}.cx__c:hover{border-color:var(--p);transform:translateY(-3px)}
  .cx__b{display:flex;align-items:center;gap:12px}.cx__l{width:52px;height:52px;border-radius:12px;background:var(--w);display:grid;place-items:center;padding:6px;flex:none}.cx__l img{max-width:100%;max-height:100%;object-fit:contain}
  .cx__c h3{font-size:19px}.cx__g{font-size:12px;color:var(--pi);font-weight:700}
  .cx__n{font-size:46px;font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:6px;direction:ltr;unicode-bidi:isolate}[dir=rtl] .cx__n{text-align:right}.cx__n small{font-size:14px;color:var(--m);letter-spacing:0;margin-inline-start:6px}
  .cx__m{border-inline-start:3px solid var(--p);padding-inline-start:10px;font-weight:700;font-size:14px}
  .cx__s{color:var(--m);font-size:13px;line-height:1.55}.cx__d{display:flex;gap:18px;flex-wrap:wrap;border-top:1px solid #2a2833;padding-top:10px;font-size:12px;color:var(--m)}.cx__d b{display:block;color:var(--w);font-size:14px}
  .cx__wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px;margin-top:14px}.cx__wall span{aspect-ratio:1;border-radius:14px;background:var(--w);display:grid;place-items:center;padding:7px}.cx__wall img{max-width:100%;max-height:100%;object-fit:contain}
  .cx__cta{display:inline-flex;margin-top:32px;background:var(--p);color:#fff;font-weight:700;padding:16px 26px;text-decoration:none;clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
  [dir=rtl] .cx__cta{clip-path:polygon(0 0,100% 0,100% 100%,14px 100%,0 calc(100% - 14px))}
  .cx__blade{position:absolute;inset-inline-end:-60px;top:-60px;width:220px;height:36px;background:var(--p);transform:rotate(45deg);opacity:.9}[dir=rtl] .cx__blade{transform:rotate(-45deg)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const clipCases = D.cases.filter((c) => c.clip), feat = D.cases.filter((c) => c.featured);
  function html(L) {
    const t = T[L], k = (o) => (o ? o[L] : '');
    const start = document.getElementById('start') ? '#start' : 'mailto:info@saytamm.com?subject=' + encodeURIComponent(t.e);
    return `<div class="cx__blade" aria-hidden="true"></div>
      <p class="cx__e">${esc(t.e)}</p><h2 class="cx__h">${esc(t.h[0])}<br><em>${esc(t.h[1])}</em></h2><p class="cx__p">${esc(t.p)}</p>
      <div class="cx__st">${t.st.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
      <p class="cx__k">${esc(t.reel)}</p>
      <div class="cx__reel">${clipCases.map((c) => `<figure><video muted loop playsinline preload="none" data-poster="${M(c.clip + '.webp')}" src="${M(c.clip + '.mp4')}" aria-label="${esc(k(c.name))}"></video><figcaption>${esc(k(c.name))}</figcaption></figure>`).join('')}</div>
      <p class="cx__k">${esc(t.cases)}</p>
      <div class="cx__cases">${feat.map((c) => `<article class="cx__c"><div class="cx__b"><span class="cx__l"><img src="${M('logos/' + c.logo + '.webp')}" alt="" loading="lazy"></span><div><h3>${esc(k(c.name))}</h3><p class="cx__g">${esc(k(c.goal))}${c.market ? ' · ' + esc(k(c.market)) : ''}</p></div></div>
        <p class="cx__n">${n(c.creators)}${c.plus ? '+' : ''}<small>${esc(t.cr)}</small></p>${c.message ? `<p class="cx__m">“${esc(k(c.message))}”</p>` : ''}<p class="cx__s">${esc(k(c.story))}</p>
        <div class="cx__d"><span>${esc(t.dur)}<b>${esc(k(c.duration))}</b></span>${c.followers ? `<span>${esc(t.fol)}<b dir="ltr">${n(c.followers)}</b></span>` : ''}</div></article>`).join('')}</div>
      <p class="cx__k">${esc(t.all)}</p>
      <div class="cx__wall">${D.cases.map((c) => `<span title="${esc(k(c.name))}"><img src="${M('logos/' + c.logo + '.webp')}" alt="${esc(k(c.name))}" loading="lazy"></span>`).join('')}</div>
      <a class="cx__cta" href="${start}">${esc(t.cta)}</a>`;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw() {
    const L = document.documentElement.lang === 'en' ? 'en' : 'ar';
    document.querySelectorAll('[data-creators]').forEach((el) => {
      if (el.dataset.lang === L) return; el.dataset.lang = L; el.classList.add('cx'); el.innerHTML = html(L);
      const pio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; pio.unobserve(e.target); } }), { rootMargin: '900px' }) : null;
      el.querySelectorAll('video[data-poster]').forEach((v) => (pio ? pio.observe(v) : (v.poster = v.dataset.poster)));
            if (!reduce && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: 0.4 });
        el.querySelectorAll('video').forEach((v) => io.observe(v));
      }
    });
  }
  window.SayTammCreators = { draw };
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
