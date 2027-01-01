// Sketch5 reel 1: «الفورم الطويل» (Arabic). He is ready to buy, and the form asks for his grandfather's name: name, phone,
// email, city, district, date of birth… and before he reaches the button, he's gone. Ask only for what you need to deliver
// the order; the rest after the sale. Whiteboard: the form is written field by field as the narrator lists them, the camera
// scrolls down it and pulls back to show how far the button is; the eraser wipes the extra fields and the button is drawn
// right under the phone field, in purple.
const T_TAMM = wt(30), T_WIPE = T_TAMM + 1.25;
const FX = 160, FW = 740, FY = 2060, fy = (i) => 2200 + i * 215;
const FIELDS = ['الاسم', 'الجوال', 'الإيميل', 'المدينة', 'الحي', 'تاريخ الميلاد', 'اسم الجد', 'فصيلة الدم', 'لونك المفضل'];
const tF = (i) => (i < 5 ? wt(7 + i) - 0.08 : i === 5 ? wt(12) - 0.08 : 8.05 + (i - 6) * 0.24), dF = (i) => (i < 5 ? (wend(7 + i) - wt(7 + i)) * 0.7 : i === 5 ? 0.75 : 0.2);
const PX = 1250, PY = 2760, PS = 2.15;
const T_BTN = 9.0, T_GONE = wt(18) - 0.05, T_ER = 11.3, D_ER = 0.85, T_NB = 12.2, T_IN = 12.75, T_TAP = wt(25);
const CAM = [[0, { x: 1250, y: 2120, z: 1 }], [3.3, { x: 1250, y: 2120, z: 1 }], [3.75, { x: 530, y: 2560, z: 1 }], [wt(10) - 0.1, { x: 530, y: 2560, z: 1 }], [wt(10) + 0.25, { x: 530, y: 2700, z: 1 }],
  [wt(11) + 0.25, { x: 530, y: 2900, z: 1 }], [wt(12) + 0.3, { x: 530, y: 3020, z: 1 }], [8.05, { x: 530, y: 3060, z: 1 }], [8.75, { x: 530, y: 3560, z: 1 }], [T_BTN + 0.15, { x: 530, y: 3640, z: 1 }],
  [T_BTN + 0.75, { x: 740, y: 3010, z: 0.44 }], [10.95, { x: 740, y: 3010, z: 0.44 }], [11.35, { x: 530, y: 2550, z: 1 }], [15.55, { x: 530, y: 2550, z: 1 }], [15.9, { x: 2300, y: 960, z: 1 }]];

function bag(x, y, s) {   // a shopping bag, scribbled purple
  const w = 120 * s, h = 110 * s, P = [[x - w / 2, y], [x + w / 2, y], [x + w * 0.42, y + h], [x - w * 0.42, y + h]];
  return [poly([...P, P[0]], { seed: 7 }), ARC(x, y, w * 0.26, Math.PI, Math.PI * 2, { seed: 8 }), SCRIB(P, { gap: 16 * s, seed: 9 })];
}
function field(i, t) {   // a label written as it is said, then its box
  const y = fy(i); write(FIELDS[i], FX + FW - 30, y, t, tF(i), dF(i), { sz: 62, align: 'right' }); drawn(R(FX + 24, y + 28, FW - 48, 92, { r: 18, seed: i * 3 + 1 }), t, tF(i) + dF(i) * 0.6, 0.3);
}
function buyer(t) {
  const gone = t > T_GONE, x = gone ? PX + (t - T_GONE) * 1500 : PX, shock = t > wt(6) - 0.05;
  const o = { f: gone ? 1 : -1, walk: gone ? t * 18 : undefined, face: { eyes: shock ? 'wide' : 'dot', mouth: shock ? 'o' : 'smile', look: shock ? [-0.6, -0.4] : [-0.3, 0] },
    arms: gone ? [[0.6, 0.5], [-0.5, 0.4]] : [[0.25, 0.1], [0.65, -0.9]], hold: gone ? null : (S, h) => S.push(...bag(h[0] - 10, h[1] + 8, 1.15)) };
  const S = person(x, PY, PS, o); drawn(S, t, 0.02, 0.85, { ease: eo });
  if (shock && !gone) { write('؟', x + 190, PY - 760, t, wt(6), 0.18, { sz: 150 }); drawn(poly([[x - 140, PY - 680], [x - 155, PY - 645], [x - 140, PY - 628], [x - 125, PY - 645], [x - 140, PY - 680]], { w: 6 }), t, wt(6) + 0.1, 0.15); }
  if (t > 1.6 && t < 3.4) {   // the shop's question, in a bubble from off the board
    drawn([E(x - 250, 1800, 250, 110, { seed: 61 }), poly([[x - 420, 1870], [x - 620, 1960], [x - 360, 1895]], { seed: 62 })], t, wt(2) - 0.15, 0.35, { t1: 3.15 });
    write('اسم جدّك؟', x - 250, 1828, t, wt(5) - 0.1, 0.45, { sz: 76, hi: [1], t1: 3.15 });
  }
  if (gone) for (let k = 0; k < 3; k++) mstroke([[x - 140 - k * 30, PY - 420 + k * 120], [x - 300 - k * 40, PY - 420 + k * 120]], 2, COL.ob, 7);
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.5, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) {
    const c = kf(t, CAM, eio);
    await world(c, () => {
      board();
      if (t < 11.6) buyer(t);
      const longForm = t < T_ER + D_ER;
      if (t > 3.5) {   // the form: a top line, sides that grow with it, the fields
        drawn(L(FX, FY, FX + FW, FY, { seed: 2 }), t, 3.5, 0.3);
        const bot = longForm ? lerp(FY, 4330, clamp((t - 3.6) / (T_BTN + 0.4 - 3.6))) : 2860;
        if (bot > FY + 10) { mstroke(L(FX, FY, FX, bot, { seed: 3, ov: 0 }).pts, 99, COL.ob, MK); mstroke(L(FX + FW, FY, FX + FW, bot, { seed: 4, ov: 0 }).pts, 99, COL.ob, MK); }
        for (let i = 0; i < (longForm ? 9 : 2); i++) field(i, t);
        if (longForm) { drawn(R(300, 4130, 460, 130, { r: 28, seed: 21 }), t, T_BTN, 0.35); write('اطلب', 530, 4220, t, T_BTN + 0.3, 0.25, { sz: 66 }); drawn(L(FX, 4330, FX + FW, 4330, { seed: 5 }), t, T_BTN + 0.3, 0.25); }
        else { drawn(L(FX, 2860, FX + FW, 2860, { seed: 6 }), t, T_NB + 0.35, 0.25); }
      }
      if (t > T_ER - 0.1 && t < T_ER + D_ER + 0.05) erase(t, T_ER, D_ER, 70, 2600, 960, 1150, 4);
      if (t > T_NB) {   // the new button, right under the phone field
        const P = RECTP(300, 2650, 460, 140, 10); drawn(SCRIB(P, { gap: 17, seed: 31 }), t, T_NB + 0.25, 0.4); drawn(R(300, 2650, 460, 140, { r: 30, seed: 32 }), t, T_NB, 0.3);
        write('اطلب', 530, 2745, t, T_NB + 0.55, 0.25, { sz: 70 });
        // he comes back and taps it
        const k = eo(seg(t, T_IN, T_IN + 0.5)), x = lerp(1700, 1000, k), tap = t > T_TAP - 0.2;
        if (t > T_IN) drawn(person(x, 2900, 1.3, { f: -1, walk: k < 1 ? t * 18 : undefined, face: { mouth: tap ? 'grin' : 'smile', eyes: tap ? 'shut' : 'dot', look: [-0.5, 0] }, arms: [[0.2, 0.1], tap ? [1.75, 0.1] : [0.3, -0.2]], seed: 77 }), t, T_IN, 0.35);
        if (tap) { const p = seg(t, T_TAP, T_TAP + 0.4); if (p < 1) { ctx.save(); ctx.globalAlpha *= 1 - p; ctx.strokeStyle = COL.pu; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(740, 2700, 30 + p * 90, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
          drawn(CHECK(228, 2720, 80, { col: COL.pu }), t, T_TAP + 0.1, 0.3); }
        // the rest, after the sale
        drawn(R(190, 2990, 700, 300, { seed: 41 }), t, wt(26) - 0.2, 0.45); drawn(ARROW(300, 2770, 150, 3060, { bend: -0.25, seed: 42 }), t, wt(27) - 0.1, 0.35);
        write('والباقي بعد البيعة.', 540, 3085, t, wt(26) - 0.1, 1.2, { sz: 72, hi: [2] });
        write('الإيميل · المدينة · الحي…', 540, 3215, t, wt(28) + 0.1, 0.5, { sz: 50, col: COL.mu });
      }
      if (t > 15.5) boardTag(t, wt(29), T_TAMM, 2300, 820);
    });
    // screen captions
    if (t < 3.45) { say({ s: 'جاهز يشتري…', i: 0 }, 540, 330, t, { sz: 104 }); say({ s: 'وانت تسأله عن اسم جدّه؟', i: 2, hi: [4] }, 540, 470, t, { sz: 96 }); }
    if (t > 8.6 && t < 11.25) { veil(140, 600, seg(t, 8.6, 8.9) * 0.92 * (1 - seg(t, 11.0, 11.25))); say({ s: 'وقبل ما يوصل للزر،', i: 14 }, 540, 320, t, { sz: 92, t1: 11.0 }); say({ s: 'راح.', i: 18, hi: [0], sz: 120, d: 0.25 }, 540, 470, t, { t1: 11.0 }); }
    if (t > 11.2 && t < 14.3) { say({ s: 'اطلب بس اللي تحتاجه', i: 19, hi: [1] }, 540, 300, t, { sz: 92, t1: 14.0 }); say({ s: 'عشان توصّل الطلب،', i: 23 }, 540, 420, t, { sz: 92, t1: 14.0 }); }
  },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, chime, tick, clap, stab, whoosh, RT } = k, B = 0.48;
    k.penTrack(0.09);
    for (let b = 0, t = 0; t < 3.3; b++, t += B / 2) { hat(t, 0.035); if (b % 2 === 0) kick(t, 0.32); if (b % 4 === 2) snap(t, 0.1); }
    stab(0, 'C', 0.04, 0.35); thud(wt(6), 0.35); osc('sine', 500, 900, wt(6) + 0.02, 0.18, 0.05, 0.004);
    for (let i = 0; i < 9; i++) { pop(tF(i), 500 + i * 60, 0.06); }
    for (let b = 0, t = 3.5; t < 8.7; b++, t += B) { kick(t, b % 2 ? 0.22 : 0.34); hat(t + B / 2, 0.035); if (b % 2) snap(t, 0.1); const ch = ['A', 'F', 'C', 'G'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.12); }
    whoosh(8.0, 0.75, 0.22, false); swish(T_BTN + 0.1, 0.6, 0.25); osc('sine', 400, 120, T_BTN + 0.2, 0.7, 0.05, 0.05);
    pop(T_BTN + 0.3, 300, 0.08); osc('sine', 700, 220, T_GONE, 0.45, 0.06, 0.004); for (let i = 0; i < 4; i++) tick(T_GONE + 0.05 + i * 0.08, 900 - i * 80, 0.05);
    for (let b = 0, t = 12.2; t < T_TAMM - 1.0; b++, t += B) { kick(t, b % 2 ? 0.24 : 0.36); hat(t + B / 2, 0.04); if (b % 2) snap(t, 0.12); const ch = ['C', 'G', 'A', 'F'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.13); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2); }
    pop(T_TAP, 800, 0.12); chime(T_TAP + 0.1, 1567.98, 0.05); pluck(T_TAP + 0.12, 1046.5, 0.05);
    swish(15.55, 0.35, 0.25);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
