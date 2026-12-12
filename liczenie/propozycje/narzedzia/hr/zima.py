import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
from zima_hand import *
def inside_poly(x, y, P):
    n = len(P); ins = False
    for i in range(n):
        x1, y1 = P[i]; x2, y2 = P[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1): ins = not ins
    return ins
def poly(c, P, ch, only=None): c.fn(lambda x, y: inside_poly(x + .5, y + .5, P), ch, only)
def save(id_, c, pal): OUT[id_] = (dict({'W': '#ffffff', 'G': '#9aa0b8', 'P': '#ff9fb8'}, **pal), c.txt())
def mirror(c, mid=14):
    for y in range(c.H):
        for x in range(mid):
            c.g[y][2 * mid - x] = c.g[y][x]
def shade(c, ch, cx, cy, rx, ry, L, B, D, lo=-0.5, hi=0.42):
    shade_fn(c, lambda x, y: c.g[y][x] == ch, cx, cy, rx, ry, L, B, D, lo=lo, hi=hi)
def E(c, cx, cy, rx, ry, ch, only=None):  # elipsa w środkach pikseli
    c.fn(lambda x, y: ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1, ch, only)
def eye(c, x, y): c.blk('.##.\n#WW#\n#W##\n##G#\n.##.', x, y)
def eyes(c, y, x0=8, x1=17): eye(c, x0, y); eye(c, x1, y)
def blush(c, y, x0=6, x1=21): c.set(x0, y, 'P'); c.set(x0 + 1, y, 'P'); c.set(x1, y, 'P'); c.set(x1 + 1, y, 'P')
def nose(c, x, y):  # 3x2 nosek z błyskiem
    c.blk('###\n.#.', x, y); c.set(x, y, 'G')
def ribs(c, ch, y0, y1, x0, x1, step=2, rib='R'):
    for x in range(x0, x1 + 1):
        if (x - x0) % step == 1:
            for y in range(y0, y1 + 1):
                if c.g[y][x] == ch: c.g[y][x] = rib
STD = []

# ---------- 1. Jeleń z szalikiem ----------
c = C(29, 29)
for (a, b) in [((9, 8), (6, 1)), ((7, 4), (3, 2)), ((6, 3), (8, 0)), ((3, 2), (2, 0))]:
    thick(c, a[0], a[1], b[0], b[1], 't', 0.75)
poly(c, [(9, 9), (1, 8), (2, 11), (6, 13), (9, 12)], 'e')
poly(c, [(8, 9.6), (3.5, 9.2), (4.5, 10.8), (8, 11.6)], 'I')
E(c, 14.5, 15, 9.2, 8, 'h')
E(c, 14.5, 18.2, 8.2, 6.3, 'f', only=('h',))
E(c, 11.2, 13.2, 3.6, 3, 'f', only=('h',))
mirror(c)
E(c, 17.8, 13.2, 3.6, 3, 'f', only=('h',))
shade(c, 'h', 14.5, 15, 9, 8, 'k', 'h', 'H')
shade(c, 'f', 14.5, 17, 8, 7, 'F', 'f', 'g', lo=-0.75, hi=0.55)
# szalik
c.fn(lambda x, y: 21 <= y <= 26 and 7 <= x <= 21 and not (y == 26 and x in (7, 21)), 'o')
c.edge('#', ('o',), into=('h', 'f', 'F', 'g', 'k', 'H'))
shade(c, 'o', 14, 23.5, 7, 3, 'O', 'o', 'q')
ribs(c, 'o', 24, 25, 8, 20); ribs(c, 'O', 24, 25, 8, 20); ribs(c, 'q', 24, 25, 8, 20)
for x in (12, 14, 16): c.set(x, 9 if x == 14 else 10, 'S')
c.set(13, 11, 'S'); c.set(15, 11, 'S')
eyes(c, 12)
nose(c, 13, 17); c.blk('#.#.#\n.#.#.', 12, 19)
blush(c, 18)
save('zm_jelen', c, dict(t='#f6e2b4', e='#c47a3c', I='#7a4220', k='#e0995a', h='#c47a3c', H='#a35f2a', S='#7a4220',
                         F='#fff3dc', f='#fbe0b0', g='#ecc488', O='#ffc04a', o='#ffa62a', q='#e8840f', R='#c8620a'))

# ---------- 2. Łoś w czapce (ręcznie) ----------
c = grid(LOS)
c.fn(lambda x, y: y == 7 and x in (7, 19), '#')
shade(c, 'A', 13, 4, 13, 4, 'A', 'a', 'D')
shade(c, 'b', 13, 4, 5, 3, 'B', 'b', 'd')
shade(c, 'h', 13, 12, 6, 4, 'k', 'h', 'H')
shade(c, 'f', 13, 21, 8, 5, 'F', 'f', 'g', lo=-0.75, hi=0.55)
ribs(c, 'n', 7, 8, 8, 18, rib='N')
c.blk('.##.\n#..#', 9, 12); c.blk('.##.\n#..#', 14, 12)
for x in (8, 9, 17, 18): c.set(x, 14, 'P')
c.blk('#\n#', 10, 20); c.blk('#\n#', 16, 20)
c.blk('#...#\n.###.', 11, 23)
save('zm_los', c, dict(A='#c98048', a='#a8642f', D='#844a20', e='#9a5a2c', k='#c98a4e', h='#b0703c', H='#8f5530', F='#fff3dc', f='#fbe0b0', g='#ecc488',
                       B='#7ec4ff', b='#3f9bf0', d='#2470c0', n='#6ab8f8', N='#3f8bd0', u='#ffffff'))

# ---------- 3. Lis w czapce Mikołaja (ręcznie) ----------
c = grid(LIS)
for y, x0, x1 in ((1, 13, 20), (2, 11, 21), (3, 9, 21), (4, 8, 20), (5, 8, 19)):
    for x in range(x0, x1 + 1): c.g[y][x] = 'r'
for x in range(7, 20): c.g[6][x] = '#'
c.blk('.uu.\nuuuu\nuuuu\n.uu.', 22, 0)
shade(c, 'r', 15, 3, 7, 2.5, 'S', 'r', 'R')
shade(c, 'O', 13, 13, 9, 7, 'O', 'o', 'q')
shade(c, 'W', 13, 17, 10, 5, 'W', 'w', 'v', lo=-0.9, hi=0.6)
eye(c, 5, 14); eye(c, 18, 14)
c.set(12, 21, 'G')
blush(c, 19, 4, 21)
save('zm_lis', c, dict(O='#ffb04a', o='#ff8c1a', q='#e0680c', I='#8a3a10', W='#ffffff', w='#f2f6fa', v='#d6e0ea', Z='#ffffff', S='#ff7a6a', r='#ff4a4a', R='#c42a2a', u='#ffffff'))

# ---------- 4. Sowa z szalikiem ----------
c = C(29, 29)
poly(c, [(8, 5), (1.5, 0.5), (2.5, 6), (4.5, 10)], 'h')
E(c, 14.5, 14, 10.5, 11, 'h')
c.fn(lambda x, y: y >= 14 and 4 <= x <= 24, 'h')
c.fn(lambda x, y: y >= 27, '.')
mirror(c)
shade(c, 'h', 14.5, 13, 10, 10, 'k', 'h', 'H')
E(c, 10.5, 12.5, 4.5, 4.3, 'f'); E(c, 18.5, 12.5, 4.5, 4.3, 'f')
E(c, 14.5, 16, 8, 5.5, 'f', only=('h', 'k', 'H'))
c.fn(lambda x, y: y < 9 and 12 <= x <= 16, 'h', only=('f',))
shade(c, 'f', 14.5, 14, 8, 6, 'F', 'f', 'g', lo=-0.8, hi=0.6)
c.edge('#', ('f', 'F', 'g'), into=('h', 'k', 'H'))
for cx in (10.5, 18.5):
    E(c, cx, 12.5, 3.3, 3.3, 'W')
c.blk('##\n##', 9, 12); c.blk('##\n##', 18, 12); c.set(9, 12, 'G'); c.set(18, 12, 'G')
c.blk('###\n.#.', 13, 16); c.blk('yyy\n.y.', 13, 15)
c.set(13, 15, 'Y')
c.fn(lambda x, y: 20 <= y <= 23 and 3 <= x <= 25, 'r', only=('h', 'k', 'H', 'f', 'F', 'g', '#'))
c.fn(lambda x, y: y >= 24, '.')
c.fn(lambda x, y: 23 <= y <= 27 and 16 <= x <= 19, 'r')
c.edge('#', ('r',), into=('h', 'k', 'H', 'f', 'F', 'g'))
c.fn(lambda x, y: y == 23 and 16 <= x <= 19, '#')
shade(c, 'r', 14, 21.5, 10, 2.5, 'S', 'r', 'R')
ribs(c, 'r', 20, 22, 3, 25, rib='R'); ribs(c, 'S', 20, 22, 3, 25, rib='R')
blush(c, 17, 6, 21)
save('zm_sowa', c, dict(k='#b8784a', h='#9a5a30', H='#7a4220', F='#fff3dc', f='#fbe0b0', g='#ecc488', y='#ffd23f', Y='#fff07a',
                        S='#ff6a5a', r='#ef4a3c', R='#b8302a'))

# ---------- 5. Pingwin w czapce z pomponem ----------
c = C(29, 29)
E(c, 14.5, 20, 11.5, 9.5, 'h')
c.fn(lambda x, y: y > 26, '.')
mirror(c)
shade(c, 'h', 14.5, 18, 10, 9, 'k', 'h', 'H')
E(c, 10.8, 19, 4.6, 6, 'w', only=('h', 'k', 'H')); E(c, 18.2, 19, 4.6, 6, 'w', only=('h', 'k', 'H'))
c.fn(lambda x, y: y >= 22 and 6 <= x <= 22, 'w', only=('h', 'k', 'H'))
c.fn(lambda x, y: y >= 26 and (x < 7 or x > 21), '.')
shade(c, 'w', 14.5, 21, 9, 6, 'W', 'w', 'v', lo=-0.9, hi=0.55)
c.edge('#', ('w', 'W', 'v'), into=('h', 'k', 'H'))
# czapka
E(c, 14.5, 11, 7.5, 7.5, 'r', only=('.', 'h', 'k', 'H'))
c.fn(lambda x, y: y > 11, '.', only=('r',))
shade(c, 'r', 14.5, 7, 7, 4, 'S', 'r', 'R')
c.fn(lambda x, y: 10 <= y <= 13 and 4 <= x <= 24, 'b')
c.edge('#', ('b',), into=('r', 'S', 'R', 'h', 'k', 'H'))
ribs(c, 'b', 10, 13, 4, 24, rib='B')
E(c, 17.5, 2, 2.4, 2.2, 'u')
c.edge('#', ('u',), into=('r', 'S', 'R'))
eye(c, 9, 16); eye(c, 16, 16)
c.blk('yyy\n.y.', 13, 22); c.set(13, 22, 'Y')
c.edge('#', ('y', 'Y'), into=('w', 'W', 'v'))
blush(c, 22, 7, 20)
save('zm_pingwin', c, dict(k='#6d8aa8', h='#4a6582', H='#34495e', W='#ffffff', w='#f2f6fa', v='#d6e0ea', S='#ff6a5a', r='#ef4a3c', R='#b8302a',
                           b='#ff5a4a', B='#c43a30', u='#ffffff', y='#ffb43a', Y='#ffd86a'))

# ---------- 6. Miś w nausznikach ----------
c = C(29, 29)
E(c, 14.5, 17.5, 11.4, 9.5, 'h')
c.fn(lambda x, y: 0 <= y <= 1 and 10 <= x <= 14 or (y in (1, 2) and 7 <= x <= 9) or (y in (2, 3) and 5 <= x <= 6) or (y in (3, 4) and x == 4), 'n')
c.fn(lambda x, y: (y == 2 and 10 <= x <= 14) or (y == 3 and 7 <= x <= 9), 'N')
E(c, 4.5, 9.5, 3.2, 4.2, 'b')
mirror(c)
shade(c, 'h', 14.5, 17, 11, 9, 'k', 'h', 'H')
for cx in (4.5, 24.5):
    E(c, cx, 9.5, 3.2, 4.2, 'b')
shade(c, 'b', 4.5, 9.5, 3, 4, 'B', 'b', 'd'); 
for y in range(c.H):
    for x in range(15, 29):
        if c.g[y][x] in 'Bbd':
            q = ((x + .5 - 24.5) + (y + .5 - 9.5)) * .7071 / 3.6
            c.g[y][x] = 'd' if q > .42 else ('B' if q < -.5 else 'b')
c.edge('#', ('b', 'B', 'd'), into=('h', 'k', 'H'))
E(c, 14.5, 21.5, 5.2, 4.2, 'f')
shade(c, 'f', 14.5, 21.5, 5.2, 4.2, 'F', 'f', 'g', lo=-0.8, hi=0.5)
c.edge('#', ('f', 'F', 'g'), into=('h', 'k', 'H'))
c.blk('.##.\n#..#', 8, 14); c.blk('.##.\n#..#', 17, 14)
c.blk('#####\n.###.\n..#..', 12, 18); c.set(13, 18, 'G')
c.blk('.###.\n#WWW#\n#mmm#\n.###.', 12, 21)
blush(c, 17, 6, 21)
save('zm_mis', c, dict(k='#b06a3c', h='#94552e', H='#6e3c1e', F='#fff3dc', f='#fbe0b0', g='#ecc488', n='#4a4fb8', N='#2e3290',
                       B='#8cd0ff', b='#4aa8f0', d='#2a78c8', m='#ef8fa0'))

# ---------- 7. Jeżyk z szalikiem ----------
c = C(29, 29)
def spiky(x, y):
    dx, dy = x + .5 - 14.5, y + .5 - 14.5
    a = math.atan2(dy, dx); r = math.hypot(dx / 1.0, dy)
    ph = (a * 16 / (2 * math.pi)) % 1
    tri = 1 - 2 * abs(ph - 0.5)
    R = (11.2 + 2.2 * tri) if dy < 3 else 12.2
    return r <= R and y < 24
c.fn(spiky, 'h')
mirror(c)
shade(c, 'h', 14.5, 13, 12, 11, 'k', 'h', 'H', lo=-1.2, hi=0.3)
c.fn(lambda x, y: ((x + .5 - 14.5) / 8) ** 2 + ((y + .5 - 17.5) / 8.4) ** 2 <= 1, 'f')
shade(c, 'f', 14.5, 16, 8.5, 8.5, 'F', 'f', 'g', lo=-0.8, hi=0.55)
c.edge('#', ('f', 'F', 'g'), into=('h', 'k', 'H'))
for ex in (6.2, 22.8):
    E(c, ex, 10.2, 2.3, 2.3, 'e')
c.edge('#', ('e',), into=('h', 'k', 'H', 'f', 'F', 'g'))
c.fn(lambda x, y: 22 <= y <= 26 and 2 <= x <= 26, 'b')
c.edge('#', ('b',), into=('h', 'k', 'H', 'f', 'F', 'g'))
c.fn(lambda x, y: y == 22 and 2 <= x <= 26, '#')
ribs(c, 'b', 23, 26, 2, 26, rib='B')
eyes(c, 12, 9, 16)
nose(c, 13, 17); c.blk('#...#\n.###.', 12, 18)
c.set(14, 19, '#')
blush(c, 18, 7, 20)
save('zm_jez', c, dict(e='#fbe0b0', k='#a8683a', h='#8a5028', H='#6a3a1c', F='#fff3dc', f='#fbe0b0', g='#ecc488', b='#3f9bf0', B='#7ec4ff'))

# ---------- 8. Zając w czapce ----------
c = C(29, 29)
body(c, (9.5, 10), (2.5, 0.5), lambda t: 2.8 * math.sin(math.pi * min(1, 0.12 + t * 0.92)) ** 0.5, L='w', B='w', D='w')
body(c, (9.5, 10), (3.6, 1.8), lambda t: 1.5 * math.sin(math.pi * min(1, 0.2 + t * 0.8)) ** 0.5, L='p', B='p', D='p', only=('w',))
c.edge('#', ('p',), into=())
E(c, 14.5, 20.5, 11.2, 6.6, 'w')
E(c, 14.5, 15.5, 7.6, 6.2, 'w')
mirror(c)
shade(c, 'w', 14.5, 17, 10, 8, 'W', 'w', 'v', lo=-0.9, hi=0.5)
c.fn(lambda x, y: ((x + .5 - 14.5) / 6.4) ** 2 + ((y + .5 - 10.5) / 7) ** 2 <= 1 and y <= 10, 'b')
shade(c, 'b', 14.5, 6, 6, 4, 'B', 'b', 'd')
c.fn(lambda x, y: 10 <= y <= 12 and 7 <= x <= 22, 'n')
c.edge('#', ('n',), into=('b', 'B', 'd', 'w', 'W', 'v', 'p'))
c.edge('#', ('b', 'B', 'd'), into=('w', 'W', 'v', 'p'))
ribs(c, 'n', 11, 12, 7, 22, rib='N')
c.blk('.uu.\nuuuu\n.uu.', 13, 1)
eyes(c, 15, 9, 16)
c.blk('###\n.#.', 13, 20); c.set(13, 20, 'm'); c.set(14, 20, 'm'); c.set(15, 20, 'm')
c.blk('#.#.#\n.#.#.', 12, 22)
blush(c, 20, 7, 20)
save('zm_zajac', c, dict(W='#ffffff', w='#f2f6fa', v='#d6e0ea', p='#ff8fa8', b='#3f9bf0', B='#7ec4ff', d='#2470c0', n='#7ec4ff', N='#3f8bd0', u='#ffffff', m='#ff8fa8'))


# ---------- Jeżyk leśny (bez szalika) do grupy Las ----------
c = C(29, 29)
def spiky2(x, y):
    dx, dy = x + .5 - 14.5, y + .5 - 14
    a = math.atan2(dy, dx); r = math.hypot(dx, dy)
    ph = (a * 16 / (2 * math.pi)) % 1
    tri = 1 - 2 * abs(ph - 0.5)
    R = (11.2 + 2.2 * tri) if dy < 3 else 12.0
    return r <= R and y < 26
c.fn(spiky2, 'h')
mirror(c)
shade(c, 'h', 14.5, 13, 12, 11, 'k', 'h', 'H', lo=-1.2, hi=0.3)
c.fn(lambda x, y: ((x + .5 - 14.5) / 8.4) ** 2 + ((y + .5 - 17.5) / 8.6) ** 2 <= 1 and y < 26, 'f')
shade(c, 'f', 14.5, 16, 8.5, 8.5, 'F', 'f', 'g', lo=-0.8, hi=0.55)
c.edge('#', ('f', 'F', 'g'), into=('h', 'k', 'H'))
for ex in (6.2, 22.8):
    E(c, ex, 10.2, 2.3, 2.3, 'e')
c.edge('#', ('e',), into=('h', 'k', 'H', 'f', 'F', 'g'))
eyes(c, 13, 9, 16)
nose(c, 13, 18); c.blk('#...#\n.###.', 12, 19)
c.set(14, 20, '#')
blush(c, 19, 7, 20)
save('z_jez', c, dict(e='#fbe0b0', k='#a8683a', h='#8a5028', H='#6a3a1c', F='#fff3dc', f='#fbe0b0', g='#ecc488'))

with open('/tmp/w/hr/zima.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
