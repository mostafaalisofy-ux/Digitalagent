// «المزاد على زبونك», 30 s, 1080x1920, 30 fps. three.js scene + a 2D layer for Arabic type. Deterministic: window.seek(t).
import * as THREE from 'three';
const A = window.ASSETS, W = 1080, H = 1920, D2 = Math.PI / 180, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const OB = '#09090D', GR = '#17171E', WH = '#F5F3FA', MU = '#96939F', PU = '#6C35FF';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), p = (t, a, d) => cl((t - a) / d), mix = (a, b, k) => a + (b - a) * k, out = (x) => 1 - (1 - x) ** 3, io = (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
  pop = (x) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(11 * x)), rnd = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const img = (src) => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
const gl = document.createElement('canvas'); const R = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const ctx = document.getElementById('c').getContext('2d');
const cvs = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f && f(x, w, h); return c; };
const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rr = (x, a, b, w, h, r, fill) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } };
const REDRAW = [];
const T = (x, s, cx, cy, size, color = WH, weight = 800, align = 'center') => { x.direction = 'rtl'; x.font = `${weight} ${size}px Cairo`; x.textAlign = align; x.textBaseline = 'middle'; x.fillStyle = color; x.fillText(s, cx, cy); };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .05, ...o });
const box = (w, h, d, m, r = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.castShadow = q.receiveShadow = true; return q; };
const plane = (w, h, t, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, ...o }));
const cam = new THREE.PerspectiveCamera(32, W / H, .1, 100);
const scene = new THREE.Scene(); scene.background = new THREE.Color(OB);
scene.add(new THREE.HemisphereLight(0xe8e4ff, 0x14121c, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(3, 7, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 10, bottom: -10, near: .1, far: 30 }); key.shadow.radius = 5; key.shadow.bias = -.0006; scene.add(key);
const rim = new THREE.DirectionalLight(0x6C35FF, 1.6); rim.position.set(-5, 3, -4); scene.add(rim);

// ---------- shopper bag ----------
function makeBag() { const g = new THREE.Group(), body = box(.62, .66, .34, std(WH, { emissive: '#6a6878' })); body.position.y = .33; g.add(body);
  const h = new THREE.Mesh(new THREE.TorusGeometry(.17, .035, 12, 40, Math.PI), std(PU)); h.position.set(0, .66, 0); g.add(h);
  const eye = new THREE.SphereGeometry(.045, 16, 12), em = new THREE.MeshBasicMaterial({ color: OB }), es = [];
  for (const q of [-1, 1]) { const e = new THREE.Mesh(eye, em); e.position.set(q * .12, .44, .18); g.add(e); es.push(e); }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.07, .014, 8, 24, Math.PI), em); mouth.rotation.z = Math.PI; mouth.position.set(0, .31, .18); g.add(mouth);
  g.mood = (k, blink = 0) => { mouth.rotation.z = k > 0 ? Math.PI : 0; mouth.position.y = k > 0 ? .31 : .25; es.forEach((e) => { e.scale.y = 1 - .85 * blink; }); }; return g; }

// ---------- phone (scroll) ----------
const phoneC = cvs(600, 1200), phoneT = tex(phoneC);
const post = (x, y, i) => { rr(x, 40, y, 520, 520, 34, i % 2 ? '#20202a' : '#2a2a36'); x.fillStyle = '#3a3a48'; x.beginPath(); x.arc(95, y + 56, 26, 0, 7); x.fill(); rr(x, 135, y + 40, 210, 16, 8, '#4a4a5a'); rr(x, 135, y + 66, 130, 12, 6, '#3a3a48');
  rr(x, 70, y + 100, 460, 300, 24, ['#3b3850', '#2f3a3f', '#403640'][i % 3]); x.fillStyle = '#5a5866'; x.beginPath(); x.arc(300, y + 250, 70, 0, 7); x.fill(); rr(x, 70, y + 425, 330, 18, 9, '#4a4a5a'); rr(x, 70, y + 458, 230, 14, 7, '#3a3a48'); };
function drawPhone(sc, frozen) { const x = phoneC.getContext('2d'); x.fillStyle = '#101018'; x.fillRect(0, 0, 600, 1200); const H0 = 550; for (let i = -1; i < 14; i++) { const y = i * H0 - sc + 110; if (y > -600 && y < 1200) post(x, y, (i + 99) % 3); }
  rr(x, 0, 0, 600, 90, 0, '#101018'); rr(x, 225, 20, 150, 34, 17, '#000');
  if (frozen > 0) { x.strokeStyle = PU; x.lineWidth = 10 * frozen; x.beginPath(); x.roundRect(20, 100, 560, 1070, 40); x.stroke(); } phoneT.needsUpdate = true; }
const phone = new THREE.Group(); { const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.8, .22), std('#1b1b24', { roughness: .35, metalness: .4 })); const scr = plane(2.24, 4.48, phoneT); scr.position.z = .12; phone.add(body, scr); }
const finger = new THREE.Group(); { const tip = new THREE.Mesh(new THREE.CapsuleGeometry(.17, 1.4, 8, 20), std('#d9d5e4')); tip.rotation.z = .55; tip.position.set(.38, -.62, 0); finger.add(tip); const ring = new THREE.Mesh(new THREE.TorusGeometry(.22, .018, 8, 40), new THREE.MeshBasicMaterial({ color: PU, transparent: true })); ring.position.z = -.12; finger.ring = ring; finger.add(ring); }
scene.add(phone, finger);

// ---------- auction hall ----------
const hall = new THREE.Group(); scene.add(hall); hall.position.set(0, -40, 0);
const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), std('#101017', { roughness: .8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; hall.add(floor);
const dais = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.5, .5, 64), std(GR, { roughness: .35 })); dais.position.set(0, .25, -1); dais.castShadow = dais.receiveShadow = true; hall.add(dais);
const lip = new THREE.Mesh(new THREE.TorusGeometry(1.36, .025, 8, 96), new THREE.MeshBasicMaterial({ color: PU })); lip.rotation.x = Math.PI / 2; lip.position.set(0, .5, -1); hall.add(lip);
// Tamm: the keyed clip on a standing plane, feet on the dais
const tammC = cvs(720, 1135), tammT = tex(tammC), TH = 3.5, tamm = plane(TH * 720 / 1135, TH, tammT, { alphaTest: .05 }); tamm.position.set(0, .48 + TH / 2, -1); hall.add(tamm);
const sh = cvs(256, 128, (x) => { const g = x.createRadialGradient(128, 64, 4, 128, 64, 120); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.setTransform(1, 0, 0, .5, 0, 32); x.fillStyle = g; x.fillRect(0, -64, 256, 256); });
const shadow = plane(2.1, .9, tex(sh), { depthWrite: false }); shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, .51, -1); hall.add(shadow);
// stores: awning, counter, a screen showing the ad it bids with
function adCard(kind) { return cvs(420, 520, (x) => { if (kind === 0) { rr(x, 0, 0, 420, 520, 28, '#55535c'); x.filter = 'blur(9px)'; rr(x, 140, 120, 140, 210, 40, '#7b7984'); x.filter = 'none'; rr(x, 60, 390, 300, 24, 12, '#6d6b75'); rr(x, 110, 430, 200, 18, 9, '#66646e'); }
  else if (kind === 1) { rr(x, 0, 0, 420, 520, 28, WH); x.fillStyle = '#e6e2f0'; x.beginPath(); x.arc(210, 215, 150, 0, 7); x.fill(); rr(x, 150, 130, 120, 200, 34, OB); rr(x, 170, 100, 80, 40, 10, '#3a3845'); rr(x, 165, 195, 90, 60, 12, WH); T(x, 'شحن مجاني', 210, 400, 58, OB); rr(x, 105, 445, 210, 58, 29, PU); T(x, 'اطلب الآن', 210, 473, 36, WH); }
  else { rr(x, 0, 0, 420, 520, 28, '#3a3944'); rr(x, 90, 110, 240, 200, 20, '#565461'); rr(x, 60, 370, 300, 26, 13, '#565461'); rr(x, 100, 420, 220, 20, 10, '#4b4a55'); } }); }
function store(kind, accent) { const g = new THREE.Group(), counter = box(1.3, .6, .7, std('#2a2934')); counter.position.y = .3; g.add(counter);
  for (const q of [-1, 1]) { const post = box(.07, 1.9, .07, std(MU)); post.position.set(q * .62, 1.2, -.25); g.add(post); }
  const aw = box(1.55, .14, .8, std(accent)); aw.position.set(0, 2.2, -.05); aw.rotation.x = .16; g.add(aw);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .02, 20, 1, false, 0, Math.PI), std(i % 2 ? WH : accent)); s.rotation.set(Math.PI / 2, Math.PI / 2, 0); s.position.set(-.64 + i * .258, 2.08, .36); g.add(s); }
  const st_ = tex(adCard(kind)); REDRAW.push(() => { st_.image = adCard(kind); st_.needsUpdate = true; }); const scr = plane(1.0, 1.24, st_); scr.position.set(0, 1.32, -.12); g.add(scr); g.scr = scr;
  const paddle = new THREE.Group(), st = box(.05, .5, .05, std(MU)); st.position.y = .25; const disc = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .05, 32), std(kind === 1 ? PU : WH)); disc.rotation.x = Math.PI / 2; disc.position.y = .62; paddle.add(st, disc); paddle.position.set(.72, .25, .5); g.add(paddle); g.paddle = paddle; return g; }
const S0 = store(0, '#57535f'), S1 = store(1, PU), S2 = store(2, '#8b8794'); hall.add(S0, S1, S2);
S0.position.set(-1.16, 0, 1.0); S0.rotation.y = .25; S1.position.set(1.16, 0, 1.0); S1.rotation.y = -.25; S0.scale.setScalar(.82); S2.position.set(0, 0, -3.6); S2.scale.setScalar(.001);
const coins = []; { const cg = new THREE.CylinderGeometry(.14, .14, .045, 28), cm = std('#cfcbdc', { metalness: .65, roughness: .25 }); for (let i = 0; i < 46; i++) { const c = new THREE.Mesh(cg, cm); c.castShadow = true; hall.add(c); coins.push(c); } }
const bag = makeBag(); bag.position.set(0, 0, 1.9); hall.add(bag);
const spot = (x) => { const s = new THREE.SpotLight(0xffffff, 0, 12, 22 * D2, .6, 1.2); s.position.set(x, 6, 2.5); s.target.position.set(x, .6, .7); hall.add(s, s.target); return s; }, spL = spot(-1.22), spR = spot(1.22);

// ---------- funnel: ad -> product page -> cart -> pay, going down ----------
const fun = new THREE.Group(); scene.add(fun); fun.position.set(0, -80, 0);
const panel = (f) => { const g = new THREE.Group(), b = box(2.7, 2.2, .16, std(GR)); const c = cvs(780, 630), t = tex(c); REDRAW.push(() => { const x = c.getContext('2d'); rr(x, 0, 0, 780, 630, 40, '#1d1c26'); f(x); t.needsUpdate = true; }); const s = plane(2.6, 2.1, t); s.position.z = .09; g.add(b, s); return g; };
const prod = (x, a, b, s) => { x.fillStyle = '#e6e2f0'; x.beginPath(); x.arc(a, b, s, 0, 7); x.fill(); rr(x, a - s * .38, b - s * .52, s * .76, s * 1.15, s * .22, OB); rr(x, a - s * .24, b - s * .7, s * .48, s * .22, 8, '#3a3845'); };
const PAN = [panel((x) => { T(x, 'الإعلان', 390, 66, 52, MU); prod(x, 390, 300, 150); rr(x, 250, 500, 280, 84, 42, PU); T(x, 'اطلب الآن', 390, 540, 48); }),
  panel((x) => { T(x, 'صفحة المنتج', 390, 66, 52, MU); prod(x, 210, 300, 130); rr(x, 400, 190, 310, 40, 20, WH); rr(x, 470, 260, 240, 30, 15, '#4a4a5a'); rr(x, 510, 315, 200, 30, 15, '#4a4a5a'); rr(x, 190, 490, 400, 90, 45, PU); T(x, 'أضف للسلة', 390, 536, 48); }),
  panel((x) => { T(x, 'السلة', 390, 66, 52, MU); for (let i = 0; i < 2; i++) { rr(x, 70, 150 + i * 150, 640, 125, 26, '#2a2934'); prod(x, 630, 212 + i * 150, 46); rr(x, 300, 185 + i * 150, 260, 24, 12, WH); rr(x, 380, 228 + i * 150, 180, 18, 9, '#55535c'); } rr(x, 190, 490, 400, 90, 45, PU); T(x, 'إتمام الشراء', 390, 536, 48); }),
  panel((x) => { T(x, 'الدفع', 390, 66, 52, MU); rr(x, 150, 140, 480, 250, 30, '#2a2934'); rr(x, 190, 190, 90, 64, 12, '#cfcbdc'); rr(x, 190, 300, 400, 28, 14, WH); rr(x, 190, 345, 200, 18, 9, '#55535c'); rr(x, 190, 470, 400, 90, 45, PU); T(x, 'ادفع', 390, 516, 52); })];
const PY = [0, -3.9, -7.8, -11.7]; PAN.forEach((q, i) => { q.position.set(i % 2 ? .25 : -.25, PY[i], 0); q.rotation.y = i % 2 ? -.12 : .12; fun.add(q); });
const ramps = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.5, 10), new THREE.MeshBasicMaterial({ color: PU })); r.position.set(0, PY[i] - 1.95, .2); r.rotation.z = (i % 2 ? 1 : -1) * .5; fun.add(r); ramps.push(r); }
const bag2 = makeBag(); bag2.scale.setScalar(.9); fun.add(bag2);
const spin = new THREE.Mesh(new THREE.TorusGeometry(.38, .055, 10, 40, 4.4), new THREE.MeshBasicMaterial({ color: WH })); spin.position.set(-.35, -3.9, .5); fun.add(spin);

// ---------- timing ----------
const clipAt = (t) => { // film time -> Gemini clip time (s). Keys follow its actions: tap, point, raise, flat eyes, angry strike, thumbs up
  const K = [[3, 0], [5.6, 2.3], [8, 3.6], [9.2, 3.8], [10.6, 5.3], [11.2, 5.6], [12.9, 6.9], [15.6, 7.0], [16.6, 8.0], [17.0, 8.35], [18.2, 8.8], [19, 8.85], [25, 8.85], [25.6, 9.0], [26.6, 9.9], [30, 10]];
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; return mix(a[1], b[1], cl((t - a[0]) / (b[0] - a[0]))); };
const cache = new Map(); const frame = async (n) => { if (!cache.has(n)) { cache.set(n, await img(`${A.tamm}/${String(n).padStart(4, '0')}.png`)); if (cache.size > 40) cache.delete(cache.keys().next().value); } return cache.get(n); };
let last = -1; async function setTamm(t) { const n = 1 + Math.round(cl(clipAt(t), 0, 239 / 24) * 24); if (n === last) return; last = n; const x = tammC.getContext('2d'); x.clearRect(0, 0, 720, 1135); x.drawImage(await frame(n), 0, 0); tammT.needsUpdate = true; }

// camera keys for the hall: [time, position, target]
const CK = [[3, [0, 4.2, 15], [0, 2.1, 0]], [4.4, [0, 3.4, 11.8], [0, 2.1, 0]], [8, [0, 3.2, 11.2], [0, 2.1, 0]], [9, [-1.22, 2.9, 8.4], [-1.18, 1.9, .6]], [10.4, [-1.22, 2.8, 8], [-1.18, 1.85, .6]], [11.2, [0, 3.1, 7.6], [0, 2.75, -1]], [13, [0, 3.0, 7.2], [0, 2.75, -1]],
  [14, [1.22, 2.9, 8.2], [1.2, 1.9, .6]], [15.8, [1.22, 2.7, 7.6], [1.2, 1.8, .6]], [16.5, [0, 3.1, 10.4], [0, 2.15, -.2]], [19, [0, 3.2, 10.4], [0, 2.1, 0]], [25, [0, 3.0, 9.6], [0, 2.3, -.4]], [30, [0, 2.9, 8.8], [0, 2.35, -.5]]];
const camAt = (t) => { let i = 0; while (i < CK.length - 2 && t > CK[i + 1][0]) i++; const a = CK[i], b = CK[i + 1], k = io(cl((t - a[0]) / (b[0] - a[0]))); return [V(...a[1]).lerp(V(...b[1]), k), V(...a[2]).lerp(V(...b[2]), k)]; };

// ---------- type ----------
const LINES = [[.25, 3, ['عندك متجر أونلاين؟'], 78, .13], [1.5, 3, ['في خناقة على زبونك', 'دلوقتي.'], 74, .2], [3.4, 7.9, ['مين ياخد السكرولة دي؟'], 72, .12], [5.6, 7.9, ['مزاد في أقل من ثانية'], 46, .185, MU],
  [8.3, 10.5, ['متجر رمى ميزانية أكبر…'], 66, .12], [11.0, 13, ['الميزانية لوحدها؟', 'لأ.'], 82, .12], [13.4, 16.2, ['منتج واضح، وعرض مفهوم'], 66, .12], [16.7, 19, ['مش دايمًا الأغلى', 'اللي بيكسب.'], 82, .115],
  [19.3, 22.0, ['وبعد الكليك…'], 76, .11], [22.2, 24.9, ['المتجر لازم يكمّل البيعة.'], 66, .11], [25.4, 27.1, ['الأوردر تم ✓'], 84, .12]];
function type(t) { if (t > 2.9 && t < 27.4) { const g = ctx.createLinearGradient(0, 0, 0, H * .27); g.addColorStop(0, 'rgba(9,9,13,.96)'); g.addColorStop(.62, 'rgba(9,9,13,.75)'); g.addColorStop(1, 'rgba(9,9,13,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .27); } for (const [a, b, ls, size, y, color] of LINES) { if (t < a || t > b) continue; const k = out(p(t, a, .35)), f = 1 - p(t, b - .2, .2); ctx.save(); ctx.globalAlpha = k * f; ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 24;
    ls.forEach((s, i) => { const s2 = i === ls.length - 1 && ls.length > 1 && s.length < 6 ? PU : color || WH; T(ctx, s, W / 2, H * y + i * size * 1.35 + (1 - k) * 40, size, s2 === PU ? '#8a5cff' : s2); }); ctx.restore(); } }
let symbol;
function endCard(t) { const k = io(p(t, 27.2, .55)); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = OB; ctx.fillRect(0, 0, W, H);
  const s = 330, h = s * symbol.height / symbol.width, z = pop(p(t, 27.4, .9)); ctx.translate(W / 2, 700); ctx.scale(.85 + .15 * z, .85 + .15 * z); ctx.drawImage(symbol, -s / 2, -h / 2, s, h); ctx.restore();
  ctx.save(); const line = (str, at, y, size, color, w = 800) => { const q = out(p(t, at, .4)); ctx.globalAlpha = q; T(ctx, str, W / 2, y + (1 - q) * 30, size, color, w); };
  line('قولها… تمّت.', 27.9, 1080, 104, WH); line('تسويق وأداء للمتاجر الأونلاين', 28.2, 1215, 46, MU, 800); line('www.saytamm.com', 28.4, 1300, 40, WH, 800); ctx.restore(); }

const wipe = (t, at) => { const k = p(t, at - .22, .44); if (k <= 0 || k >= 1) return; ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-Math.PI / 4); const L = 2400, x = mix(-L * 1.25, L * 1.25, k); ctx.fillStyle = PU; ctx.fillRect(x - L, -L, L * 2, L * 2); ctx.fillStyle = OB; ctx.fillRect(x - L * .93, -L, L * 1.86, L * 2); ctx.restore(); };

window.seek = async (t) => {
  const inPhone = t < 3, inFun = t >= 19 && t < 25; phone.visible = finger.visible = inPhone; hall.visible = !inPhone && !inFun; fun.visible = inFun;
  if (inPhone) { const fz = p(t, 1.5, .15), sc = t < 1.5 ? 2600 * out(p(t, 0, 1.5)) * .35 + 1500 * t : 2600 * .35 + 2250; drawPhone(sc, fz);
    const dive = io(p(t, 2.3, .7)); phone.rotation.set(-.08 * (1 - fz), .3 * (1 - out(p(t, 0, 1.6))) + Math.sin(t * .9) * .05, 0);
    const sw = t < 1.5 ? (t * 2.1) % 1 : 1; finger.position.set(.62, -1.5 + 1.5 * (t < 1.5 ? out(sw) : .55), .45 + (t < 1.5 ? 0 : 0)); finger.ring.material.opacity = 1 - fz * .3; finger.ring.scale.setScalar(1 + fz * (.5 + .15 * Math.sin(t * 8)));
    finger.position.x += dive * 2; cam.position.set(0, .15, mix(11.5, 2.2, dive)); cam.lookAt(0, mix(.45, 0, dive), 0); key.position.set(3, 7, 6); key.target.position.set(0, 0, 0); }
  else if (inFun) { const K = [[19, 0], [20.2, 0], [20.9, 1], [22.4, 1], [22.9, 2], [23.6, 2], [24.1, 3], [25, 3]]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = io(cl((t - a[0]) / (b[0] - a[0]))), s = mix(a[1], b[1], k), i0 = Math.floor(s), f = s - i0, y = mix(PY[i0], PY[Math.min(3, i0 + 1)], f);
    const stuck = p(t, 21.1, .2) * (1 - p(t, 22.3, .15)); spin.visible = stuck > 0; spin.rotation.z = -t * 7; spin.scale.setScalar(pop(p(t, 21.1, .5)));
    bag2.position.set(mix(1.05, -1.05, (Math.sin(s * Math.PI - Math.PI / 2) + 1) / 2), y - 1.45 + Math.abs(Math.sin(f * Math.PI)) * .7 + Math.abs(Math.sin(t * 7)) * .04 * (1 - stuck), .75); bag2.rotation.z = stuck * .22 * Math.sin(t * 5) - Math.sin(f * Math.PI) * .25; bag2.mood(stuck > .5 ? -1 : 1, stuck > .5 ? .4 : 0);
    const cy = y - .15; cam.position.set(Math.sin(t * .5) * .35, cy + .35, 10.4); cam.position.y += fun.position.y; cam.lookAt(0, cy + fun.position.y, 0); key.position.set(3, fun.position.y + cy + 6, 6); key.target.position.set(0, fun.position.y + cy, 0); }
  else { await setTamm(t); const [pos, tg] = camAt(t);
    const near = Math.max(p(t, 8.1, .5) * (1 - p(t, 10.4, .5)), p(t, 13.1, .5) * (1 - p(t, 15.9, .45))); tamm.material.opacity = 1 - near; tamm.visible = shadow.visible = near < .95; shadow.material.opacity = 1 - near; cam.position.copy(pos).add(hall.position); cam.lookAt(tg.add(hall.position)); key.position.set(3, -33, 6); key.target.position.set(0, -40, 0);
    // stores rise, paddles bid
    [S0, S1].forEach((s, i) => { const r = pop(p(t, 3.3 + i * .25, .8)); s.position.y = (1 - r) * -2.6; const bid = t > 5 && t < 8.2 ? Math.max(0, Math.sin((t - 5) * 5.2 + i * Math.PI)) : 0; s.paddle.position.y = .25 + bid * .55; s.paddle.rotation.z = bid * (i ? -.3 : .3); });
    const lose = p(t, 11.3, .5), win = p(t, 13.2, .4); S0.scr.material.color.setScalar(1 - .6 * lose); S0.rotation.z = lose * .05; S0.position.y -= lose * .12; S1.scr.material.color.setScalar(.45 + .55 * Math.max(1 - p(t, 8, .4), win)); S1.scale.setScalar(.82 * (1 + .14 * pop(p(t, 17, .9))));
    spL.intensity = 60 * p(t, 8.2, .3) * (1 - lose); spR.intensity = 90 * win;
    coins.forEach((c, i) => { const at = 8.55 + i * .038, q = p(t, at, .55), col = i % 5, h = .52 + Math.floor(i / 5) * .04; const tx = -1.22 + (col - 2) * .17 + (rnd(i) - .5) * .06, tz = 1.4 + (rnd(i + 9) - .5) * .08; const off = p(t, 11.5 + rnd(i) * .4, .8);
      c.visible = t > at && off < 1; c.position.set(tx - off * off * 1.2 * (rnd(i + 3)), mix(5.5, h, q * q) - off * off * 3, tz + off * .8); c.rotation.set((1 - q) * 9 * rnd(i) + off * 5, 0, (1 - q) * 6 + off * 3); });
    const hop = (a) => { const q = p(t, a, .5); return Math.sin(q * Math.PI) * .45; }, go = io(p(t, 17.3, .8)); bag.position.set(mix(0, 1.25, go), hop(4.2) + hop(6.4) + Math.sin(go * Math.PI) * .9 + hop(18.4) + (t > 25 ? hop(25.4) + hop(26.1) : 0), mix(1.9, 2.05, go)); if (t >= 25) bag.position.set(0, hop(25.4) + hop(26.1), 2.2);
    bag.rotation.y = t < 17.3 ? (t > 8.3 && t < 11 ? -.6 : t > 13.3 && t < 16.5 ? .6 : Math.sin(t * 2.4) * .35) : 0; bag.visible = t > 3.8 && !(t > 8.6 && t < 10.9) && !(t > 13.4 && t < 16.1); bag.mood(1, (t % 2.3) < .12 ? 1 : 0);
    const hit = Math.max(0, Math.exp(-(t - 17) * 9)) * (t >= 17 ? 1 : 0); cam.position.y += Math.sin(t * 90) * .06 * hit; cam.position.x += Math.sin(t * 70) * .05 * hit; }
  R.render(scene, cam); ctx.drawImage(gl, 0, 0); type(t); endCard(t); wipe(t, 3); wipe(t, 19); wipe(t, 25);
  if (t >= 17 && t < 17.25) { ctx.fillStyle = `rgba(245,243,250,${.5 * (1 - (t - 17) / .25)})`; ctx.fillRect(0, 0, W, H); } };
window.ready = (async () => { await document.fonts.load('800 60px Cairo', 'مزاد'); await document.fonts.load('800 60px Cairo', 'www'); symbol = await img(A.symbol);
  REDRAW.forEach((f) => f()); await window.seek(0); })();
