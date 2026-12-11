import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
exec(open('/tmp/w/hr/warzywa1.py').read().split('with open(')[0])  # cebula, ziemniak z v1
KEEP = {k: OUT[k] for k in ('n_ziemniak', 'n_cebula')}
OUT = {}
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
# Marchewka wg wzoru: gruba, zaokrąglony wierzch, 3 proste łodyżki nawki
c = C(31, 31)
P0, P1 = (19, 13), (4, 27)
L0 = math.hypot(P1[0] - P0[0], P1[1] - P0[1]); ux, uy = (P1[0] - P0[0]) / L0, (P1[1] - P0[1]) / L0; nx, ny = -uy, ux
for i, off in enumerate((-3.2, 0, 3.2)):
    sx, sy = P0[0] + nx * off - ux * 4, P0[1] + ny * off - uy * 4
    ln = (8, 9.5, 7.5)[i]
    tube(c, [(sx - ux * k / 4, sy - uy * k / 4) for k in range(int(ln * 4))], lambda t: 1.15, L='h', B='g', D='G')
body(c, P0, P1, lambda t: 0.4 + 6.6 * (1 - t) ** 0.95)
shade_fn(c, lambda x, y: ((x - P0[0]) ** 2 + (y - P0[1]) ** 2) <= 6.8 ** 2, P0[0] + ux * 6, P0[1] + uy * 6, 9, 9)
for t, side, n in ((0.12, 1, 3), (0.3, -1, 3), (0.45, 1, 2), (0.6, -1, 2), (0.25, 0.2, 2)):
    px, py = P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t; r = 0.4 + 6.6 * (1 - t) ** 0.95
    st = side * r * 0.75
    for k in range(n):
        x, y = round(px + nx * (st - side * k) ), round(py + ny * (st - side * k))
        if c.get(x, y) in ('a', 'b', 'c'): c.set(x, y, 'd')
c.edge('#', ('a', 'b', 'c', 'd'), into=('g', 'h', 'G'))
save('n_marchewka', c, dict(a='#ffb04a', b='#ff7f1a', c='#e05a0a', d='#9a3a08', **GR))
# Pomidor: spłaszczony, gwiazdka szypułki
c = C(28, 27)
ins = lambda x, y: ((x - 13.5) / 12) ** 2 + ((y - 15.5) / 9.5) ** 2 <= 1 and not (abs(x - 13.5) < 1.5 and y < 7)
shade_fn(c, ins, 13.5, 15.5, 12, 10)
c.blk('ww\nw', 5, 11); c.set(8, 9, 'w')
for p1, ctl in (((5, 8), (9, 7)), ((22, 8), (18, 7)), ((8, 11), (10, 9)), ((19, 11), (17, 9)), ((13.5, 12), (13.5, 10))):
    blade(c, (13.5, 7.5), p1, 1.2, ctl)
c.blk('.ss\n.ss\nss.', 12, 3)
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'w'))
save('n_pomidor', c, dict(a='#ff6e5a', b='#f2302a', c='#c41a16', w='#ffffff', s='#2f8a30', **GR))
# Ogórek: lekko wygięty, z paskami i kropkami
c = C(29, 26)
pts = bezpts((2, 17), (13, 25), (26, 8), 70)
tube(c, pts, lambda t: 4.8 * min(1, (min(t, 1 - t) / 0.1)) ** 0.45, stripe=lambda q, t: 'e' if abs(q - 0.15) < 0.12 and 0.12 < t < 0.88 else None)
for t, q in ((0.2, 0.5), (0.3, -0.3), (0.42, 0.55), (0.5, -0.2), (0.6, 0.45), (0.7, -0.35), (0.8, 0.4), (0.35, 0.1), (0.65, 0.05)):
    i = int(t * 70); px, py = pts[i]; tx, ty = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]; tl = math.hypot(tx, ty)
    nx, ny = -ty / tl, tx / tl
    if nx + ny > 0: nx, ny = -nx, -ny
    x, y = round(px + nx * q * 4.8), round(py + ny * q * 4.8)
    if c.get(x, y) in ('a', 'b', 'c', 'e'): c.set(x, y, 'k')
c.blk('ss\n.ss', 25, 5)
save('n_ogorek', c, dict(a='#7fd858', b='#36a23a', c='#1f7028', e='#5cc44a', k='#1a5a22', s='#6a8a2a'))
# Papryka wg wzoru: jaśniejszy płat z przodu, boki ciemniejsze, ogonek + duży liść
c = C(28, 29)
W = lambda y: 1 - 0.2 * math.exp(-((y - 18) / 3.5) ** 2)
sh = lambda x, y, cx, rx: ((x - 14 - (cx - 14) * W(y)) / (rx * W(y))) ** 2 + ((y - 17) / 10) ** 2 <= 1
for cx, rx, (L, B, D) in ((9.5, 5.4, ('b', 'b', 'c')), (18.5, 5.4, ('b', 'c', 'c'))):
    shade_fn(c, lambda x, y: sh(x, y, cx, rx), cx, 17, rx, 10, L, B, D)
shade_fn(c, lambda x, y: ((x - 14) / (4.8 * W(y))) ** 2 + ((y - 17.3) / 10.3) ** 2 <= 1, 14, 17.3, 4.8, 10.3, 'm', 'n', 'o')
c.edge('#', ('m', 'n', 'o'), into=('b', 'c'))
c.fn(lambda x, y: y < 8 and abs(x - 14) < 2, '.') if False else None
c.blk('ww\nww\nw\nw\nw', 11, 11)
c.blk('''
...GG
...gG
..gg.
.gg..
''', 11, 3)
blade(c, (15, 6), (25, 3), 2.4, (20, 2))
c.edge('#', ('g', 'G', 'h'), into=('b', 'c', 'm', 'n', 'o'))
save('n_papryka', c, dict(b='#f0302a', c='#c41a16', m='#ff8a78', n='#ff5a4a', o='#e0342a', w='#ffd0c8', **GR))
# Brokuł: guzowata korona + gruby jasny trzon z odnogami
c = C(28, 28)
tube(c, bezpts((14, 14), (14, 20), (14, 26), 20), lambda t: 2.8 + 1.0 * t, L='l', B='m', D='n')
blade(c, (14, 18), (8, 13), 1.4, (10, 17)); blade(c, (14, 18), (20, 13), 1.4, (18, 17))
c.fn(lambda x, y: c.g[y][x] in ('h', 'g', 'G'), 'm')
bumps = [(13.8, 3.8), (9, 5), (18.5, 5), (5.5, 9), (22, 9), (4.5, 13.5), (23, 13.5), (8.5, 15), (19, 15), (14, 15.5), (10, 9.5), (17.5, 9.5), (14, 9.5), (14, 6)]
for x, y in bumps:
    m = [(xx, yy) for yy in range(c.H) for xx in range(c.W) if (xx - x) ** 2 + (yy - y) ** 2 <= 3.4 ** 2]
    for xx, yy in m:
        d = ((xx - x) + (yy - y)) * 0.7071 / 3.4
        c.set(xx, yy, 'c' if d > 0.5 else ('a' if d < -0.4 else 'b'))
for x, y in ((8, 4), (12, 3), (17, 4), (5, 8), (21, 8), (9, 9), (13, 8), (17, 9), (4, 13), (22, 13), (8, 14), (13, 14), (18, 14)): c.set(x, y, 'w')
save('n_brokul', c, dict(a='#5cc85a', b='#2a9a3c', c='#17652a', w='#9ef08a', l='#e4f6b0', m='#b4e070', n='#7cb848'))
# Kukurydza wg wzoru: kolba po skosie, duży liść z przodu, jasny liść u dołu
c = C(29, 29)
an = math.atan2(-18, 14); ca, sa = math.cos(an), math.sin(an)
CX, CY = 16.5, 13.5
def rc(x, y): dx, dy = x - CX, y - CY; return dx * ca + dy * sa, -dx * sa + dy * ca
ins = lambda x, y: (rc(x, y)[0] / 12) ** 2 + (rc(x, y)[1] / 5.8) ** 2 <= 1
for y in range(c.H):
    for x in range(c.W):
        if not ins(x, y): continue
        u, v = rc(x, y); row = math.floor((v + 6) / 2.6); col = math.floor((u + 12 + (row % 2) * 1.3) / 2.6)
        lu = (u + 12 + (row % 2) * 1.3) - col * 2.6; lv = (v + 6) - row * 2.6
        ch = 'd' if (lu < 0.8 or lv < 0.8) else ('a' if (lu < 1.7 and lv < 1.7) else 'b')
        if v > 3 and ch == 'b': ch = 'c'
        c.set(x, y, ch)
# jasny liść z prawej-dołu
tube(c, bezpts((8, 25), (18, 23.5), (24, 18), 30), lambda t: 0.4 + 2.4 * math.sin(math.pi * min(1, t * 1.0)) ** 0.7, L='k', B='j', D='i')
c.edge('#', ('i', 'j', 'k'), into=('a', 'b', 'c', 'd'))
# duży liść z przodu: od dołu-lewo do ostrego czubka u góry
tube(c, bezpts((12, 4), (4, 13), (8, 25), 50), lambda t: 0.4 + 3.9 * t ** 0.75 * (1 if t < 0.85 else 1 - (t - 0.85) * 3), L='h', B='g', D='G')
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'd', 'i', 'j', 'k'))
c.blk('ss\nss', 3, 26)
save('n_kukurydza', c, dict(a='#fff2a0', b='#ffc83a', c='#f0a010', d='#c97a08', i='#a8d84a', j='#d4f080', k='#efffb0', s='#3a8a2a', **GR))
OUT.update(KEEP)
with open('/tmp/w/hr/warzywa.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
