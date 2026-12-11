import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
exec(open('/tmp/w/hr/warzywa1.py').read().split('with open(')[0])  # cebula, ziemniak z v1
KEEP = {k: OUT[k] for k in ('n_ziemniak', 'n_cebula')}
OUT = {}
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
# Marchewka: krótsza i grubsza, nać z 3 liści
c = C(28, 29)
P0, P1 = (19, 9), (6, 26)
body(c, P0, P1, lambda t: 0.6 + 6.4 * (1 - t) ** 0.85 * min(1, 0.75 + t * 6))
ux, uy = (P1[0] - P0[0]) / 21.4, (P1[1] - P0[1]) / 21.4
for t, side in ((0.22, 1), (0.38, -1), (0.55, 1), (0.7, -1)):
    px, py = P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t; r = 0.6 + 6.4 * (1 - t) ** 0.85
    for k in range(max(2, int(r * 0.6))):
        x = round(px + side * (r - k) * 0.79); y = round(py + side * (r - k) * 0.6)
        if c.get(x, y) in ('a', 'b', 'c'): c.set(x, y, 'd')
blade(c, (21, 8), (15, 0), 1.6, (16, 5)); blade(c, (21, 8), (23, 0), 1.6, (21, 3)); blade(c, (21, 8), (27, 5), 1.5, (25, 5))
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'd'))
save('n_marchewka', c, dict(a='#ffb04a', b='#ff7f1a', c='#e05a0a', d='#c94e0a', **GR))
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
# Papryka: ramiona u góry, 3 płaty u dołu, gruby ogonek
c = C(28, 29)
ins = lambda x, y: (any(((x - cx) / 4.6) ** 2 + ((y - 17.5) / 10) ** 2 <= 1 for cx in (10, 14, 18)) or ((x - 14) / 8.8) ** 2 + ((y - 12) / 5.5) ** 2 <= 1) and not (abs(x - 14) <= 1.5 and y < 8)
shade_fn(c, ins, 14, 16, 11, 11)
for x0, s in ((12, -1), (16, 1)):
    for y in range(10, 26):
        x = x0 + (round(s * (y - 10) * 0.08) if y > 18 else 0)
        if c.get(x, y) in ('a', 'b'): c.set(x, y, 'c')
c.fn(lambda x, y: (y >= 25 and x in (12, 16)) or (y >= 26 and x in (11, 12, 16, 17)), '.')
c.blk('w\nw\nw\nw', 5, 12); c.set(6, 10, 'w')
c.blk('''
.....GG
....GG.
....G..
.ggggggg.
ggggGgggg
.ggg.ggg.
''', 9, 2)
c.edge('#', ('g', 'G'), into=('a', 'b', 'c', 'w'))
save('n_papryka', c, dict(a='#ff6e5a', b='#f2302a', c='#c41a16', w='#ffffff', **GR))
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
# Kukurydza: prosta kolba z ziarnami, dwa liście u dołu
c = C(26, 29)
ins = lambda x, y: ((x - 13) / 6.2) ** 2 + ((y - 14) / 13) ** 2 <= 1
shade_fn(c, ins, 13, 14, 7, 13)
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] in ('a', 'b', 'c') and ((y - 1) % 3 == 0 or (x - 13) % 3 == 1): c.g[y][x] = {'a': 'b', 'b': 'd', 'c': 'e'}[c.g[y][x]]
blade(c, (13, 28), (3, 12), 3.2, (4, 24)); blade(c, (13, 28), (23, 12), 3.2, (22, 24))
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'd', 'e'))
save('n_kukurydza', c, dict(a='#fff48a', b='#ffd42a', c='#f0a810', d='#e8a812', e='#c88208', **GR))
OUT.update(KEEP)
with open('/tmp/w/hr/warzywa.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
