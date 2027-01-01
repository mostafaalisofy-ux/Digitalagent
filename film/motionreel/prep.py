#!/usr/bin/env python3
"""Prep (repo root): Satoshi 900 outlines of the film's words, the cut pieces of "Build it.", the official logo paths as polygons, client work at card size and client clips as frames.
Output: handover/launch-film/motionreel/work (not in git: outlines and client files stay off the repository)."""
import json, math, os, random, re, subprocess
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon, LineString, MultiPolygon
from shapely.ops import unary_union, split
from shapely import affinity
O = 'handover/launch-film/motionreel/work'; os.makedirs(O, exist_ok=True)
FONT = f'{O}/S900.ttf'  # official file from Fontshare (satoshi@900), unmodified
if not os.path.exists(FONT):
    css = subprocess.run(['curl', '-s', 'https://api.fontshare.com/v2/css?f[]=satoshi@900'], capture_output=True, text=True).stdout
    subprocess.run(['curl', '-s', '-o', FONT, 'https:' + re.search(r"url\('([^']+\.ttf)'", css)[1]], check=True)
tt = TTFont(FONT); gs = tt.getGlyphSet(); order = tt.getGlyphOrder(); face = hb.Face(hb.Blob.from_file_path(FONT)); hf = hb.Font(face); UP = face.upem

def flat(rec, n=12):
    cs, c, p = [], [], (0, 0)
    for op, a in rec:
        if op == 'moveTo': c = [a[0]]; p = a[0]
        elif op == 'lineTo': c.append(a[0]); p = a[0]
        elif op == 'qCurveTo':
            pts = list(a); on = []
            if pts[-1] is None:  # a contour made of off-curve points only (the dot)
                pts = pts[:-1]; p = ((pts[-1][0] + pts[0][0]) / 2, (pts[-1][1] + pts[0][1]) / 2); c = [p]; pts.append(p)
            for i in range(len(pts) - 1): on.append((pts[i], ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2) if i < len(pts) - 2 else pts[-1]))
            for q, e in on:
                for k in range(1, n + 1): t = k / n; c.append(((1 - t) ** 2 * p[0] + 2 * t * (1 - t) * q[0] + t * t * e[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * q[1] + t * t * e[1]))
                p = e
        elif op == 'curveTo':
            b, d, e = a
            for k in range(1, n + 1): t = k / n; u = 1 - t; c.append((u ** 3 * p[0] + 3 * u * u * t * b[0] + 3 * u * t * t * d[0] + t ** 3 * e[0], u ** 3 * p[1] + 3 * u * u * t * b[1] + 3 * u * t * t * d[1] + t ** 3 * e[1]))
            p = e
        elif op in ('closePath', 'endPath'):
            if len(c) > 2: cs.append(c)
    return cs

def parts(cs, s=1):
    """contours -> [{o: outer, h: [holes]}], counter-clockwise outers"""
    P = sorted((Polygon(c).buffer(0) for c in cs), key=lambda p: -p.area); out = []
    for p in P:
        host = next((q for q in out if q.contains(p.representative_point())), None)
        if host is not None: out[out.index(host)] = host.difference(p)
        else: out.append(p)
    return out

def dump(p, s=1):
    f = lambda r, ccw: [[round(x * s, 5), round(y * s, 5)] for x, y in (list(r.coords)[:-1] if r.is_ccw == ccw else list(r.coords)[:-1][::-1])]
    return {'o': f(p.exterior, True), 'h': [f(h, False) for h in p.interiors]}

def word(text):
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(hf, b); x = 0; G = []
    for i, q in zip(b.glyph_infos, b.glyph_positions):
        pen = DecomposingRecordingPen(gs); gs[order[i.codepoint]].draw(pen); P = parts(flat(pen.value)); ch = text[i.cluster]
        if P: u = unary_union(P); G.append({'ch': ch, 'x': (x + q.x_offset) / UP, 'adv': q.x_advance / UP, 'b': [round(v / UP, 5) for v in u.bounds], 'p': [dump(p, 1 / UP) for p in P], '_': P})
        x += q.x_advance
    return G, x / UP

W = {}; raw = {}
for k, s in {'say': 'Say it.', 'shape': 'Shape it.', 'build': 'Build it.', 'launch': 'Launch it.', 'measure': 'Measure it.', 'tag': 'Say it. Tamm it.'}.items():
    G, w = word(s); raw[k] = G; W[k] = {'w': w, 'g': [{a: b for a, b in g.items() if a != '_'} for g in G]}

# "Build it." cut along 45 degree lines (the logo's own axis) and across them
random.seed(7); F = []
for gi, g in enumerate(raw['build'][:-1]):
    for P in g['_']:
        P = affinity.scale(affinity.translate(P, g['x'] * UP, 0), 1 / UP, 1 / UP, origin=(0, 0)); cuts = []
        c = -2.0 + random.random() * .1
        while c < 6: cuts.append(LineString([(c, -1), (c + 3, 2)])); c += random.uniform(.19, .34)
        todo = [P]
        for l in cuts: todo = [q for t in todo for q in (split(t, l).geoms if t.intersects(l) else [t])]
        fin = []
        for q in todo:
            x0, y0, x1, y1 = q.bounds; d = math.hypot(x1 - x0, y1 - y0)
            if d > .42:
                m = q.centroid; off = random.uniform(-.06, .06); l = LineString([(m.x - 2 + off, m.y + 2 + off), (m.x + 2 + off, m.y - 2 + off)]); fin += list(split(q, l).geoms)
            else: fin.append(q)
        big = [q for q in fin if q.area > .0016]; small = [q for q in fin if q.area <= .0016]
        for s in small:  # slivers join a neighbour
            i = max(range(len(big)), key=lambda i: big[i].buffer(1e-4).intersection(s.buffer(1e-4)).area); u = big[i].buffer(1e-5).union(s.buffer(1e-5)).buffer(0)
            if u.geom_type == 'Polygon': big[i] = u
        for q in big:
            for z in (q.geoms if isinstance(q, MultiPolygon) else [q]): F.append({'g': gi, 'c': [round(z.centroid.x, 5), round(z.centroid.y, 5)], **dump(z.simplify(2e-4))})
print('fragments', len(F))

# logo: the two official paths, flattened finely, never altered
svg = open('brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg').read(); L = []
for d in re.findall(r' d="([^"]+)"', svg):
    tok = re.findall(r'[MLCZ]|-?\d+\.?\d*', d); i = 0; rec = []; cmd = None
    while i < len(tok):
        if tok[i].isalpha(): cmd = tok[i]; i += 1
        if cmd == 'Z': rec.append(('closePath', ())); cmd = None; continue
        n = {'M': 1, 'L': 1, 'C': 3}[cmd]; a = [(float(tok[i + 2 * j]), -float(tok[i + 2 * j + 1])) for j in range(n)]; i += 2 * n
        rec.append(({'M': 'moveTo', 'L': 'lineTo', 'C': 'curveTo'}[cmd], a)); cmd = 'L' if cmd == 'M' else cmd
    L.append([dump(p, 1 / 721) for p in parts(flat(rec, 6))])
json.dump({'words': W, 'frags': F, 'logo': {'T': L[0], 'B': L[1]}}, open(f'{O}/shapes.json', 'w'), separators=(',', ':'))

# client work (owner-approved pieces already on the website): whole pieces, own aspect
C = 'altopiano-2 chery-launch-1 niimee-visual-2 jora-identity-1 celixi-skin-1 zahid-1 siyaq-1 altopiano-3 niimee-post-1 cleanbasket-1 celixi-hair-4 chery-launch-3 beautylab-1 techhive-post-1 niimee-visual-3 jora-identity-2 zahid-2 altopiano-4 chery-post-1 celixi-skin-4 niimee-post-3 bitumat-1 cleanbasket-2 altopiano-1'.split()
os.makedirs(f'{O}/cards', exist_ok=True); A = {}
for c in C:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'site/public/work/{c}.webp', '-vf', "scale='min(760,iw)':-2", '-q:v', '2', f'{O}/cards/{c}.jpg'], check=True)
    w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f'{O}/cards/{c}.jpg'], capture_output=True, text=True).stdout.strip().split(',')[:2]); A[c] = w / h
V = {'fire': ('altopiano/fire', 3), 'chery': ('chery/chery-a2', 2), 'build': ('techhive/the-build', .5), 'jora': ('jora/jora-0605', .4), 'pasta': ('altopiano/pasta', 1)}
for n, (v, ss) in V.items():
    os.makedirs(f'{O}/seq/{n}', exist_ok=True); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', '4.2', '-i', f'site/public/media/work-motion/{v}.mp4', '-vf', 'fps=30,scale=432:-2', '-q:v', '3', f'{O}/seq/{n}/%03d.jpg'], check=True)
json.dump({'cards': A, 'seq': {n: len(os.listdir(f'{O}/seq/{n}')) for n in V}}, open(f'{O}/media.json', 'w')); print(A, {n: len(os.listdir(f'{O}/seq/{n}')) for n in V})
