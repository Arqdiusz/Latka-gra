import sys, math, json; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def shade_mask(c, mask, ch=('a', 'b', 'c'), dark=2, only=None):
    M = lambda x, y: (x, y) in mask
    for (x, y) in mask:
        if M(x - 1, y) and M(x, y - 1) and M(x - 1, y - 1) and not M(x + 1, y) is False and False: pass
        if not M(x - 1, y) or not M(x, y - 1): v = ch[0]
        elif not M(x + 1, y) or not M(x, y + 1) or (dark > 1 and (not M(x + 2, y) or not M(x, y + 2)) and M(x + 1, y + 1) is False): v = ch[2]
        elif dark > 1 and (not M(x + 2, y) or not M(x, y + 2)): v = ch[2]
        else: v = ch[1]
        c.set(x, y, v)
# ======== Gitara elektryczna ========
c = C(29, 29)
spans = {5: (4, 6), 6: (3, 7), 7: (3, 7), 8: (3, 7), 9: (3, 7), 10: (3, 8), 11: (3, 8), 12: (2, 9), 13: (1, 11), 14: (0, 12), 15: (0, 13), 16: (0, 18), 17: (0, 18), 18: (0, 17), 19: (0, 15), 20: (0, 14), 21: (1, 13), 22: (2, 12), 23: (3, 11), 24: (5, 9), 25: (6, 8)}
mask = {(x, y) for y, (a, b) in spans.items() for x in range(a, b + 1)}
# prawy róg: dołóż mały róg (zaokrąglony) i nie dotykaj szyi
neck = {(x, y) for x in range(13, 23) for y in (26 - x, 27 - x)}
head = {(x, y) for x in range(22, 27) for y in range(0, 7) if 25 <= x + y <= 27}
shade_mask(c, mask, ('a', 'b', 'c'))
for x, y in neck: c.set(x, y, 'n')
for x, y in head: c.set(x, y, 'm')
for x, y in ((22, 2), (23, 1), (24, 0)): c.set(x, y, '#')
for x, y in ((7, 14), (8, 15), (9, 16), (10, 17), (5, 16), (6, 17), (7, 18), (8, 19)): c.set(x, y, 'W')
for x, y in ((3, 21), (4, 20), (5, 19), (4, 21), (5, 20), (6, 19)): c.set(x, y, 'Y')
OUT['i_elektryczna'] = {'pal': dict(a='#e0b8ff', b='#a65ee8', c='#7432b8', n='#3a2468', m='#5a3a98', W='#ffffff', Y='#ffd23f'), 'g': c.txt()}

# ======== Saksofon ========
c = C(29, 29)
tube = set()
for y in range(1, 21):
    x0 = 4 + (y - 1) * 8 // 19
    for x in range(x0, x0 + 4): tube.add((x, y))
tube -= {(4, 1), (5, 1)}
bell = set()
for y in range(11, 19):
    xr = int(26.9 - 0.5 * (y - 11))
    for x in range(17, xr + 1): bell.add((x, y))
bulb = {(x, y) for y in range(17, 27) for x in range(8, 28) if ((x + .5 - 18.4) / 5.6) ** 2 + ((y + .5 - 21.6) / 4.6) ** 2 <= 1}
body = tube | bell | bulb
shade_mask(c, body, ('a', 'b', 'c'))
# brzeg czary: pochylony pomarańczowy pasek
for x in range(16, 28):
    yy = 9 + (x - 16) * 3 // 11
    for y in (yy, yy + 1): c.set(x, y, 'o')
for x in range(17, 27):
    yy = 11 + (x - 16) * 3 // 11
    if (x, yy) in bell and c.get(x, yy) != 'o': pass
c.blk('..m\n.mm\nmm.\nm..', 0, 1) if False else None
for x, y in ((0, 2), (1, 2), (0, 3), (1, 3), (0, 4), (2, 1), (3, 1), (3, 0), (4, 0)): c.set(x, y, 'm')
for x, y in ((2, 2),): c.set(x, y, 'm')
for x, y in ((4, 1), (5, 1), (5, 0), (6, 0)): c.set(x, y, 'b')
for y in (5, 7, 9): c.set(tube_r := max(x for x, yy in tube if yy == y) + 1, y, '#'); c.set(tube_r + 1, y, '#')
for kx, ky in ((20, 14), (22, 17), (17, 21)): c.blk('KK\nKK', kx, ky)
OUT['i_saksofon'] = {'pal': dict(a='#b8f5a0', b='#5fd04a', c='#2e9a32', o='#ff9a2a', m='#2f4f6f', K='#3f8bd0'), 'g': c.txt()}

# ======== Trąbka ========
c = C(40, 40)
def put(u, w, ch):
    x2 = u + w
    if x2 % 2: return
    x, y = (x2 // 2) + 6, ((w - u) // 2) + 6
    c.set(x, y, ch)
for u in range(-40, 40):
    for w in range(10, 50):
        d = w - 25.5
        if 0 <= u <= 19:
            hw = 1.0 + 6.2 * (u / 19) ** 3.2
            if abs(d) <= hw + .01:
                put(u, w, 'o' if u >= 18 else ('a' if d < -hw + 1.5 else ('c' if d > hw - 1.5 else 'b')))
        if -21 <= u <= 0 and w in (25, 26): put(u, w, 'a' if w == 25 else 'b')
# piksele zamiast parzystości: rysuj wprost po (x,y)
c = C(40, 40)
for y in range(40):
    for x in range(40):
        u, w = (x - 6) - (y - 6), (x - 6) + (y - 6)
        d = w - 25.5; ch = None
        if 0 <= u <= 19:
            hw = 1.0 + 6.2 * (u / 19) ** 3.2
            if abs(d) <= hw + .01: ch = 'o' if u >= 18 else ('a' if d < -hw + 1.5 else ('c' if d > hw - 1.5 else 'b'))
        if -21 <= u < 0 and w in (24, 25, 26): ch = {24: 'a', 25: 'b', 26: 'c'}[w]
        if -25 <= u <= -21 and 24 <= w <= 27: ch = 'm'
        if ch: c.set(x, y, ch)
BX, BY = 10, 27
for y in range(40):
    for x in range(40):
        dx, dy = x - BX, y - BY; sv, tv = (dx - dy) / 2, (dx + dy) / 2
        if -0.01 <= sv <= 5.01 and 1.49 <= tv <= 4.51:
            ring = sv < 1.1 or sv > 3.9 or tv > 3.6
            c.set(x, y, 'p' if ring else ('#' if tv < 2.0 else 'W'))
        for s0 in (0.5, 2.5, 4.5):
            if abs(sv - s0) < 0.01 and -2.5 <= tv <= -1.5: c.set(x, y, 'c')
OUT['i_trabka'] = {'pal': dict(a='#fff4a0', b='#ffd23f', c='#e0a010', o='#ff8a3c', p='#ff9a4a', m='#2f4f6f', W='#ffffff'), 'g': c.txt()}

if __name__ == '__main__':
    from ipv import preview
    for k in OUT: print(k, max(map(len, OUT[k]['g'])), len(OUT[k]['g']))
    preview(OUT, list(OUT), '/tmp/w/in/one.png', S=12)
