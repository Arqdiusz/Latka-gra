import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
exec(open('/tmp/w/hr/warzywa1.py').read().split('with open(')[0])  # cebula, ziemniak z v1
KEEP = {k: OUT[k] for k in ('n_ziemniak', 'n_cebula')}
OUT = {}
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
# Marchewka: równo po skosie 45°, zaokrąglony wierzch, 3 liście
c = C(29, 29)
P0, P1 = (19, 10), (3, 26)
body(c, P0, P1, lambda t: 0.5 + 5.6 * (1 - t), lo=-0.45, hi=0.45)
c.ell(19, 10, 5.6, 5.6, 'b', only=('.',))
shade_fn(c, lambda x, y: ((x - 19) / 5.8) ** 2 + ((y - 10) / 5.8) ** 2 <= 1, 14, 15, 7, 7, only=('a', 'b', 'c'))
for (x, y) in ((13, 13), (14, 14), (9, 19), (10, 20), (16, 16), (17, 17), (7, 23)):
    pass
for k, (sx, sy, n) in enumerate(((14, 11, 3), (17, 15, 2), (10, 16, 3), (13, 20, 2), (7, 21, 2))):
    for i in range(n):
        if c.get(sx + i, sy + i) in ('a', 'b', 'c'): c.set(sx + i, sy + i, 'd')
blade(c, (21, 8), (27, 1), 1.7, (25, 5)); blade(c, (21, 8), (18, 0), 1.5, (18, 4)); blade(c, (21, 8), (28, 9), 1.5, (25, 9))
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'd'))
save('n_marchewka', c, dict(a='#ffb04a', b='#ff7f1a', c='#e05a0a', d='#d0560c', **GR))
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
# Papryka (ręcznie)
c = C(22, 27)
c.blk('''
.........GG.........
.........G..........
.......ggGgg........
...abbggggggbbbc....
..aabbbbggbbbbbcc...
.aawbbbbcbbbbbbbcc..
.awbbbbbcbbbbbbbbc..
aawbbbbbcbbbbbcbbcc.
aawbbbbcbbbbbbcbbcc.
aawbbbbcbbbbbbcbbbc.
aawbbbbcbbbbbbcbbbc.
aawbbbbcbbbbbbcbbbc.
aawbbbbcbbbbbbcbbbc.
aabbbbbcbbbbbbcbbcc.
aabbbbbcbbbbbbcbbcc.
.abbbbbcbbbbbbcbbc..
.abbbbbcbbbbbbcbbc..
.abbbbbbcbbbbcbbcc..
..abbbbbcbbbbcbcc...
..abbbbb.bbbb.ccc...
...abbb...bb...c....
''', 1, 2)
c.edge('#', ('g', 'G'), into=('a', 'b', 'c', 'w'))
save('n_papryka', c, dict(a='#ff6e5a', b='#f2302a', c='#c41a16', w='#ffb0a0', **GR))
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
# Kukurydza: ziarenka w cegiełkę, liście przy kolbie
c = C(26, 30)
cx, cy = 12.5, 12.5
ins = lambda x, y: ((x - cx) / 5.8) ** 2 + ((y - cy) / 12) ** 2 <= 1
for y in range(c.H):
    for x in range(c.W):
        if not ins(x, y): continue
        row = (y + 1) // 3; lx = (x + (row % 2)) % 3; ly = (y + 1) % 3
        if lx == 2 or ly == 2: ch = 'd'
        elif lx == 0 and ly == 0: ch = 'a'
        else: ch = 'b'
        if x > cx + 2.5 and ch != 'd': ch = 'c' if ch == 'b' else 'b'
        if x > cx + 2.5 and ch == 'd': ch = 'e'
        c.set(x, y, ch)
blade(c, (12, 29), (3, 14), 2.1, (5, 26)); blade(c, (13, 29), (22, 14), 2.1, (20, 26))
c.edge('#', ('g', 'h', 'G'), into=('a', 'b', 'c', 'd', 'e'))
save('n_kukurydza', c, dict(a='#fff6a0', b='#ffd42a', c='#f0a810', d='#e09a10', e='#b87a08', **GR))
OUT.update(KEEP)
with open('/tmp/w/hr/warzywa.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
