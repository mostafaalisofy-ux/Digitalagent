/* SayTamm concepts: WhatsApp (owner 2026-12-01, D-028), shared by chat, os, engine and mix — same numbers and rule as the site.
   A floating button opens the Egyptian number when the device is on Egypt's time zone (Africa/Cairo), the Saudi number otherwise;
   [data-wa] placeholders get one link per market, no number shown (owner 2026-12-01). Follows <html lang>. No location lookup, no cookies. */
(() => {
  const N = { eg: ['201069690040', '+20 106 969 0040'], sa: ['966568355046', '+966 56 835 5046'] };
  const T = {
    ar: { chat: 'تواصل عبر واتساب', head: 'أو راسلنا مباشرة', eg: 'واتساب مصر', sa: 'واتساب السعودية', msg: 'مرحباً قول تم، أودّ الحديث عن مشروع.' },
    en: { chat: 'Chat on WhatsApp', head: 'Or message us directly', eg: 'WhatsApp Egypt', sa: 'WhatsApp Saudi Arabia', msg: 'Hello SayTamm, I’d like to talk about a project.' },
  };
  let home = 'sa'; try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Cairo') home = 'eg'; } catch (e) {}
  const link = (k, L) => `https://wa.me/${N[k][0]}?text=${encodeURIComponent(T[L].msg)}`;
  const ico = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>';
  const st = document.createElement('style');
  st.textContent = `
  .waf{position:fixed;bottom:max(20px,env(safe-area-inset-bottom));inset-inline-end:20px;bottom:var(--wa-bottom,max(20px,env(safe-area-inset-bottom)));z-index:9990;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#17171E;color:#F5F3FA;border:1px solid rgba(245,243,250,.18);transition:transform .2s ease,border-color .2s ease}
  .waf:hover,.waf:focus-visible{transform:translateY(-2px);border-color:#6C35FF}.waf:focus-visible{outline:2px solid #6C35FF;outline-offset:3px}.waf svg{width:26px;height:26px}
  .wal{display:grid;gap:8px;margin-top:14px;text-align:start}.wal b{font-size:13px;font-weight:600;color:#96939F}
  .wal a{display:inline-flex;align-items:center;gap:10px;color:inherit;text-decoration:none}.wal a:hover .n,.wal a:focus-visible .n{text-decoration:underline;text-underline-offset:4px}
  .wal svg{width:18px;height:18px;color:#96939F;flex:none}.wal .m{color:#96939F;font-size:.85em}[dir=rtl] .wal .m{transform:scaleX(-1)}
  @media print{.waf{display:none}}`;
  document.head.appendChild(st);
  const f = document.createElement('a'); f.className = 'waf'; f.target = '_blank'; f.rel = 'noopener'; f.innerHTML = ico; f.dataset.waMarket = home;
  document.body.appendChild(f);
  function draw() {
    const L = document.documentElement.lang === 'en' ? 'en' : 'ar', t = T[L];
    f.href = link(home, L); f.setAttribute('aria-label', t.chat);
    document.querySelectorAll('[data-wa]').forEach((el) => {
      if (el.dataset.waLang === L) return; el.dataset.waLang = L; el.classList.add('wal');
      el.innerHTML = `<b>${t.head}</b>` + ['eg', 'sa'].map((k) => `<a href="${link(k, L)}" target="_blank" rel="noopener" data-wa-market="${k}">${ico}<span class="n">${t[k]}</span><span class="m" aria-hidden="true">↗</span></a>`).join('');
    });
  }
  window.SayTammWA = { draw };
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
