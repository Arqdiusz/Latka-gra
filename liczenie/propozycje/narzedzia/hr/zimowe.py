# Zimowe skarby (siatka 29, rysunek maks. 27): generator → /tmp/zs/zimowe.txt (format prev.parse), potem tojs_zimowe.py
import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
def inpoly(x, y, P):
    n = len(P); ins = False
    for i in range(n):
        x1, y1 = P[i]; x2, y2 = P[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1): ins = not ins
    return ins
def poly(c, P, ch, only=None): c.fn(lambda x, y: inpoly(x + .5, y + .5, P), ch, only)
def disk(c, cx, cy, r, ch, only=None): c.fn(lambda x, y: (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r, ch, only)
def seg(c, p0, p1, r, ch, only=None):
    ax, ay = p1[0] - p0[0], p1[1] - p0[1]; L2 = ax * ax + ay * ay or 1
    def f(x, y):
        x += .5; y += .5; t = max(0, min(1, ((x - p0[0]) * ax + (y - p0[1]) * ay) / L2))
        return (x - p0[0] - t * ax) ** 2 + (y - p0[1] - t * ay) ** 2 <= r * r
    c.fn(f, ch, only)
def rot(p, c0, a):
    ca, sa = math.cos(a), math.sin(a); x, y = p[0] - c0[0], p[1] - c0[1]
    return (c0[0] + x * ca - y * sa, c0[1] + x * sa + y * ca)

# ---------- 1. Bombka ----------
c = C(27, 27)
CY = 16.0
disk(c, 13.5, CY, 10.6, 'g')
wv = lambda x: 0.8 * math.sin((x - 2) * 1.05)
c.fn(lambda x, y: CY - 4.5 <= y + .5 - wv(x) <= CY + 4.5, 'r', 'g')
c.fn(lambda x, y: abs(y + .5 - wv(x) - (CY - 5.6)) < .62 or abs(y + .5 - wv(x) - (CY + 5.6)) < .62, 'y', 'g')
c.blk('''
..%%..
.%..%.
.%..%.
''', 11, 0)
c.blk('''
.kkkkk.
kkkkkkk
''', 10, 3)
for x, y in ((8, 8), (13, 7), (18, 8), (8, 24), (13, 25), (18, 24)): c.set(x, y, 'W')
c.blk('''
..W..
WWWWW
.WYW.
WWWWW
..W..
''', 11, 14)
for x0 in (5, 19):
    c.blk('''
.W.
WWW
WWW
.W.
''', x0, 14)
save('z_bombka', c, dict(g='#3fae4a', r='#e8453c', y='#d8f06a', W='#ffffff', k='#5a5a6a', Y='#e8453c'))

# ---------- 2. Śnieżynka (symetria w pionie i poziomie) ----------
c = C(27, 27); O = (13.5, 13.5)
arms = [-math.pi / 2, -math.pi / 6, math.pi / 6, math.pi / 2, 5 * math.pi / 6, 7 * math.pi / 6]
for a in arms:
    ca, sa = math.cos(a), math.sin(a)
    P = lambda t, s=0: (O[0] + ca * t - sa * s, O[1] + sa * t + ca * s)
    seg(c, O, P(10.0), .8, 'L')
    for s in (1, -1): seg(c, P(6.2), P(8.4, 2.3 * s), .55, 'L')
for a in arms: disk(c, O[0] + math.cos(a) * 11.0, O[1] + math.sin(a) * 11.2, 1.55, 'L')
for a in arms:
    ca, sa = math.cos(a), math.sin(a); seg(c, O, (O[0] + ca * 9.6, O[1] + sa * 9.6), .5, 'B')
disk(c, 13.5, 13.5, 2.5, 'B'); disk(c, 13.5, 13.5, 1.0, 'W')
for y in range(27):
    for x in range(14, 27): c.g[y][x] = c.g[y][26 - x]
for y in range(14, 27):
    for x in range(27): c.g[y][x] = c.g[26 - y][x]
save('z_sniezynka', c, dict(L='#bfe6ff', B='#5aaef0', W='#ffffff'))

# ---------- 3. Ostrokrzew ----------
c = C(27, 27); O = (13.5, 13.0)
def leaf(c, ang, L=12.5, W=5.6, ch='g', v='G'):
    ca, sa = math.cos(ang), math.sin(ang)
    def f(x, y):
        dx, dy = x + .5 - O[0], y + .5 - O[1]; u = dx * ca + dy * sa; w = -dx * sa + dy * ca
        if not 1.0 <= u <= L: return False
        t = (u - 1.0) / (L - 1.0)
        hw = W * math.sin(math.pi * min(1, t * 1.02)) ** 0.6
        hw -= 1.9 * abs(math.sin(math.pi * t * 3.0)) ** 1.6   # ząbki ostrokrzewu
        return abs(w) <= hw
    c.fn(f, ch)
    seg(c, (O[0] + ca * 2, O[1] + sa * 2), (O[0] + ca * (L - 2), O[1] + sa * (L - 2)), .5, v, (ch,))
for a, ch in ((-math.pi / 2, 'g'), (math.pi * 0.76, 'e'), (math.pi * 0.24, 'e')): leaf(c, a, ch=ch)
for (x, y) in ((11.0, 12.6), (16.0, 12.6), (13.5, 16.0)): disk(c, x, y, 2.9, 'r')
for (x, y) in ((10, 11), (15, 11), (12, 15)): c.set(x, y, 'W')
save('z_ostrokrzew', c, dict(g='#3fae4a', e='#2f9a3e', G='#1f6a2a', r='#ee3b3b', R='#b8262a', W='#ffffff'))

# ---------- 4. Cukrowa laska ----------
c = C(27, 27)
pts = [(17.6 - 1.2 * i / 40, 26 - 15.5 * i / 40) for i in range(41)]
cx, cy, R = 12.2, 10.5, 4.5
pts += [(cx + R * math.cos(-math.pi * i / 40 * 1.0), cy + R * math.sin(-math.pi * i / 40 * 1.0)) for i in range(1, 41)]
pts += [(cx - R + 0.3 * i / 8, cy + 2.4 * i / 8) for i in range(1, 9)]
Ls = [0]
for i in range(1, len(pts)): Ls.append(Ls[-1] + math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
tube(c, pts, lambda t: 2.35, L='w', B='w', D='w', stripe=lambda q, t: 'r' if int((t * Ls[-1] + q * 1.6) / 2.4) % 2 == 0 else None)
save('z_laska', c, dict(w='#f2f8ff', r='#ee3b3b'))

# ---------- 5. Wieniec ----------
c = C(27, 27); O = (13.5, 14.0)
for k in range(6):
    a = -math.pi / 2 + k * math.pi / 3 + math.pi / 6
    disk(c, O[0] + 8.4 * math.cos(a), O[1] + 8.4 * math.sin(a), 4.7, 'g' if k % 2 == 0 else 'e')
disk(c, O[0], O[1], 3.9, '.')
for k in range(6):
    a = -math.pi / 2 + k * math.pi / 3 + math.pi / 6
    x, y = round(O[0] + 8.4 * math.cos(a) - .5), round(O[1] + 8.4 * math.sin(a) - .5)
    c.blk('YY\nYY' if k % 2 else 'WW\nWW', x, y)
c.blk('''
.rr...rr.
rRrr.rrRr
rRRr#rRRr
rRrrrrrRr
.rr#r#rr.
..rr.rr..
.rr...rr.
''', 9, 1)
save('z_wieniec', c, dict(g='#5cc24a', e='#3fa83e', Y='#ffd23f', W='#ffffff', r='#ee3b3b', R='#b8262a'))

# ---------- 6. Bałwanek ----------
c = C(27, 27)
seg(c, (5.5, 18.5), (1.5, 13.5), .5, 'T'); seg(c, (2.5, 14.8), (1.0, 16.2), .45, 'T')
seg(c, (21.5, 18.5), (25.5, 13.5), .5, 'T'); seg(c, (24.5, 14.8), (26.0, 16.2), .45, 'T')
disk(c, 13.5, 20.0, 7.6, 'w')
disk(c, 13.5, 10.8, 6.6, 'w')
c.fn(lambda x, y: y <= 7 and (x + .5 - 13.5) ** 2 / 7.0 ** 2 + (y + .5 - 7.8) ** 2 / 5.4 ** 2 <= 1, 'y')
c.fn(lambda x, y: y in (6, 7) and 6 <= x <= 20, 'Y')
c.blk('''
#.....#
#.....#
''', 10, 9)
c.blk('''
oo....
ooooo.
.oooOO
''', 13, 12)
c.blk('''
.rrrrrrrrrrrr.
rrrrrrrrrrrrrr
.rrrrrrrrrrrrr
.........rRr..
.........rRr..
.........rRr..
.........rrr..
.........R.R..
''', 6, 15)
c.blk('''
##
##
..
..
##
##
''', 12, 19)
save('z_balwan', c, dict(w='#eaf4ff', y='#ffb84a', Y='#ffd88a', o='#ff8a2a', O='#e86a1a', r='#ee3b3b', R='#ffb0b0', T='#8a5228'))

# ---------- 7. Sweter ----------
c = C(27, 27)
c.blk('''
........aaa#####aaa........
......aaaaaa###aaaaaa......
....aaaaaaaaaaaaaaaaaaa....
...aaaaaaaaaaaaaaaaaaaaa...
..aaaaaaaaaaaaaaaaaaaaaaa..
..aaaaaaaaaaaaaaaaaaaaaaa..
.aaaaaaaaaaaaaaaaaaaaaaaaa.
.aaaa.aWWWWWWWWWWWWWa.aaaa.
.aaaa.atTTtttTTtttTTa.aaaa.
.aaaa.aTttTtTttTtTttT.aaaa.
.aaaa.atTTtttTTtttTTa.aaaa.
.aaaa.aWWWWWWWWWWWWWa.aaaa.
aaaaa.aaaaaaaaaaaaaaa.aaaaa
aaaa..aaWaaaWaaaWaaaa..aaaa
aaaa..aWWWaWWWaWWWaaa..aaaa
aaaa..aaWaaaWaaaWaaaa..aaaa
aaaa..aaaaaaaaaaaaaaa..aaaa
tttt..aaaaaaaaaaaaaaa..tttt
tttt..ttttttttttttttt..tttt
.tt...tTtTtTtTtTtTtTt...tt.
......ttttttttttttttt......
''', 0, 3)
save('z_sweter', c, dict(a='#ee4a42', W='#ffffff', t='#5cd0b4', T='#2f9a84'))

# ---------- 8. Dzwonki ----------
c = C(27, 27)
def bell(c, tx, ty, th, body='y', rim='Y', cl='o'):
    ca, sa = math.cos(th), math.sin(th)
    def loc(x, y):
        dx, dy = x + .5 - tx, y + .5 - ty
        return dx * ca + dy * sa, -dx * sa + dy * ca      # (u w poprzek, v w dół)
    def hw(v):
        if v < 0: return -1
        if v < 3.6: return math.sqrt(max(0, 3.6 ** 2 - (3.6 - v) ** 2)) * 1.05
        if v <= 7.5: return 3.8 + 0.9 * (v - 3.6) / 3.9
        if v <= 10: return 4.7 + 1.4 * ((v - 7.5) / 2.5) ** 1.5
        if v <= 11.8: return 6.2
        return -1
    c.fn(lambda x, y: abs(loc(x, y)[0]) <= hw(loc(x, y)[1]) and loc(x, y)[1] > 12.0 - 0 and False, cl)
    c.fn(lambda x, y: (lambda u, v: v > 11 and u * u + (v - 13.0) ** 2 <= 2.2 ** 2)(*loc(x, y)), cl)
    c.fn(lambda x, y: (lambda u, v: abs(u) <= hw(v))(*loc(x, y)), body)
    c.fn(lambda x, y: (lambda u, v: 10.0 <= v <= 12 and abs(u) <= hw(v))(*loc(x, y)), rim)
    c.fn(lambda x, y: (lambda u, v: 9.2 <= v < 10.0 and abs(u) <= hw(v))(*loc(x, y)), '#')
    c.fn(lambda x, y: (lambda u, v: 3 <= v <= 9 and -2.6 <= u <= -1.6)(*loc(x, y)), 'L', (body,))
bell(c, 10.6, 6.2, 0.36)
c2 = C(27, 27); bell(c2, 16.4, 6.2, -0.36)
for y in range(27):
    for x in range(27):
        if c2.g[y][x] == '.' and c.g[y][x] != '.' and any(c2.get(x + a, y + b) != '.' for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): c.g[y][x] = '#'
for y in range(27):
    for x in range(27):
        if c2.g[y][x] != '.': c.g[y][x] = c2.g[y][x]
c.blk('''
.rr...rr.
rRrr.rrRr
rRRr#rRRr
rRrrrrrRr
.rr#r#rr.
..r.r.r..
''', 9, 0)
save('z_dzwonki', c, dict(y='#ffc21a', Y='#fff0b0', o='#f08a1a', L='#fff0a8', r='#ee3b3b', R='#b8262a'))

# ---------- 9. Prezent (lewa połowa + lustro) ----------
half = '''
.....rrrr....
....rRRRrr...
....rR..Rrrr.
.....rrrrrrrr
tttttttttTrrr
tttttttttTrrr
TTTTTTTTTTRRR
rr.sssssssrrr
rr.sssssssrrr
Rr.sssssssrrr
r..sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
...sssssssrrr
'''.strip('\n').split('\n')
c = C(27, 27)
c.blk('\n'.join(r + r[-2::-1] for r in half), 1, 3)
save('z_prezent', c, dict(t='#6ee0c4', T='#3fb89c', s='#46c2a6', r='#ee3b3b', R='#b8262a'))

# ---------- 10. Choinka ----------
c = C(27, 27)
c.blk('''
............Y............
...........YYY...........
.........YYYYYYY.........
...........YYY...........
..........Y...Y..........
...........ggg...........
..........ggggg..........
.........gggggg..........
........gggggggg.........
.......ggggggrggg........
......gggggggggggg.......
.....ggggeggggeggggg.....
.......eeegggeeeggg......
.......ggggggggggg.......
......gggyggggggggg......
.....ggggggggggggggg.....
....ggggggggggggbggggg...
...gggggeeeggggggeeegg...
.....eeeggggeegggggg.....
.....gggggggggggggggg....
....gggggrggggggggggg....
...gggggggggggggyggggg...
..gggggggggggggggggggggg.
.ggggeeegggggeeeggggeeegg
.........nnnnn...........
.........nnNnn...........
.........nnnnn...........
''', 1, 0)
save('z_choinka', c, dict(g='#3fae5a', e='#2a8a46', Y='#ffd23f', r='#ee3b3b', y='#ffd23f', b='#5aaef0', n='#8a5228', N='#6a3a1a'))

# ---------- 11. Skarpety ----------
SOCK = '''
......gGgGgGgGgG
......gGgGgGgGgG
......gGgGgGgGgG
......YYYYYYYYYY
......YrYrYrYrYr
......rrrrrrrrrr
......rrrrrrrrrr
......rrrrrrrrrr
......rrrrrrrrrr
......rrrrrrrrrr
......rrrrrrrrrr
......rrrrrrrrrr
.....rrrrrrrrrrr
....rrrrrrrrrrrr
...rrrrrrrrrrrrb
.brrrrrrrrrrrrbb
bbbrrrrrrrrrrbbb
bbbbrrrrrrrrrbbb
bbbbrrrrrrrrrbbb
bbbbrrrrrrrrbbb.
.bbbbrrrrrrrbb..
..bbbbrrrrr.....
'''
c = C(27, 27); c.blk(SOCK.replace('g', 'h').replace('G', 'H').replace('r', 'q').replace('b', 'p').replace('Y', 'X'), 9, 0)
c2 = C(27, 27); c2.blk(SOCK, 3, 4)
for y in range(27):
    for x in range(27):
        if c2.g[y][x] == '.' and c.g[y][x] != '.' and any(c2.get(x + a, y + b) != '.' for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): c.g[y][x] = '#'
for y in range(27):
    for x in range(27):
        if c2.g[y][x] != '.': c.g[y][x] = c2.g[y][x]
save('z_skarpety', c, dict(g='#4cbf4c', G='#2f8f3a', Y='#ffd23f', r='#ee3b3b', b='#bfe3ff', h='#3a9a3e', H='#256f2e', X='#e8b82a', q='#c8302c', p='#9cc8ec'))

# ---------- 12. Lampki ----------
c = C(27, 27)
sag = lambda x: 1.2 + 4.6 * math.sin(math.pi * x / 26)
c.fn(lambda x, y: abs(y + .5 - sag(x + .5)) <= .7, 'k')
for cx, col in ((4.0, 'y'), (13.5, 'r'), (23.0, 't')):
    top = round(sag(cx)) + 1
    c.fn(lambda x, y: top <= y <= top + 2 and abs(x + .5 - cx) <= 1.6, 'K')
    def bulb(x, y, cx=cx, top=top):
        v = (y + .5 - (top + 3)) / 11.0
        if not 0 <= v <= 1: return False
        rx = 3.9 * (math.sin(math.pi * min(1, v / 0.62) / 2) if v < .62 else math.sqrt(max(0, 1 - ((v - .62) / .38) ** 2)))
        return abs(x + .5 - cx) <= max(1.6, rx) if v < .2 else abs(x + .5 - cx) <= rx
    c.fn(bulb, col)
    c.set(int(cx - 2), top + 8, 'W'); c.set(int(cx - 2), top + 9, 'W'); c.set(int(cx - 1), top + 7, 'W')
save('z_lampki', c, dict(k='#3a3a48', K='#4a4a5a', y='#ffd23f', r='#ee3b3b', t='#46c8b0', W='#ffffff'))

print('\n'.join(k for k in OUT))
with open('/tmp/zs/zimowe.txt', 'w') as f:
    for k, (pal, g) in OUT.items():
        f.write('== %s\npal %s\n%s\n' % (k, ' '.join('%s=%s' % kv for kv in pal.items()), '\n'.join(g)))
