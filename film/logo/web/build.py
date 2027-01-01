"""Web logo loop: the symbol as a small, silent, seamless animation for websites and platforms.
Both paths are read from the original SVG (brand/production/logo), never redrawn; the blade only moves along its own 45 degrees.
A text caret (say it) blinks inside the blade's footprint, so the arriving blade (tamm it) covers it: no fade, no morph.
Outputs: animated SVGs (loop and once, for dark and light backgrounds, transparent) and a Lottie file. render.mjs makes the MP4, WebM and GIFs."""
import re, json, math
ROOT = '/home/user/Digitalagent'
src = open(f'{ROOT}/brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg').read()
T, BLADE = re.findall(r' d="([^"]+)"', src)
PURPLE, WHITE, INK = '#6C35FF', '#FFFFFF', '#09090D'
W, H = 600, 721
r2 = math.sqrt(2)
def pt(p, q): return ((p + q) / r2, (q - p) / r2)          # p along the blade, q across it
P0, P1, Q0, Q1 = -298, 260, 575, 742                        # the blade's channel, a little wider than the blade
CH = [pt(P0, Q0), pt(P0, Q1), pt(P1, Q1), pt(P1, Q0)]
D = 540 / r2                                                # travel that hides the whole blade
CARET = (412, 430, 26, 160, 5)                              # x, y, w, h, radius: inside the blade's footprint
LOOP = 5.0
# loop: seconds → (blade 0 = hidden, 1 = locked) and caret on/off
OUT = (2.0, 2.5); IN = (4.0, 4.75); BLINK = [(2.9, 3.2), (3.5, 3.75)]     # caret off intervals
ONCE_IN = (1.0, 1.75); ONCE_BLINK = [(0.35, 0.6)]
pc = lambda t, d: f'{t / d * 100:.3f}%'
def css(once):
    d = ONCE_IN[1] if once else LOOP
    hid, home = f'translate({-D:.2f}px,{D:.2f}px)', 'translate(0,0)'
    if once:
        k = f'0%,{pc(ONCE_IN[0], d)}{{transform:{hid};animation-timing-function:cubic-bezier(.22,1,.36,1)}}100%{{transform:{home}}}'
        blink = ONCE_BLINK; n = '1'
    else:
        k = (f'0%,{pc(OUT[0], d)}{{transform:{home};animation-timing-function:cubic-bezier(.65,0,.35,1)}}'
             f'{pc(OUT[1], d)},{pc(IN[0], d)}{{transform:{hid};animation-timing-function:cubic-bezier(.22,1,.36,1)}}'
             f'{pc(IN[1], d)},100%{{transform:{home}}}')
        blink = BLINK; n = 'infinite'
    c = '0%{opacity:1}' + ''.join(f'{pc(a - .001, d)}{{opacity:1}}{pc(a, d)}{{opacity:0}}{pc(b - .001, d)}{{opacity:0}}{pc(b, d)}{{opacity:1}}' for a, b in blink) + '100%{opacity:1}'
    return (f'.b{{animation:b {d}s {n} both}}.c{{animation:c {d}s {n} both}}'
            f'@keyframes b{{{k}}}@keyframes c{{{c}}}'
            '@media (prefers-reduced-motion:reduce){.b,.c{animation:none}}')
def svg(ink, once, bg=None):
    ch = ' '.join(f'{x:.2f},{y:.2f}' for x, y in CH)
    x, y, w, h, r = CARET
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="SayTamm"><title>SayTamm</title>'
            f'<style>{css(once)}</style><defs><clipPath id="ch"><polygon points="{ch}"/></clipPath></defs>'
            f'<path fill="{ink}" fill-rule="evenodd" d="{T}"/>'
            f'<g clip-path="url(#ch)"><rect class="c" x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{PURPLE}"/>'
            f'<path class="b" fill="{PURPLE}" fill-rule="evenodd" d="{BLADE}"/></g></svg>')
for name, ink in (('OnDark', WHITE), ('OnLight', INK)):
    open(f'out/SayTamm_Logo_Loop_{name}.svg', 'w').write(svg(ink, False))
    open(f'out/SayTamm_Logo_Once_{name}.svg', 'w').write(svg(ink, True))

# ---- Lottie (30 fps), same timing. The channel is a static matte over the moving blade and caret.
FR = 30
def shape(d):
    tok = re.findall(r'[MCLZ]|-?\d+(?:\.\d+)?', d); i = 0; v, ii, oo = [], [], []; cmd = None
    while i < len(tok):
        if tok[i] in 'MCLZ': cmd = tok[i]; i += 1
        if cmd == 'Z': continue
        if cmd == 'M' or cmd == 'L':
            p = [float(tok[i]), float(tok[i + 1])]; i += 2; v.append(p); ii.append([0, 0]); oo.append([0, 0])
            if cmd == 'M': cmd = 'L'
        else:
            a, b, c, e, x, y = map(float, tok[i:i + 6]); i += 6
            oo[-1] = [a - v[-1][0], b - v[-1][1]]; v.append([x, y]); ii.append([c - x, e - y]); oo.append([0, 0])
    if v[0] == v[-1]: ii[0] = ii[-1]; v.pop(); ii.pop(); oo.pop()
    rd = lambda a: [[round(p[0], 2), round(p[1], 2)] for p in a]
    return dict(ty='sh', ks=dict(a=0, k=dict(c=True, v=rd(v), i=rd(ii), o=rd(oo))))
def col(h): return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)] + [1]
fill = lambda h: dict(ty='fl', c=dict(a=0, k=col(h)), o=dict(a=0, k=100), r=2)
tr = dict(ty='tr', p=dict(a=0, k=[0, 0]), a=dict(a=0, k=[0, 0]), s=dict(a=0, k=[100, 100]), r=dict(a=0, k=0), o=dict(a=0, k=100))
grp = lambda *s: dict(ty='gr', it=[*s, tr])
def layer(ind, name, shapes, p=None, o=None, **x):
    return dict(ddd=0, ind=ind, ty=4, nm=name, sr=1, ip=0, op=FR * LOOP, st=0, bm=0, shapes=shapes,
                ks=dict(o=o or dict(a=0, k=100), r=dict(a=0, k=0), p=p or dict(a=0, k=[0, 0, 0]), a=dict(a=0, k=[0, 0, 0]), s=dict(a=0, k=[100, 100, 100])), **x)
f = lambda t: round(t * FR)
ease = lambda c: dict(o=dict(x=[c[0]], y=[c[1]]), i=dict(x=[c[2]], y=[c[3]]))
home, hid = [0, 0, 0], [round(-D, 2), round(D, 2), 0]
E1, E2 = (.65, 0, .35, 1), (.22, 1, .36, 1)
pos = dict(a=1, k=[dict(t=0, s=home, h=1), dict(t=f(OUT[0]), s=home, **ease(E1)), dict(t=f(OUT[1]), s=hid, h=1), dict(t=f(IN[0]), s=hid, **ease(E2)), dict(t=f(IN[1]), s=home)])
op = dict(a=1, k=[dict(t=0, s=[100], h=1)] + [k for a, b in BLINK for k in (dict(t=f(a), s=[0], h=1), dict(t=f(b), s=[100], h=1))])
poly = dict(ty='sh', ks=dict(a=0, k=dict(c=True, v=[[round(x, 2), round(y, 2)] for x, y in CH], i=[[0, 0]] * 4, o=[[0, 0]] * 4)))
x, y, w, h, r = CARET
caret = dict(ty='rc', p=dict(a=0, k=[x + w / 2, y + h / 2]), s=dict(a=0, k=[w, h]), r=dict(a=0, k=r))
for name, ink in (('OnDark', WHITE), ('OnLight', INK)):
    lot = dict(v='5.7.4', fr=FR, ip=0, op=FR * LOOP, w=W, h=H, nm='SayTamm logo loop', ddd=0, assets=[], layers=[
        layer(1, 'channel', [grp(poly, fill(PURPLE))], td=1), layer(2, 'blade', [grp(shape(BLADE), fill(PURPLE))], p=pos, tt=1),
        layer(3, 'channel', [grp(poly, fill(PURPLE))], td=1), layer(4, 'caret', [grp(caret, fill(PURPLE))], o=op, tt=1),
        layer(5, 'T', [grp(shape(T), fill(ink))])])
    json.dump(lot, open(f'out/SayTamm_Logo_Loop_{name}.lottie.json', 'w'), separators=(',', ':'))
print('ok', LOOP, 's')
