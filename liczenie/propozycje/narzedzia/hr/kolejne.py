import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
def shear(c, k, cy):
    g2 = [['.'] * c.W for _ in range(c.H)]
    for y in range(c.H):
        sh = round((y - cy) * k)
        for x in range(c.W):
            if c.g[y][x] != '.' and 0 <= x + sh < c.W: g2[y][x + sh] = c.g[y][x]
    c.g = g2
def ball(c, cx, cy, r, L='a', B='b', D='c', ring=True):
    m = [(x, y) for y in range(c.H) for x in range(c.W) if (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r]
    ms = set(m)
    if ring:
        for x, y in m:
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                p = (x + a, y + b)
                if p not in ms and c.get(*p) != '.': c.set(p[0], p[1], '#')
    for x, y in m:
        d = ((x + 0.5 - cx) + (y + 0.5 - cy)) * 0.7071 / r
        c.set(x, y, D if d > 0.45 else (L if d < -0.5 else B))
# 1. Truskawka (jak emotka, mniejsza)
c = C(28, 28)
def hw(y):
    if y < 5: return 0
    if y < 10: return 9.6 * math.sin(math.pi / 2 * (y - 5) / 5) ** 0.45
    return 9.6 * max(0, 1 - (y - 10) / 14.5) ** 0.8
shade_fn(c, lambda x, y: abs(x + 0.5 - 14) <= hw(y + 0.5), 14, 14, 9.6, 10)
for row, y in enumerate(range(9, 23, 3)):
    for k in range(-3, 4):
        x = round(14 + k * 3 + (row % 2) * 1.5)
        if c.get(x, y) in ('a', 'b', 'c'): c.set(x, y, 's')
c.blk('w\nw\n.w', 8, 9)
c.blk('''
.G.GG.GG.
GgGggGggG
GggGGggg.
.ggGGgg..
..gGGg...
...GG....
''', 9, 3)
c.blk('.G\nGG', 13, 1)
shear(c, 0.2, 14)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 's', 'w'))
save('n_truskawki', c, dict(a='#ff6a6a', b='#f0283c', c='#b0122a', s='#fff0a0', w='#ffd8d8', **GR))
# 2. Wiśnie
c = C(28, 28)
tube(c, bezpts((8, 14), (10, 7), (15, 3), 30), lambda t: 0.9, L='t', B='t', D='t')
tube(c, bezpts((19, 14), (18, 7), (15, 3), 30), lambda t: 0.9, L='t', B='t', D='t')
blade(c, (15, 4), (25, 2), 2.3, (20, 1))
ball(c, 8, 19, 5.6); ball(c, 19, 19, 5.6)
for x, y in ((6, 17), (5, 18), (6, 18), (17, 17), (16, 18), (17, 18)): c.set(x, y, 'w')
c.blk('cc', 7, 14); c.blk('cc', 18, 14)
c.edge('#', ('t', 'g', 'G', 'h'), into=('a', 'b', 'c', 'w'))
save('n_wisnie', c, dict(a='#ff7a7a', b='#e61e32', c='#a80f24', w='#ffffff', t='#5a8a2a', **GR))
# 3. Arbuz: półplaster
c = C(28, 16)
for y in range(2, 16):
    for x in range(28):
        d = math.hypot(x + 0.5 - 14, y + 0.5 - 2)
        if d > 13.4: continue
        c.set(x, y, 'G' if d > 12 else ('l' if d > 10.8 else ('a' if d > 9.6 else 'b')))
for x, y in ((9, 7), (9, 8), (14, 9), (14, 10), (19, 7), (19, 8), (11, 12), (17, 12), (6, 5), (22, 5)): c.set(x, y, 'k')
c.blk('ww', 3, 3)
save('n_arbuz', c, dict(G='#2a8a3a', l='#d8f0a0', a='#ff7a86', b='#f0283c', k='#2a1a1a', w='#ffffff'))
# 4. Ananas: pochylony w prawo, kolczasta korona, kwadratowy dół
c = C(30, 31)
for tip, st in (((4, 8), (11, 14)), ((9, 1), (12.5, 14)), ((14, 0), (14.5, 14)), ((20, 1), (16.5, 14)), ((25, 8), (18, 14))):
    blade(c, st, tip, 1.0, ((st[0] + tip[0]) / 2, (st[1] + tip[1]) / 2 - 1))
shade_fn(c, lambda x, y: abs((x + 0.5 - 14.5) / 7) ** 2.8 + abs((y + 0.5 - 22) / 7.2) ** 2.8 <= 1, 14.5, 22, 7, 7.2)
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] in ('a', 'b', 'c'):
            if (x + y) % 4 == 0 or (x - y) % 4 == 0: c.g[y][x] = 'd'
            elif (x + y) % 4 == 2 and (x - y) % 4 == 2: c.g[y][x] = 'e'
c.blk('ww\nw', 10, 16)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'd', 'e', 'w'))
shear(c, -0.12, 22)
save('n_ananas', c, dict(a='#ffd84a', b='#f5b81c', c='#d88a0c', d='#c46a08', e='#fff2a0', w='#ffffff', **GR))
# 5. Borówki
c = C(28, 27)
blade(c, (15, 9), (26, 4), 2.4, (21, 5))
for cx, cy, r in ((18.5, 15, 5.4), (8, 17, 5.2), (13.5, 21.5, 5.0)):
    ball(c, cx, cy, r)
    for dx, dy in ((-1, -3), (0, -3), (1, -3), (0, -2), (0, -4)): c.set(round(cx + dx), round(cy + dy), 'k')
    c.set(round(cx - 2), round(cy - 1), 'w'); c.set(round(cx - 3), round(cy), 'w')
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'k', 'w'))
save('n_borowki', c, dict(a='#7a94ff', b='#3f56e0', c='#25308f', k='#141a5a', w='#d8e0ff', **GR))
# 6. Burak
c = C(28, 31)
blade(c, (13, 11), (5, 3), 2.0, (7, 8)); blade(c, (14, 11), (14, 0), 2.0, (13, 5)); blade(c, (15, 11), (23, 3), 2.0, (21, 8))
thick(c, 13.5, 12, 13.5, 8, 'r', 0.9)
tube(c, bezpts((13.5, 24), (13, 28), (16, 30), 20), lambda t: 1.5 * (1 - t) + 0.5, L='a', B='b', D='c')
sell(c, 13.5, 18, 9.2, 8.2)
for x in range(c.W):
    for y in (14, 20):
        if c.get(x, y) == 'b': c.set(x, y, 'd')
c.blk('ww\nw\nw', 7, 14)
c.edge('#', ('g', 'G', 'h', 'r'), into=('a', 'b', 'c', 'd', 'w'))
save('n_burak', c, dict(a='#e8588a', b='#b82262', c='#7a1040', d='#9a1a52', w='#ffc0d8', r='#c0304a', **GR))
# 7. Dynia
c = C(28, 26)
for cx in (7.5, 20):
    shade_fn(c, lambda x, y, cx=cx: ((x + 0.5 - cx) / 6.6) ** 2 + ((y + 0.5 - 16) / 9.4) ** 2 <= 1, cx, 16, 6.6, 9.4)
shade_fn(c, lambda x, y: ((x + 0.5 - 13.5) / 6.2) ** 2 + ((y + 0.5 - 16) / 9.8) ** 2 <= 1, 13.5, 16, 6.2, 9.8, 'm', 'n', 'o')
c.edge('#', ('m', 'n', 'o'), into=('a', 'b', 'c'))
c.blk('w\nw', 11, 10)
c.blk('.ss\n.ss\nsss\nss.', 12, 2)
blade(c, (16, 6), (24, 3), 2.0, (20, 3))
c.edge('#', ('s', 'g', 'G', 'h'), into=('a', 'b', 'c', 'm', 'n', 'o', 'w'))
save('n_dynia', c, dict(a='#ffb060', b='#ff8a1f', c='#d85a0a', m='#ffc070', n='#ff9a30', o='#e8700e', w='#ffe0b0', s='#6a4a1a', **GR))
# 8. Grzyb (brązowy)
c = C(26, 27)
shade_fn(c, lambda x, y: abs(x + 0.5 - 13) <= 3.5 + (y - 14) * 0.1 and 13 <= y <= 24, 13, 19, 5, 6, 'm', 'n', 'o')
shade_fn(c, lambda x, y: ((x + 0.5 - 13) / 5.4) ** 2 + ((y + 0.5 - 23.5) / 2.6) ** 2 <= 1, 13, 23.5, 5.4, 2.6, 'm', 'n', 'o')
shade_fn(c, lambda x, y: ((x + 0.5 - 13) / 11.8) ** 2 + ((y + 0.5 - 13.5) / 9.5) ** 2 <= 1 and y <= 14, 13, 10, 12, 9, 'a', 'b', 'c')
c.edge('#', ('a', 'b', 'c'), into=('m', 'n', 'o'))
for x, y in ((8, 7), (13, 5), (18, 7), (10, 11), (16, 11), (5, 11)): 
    if c.get(x, y) in ('a', 'b', 'c'): c.set(x, y, 'w'); c.set(x + 1, y, 'w')
save('n_grzyby', c, dict(a='#e0a468', b='#b8703a', c='#8a4a22', m='#fff4dc', n='#f0d8a8', o='#c8a070', w='#f6d8a8'))
with open('/tmp/w/hr/kolejne.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
