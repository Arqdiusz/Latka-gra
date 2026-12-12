import sys, math, json; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = {'pal': pal, 'g': c.txt()}
def inside_ell(cx, cy, rx, ry): return lambda x, y: ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1
def layer(c, f, L, B, D, cx, cy, rx, ry, lo=-0.55, hi=0.42):
    shade_fn(c, lambda x, y: f(x + .5, y + .5) if False else f(x, y), cx, cy, rx, ry, L, B, D, lo, hi)
def sep(c, upper, lower): c.edge('#', upper, into=lower)
PINK = dict(a='#ffc4dc', b='#ff8ab8', c='#e0558f')
PINK2 = dict(d='#ffc4dc', e='#ff8ab8', f='#e0558f')
PINK3 = dict(p='#ffc4dc', q='#ff8ab8', r='#e0558f')
STICK = dict(k='#fff2c8', l='#f0d590', m='#d0a860')
W = dict(w='#ffffff')

# 1. Lody w rożku (ręcznie)
c = C(17, 28)
c.blk('''
........b........
.......abc.......
......awbbc......
.....aabbbcc.....
....a#######c....
...aawbbbbbbcc...
...abbbbbbbbbc...
..a###########c..
..awbbbbbbbbbbc..
.aabbbbbbbbbbbcc.
.abbbbbbbbbbbbbc.
#################
kkkkkkkkkkkkkkkkk
kkkkkkkkkkkkkkkkk
lllllllllllllllll
.###############.
''')
for y in range(16, 27):
    hw = 6.3 * (1 - (y - 15.6) / 11.6)
    for x in range(17):
        X = x + .5 - 8.5
        if abs(X) <= hw + .25:
            ch = 'o' if X < -hw * .35 else ('s' if X > hw * .4 else 'n')
            if (x + y) % 4 == 0 or (x - y) % 4 == 0: ch = 'h'
            c.set(x, y, ch)
save('s_rozek', c, dict(**PINK, **W, k='#fff4d0', l='#f2d78e', n='#f5b04a', o='#ffcc70', s='#d4862a', h='#c06a1e'))

# 2. Lody na patyku (3 kolory)
c = C(14, 28)
for y in range(0, 19):
    for x in range(1, 13):
        if y < 5 and (x + .5 - 7) ** 2 / 36 + (y + .5 - 5.5) ** 2 / 30 > 1: continue
        if y == 18 and x in (1, 12): continue
        band = 'abc' if y < 6 else ('def' if y < 12 else 'pqr')
        c.set(x, y, band[0] if x < 4 else (band[2] if x > 10 else band[1]))
sep(c, 'abc', 'def'); sep(c, 'def', 'pqr')
for y in range(19, 27):
    for x in range(5, 9):
        if y == 26 and x in (5, 8): continue
        c.set(x, y, 'k' if x == 5 else ('m' if x == 8 else 'l'))
c.blk('w\nw', 3, 2); c.blk('ww', 3, 1)
save('s_patyk', c, dict(a='#ffc4dc', b='#ff8ab8', c='#e0558f', d='#fff08a', e='#ffd23f', f='#e8a81c', p='#ff7a7a', q='#f0384a', r='#b8202e', **STICK, **W))

# 3. Arbuzowy lód
c = C(21, 28)
for y in range(0, 19):
    for x in range(21):
        X = x + .5 - 10.5
        top = abs(X) * 1.55 - 1.2  # boki trójkąta
        bot = 15 + 3.6 * (1 - (X / 10) ** 2)  # zaokrąglony dół
        if y + .5 >= top and y + .5 <= bot and abs(X) <= 10:
            d = bot - (y + .5)
            c.set(x, y, 'g' if d < 2.2 else ('z' if d < 3.2 else ('a' if X < -4.5 + y * .1 and False else 'b')))
shade_fn(c, lambda x, y: c.get(x, y) in 'abc', 10.5, 8, 8, 8, 'a', 'b', 'c', -0.6, 0.5)
shade_fn(c, lambda x, y: c.get(x, y) in 'gGh', 10.5, 14, 10, 4, 'h', 'g', 'G', -0.6, 0.5)
for x, y in ((10, 5), (8, 8), (12, 8), (6, 11), (10, 11), (14, 11), (8, 14), (12, 14)): c.set(x, y, 'K')
c.blk('w\nw', 8, 3)
for y in range(19, 27):
    for x in range(9, 13):
        if y == 26 and x in (9, 12): continue
        c.set(x, y, 'k' if x == 9 else ('m' if x == 12 else 'l'))
save('s_arbuz', c, dict(a='#ff8a96', b='#f0384c', c='#c0202e', z='#f2ffd0', g='#4cc04a', G='#23893a', h='#8ee06a', K='#2a1418', **STICK, **W))

# 4. Puchar lodów
c = C(25, 28)
thick(c, 2, 1, 8, 7, 'k', 1.3); thick(c, 3, 2, 8, 7, 'l', 0.6)
sell(c, 13, 6, 4.6, 4.3, 'd', 'e', 'f')   # żółta z tyłu
sell(c, 8.5, 10, 4.8, 4.4, 'a', 'b', 'c'); sep(c, 'abc', 'defkl')
sell(c, 17, 10, 4.8, 4.4, 'p', 'q', 'r'); sep(c, 'pqr', 'defabckl')
for y in range(13, 16):
    for x in range(1, 24):
        if y != 14 and x in (1, 23): continue
        c.set(x, y, 'K' if y < 15 else 'L')
sep(c, 'KL', 'abcdefpqr')
sell(c, 12.5, 15.5, 8.5, 6.2, 's', 't', 'u', only=('.',))
for y in range(16, 22):
    for x in range(25):
        if c.get(x, y) in 'stu' and y < 16: c.set(x, y, '.')
for y in range(22, 24): c.set(12, y, 'v'); c.set(13, y, 'v')
for y, hw in ((24, 2), (25, 4), (26, 5)):
    for x in range(13 - hw, 13 + hw): c.set(x, y, 'v' if y < 26 else 'V')
c.blk('w', 6, 8); c.blk('ww', 15, 8); c.blk('w', 11, 4); c.blk('ww', 6, 17); c.blk('w', 6, 18)
save('s_puchar', c, dict(a='#ffc4dc', b='#ff8ab8', c='#e0558f', d='#fff08a', e='#ffd23f', f='#e8a81c', p='#b8f0a0', q='#6fd060', r='#3aa848', K='#fff4d0', L='#f2d78e', s='#d8f0ff', t='#9fd0f8', u='#5aa0e0', v='#9fd0f8', V='#5aa0e0', **STICK, **W))

# 5. Pierniczek (ręcznie)
c = C(23, 25)
c.blk('''
.........abbbc.........
.......aabbbbbcc.......
......aabbbbbbbcc......
......abb#bbb#bcc......
......abPbbbbbPcc......
......abb#bbb#bcc......
......abbb###bbcc......
.......abbbbbbcc.......
.aabbbbbbbbbbbbbbbbbbc.
aaWbbbbbbbbbbbbbbbbWbcc
abWbbbbbbbbRbbbbbbbWbcc
abWbbbbbbbbbbbbbbbbWbcc
.bbbbbbbbbbbbbbbbbbbcc.
......abbbbbbbbbbc.....
......abbbbRbbbbbc.....
......abbbbbbbbbbc.....
......abbbbbbbbbbc.....
.....abbbbbbbbbbbcc....
.....abbbbc.abbbbcc....
....abbbbc...abbbbcc...
....abbbc.....abbbcc...
...aWWWWc.....aWWWWc...
...abbbbc.....abbbbc...
....bbbc.......bbbc....
''')
c.set(8, 1, 'w'); c.set(7, 2, 'w')
save('s_piernik', c, dict(a='#d8945a', b='#b06a30', c='#7e4220', W='#ffffff', R='#f0384a', P='#f07a6a', w='#f6cfa0'))

# 6. Ciastko z kawałkami czekolady (nadgryzione)
c = C(25, 25)
sell(c, 12.5, 12.5, 11.6, 11.6)
for bx, by, r in [][:0] and [(12.5 + 12.2 * math.cos(math.radians(a)), 12.5 - 12.2 * math.sin(math.radians(a)), 3.0) for a in (25, 47, 69)]:
    c.fn(lambda x, y: (x + .5 - bx) ** 2 + (y + .5 - by) ** 2 <= r * r, '.')
for x0, y0 in ((7, 5), (14, 9), (5, 13), (11, 15), (17, 16), (9, 20), (12, 6)):
    c.blk('kK\nKK' if (x0 + y0) % 2 else 'Kk\nKK', x0, y0)
END = [12, 12, 13, 15, 14, 14, 16, 19, 18, 18, 21, 24]
for y, e in enumerate(END):
    for x in range(e + 1, 25): c.set(x, y, '.')
for x, y in ((10, 9), (16, 13), (13, 20), (6, 17), (19, 11)): c.set(x, y, 'd')
c.blk('ww\nw', 4, 6)
save('s_ciastko', c, dict(a='#ffe07a', b='#f5b842', c='#d88a1c', d='#c8761a', K='#5a2e14', k='#8a4e2a', w='#fff6c8'))

# 7. Cukierek w papierku (ukośnie, w paski)
c = C(27, 27)
R2 = 1 / math.sqrt(2)
def uv(x, y): X, Y = x + .5 - 13.5, y + .5 - 13.5; return (X - Y) * R2, (X + Y) * R2
for y in range(27):
    for x in range(27):
        u, v = uv(x, y)
        if (u / 6.2) ** 2 + (v / 4.3) ** 2 <= 1:
            st = int(math.floor((u + v * .6 + 20) / 2.3)) % 2
            sh = 0 if v < -2.2 else (2 if v > 2.0 else 1)
            c.set(x, y, ('abc' if st else 'def')[sh])
c.edge('#', 'abcdef', into='.')
for y in range(27):
    for x in range(27):
        u, v = uv(x, y); au = abs(u)
        if c.get(x, y) != '.' or au < 6.0 or au > 12.4: continue
        w = 1.5 + (au - 6.0) * .95
        if abs(v) > w: continue
        if au > 11.0 and abs(v) < 1.6: continue  # wcięcie na końcu
        c.set(x, y, 'p' if v < -w * .4 else ('r' if v > w * .5 else 'q'))
c.set(9, 9, 'w'); c.set(10, 9, 'w'); c.set(9, 10, 'w')
save('s_cukierek', c, dict(a='#ff9ac0', b='#ff5a96', c='#d02a6a', d='#fff4b0', e='#ffd23f', f='#e8a81c', p='#ffc4dc', q='#ff8ab8', r='#e0558f', **W))

# 8. Czekolada (odwinięta)
c = C(17, 26)
for y in range(0, 15):
    for x in range(1, 16):
        ch = 'b'
        if x in (1,): ch = 'a'
        if x in (15,): ch = 'c'
        if (x - 1) % 5 == 0 and x > 1 or y % 4 == 3: ch = 'K'
        if x == 1 and y % 4 != 3: ch = 'a'
        if y % 4 == 0 and ch == 'b': ch = 'a'
        c.set(x, y, ch)
for y in range(0, 15):
    for x in (6, 11):
        c.set(x, y, 'K')
for y in range(13, 26):
    for x in range(0, 17):
        if y < 16 and not (x >= 0 and (y - 13) >= (x % 4 == 0) * 1 + (x % 4 == 2) * 0): pass
        c.set(x, y, 'q' if x < 2 else ('r' if x > 14 else 'p'))
for x in range(0, 17):
    z = 13 + (x % 3 == 1)
    for y in range(13, z + 2): c.set(x, y, 's' if y < z + 1 else 'S')
c.blk('#########', 4, 20); c.blk('#WWWWWWW#', 4, 21); c.blk('#########', 4, 22)
c.blk('w', 2, 1)
save('s_czekolada', c, dict(a='#a8643a', b='#7e4220', c='#5a2c14', K='#3e1c0a', p='#f0384a', q='#ff7a7a', r='#b8202e', s='#e8eef4', S='#b8c4d0', W='#ffd23f', w='#e0a070'))

# 9. Lizak (kulka w polewie)
c = C(17, 27)
sell(c, 8.5, 8, 7.6, 7.6, 'p', 'q', 'r')
for y in range(17):
    for x in range(17):
        if c.get(x, y) in 'pqr':
            wave = 7.2 + 1.3 * math.sin((x + .5) * 1.15)
            if y + .5 < wave: c.set(x, y, {'p': 'a', 'q': 'b', 'r': 'c'}[c.get(x, y)])
c.edge('#', 'abc', into='pqr')
for x, y, k in ((6, 3, 'Y'), (10, 2, 'G'), (12, 5, 'Y'), (4, 6, 'G'), (8, 5, 'B'), (11, 8, 'B'), (13, 3, 'B'), (7, 1, 'W')): c.set(x, y, k)
c.set(3, 3, 'w'); c.set(4, 2, 'w')
for y in range(16, 27):
    for x in range(7, 10):
        if y == 26 and x != 8: continue
        c.set(x, y, 'k' if x == 7 else ('m' if x == 9 else 'l'))
save('s_lizak', c, dict(a='#ffd8e8', b='#ffa8cc', c='#f07aa8', p='#ff6a8a', q='#e83a62', r='#b01e44', Y='#ffd23f', G='#5ad06a', B='#5aa8f0', W='#ffffff', **STICK, w='#ffffff'))

# 10. Makaroniki (dwa, ręcznie)
MAC = '''
....aabbbbcc....
..aawbbbbbbbcc..
.aawbbbbbbbbbcc.
.abbbbbbbbbbbbc.
################
kkkkkkkkkkkkkkll
################
.abbbbbbbbbbbbc.
.abbbbbbbbbbbcc.
..bbbbbbbbbbcc..
'''
c = C(26, 22)
c.blk(MAC.translate(str.maketrans('abckl', 'defmn')), 10, 1)
c.edge('#', 'abckl', into='.')
c.blk(MAC, 0, 11)
for y in range(22):
    for x in range(26):
        if c.get(x, y) in 'defmn' and any(c.get(x + i, y + j) in 'abckl' for i, j in ((1,0),(-1,0),(0,1),(0,-1))): c.set(x, y, '#')
save('s_makaronik', c, dict(a='#fff08a', b='#ffd23f', c='#e8a81c', d='#c8f5a8', e='#7ddc5a', f='#3fb84a', k='#fff8ea', l='#f0dcb0', m='#fff8ea', n='#f0dcb0', w='#ffffff'))

# 11. Galaretka z wisienką
c = C(25, 25)
for y in range(7, 20):
    t = (y - 7) / 12; hw = 7.0 + 2.2 * t
    for x in range(25):
        X = x + .5 - 12.5
        if abs(X) <= hw and not (y == 7 and abs(X) > hw - 1.5):
            ph = (X + hw) / (2 * hw) * 4
            k = ph - math.floor(ph)
            c.set(x, y, 'a' if k < .3 else ('c' if k > .78 else 'b'))
for y in range(7, 20):
    for x in range(25):
        X = x + .5 - 12.5
        if c.get(x, y) != '.' and abs(abs(X) - 9.2 * 0) > -1:
            ph = (X + 7 + 2.2 * (y - 7) / 12) / (2 * (7 + 2.2 * (y - 7) / 12)) * 4
            if y > 8 and abs(ph - round(ph)) < .09 and 0 < round(ph) < 4: c.set(x, y, '#')
for y in range(20, 24):
    for x in range(25):
        X = x + .5 - 12.5
        if abs(X) <= 12.2 - (y == 23) * 1.5 - (y == 20) * .5: c.set(x, y, 'k' if y < 22 else ('l' if y < 23 else 'm'))
c.edge('#', 'abc#', into='kl')
for x in range(1, 24):
    if c.get(x, 20) == 'k': c.set(x, 20, '#') if False else None
leaf2(c, 10, 6.5, math.radians(205), 6.5, 2.0)
leaf2(c, 15, 6.5, math.radians(-25), 6.5, 2.0)
c.fn(lambda x, y: (x + .5 - 12.5) ** 2 + (y + .5 - 4.2) ** 2 <= 3.4 ** 2, 'q')
c.set(11, 2, 'p'); c.set(11, 3, 'p'); c.set(12, 2, 'w'); c.set(14, 6, 'r'); c.set(15, 5, 'r'); c.set(14, 7, 'r'); c.set(13, 7, 'r')
c.edge('#', 'pqrw', into='abcghG')
c.line(13, 0, 15, -2, 't'); c.set(13, 0, 't'); c.set(14, -1, 't')
c.set(4, 9, 'w'); c.set(4, 10, 'w')
save('s_galaretka', c, dict(a='#ffc4dc', b='#ff8ab8', c='#e0558f', k='#fff4d0', l='#f2d78e', m='#d8b468', p='#ff8a8a', q='#f0283c', r='#a80f24', t='#5a8a2a', w='#ffffff', g='#4cc04a', G='#23893a', h='#8ee06a'))

# 12. Precel (trzy pasma: pętla, dwa ramiona na wierzchu)
c = C(27, 26)
def cr(P, n=14):
    P = [P[0]] + P + [P[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n
            out.append(tuple(.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in (0, 1)))
    out.append(P[-2]); return out
R = lambda t: 1.75
loop = cr([(16, 8.5), (18, 3.5), (21.5, 2.2), (24.5, 6), (24, 12.5), (19.5, 17.8), (13.5, 19.2), (7.5, 17.8), (3, 12.5), (2.5, 6), (5.5, 2.2), (9, 3.5), (11, 8.5)])
tube(c, loop, R, 'a', 'b', 'c')
arm1 = cr([(5.5, 23.5), (9, 17.5), (13.5, 12), (16.5, 8)])
tube(c, arm1, R, 'd', 'e', 'f', only=('.', 'a', 'b', 'c'))
c.edge('#', 'def', into='abc')
arm2 = cr([(10.5, 8), (13.5, 12), (18, 17.5), (21.5, 23.5)])
tube(c, arm2, R, 'g', 'h', 'i', only=('.', 'a', 'b', 'c', 'd', 'e', 'f', '#'))
c.edge('#', 'ghi', into='abcdef')
for x, y in ((4, 5), (8, 1), (19, 1), (24, 9), (2, 14), (13, 18), (7, 21), (20, 21), (12, 10), (17, 13)):
    if c.get(x, y) not in '.#': c.set(x, y, 'W')
save('s_precel', c, dict(a='#e8a050', b='#c0702a', c='#8a4a1a', d='#e8a050', e='#c0702a', f='#8a4a1a', g='#e8a050', h='#c0702a', i='#8a4a1a', W='#fff8ea'))
