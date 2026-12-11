import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
# Marchewka: stożek po skosie + nać
c = C(28, 28)
body(c, (20, 7), (3, 25), lambda t: 0.6 + 5.6 * (1 - t) ** 0.6)
for t, k in ((0.25, 3), (0.45, 2), (0.62, 2)):
    x = 20 + (3 - 20) * t; y = 7 + (25 - 7) * t
    c.line(round(x + 1), round(y + 1), round(x + 1 + k * 0.7), round(y + 1 - k * 0.7 + 0), 'd', only=('b', 'c'))
for (x1, y1) in ((19, 0), (24, 0), (27, 4)):
    thick(c, 21, 6, x1, y1, 'g', 1.3)
c.edge('G', ('g',), into=()); 
c.fn(lambda x, y: 0, '.')
for x, y in ((20, 1), (24, 2), (25, 5)): c.set(x, y, 'h')
c.edge('#', ('g', 'h'), into=('a', 'b', 'c'))
save('n_marchewka', c, dict(a='#ffb04a', b='#ff7f1a', c='#e05a0a', d='#c94e0a', **GR))
# Pomidor
c = C(28, 27)
sell(c, 13.5, 15, 11.5, 9.5)
c.blk('ww\nw', 6, 10); c.set(9, 8, 'w')
c.blk('''
.....s.....
.....s.....
.g..gGg..g.
.ggggGgggg.
gggggGggggg
..gg.g.gg..
''', 8, 1)
c.edge('#', ('g', 'G'), into=('a', 'b', 'c'))
save('n_pomidor', c, dict(a='#ff6e5a', b='#f2302a', c='#c41a16', w='#ffffff', s='#2f8a30', **GR))
# Ogórek: długi, po skosie, z pryszczami
c = C(28, 28)
body(c, (22, 3), (5, 24), lambda t: 5.2 * math.sin(math.pi * (0.1 + 0.8 * t)) ** 0.3)
for x, y in ((17, 8), (14, 12), (11, 16), (19, 11), (16, 15), (13, 19), (9, 20)):
    if c.get(x, y) in ('a', 'b', 'c'): c.set(x, y, 'k')
c.blk('ss\n.s', 22, 1)
save('n_ogorek', c, dict(a='#8be05a', b='#3faa3a', c='#227a2a', k='#c6f08a', s='#5a7a2a'))
# Ziemniak
c = C(28, 26)
an = -0.3; ca, sa = math.cos(an), math.sin(an)
def rt(x, y): dx, dy = x - 13.5, y - 12.5; return dx * ca + dy * sa, -dx * sa + dy * ca
ins = lambda x, y: (rt(x, y)[0] / 12) ** 2 + (rt(x, y)[1] / 8.6) ** 2 + 0.06 * math.sin(x * 0.9) <= 1
shade_fn(c, ins, 13.5, 12.5, 12, 9)
for x, y in ((8, 9), (16, 8), (19, 14), (11, 15), (6, 14)): c.set(x, y, 'd'); c.set(x + 1, y, 'e')
c.blk('ww\nw', 6, 7)
save('n_ziemniak', c, dict(a='#f2d08a', b='#d8a858', c='#b07e38', d='#8a5a24', e='#e8c078', w='#fff6dc'))
# Cebula
c = C(27, 28)
ins = lambda x, y: ((x - 13) / 9.5) ** 2 + ((y - 17) / 8.5) ** 2 <= 1 or (6 <= y < 17 and abs(x - 13) <= max(1.1, 9.5 * (max(0, y - 6) / 11) ** 1.3))
shade_fn(c, ins, 13, 15, 10, 11)
for k in (-5, 0, 5):
    for y in range(9, 25):
        x = round(13 + k * ((y - 7) / 11) ** 0.5 * (1 if y < 18 else (1 - (y - 18) / 10)))
        if c.get(x, y) in ('a', 'b'): c.set(x, y, 'd')
c.blk('ww\nw', 7, 12)
c.blk('.t.t.\nt.t.t', 11, 26)
c.blk('.s\nss', 12, 4)
save('n_cebula', c, dict(a='#ffd08a', b='#e8a050', c='#b8702a', d='#c98a40', w='#fff0d0', t='#a07850', s='#8a6a2a'))
# Papryka: wyższa niż szeroka, 3 płaty u dołu
c = C(28, 28)
for cx, cy, rx in ((9, 15.5, 5.2), (18.5, 15.5, 5.2), (13.75, 15, 5.2)):
    sell(c, cx, cy, rx, 10)
c.fn(lambda x, y: y >= 24 and (x in (11, 16)), '.')
for x0 in (11, 16):
    for y in range(9, 24):
        if c.get(x0, y) in ('a', 'b'): c.set(x0, y, 'c')
c.blk('ww\nw\nw\nw', 5, 10)
c.blk('''
.....ss
....ss.
..gggg..
gggGGggg
.gggggg.
''', 10, 1)
c.edge('#', ('g', 'G'), into=('a', 'b', 'c'))
save('n_papryka', c, dict(a='#ff6e5a', b='#f2302a', c='#c41a16', w='#ffffff', s='#2f8a30', **GR))
# Brokuł
c = C(28, 28)
body(c, (13.5, 13), (13.5, 26), lambda t: 3 + 1.2 * t, L='l', B='m', D='n')
c.blk('l\n.l', 9, 17); c.blk('.n\nn', 17, 17)
for k, (x, y, r) in enumerate([(8, 9, 4.2), (19, 9, 4.2), (13.5, 6, 4.6), (6, 13, 3.6), (21, 13, 3.6), (13.5, 12, 4.4)]):
    tag = 'abc'
    m = [(xx, yy) for yy in range(c.H) for xx in range(c.W) if (xx - x) ** 2 + (yy - y) ** 2 <= r * r]
    for xx, yy in m:
        d = ((xx - x) + (yy - y)) * 0.7071 / r
        c.set(xx, yy, 'c' if d > 0.4 else ('a' if d < -0.45 else 'b'))
    ring = set((xx + a, yy + b) for xx, yy in m for a, b in ((0, 1), (1, 0))) - set(m)
    for xx, yy in ring:
        if c.get(xx, yy) in ('a', 'b', 'c'): c.set(xx, yy, 'c')
for x, y in ((7, 8), (12, 5), (18, 8), (13, 11), (20, 12), (5, 12)): c.set(x, y, 'w')
save('n_brokul', c, dict(a='#6fd060', b='#2f9e3e', c='#1c6e2c', w='#a8f08a', l='#d8f0a0', m='#a8d860', n='#78b040'))
# Kukurydza: kolba w liściach
c = C(28, 28)
body(c, (17, 3), (9, 24), lambda t: 0.8 + 4.8 * math.sin(math.pi * (0.06 + 0.82 * t)) ** 0.5)
# ziarenka: kratka
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] in ('a', 'b', 'c') and (x % 2 == 1) and (y % 2 == 0): c.g[y][x] = 'd'
# liście
body(c, (19, 26), (5, 9), lambda t: 0.4 + 3.4 * math.sin(math.pi * min(1, t * 1.05)) ** 0.6, L='h', B='g', D='G', only=None) if False else None
def husk(p0, p1, wmax, side):
    ax, ay = p1[0]-p0[0], p1[1]-p0[1]; ln = math.hypot(ax, ay)
    for y in range(c.H):
        for x in range(c.W):
            t = ((x-p0[0])*ax + (y-p0[1])*ay) / ln / ln
            if not 0 <= t <= 1: continue
            v = ((x-p0[0])*(-ay) + (y-p0[1])*ax) / ln * side
            w = wmax * math.sin(math.pi * t) ** 0.8
            if 0 <= v <= w: c.set(x, y, 'h' if v < w * 0.4 else 'g')
husk((12, 27), (5, 14), 3.6, 1); husk((13, 27), (21, 16), 3.6, -1)
c.edge('#', ('g', 'h'), into=('a', 'b', 'c', 'd'))
save('n_kukurydza', c, dict(a='#fff27a', b='#ffd22e', c='#e8a412', d='#e89a10', **GR))
with open('/tmp/w/hr/warzywa.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
