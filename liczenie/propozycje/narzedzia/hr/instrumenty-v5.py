import sys, math, json; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
exec(open('/tmp/w/hr/v4.py').read().split('# ======== Gitara elektryczna')[0])
R2 = math.sqrt(2); SC = 1.12
OUT = {}
def st_mask(O, fn, N=29):
    # fn(s, t) -> bool; s wzdłuż gryfu (w górę-prawo), t w stronę dół-prawo
    m = set()
    for y in range(N):
        for x in range(N):
            X, Y = x + .5 - O[0], y + .5 - O[1]
            if fn((X - Y) / R2 / SC, (X + Y) / R2 / SC): m.add((x, y))
    return m
def circ(s0, t0, r): return lambda s, t: (s - s0) ** 2 + (t - t0) ** 2 <= r * r
def caps(a, b, r0, r1):
    ax, ay = b[0] - a[0], b[1] - a[1]; L2 = ax * ax + ay * ay
    def f(s, t):
        k = max(0, min(1, ((s - a[0]) * ax + (t - a[1]) * ay) / L2)); r = r0 + (r1 - r0) * k
        return (s - a[0] - k * ax) ** 2 + (t - a[1] - k * ay) ** 2 <= r * r
    return f
def box(s0, s1, t0, t1): return lambda s, t: s0 <= s <= s1 and t0 <= t <= t1
def union(*fs): return lambda s, t: any(f(s, t) for f in fs)
# ================= Gitara akustyczna =================
O = (13.2, 15.8); c = C(29, 29)
body = st_mask(O, union(circ(-4.0, 0.0, 6.6), circ(2.6, 0.0, 4.9), box(-4.0, 2.6, -5.2, 5.2)))
# talia: wytnij boki w okolicy s=-0.6
waist = st_mask(O, lambda s, t: -2.2 <= s <= 0.8 and abs(t) > 5.3 - 0.0)
body -= waist
neck = st_mask(O, box(5.0, 13.6, -1.6, 1.6)) - body
head = st_mask(O, box(13.6, 17.8, -2.3, 2.3))
shade_mask(c, body, ('a', 'b', 'c'))
for p in neck: c.set(*p, 'n')
for x, y in st_mask(O, box(5.0, 7.0, -1.6, 1.6)) & body: c.set(x, y, 'n')
for p in head: c.set(*p, 'm')
for p in st_mask(O, circ(1.2, 0.0, 2.7)): c.set(*p, 'H')
for p in st_mask(O, box(-8.0, -6.6, -3.4, 1.2)): c.set(*p, 'h')
for sc in (14.4, 16.0, 17.4):
    for sgn in (-1, 1):
        for p in st_mask(O, box(sc - .45, sc + .45, sgn * 2.1, sgn * 3.3)): c.set(*p, '#')
OUT['i_gitara'] = {'pal': dict(a='#ffd88a', b='#ffa533', c='#e0781a', n='#8a5228', m='#5a3418', H='#4a2a12', h='#5a3418'), 'g': c.txt()}
# ================= Gitara elektryczna =================
O = (12.6, 16.2); c = C(29, 29)
body = st_mask(O, union(circ(-4.4, 0.4, 7.0), circ(1.6, -0.2, 4.7), box(-4.4, 1.6, -4.5, 5.2),
                         caps((2.0, -4.4), (6.4, -5.0), 2.2, 1.9),
                         caps((-1.8, 5.0), (1.2, 6.6), 2.1, 1.9)))
notch = st_mask(O, lambda s, t: 3.0 <= s <= 8.5 and -3.1 < t < 3.1)
body -= notch
neck = st_mask(O, box(1.0, 14.4, -1.35, 1.35)) - (body - st_mask(O, box(1.0, 14.4, -1.35, 1.35)))
neck = st_mask(O, box(1.0, 14.4, -1.35, 1.35))
head = st_mask(O, lambda s, t: 14.4 <= s <= 18.6 and abs(t) <= 1.9 - (s - 14.4) * 0.22)
shade_mask(c, body, ('a', 'b', 'c'))
for p in neck: c.set(*p, 'n')
for p in head: c.set(*p, 'm')
for sc in (14.9, 16.1, 17.3, 18.5): 
    for p in st_mask(O, box(sc - .4, sc + .4, -3.3, -2.0)): c.set(*p, '#')
for s0 in (-0.6, -2.4):
    for p in st_mask(O, box(s0 - .4, s0 + .4, -3.0, 3.2)) & body: c.set(*p, 'W')
for p in st_mask(O, box(-6.8, -5.2, -3.4, 0.8)) & body: c.set(*p, 'Y')
OUT['i_elektryczna'] = {'pal': dict(a='#e0b8ff', b='#a65ee8', c='#7432b8', n='#3a2468', m='#7a52c8', W='#ffffff', Y='#ffd23f'), 'g': c.txt()}
# ================= Trąbka ukośna =================
N = 40; c = C(N, N)
K6 = 1.0
def uw(x, y): return (x - y) * K6, (x + y + 1 - 33) * K6
W0 = 0
for y in range(N):
    for x in range(N):
        u, w = uw(x, y); d = w - W0; ch = None
        if -16 <= u <= 2 and abs(d) <= 2.4:
            ch = 'a' if d < -0.9 else ('c' if d > 1.2 else 'b')
        elif -19 <= u < -16 and abs(d) <= 1.7: ch = 'b'
        elif -23 <= u < -19 and abs(d) <= 2.7: ch = 'm'
        elif 2 < u <= 18:
            hw = 2.4 + 4.6 * ((u - 2) / 16) ** 2.3
            if abs(d) <= hw: ch = 'a' if d < -hw + 1.8 else ('c' if d > hw - 1.8 else 'b')
        if 18 < u <= 20.6 and abs(d) <= 7.4: ch = 'o'
        # pętla: zaokrąglony prostokąt
        if ch is None or ch in 'abc':
            lu0, lu1, ld0, ld1 = -14.5, -3.0, 2.2, 10.4
            if lu0 <= u <= lu1 and ld0 <= d <= ld1:
                cu = min(u - lu0, lu1 - u); cd = ld1 - d; rr = 3.4
                inside = True
                if cu < rr and cd < rr: inside = (rr - cu) ** 2 + (rr - cd) ** 2 <= rr * rr
                if inside:
                    cu2 = min(u - (lu0 + 1.6), (lu1 - 1.6) - u); cd2 = (ld1 - 1.6) - d
                    inner = (lu0 + 1.6 <= u <= lu1 - 1.6) and d <= ld1 - 1.6 and d >= ld0 + 0.6
                    if inner and cu2 < rr - 1.6 and cd2 < rr - 1.6: inner = (rr - 1.6 - cu2) ** 2 + (rr - 1.6 - cd2) ** 2 <= (rr - 1.6) ** 2
                    if inner:
                        if ch is None: ch = '#' if (u + 12) % 2 == 0 and False else 'W'
                    elif ch is None: ch = 'p'
        if ch: c.set(x, y, ch)
# kreski w pętli (stałe u = prostopadłe do rury)
for y in range(N):
    for x in range(N):
        u, w = uw(x, y)
        if c.get(x, y) == 'W' and round(u) % 3 == 0 and -12 < u < -4: c.set(x, y, '#')
# trzy wentyle: krótkie trzpienie po lewej-górnej stronie rury
for u0 in (-13, -8, -3):
    for y in range(N):
        for x in range(N):
            u, d = uw(x, y)
            if u == u0 and -6.6 <= d <= -2.6: c.set(x, y, 'k')
OUT['i_trabka'] = {'pal': dict(a='#fff4a0', b='#ffd23f', c='#e0a010', o='#ff9a3a', p='#ff9a3a', m='#2f4f6f', k='#2f4f6f', W='#ffffff'), 'g': c.txt()}
if __name__ == '__main__':
    from ipv import preview
    for k in OUT: print(k, max(map(len, OUT[k]['g'])), len(OUT[k]['g']))
    preview(OUT, list(OUT), '/tmp/w/in/one.png', S=12)
