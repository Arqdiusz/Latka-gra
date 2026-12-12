import sys, math, json; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = {'pal': pal, 'g': c.txt()}
def inpoly(x, y, P):
    n = len(P); ins = False
    for i in range(n):
        x1, y1 = P[i]; x2, y2 = P[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1): ins = not ins
    return ins
def poly(c, P, ch, only=None): c.fn(lambda x, y: inpoly(x + .5, y + .5, P), ch, only)
def disk(c, cx, cy, r, ch, only=None): c.fn(lambda x, y: (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r, ch, only)
def shade(c, f, L, B, D, lo=-0.5, hi=0.45, cx=14.5, cy=14.5, R=10):
    # światło z lewej-góry wg odległości od środka bryły
    for y in range(c.H):
        for x in range(c.W):
            if f(x + .5, y + .5):
                d = ((x + .5 - cx) + (y + .5 - cy)) * .7071 / R
                c.g[y][x] = D if d > hi else (L if d < lo else B)
def seg(c, p0, p1, r, ch, only=None):
    ax, ay = p1[0] - p0[0], p1[1] - p0[1]; L2 = ax * ax + ay * ay
    def f(x, y):
        x += .5; y += .5; t = max(0, min(1, ((x - p0[0]) * ax + (y - p0[1]) * ay) / L2))
        return (x - p0[0] - t * ax) ** 2 + (y - p0[1] - t * ay) ** 2 <= r * r
    c.fn(f, ch, only)
def segf(p0, p1, r):
    ax, ay = p1[0] - p0[0], p1[1] - p0[1]; L2 = ax * ax + ay * ay
    def f(x, y):
        t = max(0, min(1, ((x - p0[0]) * ax + (y - p0[1]) * ay) / L2))
        return (x - p0[0] - t * ax) ** 2 + (y - p0[1] - t * ay) ** 2 <= r * r
    return f
def rot(p, c0, a):
    ca, sa = math.cos(a), math.sin(a); x, y = p[0] - c0[0], p[1] - c0[1]
    return (c0[0] + x * ca - y * sa, c0[1] + x * sa + y * ca)

# ---------- 1. Gitara akustyczna (pomarańczowa) ----------
def rim(c, f, L='a', B='b', D='c', d=1.0, only=None):
    for y in range(c.H):
        for x in range(c.W):
            X, Y = x + .5, y + .5
            if not f(X, Y) or (only is not None and c.g[y][x] not in only): continue
            c.g[y][x] = L if not f(X - d, Y - d) else (D if not f(X + d, Y + d) else B)
c = C(29, 29)
c.blk('''
......................#mm#
.....................mmmm.
....................#mmmm#
.....................mmmm.
...................nmmm#..
..................nn......
.................nn.......
................nn........
...............nn.........
..............nn..........
...........aann...........
..........abnnc...........
.........abnnbbc..........
........abnnbbbbc.........
........abHHHbbbc.........
....aa.aHHHHHbbc..........
..aabbbbHHHHHbc...........
.aabbbbbHHHHHc............
.abbbbbbbHHHbbc...........
aabbbbbbbbbbbbc...........
abbbbbbbbbbbbbc...........
abbhhbbbbbbbbc............
abbbhhbbbbbbbc............
.abbbhhbbbbbc.............
.abbbbhhbbbcc.............
..cbbbbbbbcc..............
....cccccc................
''')
c.fn(lambda x, y: c.g[y][x] == 'H', 'b')
c.blk('''
.HH.
HHHH
HHHH
.HH.
''', 9, 14)
save('i_gitara', c, dict(a='#ffd88a', b='#ffa533', c='#e0781a', n='#8a5228', m='#6a3a1a', H='#4a2a12', h='#6a3a1a'))

# ---------- 2. Gitara elektryczna (fioletowa) ----------
c = C(29, 29)
c.blk('''
.........................m#
........................mm.
.......................mm#.
......................mm...
.....................mm#...
....................nn.....
...................nn......
..................nn.......
.................nn........
................nn.........
...............nn..........
..aa..........nn...........
.aabc........nn............
.abbc.......nn.............
.abbbc.....nn..............
.abbbbc...nn....aa.........
.abbbbbc.nn...aabc.........
aabbbbbbnnbbbabbbc.........
abbbbbbnnbbbbbbbc..........
abbbbbbbbbbbbbbc...........
abbbbbbbbbbbbbbc...........
abbbbbbbbbbbbbbc...........
abbbbbbbbbbbbbbc...........
.abbbbbbbbbbbbc............
..abbbbbbbbbbcc............
...cbbbbbbbbcc.............
.....cccccccc..............
''')
for x, y in ((6, 17), (7, 18), (8, 19), (9, 20), (3, 19), (4, 20), (5, 21), (6, 22)): c.set(x, y, 'W')
for x, y in ((7, 17), (8, 18), (9, 19), (4, 19), (5, 20), (6, 21)): c.set(x, y, 'W')
c.blk('''
YY.
YYY
.YY
''', 4, 22)
c.edge('#', 'Y', into='abc')
save('i_elektryczna', c, dict(a='#e0b8ff', b='#a65ee8', c='#7432b8', n='#ffe2a8', m='#7432b8', W='#ffffff', Y='#ffd23f'))

# ---------- 3. Trąbka (złota, pętla pomarańczowa) ----------
# współrzędne skośne: u = x - y (wzdłuż trąbki), w = x + y (w poprzek); rura w = 25..26
def uwdraw(c, fn, ox=0, oy=0):
    for y in range(c.H):
        for x in range(c.W):
            X, Y = x - ox, y - oy
            r = fn(X - Y, X + Y)
            if r: c.set(x, y, r)
def trump(u, w):
    if 2 <= u <= 19:  # czara
        hw = 1.0 + 6.4 * ((u - 2) / 17) ** 2.3
        d = w - 25.5
        if abs(d) <= hw + .01:
            if u >= 18: return 'o'
            return 'a' if d < -hw + 1.6 else ('c' if d > hw - 1.6 else 'b')
    if -21 <= u <= 2 and w in (25, 26): return 'a' if w == 25 else 'b'
    if -19 <= u <= -5 and w in (30, 31): return 'p' if w == 30 else 'q'  # pętla
    if u in (-19, -18, -6, -5) and 27 <= w <= 29: return 'p'
    if -17 <= u <= -7 and w == 27: return '#'
    if -17 <= u <= -7 and 28 <= w <= 29: return 'W'
    if -25 <= u <= -21 and 24 <= w <= 27: return 'm'  # ustnik
    return None
c = C(40, 40)
uwdraw(c, trump, 6, 6)
for x in (6, 9, 12):
    X, Y = x + 6, 25 - x + 6
    c.set(X, Y - 1, 'k'); c.set(X, Y - 2, 'k'); c.set(X - 1, Y - 3, 'K'); c.set(X, Y - 3, 'K'); c.set(X + 1, Y - 3, 'K')
save('i_trabka', c, dict(a='#fff4a0', b='#ffd23f', c='#e0a010', o='#ff8a3c', p='#ff9a4a', q='#e0642a', k='#c07818', K='#c07818', m='#c07818', W='#ffffff'))

# ---------- 4. Saksofon (zielony, ręcznie) ----------
c = C(29, 29)
c.blk('''
.mmm.......................
m...bb.....................
m...abc....................
....abbc...................
.....abc...................
.....abbc..................
......aKKc.................
......abbc.................
.......abbc................
.......aKKc.......ooooo....
........abbc....ooIIIIIoo..
........abbc...oIIIIIIIIIo.
.........aKKc...ooIIIIIoo..
.........abbc....aoooooc...
..........abbc...abbbbbc...
..........abbc....abbbbc...
..........aKKbc...abbbc....
...........abbc...abbbc....
...........abbbc..abKbc....
............abbc..abbbc....
............aKKbc.abKbc....
.............abbbcabbbc....
.............abbbbbbbcc....
..............abbbbbbcc....
...............cbbbbcc.....
................ccccc......
''')
save('i_saksofon', c, dict(a='#b8f5a0', b='#5fd04a', c='#2e9a32', o='#ffd23f', I='#1f5a28', m='#2e5a2e', K='#ffd23f'))

# ---------- 5. Róg / waltornia (niebieska) ----------
c = C(29, 29)
cx, cy = 11.5, 16.5
ringf = lambda r0, r1: (lambda x, y: r0 ** 2 <= (x - cx) ** 2 + (y - cy) ** 2 <= r1 ** 2)
rim(c, ringf(7.2, 9.7))
# czara w górę po prawej
bellf = lambda x, y: 0 <= (18.0 - y) <= 17.0 and abs(x - 19.8) <= 1.3 + 4.2 * ((18.0 - y) / 17.0) ** 2.6
rim(c, bellf)
c.fn(lambda x, y: y == 1 and abs(x + .5 - 19.8) <= 5.6, 'o')
# rurka do ustnika w lewo-dół
for x in range(2, 10): c.set(x, 25, 'b'); c.set(x, 26, 'c')
c.set(1, 24, 'm'); c.set(1, 25, 'm'); c.set(1, 26, 'm'); c.set(1, 27, 'm')
# środek: wnętrze z rurkami i wentylami
c.fn(ringf(0, 7.2), 'W')
c.fn(ringf(4.0, 5.2), 'j')
c.fn(lambda x, y: 5 <= x <= 18 and 16 <= y <= 17, 't', only='Wj')
for x in (7, 10, 13):
    c.fn(lambda X, Y: X == x + 0 and 12 <= Y <= 15, 'k', only='Wj')
    c.blk('''
KK
KK
''', x, 16)
c.edge('#', 'abc', into='Wj')
save('i_rog', c, dict(t='#3fa8f0', j='#9fd6ff', a='#bfe8ff', b='#3fa8f0', c='#2470c0', o='#ffd23f', m='#2470c0', k='#2470c0', K='#ffd23f', W='#ffffff'))

# ---------- 6. Akordeon (czerwony) ----------
c = C(29, 29)
TL, BL = (7.0, 2.0), (7.0, 22.0)      # lewa krawędź miecha
TR, BR = (21.5, 6.5), (15.5, 23.0)    # prawa krawędź miecha (przy prawej skrzynce)
def lerp(p, q, f): return (p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f)
def side(p, a, b): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def foldf(X, Y):
    if side((X, Y), TL, BL) > 0 or side((X, Y), TR, BR) < 0: return None
    if side((X, Y), TL, TR) < 0 or side((X, Y), BL, BR) > 0: return None
    lo, hi = 0.0, 1.0
    for _ in range(20):
        m = (lo + hi) / 2
        if side((X, Y), lerp(TL, TR, m), lerp(BL, BR, m)) > 0: hi = m
        else: lo = m
    return lo
NF = 6
for y in range(29):
    for x in range(29):
        f = foldf(x + .5, y + .5)
        if f is None: continue
        k = min(NF - 1, int(f * NF)); fr = f * NF - k
        c.set(x, y, 'r' if k % 2 == 0 else 's')
# prawa skrzynka (obrócona)
RB = [(21.5, 6.5), (25.2, 8.6), (18.8, 23.8), (15.4, 22.6)]
c.fn(lambda x, y: inpoly(x + .5, y + .5, RB), 'd')
for (x, y) in ((21, 10), (20, 13), (19, 16), (18, 19)): c.set(x, y, 'D'); c.set(x + 1, y, 'D')
# lewa skrzynka z klawiszami
c.blk('''
eeeeeee
eWWWWee
eKKWWee
eWWWWee
eKKWWee
eWWWWee
eKKWWee
eWWWWee
eWWWWee
eKKWWee
eWWWWee
eKKWWee
eWWWWee
eKKWWee
eWWWWee
eWWWWee
eKKWWee
eWWWWee
eKKWWee
eWWWWee
eeeeeee
''', 0, 2)
for y in range(3, 22):
    if c.get(1, y) == 'W' and c.get(1, y + 1) == 'W': c.set(1, y, 'W')
c.edge('#', 'e', into='rs')
save('i_akordeon', c, dict(r='#ff5a5a', s='#ff9a9a', d='#c42a3a', D='#ffd23f', e='#d8473d', W='#ffffff', K='#3a3a3a'))

# ---------- 7. Fortepian (różowy) ----------
c = C(29, 29)
seg(c, (1.6, 7.0), (25.4, 1.2), 1.05, 'l')
c.line(21, 3, 22, 8, 'k')
c.blk('''
ppppppppppppppppppppppppp.
ppppppppppppppppppppppppp.
ppppppppppGGGGGpppppppppp.
ppppppppppppppppppppppppp.
ppppppppppppppppppppppppp.
''', 1, 9)
c.blk('''
WKWKWWKWKWKWWKWKWWKWKWKWWKW
WWWWWWWWWWWWWWWWWWWWWWWWWWW
qqqqqqqqqqqqqqqqqqqqqqqqqqq
''', 0, 14)
for y in range(17, 26):
    for x in ((2, 3) if y < 23 else (2, 3)): c.set(x, y, 'q')
    for x in (23, 24): c.set(x, y, 'q')
c.blk('''
ppppppp
qqqqqqq
.q...q.
.q...q.
.q...q.
.q...q.
''', 10, 20)
save('i_pianino', c, dict(l='#ff8ab8', k='#7a2a50', p='#ff8ab8', q='#e0558f', G='#ffd23f', W='#ffffff', K='#3a3a3a'))

# ---------- 8. Harfa (drewniana, tęczowe struny) ----------
c = C(29, 29)
SB0, SB1 = (19.0, 5.0), (6.0, 24.6)   # pudło rezonansowe (skos)
def sbx(y): return SB0[0] + (SB1[0] - SB0[0]) * (y - SB0[1]) / (SB1[1] - SB0[1])
NECK = {2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4, 10: 5, 11: 5, 12: 4, 13: 4, 14: 3, 15: 3, 16: 2, 17: 2, 18: 2, 19: 2, 20: 3}
COLS = 'RRDDYYGGBBVV'
# struny
for i, x in enumerate(range(5, 17)):
    y0 = NECK[x] + 2; y = y0
    while sbx(y + .5) - 1 > x and y < 26:
        c.set(x, y, ('R', 'O', 'Y', 'G', 'B', 'V')[i // 2] if i % 2 == 0 else 'w'); y += 1
# szyja (gruba, wygięta)
for x, y in NECK.items():
    c.set(x, y, 'a'); c.set(x, y + 1, 'b'); c.set(x, y + 2, 'c') if x > 3 else None
# pudło
for y in range(4, 26):
    xs = sbx(y + .5)
    for x in range(int(xs - .2), int(xs + 2.6)): c.set(x, y, 'a' if x == int(xs - .2) else ('c' if x == int(xs + 2.6) - 1 else 'b'))
# kolumna
for y in range(1, 25):
    c.set(2, y, 'a'); c.set(3, y, 'b'); c.set(4, y, 'c')
c.blk('''
.dd.
dddd
''', 1, 0)
c.blk('''
ddddddddd
ddddddddd
''', 1, 24)
for y in range(29):
    for x in range(1, 28):
        if c.g[y][x] == '.' and c.get(x - 1, y) not in '.' and c.get(x + 1, y) not in '.' and c.get(x, y - 1) not in '.': c.g[y][x] = 'b'
save('i_harfa', c, dict(a='#e8a868', b='#c07838', c='#8a5228', d='#2f6fb8', w='#ffffff', R='#ff4a4a', O='#ff9a2a', Y='#ffd23f', G='#4caf50', B='#3fa8f0', V='#a65ee8'))

# ---------- v2: gitary (instrumenty-gitary.py + ręczne poprawki) i saksofon z pochyloną czarą, gotowe siatki ----------
V2 = {
"i_gitara": {
"pal": {
"a": "#ffd88a",
"b": "#ffa533",
"c": "#e0781a",
"n": "#8a5228",
"m": "#6a3a1a",
"H": "#4a2a12",
"r": "#e0781a",
"h": "#6a3a1a",
"k": "#fff0c8",
"w": "#ffffff"
},
"g": [
"......................mmm",
"....................#.nmm",
"...................#.nknm#",
"....................nkn.#",
"...................nkn",
"..................nkn",
".................nkn",
"..........aaaaa.nkn",
".........aaabbbnkn",
"........aabbbbnkn",
"........aabbbnknbc",
"....aaaaabbHHknbbc",
"..aaabbbbbHHHHbbcc",
".aaabbbbbbHHHHbbcc",
"aaabbbbbbbkHHbbcc",
"aabwbbbbbkbbbbccc",
"abwbbbbbkbbbbcc",
"abbbbbbkbbbbbc",
"abhhbbkbbbbbcc",
"abbhhbbbbbbbcc",
".bbbhhbbbbbbcc",
".abbbhhbbbbcc",
"..bbbbhbbbccc",
"...cbbbbcccc",
".....ccccc"
]
},
"i_elektryczna": {
"pal": {
"a": "#e0b8ff",
"b": "#a65ee8",
"c": "#7432b8",
"n": "#ffe2a8",
"m": "#7432b8",
"W": "#ffffff",
"Y": "#ffd23f",
"k": "#fff0c8",
"N": "#fff8e0"
},
"g": [
"......................mmm",
".....................mmmm",
"....................nmmmm",
"...................nnnmm",
"..................nNn",
".........aa......nNn",
"........aaaa....nNn",
".......aabbc...nNn",
"......aaabcc..nNn",
"......aabccc.nNn",
".....aabbcc.nNn",
"....aabbbc.nNn",
"..aaaabbbbnNn",
".aaabbbbbnNn",
"aabbbb#bnnn",
"aabbbbb#knnbbaaa",
"abbb#bbk#bbbbbabc",
"abbbb#kbb#bbbbbcc",
"abbbbk#bbb#bbccc",
"abbYYbb#bbbbccc",
"abbYYYbb#bbcc",
".abbYYbbbbbcc",
"..bbbbbbbbcc",
"...ccbbcccc",
".....cccc"
]
},
"i_saksofon": {
"pal": {
"a": "#b8f5a0",
"b": "#5fd04a",
"c": "#2e9a32",
"o": "#ff9a2a",
"I": "#1f5a28",
"m": "#2e5a2e",
"K": "#ffd23f"
},
"g": [
".mmbbb",
"m...bbc",
"m...abbc",
"....abbbc",
".....abbc",
".....abbbc",
"......aKKbc",
"......abbbc",
".......abbbc....",
".......aKKbc...oooooooo",
"........abbbc...ooooooooooo",
"........abbbc...aaabbbooooo",
".........aKKbc...aabbbbcc",
".........abbc.....abbbbc",
"..........abbc....abbbcc",
"..........abbc....abbbc",
"..........aKKbc...abbc",
"...........abbc...abbc",
"...........abbb...abbc",
"............abbc..abbbc",
"............aKKbc.abKbc",
".............abbbcabbbc",
".............abbbbbbbcc",
"..............abbbbbbcc",
"...............cbbbbcc",
"................ccccc"
]
}
}
OUT.update(V2)

if __name__ == '__main__':
    from ipv import preview
    IDS = ['i_akordeon', 'i_gitara', 'i_elektryczna', 'i_trabka', 'i_saksofon', 'i_rog', 'i_pianino', 'i_harfa']
    for k in OUT: h, w = len(OUT[k]['g']), max(map(len, OUT[k]['g'])); print(k, w, 'x', h, 'ZA DUŻE' if max(h, w) > 27 else '')
    preview(OUT, IDS, '/tmp/w/in/prev.png')
    json.dump(OUT, open('/tmp/w/in/instr.json', 'w'))
