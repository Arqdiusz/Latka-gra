import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
def ball(c, cx, cy, r, L='a', B='b', D='c', only=None):
    for y in range(c.H):
        for x in range(c.W):
            if (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r and (only is None or c.g[y][x] in only):
                d = ((x + .5 - cx) + (y + .5 - cy)) * .7071 / r
                c.g[y][x] = D if d > .42 else (L if d < -.5 else B)
def ring(c, cx, cy, r0, r1, ch, only=None):
    c.fn(lambda x, y: r0 * r0 <= (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r1 * r1, ch, only)
def inside_poly(x, y, P):
    n = len(P); ins = False
    for i in range(n):
        x1, y1 = P[i]; x2, y2 = P[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1): ins = not ins
    return ins
def poly(c, P, ch, only=None): c.fn(lambda x, y: inside_poly(x + .5, y + .5, P), ch, only)
def star_pts(cx, cy, R, r, rot=-90, n=5):
    return [(cx + (R if i % 2 == 0 else r) * math.cos(math.radians(rot + i * 180 / n)), cy + (R if i % 2 == 0 else r) * math.sin(math.radians(rot + i * 180 / n))) for i in range(2 * n)]

# 1. Saturn: żółta planeta, niebieski pierścień przechylony
c = C(29, 29); cx, cy = 14.5, 14.5; th = math.radians(30)
def rl(x, y):
    dx, dy = x + .5 - cx, y + .5 - cy
    u = dx * math.cos(th) + dy * math.sin(th); v = -dx * math.sin(th) + dy * math.cos(th)
    return u, v, (u / 14.4) ** 2 + (v / 6.6) ** 2, (u / 11.4) ** 2 + (v / 4.4) ** 2
def ringch(x, y):
    u, v, o, i = rl(x, y)
    if o > 1: return None
    if i <= 1: return 'gap'
    return 'k' if (u / 14.4) ** 2 + (v / 6.6) ** 2 > .82 and v > 0 else ('i' if v < -0.6 else 'j')
for y in range(29):
    for x in range(29):
        r = ringch(x, y)
        if r and r != 'gap': c.set(x, y, r)
ball(c, cx, cy, 8.8)
# pasy na planecie (wzdłuż pierścienia)
for y in range(29):
    for x in range(29):
        if c.g[y][x] in 'abc':
            u, v, o, i = rl(x, y)
            if -5.2 < v < -4.0: c.g[y][x] = 'r'
            elif 2.4 < v < 3.5 or -1.0 < v < -0.1 and u < 3: c.g[y][x] = 'o'
for y in range(29):
    for x in range(29):
        r = ringch(x, y); u, v, o, i = rl(x, y)
        if r and r != 'gap' and v > -0.2: c.set(x, y, r)
c.edge('#', ('i', 'j', 'k'), into=('a', 'b', 'c', 'r', 'o'))
c.set(10, 10, 'w'); c.set(11, 9, 'w'); c.set(10, 11, 'w')
save('k_saturn', c, dict(a='#fff07a', b='#ffcf2a', c='#e89a10', r='#ff6a3c', o='#ffa62a', i='#e8f7ff', j='#86c9f6', k='#3f8bd0', w='#ffffff'))

# 2. Rakieta: po skosie w prawo-górę, płomień z lewej-dołu
c = C(29, 29)
ax0, ay0, ax1, ay1 = 7.5, 21.5, 24, 5  # od dyszy do czubka
ux, uy = (ax1 - ax0), (ay1 - ay0); Ln = math.hypot(ux, uy); ux, uy = ux / Ln, uy / Ln; nx, ny = -uy, ux
def ruv(x, y):
    dx, dy = x + .5 - ax0, y + .5 - ay0
    return (dx * ux + dy * uy) / Ln, dx * nx + dy * ny
def rw(t):
    if t < 0 or t > 1: return -1
    if t < .62: return 5.0
    return 5.0 * math.sqrt(max(0, 1 - ((t - .62) / .38) ** 2))
# płetwy
def rp(t, v): return (ax0 + ux * Ln * t + nx * v, ay0 + uy * Ln * t + ny * v)
for sg in (1, -1):
    poly(c, [rp(.0, sg * 3), rp(.42, sg * 3), rp(.14, sg * 8.8), rp(-.02, sg * 8.8)], 'F')
# płomień
def flame(x, y):
    t, v = ruv(x, y)
    return -0.42 < t < 0.02 and abs(v) < 4.4 * (1 + t / 0.42) ** 0.5
c.fn(flame, 'y')
c.fn(lambda x, y: (lambda t, v: -0.3 < t < 0.02 and abs(v) < 1.8 * (1 + t / 0.3) ** 0.6)(*ruv(x, y)), 'Y')
def bodyf(x, y):
    t, v = ruv(x, y); w = rw(t)
    return w > 0 and abs(v) <= w and t >= 0.05
for y in range(29):
    for x in range(29):
        t, v = ruv(x, y); w = rw(t)
        if w > 0 and abs(v) <= w and t >= 0.05:
            q = v / w
            ch = 'a' if q > .45 else ('c' if q < -.5 else 'b')
            if t > .84: ch = 'R' if q > -.4 else 'S'
            if .1 < t < .17: ch = 'R' if q > -.4 else 'S'
            c.set(x, y, ch)
# okienko
wx, wy = ax0 + ux * Ln * .6, ay0 + uy * Ln * .6
c.fn(lambda x, y: (x + .5 - wx) ** 2 + (y + .5 - wy) ** 2 <= 3.3 ** 2, '#')
ball(c, wx, wy, 2.4, L='m', B='n', D='p', only=('#',))
c.set(round(wx - 1.5), round(wy - 1), 'W'); c.set(round(wx - 1), round(wy - 1.5), 'W')
c.edge('#', ('R', 'S'), into=('a', 'b', 'c'))
c.edge('#', ('F',), into=('a', 'b', 'c', 'R', 'S'))
c.edge('#', ('y', 'Y'), into=('F',))
save('k_rakieta', c, dict(a='#ffffff', b='#dfe6ee', c='#a9b6c6', R='#ff4a4a', S='#c42a2a', F='#ff4a4a', m='#bfe8ff', n='#3fa8f0', p='#2470c0', W='#ffffff', y='#ffd23f', Y='#fff6b0'))

# 3. Księżyc: kulka z kraterami
c = C(29, 29)
ball(c, 14.5, 14.5, 11.2)
for (x, y, r) in ((10, 9.5, 3.4), (18.5, 8, 2.3), (18, 16, 3.2), (9.5, 18.5, 2.5), (15, 22.5, 2.3), (22.5, 19.5, 1.8)):
    c.fn(lambda xx, yy: (xx + .5 - x) ** 2 + (yy + .5 - y) ** 2 <= r * r, '#', ('a', 'b', 'c'))
    c.fn(lambda xx, yy: (xx + .5 - x) ** 2 + (yy + .5 - y) ** 2 <= (r - 1) ** 2, 'e', ('#',))
    c.fn(lambda xx, yy: (xx + .5 - x - .5) ** 2 + (yy + .5 - y - .5) ** 2 <= (r - 1.6) ** 2, 'd', ('e',))
for (x, y) in ((13, 13), (6, 13), (21, 12), (13, 17)): c.set(x, y, 'd')
# nierówny brzeg: wycięcia
for (x, y) in ((3, 12), (3, 13), (24, 8), (25, 15), (25, 16), (12, 25), (11, 25)):
    c.set(x, y, '.')
c.set(8, 6, 'w'); c.set(7, 7, 'w'); c.set(6, 8, 'w')
save('k_ksiezyc', c, dict(a='#fff4d6', b='#f3d39a', c='#d9a866', d='#e6b67a', e='#c8925a', w='#ffffff'))

# 4. Słońce: czerwono-pomarańczowe w żółtej koronie z promieniami
c = C(29, 29)
P = []
for i in range(24):
    a = math.radians(i * 15); R = 14.4 if i % 2 == 0 else 10.8
    P.append((14.5 + R * math.cos(a), 14.5 + R * math.sin(a)))
poly(c, P, 'Y')
ball(c, 14.5, 14.5, 11.4, L='y', B='y', D='z', only=('Y',))
ring(c, 14.5, 14.5, 8.4, 9.5, '#')
ball(c, 14.5, 14.5, 8.4, L='a', B='b', D='c')
for (x, y) in ((11, 12), (12, 12), (13, 12), (13, 13), (16, 10), (17, 11), (17, 12), (18, 12), (15, 15), (15, 16), (16, 16), (12, 18), (13, 18), (18, 18), (19, 17), (10, 15)):
    c.set(x, y, 'd')
c.set(9, 9, 'w'); c.set(10, 8, 'w'); c.set(8, 10, 'w')
save('k_slonce', c, dict(Y='#ffe04a', y='#ffe86a', z='#f5b81c', a='#ff8a5a', b='#ff5a3c', c='#d0301e', d='#a8180e', w='#ffffff'))

# 5. Kosmita: zielona główka z czułkami, jedno duże oko, niebieska bluzka
c = C(29, 29)
# bluzka
c.fn(lambda x, y: y >= 23 and ((x + .5 - 14.5) / 11.5) ** 2 + ((y + .5 - 29.5) / 7) ** 2 <= 1, 'u')
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] == 'u': c.g[y][x] = 's' if x < 10 and y < 26 else ('t' if x > 20 else 'u')
# szyja
c.fn(lambda x, y: 11 <= x <= 17 and 18 <= y <= 23, 'B')
c.fn(lambda x, y: 16 <= x <= 17 and 19 <= y <= 23, 'C')
# kołnierz
c.fn(lambda x, y: 10 <= x <= 18 and y == 23, 'v')
# uszy
poly(c, [(8.0, 9.0), (3.5, 7.5), (8.0, 13.0)], 'e')
poly(c, [(21.0, 9.0), (25.5, 7.5), (21.0, 13.0)], 'f')
# głowa: szeroka u góry, węższa w brodzie
def head(x, y):
    X, Y = x + .5 - 14.5, y + .5 - 11.5
    rx = 7.8 if Y < 0 else 7.8 - 2.2 * (Y / 8.5) ** 2
    return (X / rx) ** 2 + (Y / 8.5) ** 2 <= 1 if Y < 0 else (abs(X) <= rx * math.sqrt(max(0, 1 - (Y / 8.5) ** 2)) ** .6 and Y <= 8.2)
shade_fn(c, head, 14.5, 11.5, 7.8, 8.5, L='a', B='b', D='c')
# czułki
tube(c, bezpts((11, 4.5), (9.5, 0.5), (6, 1.5), 20), lambda t: .7, L='b', B='b', D='b')
tube(c, bezpts((18, 4.5), (19.5, 0.5), (23, 1.5), 20), lambda t: .7, L='b', B='b', D='b')
c.edge('#', ('b',), into=('.',))
ball(c, 5.5, 2.5, 1.7, L='y', B='y', D='z'); ball(c, 23.5, 2.5, 1.7, L='y', B='y', D='z')
# oko
c.fn(lambda x, y: (x + .5 - 14.5) ** 2 + (y + .5 - 10.5) ** 2 <= 4.3 ** 2, '#')
c.fn(lambda x, y: (x + .5 - 14.5) ** 2 + (y + .5 - 10.5) ** 2 <= 3.3 ** 2, 'W')
c.fn(lambda x, y: (x + .5 - 14.7) ** 2 + (y + .5 - 10.8) ** 2 <= 2.2 ** 2, 'i')
c.fn(lambda x, y: (x + .5 - 14.7) ** 2 + (y + .5 - 10.8) ** 2 <= 1.2 ** 2, '#')
c.set(13, 9, 'W'); c.set(12, 10, 'W')
# uśmiech i rumieńce
c.blk('#.....#\n.#...#.\n..###..', 11, 15)
c.set(8, 14, 'p'); c.set(9, 14, 'p'); c.set(20, 14, 'p'); c.set(21, 14, 'p')
c.edge('#', ('a', 'b', 'c', 'p'), into=('e', 'f', 'B', 'C'))
c.edge('#', ('B', 'C', 'v'), into=('u', 's', 't'))
save('k_kosmita', c, dict(a='#b8f59a', b='#6fd65a', c='#3fa83a', e='#8be070', f='#3fa83a', B='#5cc44c', C='#3a9a34', y='#fff07a', z='#ffc21a', W='#ffffff', i='#8a98aa', p='#ff9aa8', u='#3fa8f0', s='#86c9f6', t='#2470c0', v='#bfe8ff'))

# 6. UFO: szklana kopuła z kosmitą, talerz ze światełkami, żółty promień
c = C(29, 29)
# promień
poly(c, [(10, 19), (19, 19), (24, 28.5), (5, 28.5)], 'y')
poly(c, [(12.5, 19), (16.5, 19), (18.5, 28.5), (10.5, 28.5)], 'Y')
# kopuła
c.fn(lambda x, y: ((x + .5 - 14.5) / 7.4) ** 2 + ((y + .5 - 11.5) / 8.4) ** 2 <= 1 and y < 13, 'g')
# kosmita w kopule
ball(c, 14.5, 8.5, 3.6, L='a', B='b', D='c', only=('g',))
c.fn(lambda x, y: 11 <= x <= 17 and 11 <= y <= 12 and c.g[y][x] == 'g', 'b')
c.fn(lambda x, y: (x + .5 - 14.5) ** 2 + (y + .5 - 8.3) ** 2 <= 1.7 ** 2, '#')
c.set(14, 8, 'W'); c.set(14, 7, 'W')
c.set(10, 6, 'W'); c.set(9, 7, 'W'); c.set(9, 8, 'W')
# talerz
c.fn(lambda x, y: ((x + .5 - 14.5) / 13.4) ** 2 + ((y + .5 - 15.5) / 3.6) ** 2 <= 1, 'm')
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] == 'm':
            c.g[y][x] = 'l' if y <= 13 else ('m' if y <= 15 else 'n')
c.fn(lambda x, y: ((x + .5 - 14.5) / 9) ** 2 + ((y + .5 - 18.5) / 2.2) ** 2 <= 1 and y >= 18, 'o', ('.', 'y', 'Y'))
c.edge('#', ('l', 'm', 'n'), into=('g', 'a', 'b', 'c'))
c.edge('#', ('o',), into=('n',))
for x in (4, 9, 14, 19, 24):
    c.set(x, 15 if x in (4, 24) else 16, 'L')
c.edge('#', ('o', 'n', 'm', 'l'), into=('y', 'Y'))
save('k_ufo', c, dict(g='#cdeeff', a='#b8f59a', b='#6fd65a', c='#3fa83a', W='#ffffff', l='#ffffff', m='#d4dce6', n='#a9b6c6', o='#3fa8f0', L='#ffd23f', y='#ffe04a', Y='#fff6b0'))

# 7. Teleskop: biała tuba po skosie, niebieskie pierścienie, trójnóg
c = C(29, 29)
# nogi
thick(c, 14.5, 17, 8.5, 27.5, 'k', .55); thick(c, 14.5, 17, 20.5, 27.5, 'k', .55); thick(c, 14.5, 17, 14.5, 27.5, 'K', .55)
# tuba: od okularu (dół-lewo) do obiektywu (góra-prawo), poszerza się
t0, t1 = (3.5, 17.5), (24.5, 5.5)
body(c, t0, t1, lambda t: 1.6 + 3.2 * t, L='a', B='b', D='c')
tux, tuy = t1[0] - t0[0], t1[1] - t0[1]; tl = math.hypot(tux, tuy)
def tt(x, y): return ((x + .5 - t0[0]) * tux + (y + .5 - t0[1]) * tuy) / tl / tl
c.fn(lambda x, y: .9 <= tt(x, y), 'm', ('a', 'b', 'c'))
c.fn(lambda x, y: .52 <= tt(x, y) <= .58 or .14 <= tt(x, y) <= .19, 'n', ('a', 'b', 'c'))
c.fn(lambda x, y: tt(x, y) <= .08, 'p', ('a', 'b', 'c'))
# obiektyw
c.edge('#', ('m', 'n', 'p'), into=('a', 'b', 'c'))
# uchwyt
ball(c, 14.5, 15.5, 1.8, L='n', B='n', D='o')
c.edge('#', ('n', 'o'), into=('a', 'b', 'c', 'k', 'K'))
save('k_teleskop', c, dict(a='#ffffff', b='#e2e8ef', c='#aab6c4', m='#6cc4f8', n='#3fa8f0', o='#2470c0', p='#8a98aa', k='#b8c4d2', K='#8a98aa'))

# 8. Spadająca gwiazda: złota gwiazdka z czerwono-pomarańczowym ogonem
c = C(29, 29)
def tail(x, y, w, ch):
    X, Y = x + .5, y + .5
    # oś ogona: od (19,19) w górę-lewo do (2,2)
    t = ((19 - X) + (19 - Y)) * .7071 / 24; p = ((X - 19) - (Y - 19)) * .7071
    ww = w * (1 - t) ** .8 + .3
    if t > .45: ww -= 1.6 * max(0, math.sin((t * 24 * 2.2) + (1.3 if p > 0 else 0)))
    if 0 <= t <= 1 and abs(p) <= ww: c.set(x, y, ch)
for y in range(29):
    for x in range(29):
        tail(x, y, 5.2, 'r')
for y in range(29):
    for x in range(29):
        tail(x, y, 3.4, 'o')
for y in range(29):
    for x in range(29):
        tail(x, y, 1.6, 'Y')
poly(c, star_pts(19.5, 19.8, 9.4, 4.2, rot=-90 + 8), 'a')
c.edge('#', ('a',), into=('r', 'o', 'Y'))
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] == 'a':
            d = ((x + .5 - 19.5) + (y + .5 - 19.8)) * .7071
            c.g[y][x] = 'c' if d > 3 else ('e' if d < -3.5 else 'b')
c.set(17, 16, 'w'); c.set(16, 17, 'w')
for (x, y) in ((4, 16), (16, 4), (24, 7), (7, 24)):
    for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)): c.set(x + dx, y + dy, 'S')
save('k_gwiazda', c, dict(a='#ffd23f', b='#ffd23f', c='#f0a010', e='#fff07a', w='#ffffff', r='#ff4a4a', o='#ff9a2a', Y='#ffe04a', S='#ffd23f'))

with open('/tmp/w/hr/kosmos.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
