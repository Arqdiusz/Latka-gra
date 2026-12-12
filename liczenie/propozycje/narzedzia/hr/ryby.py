import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (dict({'W': '#ffffff'}, **pal), c.txt())
def tube2(c, pts, rf, pick, only=None):
    n = len(pts)
    for y in range(c.H):
        for x in range(c.W):
            px_, py_ = x + 0.5, y + 0.5
            d, i = min(((px_ - a) ** 2 + (py_ - b) ** 2, i) for i, (a, b) in enumerate(pts))
            t = i / (n - 1); r = rf(t)
            if r <= 0 or d > r * r: continue
            if only is not None and c.g[y][x] not in only: continue
            i0, i1 = max(0, i - 1), min(n - 1, i + 1)
            tx, ty = pts[i1][0] - pts[i0][0], pts[i1][1] - pts[i0][1]; tl = math.hypot(tx, ty) or 1
            lx, ly = ty / tl, -tx / tl
            s = ((px_ - pts[i][0]) * lx + (py_ - pts[i][1]) * ly) / r
            ch = pick(t, s, x, y)
            if ch: c.g[y][x] = ch
def spans(c, d, ch):
    for y, ss in d.items():
        for x0, x1 in ss:
            for x in range(x0, x1 + 1): c.set(x, y, ch)
def shade3(c, only, cx, cy, R, L, B, D, lo=-0.5, hi=0.42):
    for y in range(c.H):
        for x in range(c.W):
            if c.g[y][x] in only:
                q = ((x + .5 - cx) + (y + .5 - cy)) * 0.7071 / R
                c.g[y][x] = D if q > hi else (L if q < lo else B)
BODY = ('a', 'b', 'c')
def eye2(c, x, y): c.blk('W#\n##', x, y)
def eye3(c, x, y): c.blk('W##\n###\n.#.', x, y)

# ---------- 1. Rybka klaun ----------
c = C(29, 29)
spans(c, {0: [(7, 10)], 1: [(6, 11), (14, 16)], 2: [(5, 17)]}, 'f')
spans(c, {16: [(5, 8), (13, 16)], 17: [(5, 7), (14, 16)]}, 'f')
spans(c, {4: [(23, 25)], 5: [(22, 26)], 6: [(21, 26)], 7: [(21, 26)], 8: [(21, 26)], 9: [(21, 25)], 10: [(21, 26)], 11: [(21, 26)], 12: [(21, 26)], 13: [(22, 26)], 14: [(23, 25)]}, 'f')
B = {3: (7, 14), 4: (4, 17), 5: (2, 19), 6: (1, 20), 7: (0, 20), 8: (0, 20), 9: (0, 20), 10: (0, 20), 11: (1, 20), 12: (2, 19), 13: (3, 18), 14: (5, 16), 15: (8, 13)}
spans(c, {y: [v] for y, v in B.items()}, 'a')
shade3(c, ('a',), 10, 9, 8, 'a', 'b', 'c')
bow = {3: 2, 4: 1, 13: 1, 14: 1, 15: 2}
for y, (x0, x1) in B.items():
    b = bow.get(y, 0)
    for xs, pat in ((5, '#WW#'), (12, '#WW#'), (19, '#W')):
        for i, ch in enumerate(pat):
            x = xs + i + (b if xs < 19 else 0)
            if x0 <= x <= x1: c.set(x, y, ch)
c.edge('#', BODY, into=('f',))
c.blk('W#\n##', 2, 6); c.set(1, 10, '#'); c.set(2, 10, '#')
save('r_klaun', c, dict(a='#ffb04a', b='#ff8c1a', c='#e8680c', f='#ffb347', W='#ffffff'))

# ---------- 2. Żabnica ----------
c = C(29, 29)
c.fn(lambda x, y: 20 <= x <= 26 and abs(y + .5 - 15.5) <= 2 + (x - 20) * 0.95 and not (x >= 25 and (y % 3) == 1), 'e')
c.ell(14.5, 8.0, 4.2, 2.4, 'e')
c.ell(12.5, 15.2, 10, 9, 'a')
shade3(c, ('a',), 12.5, 15, 8, 'a', 'b', 'c')
up = lambda x: 9.5 + (x - 1) * 0.5
lo = lambda x: 20.5 - (x - 1) * 0.6
c.fn(lambda x, y: 1 <= x <= 10 and up(x) < y + .5 < lo(x), 'm')
c.edge('#', ('m',), into=BODY + ('.',))
for x in range(0, 12):
    col = [y for y in range(29) if c.get(x, y) == 'm']
    if col:
        if x % 2 == 0: c.set(x, col[0], 'W')
        else: c.set(x, col[-1], 'W')
eye3(c, 10, 8)
c.ell(15.5, 17, 2.8, 2.2, 'e', only=BODY); c.edge('#', ('e',), into=BODY)
c.set(15, 17, '#'); c.set(16, 17, '#')
c.edge('#', BODY, into=('e',))
tube2(c, bezpts((12.5, 6.5), (10, 0.5), (4.5, 2.5), 30), lambda t: 0.55, lambda t, s, x, y: 'S')
c.ell(3.5, 3.5, 1.8, 1.8, 'y'); c.set(3, 3, 'Y')
save('r_zabnica', c, dict(a='#8cc8ff', b='#4f9df0', c='#2f6fc8', e='#a8dcff', m='#3a1f5c', W='#ffffff', S='#2f6fc8', y='#ffd23f', Y='#fff6b0'))

# ---------- 3. Konik morski (ręcznie) ----------
c = C(29, 29)
KON = """
......aaaa......
.....aaaaaa.....
....aaaaaaaa....
....aW#aaaaa....
.a..a##aaaaaa...
aaaaaaaaaaaaa...
.a..aaaaaaaaa...
......aaaaaaa...
.......aaaaaa...
......aaaaaaaff.
.....aaaaaaaafff
.....a###aaaafff
.....aaaaaaaafff
.....a###aaaaff.
......aaaaaaaa..
......a##aaaaa..
.......aaaaa....
........aaaa....
.........aaa....
.........aaa....
.........aa.....
....aaa..aa.....
...aa.aa.aa.....
...a...a.aa.....
...aa....aa.....
....aaaaaa......
"""
X0, Y0 = 5, 2
c.blk(KON, X0, Y0)
shade3(c, ('a',), 13, 12, 8, 'a', 'b', 'c')
c.edge('#', BODY, into=('f',))
for y in (1, 3, 5, 7, 15, 17, 19):
    xs = [x for x in range(29) if c.get(x, y + Y0) != '.']
    c.set(max(xs) + 2, y + Y0, '%')
for x in (6, 8): c.set(x + X0, Y0 - 2, '%')
save('r_konik', c, dict(a='#ffbe4a', b='#ff9a1f', c='#e07010', f='#fff0a8'))

# ---------- 4. Rybka żółta (ręcznie, z wierszy) ----------
c = C(29, 29)
BR = {0: (10, 13), 1: (8, 15), 2: (7, 16), 3: (6, 17), 4: (5, 18), 5: (4, 18), 6: (3, 19), 7: (2, 19), 8: (1, 19), 9: (0, 19), 10: (0, 19), 11: (1, 19), 12: (2, 19), 13: (3, 19), 14: (4, 18), 15: (5, 17), 16: (6, 16), 17: (7, 15), 18: (9, 13)}
TL = {5: (23, 24), 6: (22, 24), 7: (21, 24), 8: (20, 23), 9: (20, 22), 10: (20, 22), 11: (20, 22), 12: (20, 23), 13: (21, 24), 14: (22, 24), 15: (23, 24)}
spans(c, {19: [(9, 14)], 20: [(10, 13)]}, 'B')
spans(c, {y: [v] for y, v in TL.items()}, 't')
spans(c, {y: [v] for y, v in BR.items()}, 'a')
shade3(c, ('a',), 10, 9, 9, 'a', 'b', 'c')
XB = {3: 6, 4: 5, 5: 6, 6: 6, 7: 7, 8: 7, 9: 7, 10: 7, 11: 7, 12: 7, 13: 6, 14: 6, 15: 5, 16: 6}
for y, xb in XB.items():
    for x in range(0, xb): 
        if c.get(x, y) in BODY: c.set(x, y, 'W')
    if c.get(xb, y) in BODY: c.set(xb, y, '#')
for y in range(4, 16):
    bw = 1 if 8 <= y <= 12 else 0
    for x0 in (12, 14): c.set(x0 + bw, y, '#')
spans(c, {10: [(9, 11)], 11: [(8, 11)], 12: [(9, 10)]}, 'B')
c.edge('#', ('B',), into=BODY)
c.edge('#', BODY, into=('B', 't'))
c.blk('##\n##', 3, 8)
for (x, y) in ((22, 7), (22, 13), (21, 10)): c.set(x, y, 'u')
save('r_rybka', c, dict(a='#fff27a', b='#ffd93a', c='#f0b012', t='#ffe04a', u='#e8a812', W='#fff6ea', B='#6ab8f8'))

# ---------- 5. Przegrzebek ----------
c = C(29, 29)
cx, cy, RX, RY, NR, A0 = 13.5, 21.5, 13.2, 19, 7, 0.32
def ang(x, y): return math.atan2(-(y + .5 - cy) / RY, (x + .5 - cx) / RX)
def rad(x, y): return math.hypot((x + .5 - cx) / RX, (y + .5 - cy) / RY)
def edge_r(a):
    k = (a - A0) / (math.pi - 2 * A0) * NR
    return 0.9 + 0.1 * math.sin(math.pi * min(1, max(0, k % 1))) ** 0.5
c.fn(lambda x, y: A0 - 0.02 < ang(x, y) < math.pi - A0 + 0.02 and rad(x, y) <= edge_r(ang(x, y)), 'a')
spans(c, {20: [(8, 11), (16, 19)], 21: [(7, 11), (16, 20)], 22: [(7, 11), (16, 20)], 23: [(8, 19)], 24: [(10, 17)]}, 'e')
shade3(c, ('a',), 12, 10, 10, 'a', 'b', 'c')
for i in range(1, NR):
    a_ = A0 + (math.pi - 2 * A0) * i / NR
    for k in range(60):
        r = 0.22 + 0.62 * k / 59
        x, y = int(cx + r * RX * math.cos(a_)), int(cy - r * RY * math.sin(a_))
        if c.get(x, y) in BODY: c.set(x, y, '#')
c.edge('#', ('e',), into=BODY)
save('r_muszla', c, dict(a='#ffd6e6', b='#ffa6c6', c='#ec74a2', e='#ff8ab4'))

# ---------- 6. Krewetka (v3: otwarte C, głowa u góry z lewej) ----------
c = C(29, 29)
cx, cy, R = 15, 14, 6.8
pts = [(6 + i * (cx - 6) / 30, cy - R) for i in range(30)]
pts += [(cx + R * math.cos(math.radians(a)), cy + R * math.sin(math.radians(a))) for a in [-90 + i * 1.5 for i in range(121)]]
pts += [(cx - i * 0.12, cy + R) for i in range(1, 26)]
n = len(pts)
TB = [0.17, 0.30, 0.43, 0.56, 0.69, 0.81]
def kpick(t, s, x, y):
    if t < 0.06: return 'h'
    for tb in TB:
        if abs(t - tb) < 0.011: return '#'
    k = sum(1 for tb in TB if t > tb)
    return 'a' if k % 2 == 0 else 'b'
tube2(c, pts, lambda t: 4.0 - 2.0 * t, kpick)
c.ell(5.2, 7.6, 3.6, 3.3, 'h')
spans(c, {7: [(0, 2)], 8: [(0, 2)]}, 'h')
ex, ey = pts[-1]
spans(c, {18: [(9, 10)], 19: [(7, 10)], 20: [(5, 10)], 21: [(6, 9)], 22: [(7, 10)], 23: [(5, 10)], 24: [(7, 10)], 25: [(9, 10)]}, 'f')
c.edge('#', ('a', 'b'), into=('h', 'f'))
c.blk('W#\n##', 4, 6)
c.g = [['.', '.', '.'] + r[:-3] for r in c.g]
ant = [(3, 6), (2, 6), (1, 5), (0, 4), (0, 3), (1, 2), (2, 1), (3, 1), (4, 1), (5, 0)] + [(x, 0) for x in range(6, 20)] + [(20, 1)]
ant2 = [(3, 5), (2, 4), (2, 3), (3, 2)] + [(x, 2) for x in range(4, 8)] + [(x, 2) for x in range(8, 16)] + [(16, 3)]
for p in ant + ant2:
    if c.get(*p) == '.': c.set(p[0], p[1], '%')
for x in (11, 13, 15):
    c.set(x, 13, '%'); c.set(x, 14, '%'); c.set(x - 1, 15, '%')
save('r_krewetka', c, dict(a='#ffb07a', b='#ff9055', h='#ff7040', f='#ff7a48'))

# ---------- 2b. Zielona rybka ----------
c = C(29, 29)
c.ell(14, 5.8, 8.5, 5.2, 'y'); c.ell(14.5, 20.3, 7.5, 4.6, 'y')
c.fn(lambda x, y: 21 <= x <= 27 and abs(y + .5 - 13) <= 1.4 + (x - 21) * 0.9 and not (x >= 26 and abs(y + .5 - 13) < 2.2), 'y')
c.ell(11, 13, 10, 7.6, 'a')
shade3(c, ('a',), 11, 12, 9, 'a', 'b', 'c')
c.edge('#', BODY, into=('y',))
c.fn(lambda x, y: c.get(x, y) == 'y' and x % 3 == 0 and not 21 <= x, 'u')
c.fn(lambda x, y: c.get(x, y) == 'y' and x >= 21 and (y - 13) % 3 == 0 and x > 22, 'u')
c.fn(lambda x, y: c.get(x, y) in BODY and abs(x + .5 - (9.5 - 0.06 * (y + .5 - 13) ** 2)) < 0.55 and 7 <= y <= 18, '#')
spans(c, {11: [(12, 13)], 12: [(12, 15)], 13: [(12, 16)], 14: [(12, 15)], 15: [(12, 13)]}, 'y')
for (x, y) in ((14, 12), (15, 13), (14, 14)): c.set(x, y, 'u')
c.edge('#', ('y', 'u'), into=BODY)
c.blk('W#\n##', 4, 10)
c.set(1, 15, '#'); c.set(2, 16, '#')
save('r_ziel', c, dict(a='#9ff0a8', b='#55d46c', c='#2fa64c', y='#ffe45a', u='#f0a020'))

# ---------- 7. Rozgwiazda ----------
c = C(29, 29)
cx, cy, Ro, Ri, rot = 14, 14.8, 13.4, 6.4, math.radians(-10)
P = []
for k in range(10):
    a = rot - math.pi / 2 + k * math.pi / 5; r = Ro if k % 2 == 0 else Ri
    P.append((cx + r * math.cos(a), cy + r * math.sin(a)))
def inpoly(x, y):
    ins = False
    for i in range(10):
        (x1, y1), (x2, y2) = P[i], P[(i + 1) % 10]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1): ins = not ins
    return ins
c.fn(lambda x, y: inpoly(x + .5, y + .5), 'a')
shade3(c, ('a',), cx, cy, 10, 'a', 'b', 'c')
for k in range(5):
    a = rot - math.pi / 2 + k * 2 * math.pi / 5
    for r in (4.2, 5.0, 7.4, 8.2, 10.4):
        c.set(int(cx + r * math.cos(a)), int(cy + r * math.sin(a)), 'd')
c.ell(cx, cy, 2.9, 2.9, '#'); c.ell(cx, cy, 2.2, 2.2, 'y'); c.ell(cx - .5, cy - .5, 1.0, 1.0, 'p')
save('r_rozgwiazda', c, dict(a='#7de39a', b='#3ec46a', c='#24964c', d='#1d7a3c', y='#ffe14a', p='#ff7aa8'))

# ---------- 8. Orka (ręcznie) ----------
c = C(29, 29)
c.blk("""
...............k.........
..............kk.........
.............kkk.........
........kkkkkkkk.........
.....kkkkkkkkkkkk........
...kkkkkWWWkkkkkkk.......
.kkkkkkkkWWkkkkkkkk......
kkkkkkkkkkkkkkkkkkkk.....
k####kkkkkkkkkkkkkkkk....
.WWWWWWkkkkkkkkkkkkkkk...
..WWWWWWWWkkkkkkkkkkkk...
....WWWWWWWWkkkkkkkkkkk..
......kkkWWWWWkkkkkkkkk..
......kkk..WWWWWkkkkkkk..
.......kk....WWWWkkkkkk..
...............WWWkkkkk..
................WWkkkkk..
.................Wkkkk...
.................kkkkk...
.................kkkk....
.................kkkk....
................kkkkk....
...............kkk.kkk...
.............kkkk...kkkk.
............kkk.......kkk
""", 1, 2)
save('r_orka', c, dict(k='#3a4866', W='#ffffff'))

with open('/tmp/w/hr/ryby.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
