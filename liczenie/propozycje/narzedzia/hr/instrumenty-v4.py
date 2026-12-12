import sys, math, json; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
exec(open('/tmp/w/hr/v4.py').read().split('# ======== Gitara elektryczna')[0])
OUT = {}
def ell(cx, cy, rx, ry): return lambda x, y: ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1
def capsule(a, b, r0, r1):
    ax, ay = b[0] - a[0], b[1] - a[1]; L2 = ax * ax + ay * ay
    def f(x, y):
        X, Y = x + .5, y + .5
        t = max(0, min(1, ((X - a[0]) * ax + (Y - a[1]) * ay) / L2)); r = r0 + (r1 - r0) * t
        return (X - a[0] - t * ax) ** 2 + (Y - a[1] - t * ay) ** 2 <= r * r
    return f
def maskof(fs, W=29, H=29): return {(x, y) for y in range(H) for x in range(W) if any(f(x, y) for f in fs)}
# ======== Gitara elektryczna wg szablonu ========
c = C(29, 29)
body = maskof([ell(8.6, 19.4, 7.6, 6.0), ell(9.8, 14.0, 4.6, 4.4), capsule((8.4, 13.5), (9.6, 8.6), 2.3, 2.0), ell(16.0, 18.0, 2.6, 2.5)])
neck = {(x, y) for x in range(12, 23) for y in (26 - x, 27 - x)} - body
head = {(x, y) for x in range(22, 27) for y in range(0, 7) if 25 <= x + y <= 27}
shade_mask(c, body, ('a', 'b', 'c'))
for x, y in neck: c.set(x, y, 'n')
for x, y in head: c.set(x, y, 'm')
for x, y in ((22, 2), (23, 1), (24, 0)): c.set(x, y, '#')
for x, y in ((8, 15), (9, 16), (10, 17), (11, 18), (6, 17), (7, 18), (8, 19), (9, 20)):
    if c.get(x, y) in 'abc': c.set(x, y, 'W')
for x, y in ((3, 22), (4, 21), (5, 20), (4, 22), (5, 21), (6, 20)): c.set(x, y, 'Y')
OUT['i_elektryczna'] = {'pal': dict(a='#e0b8ff', b='#a65ee8', c='#7432b8', n='#3a2468', m='#5a3a98', W='#ffffff', Y='#ffd23f'), 'g': c.txt()}
# ======== Saksofon: zaokrąglona czara ========
c = C(29, 29)
tube = set()
for y in range(1, 21):
    x0 = 4 + (y - 1) * 8 // 19
    for x in range(x0, x0 + 4): tube.add((x, y))
tube -= {(4, 1), (5, 1)}
def rimy(x): return 9 + (x - 15) * 3 / 12
bellb = {p for p in maskof([ell(21.6, 18.0, 4.9, 7.2), ell(17.6, 22.4, 5.0, 3.9)]) if p[1] >= rimy(p[0]) + 1.2}
body = tube | bellb
shade_mask(c, body, ('a', 'b', 'c'))
for x in range(15, 28):
    yy = int(round(rimy(x)))
    for y in (yy, yy + 1): c.set(x, y, 'o')
for x, y in ((0, 2), (1, 2), (0, 3), (1, 3), (0, 4), (2, 1), (3, 1), (3, 0), (4, 0), (2, 2)): c.set(x, y, 'm')
for x, y in ((4, 1), (5, 1), (5, 0), (6, 0)): c.set(x, y, 'b')
for y in (5, 7, 9): xr = max(x for x, yy in tube if yy == y) + 1; c.set(xr, y, '#'); c.set(xr + 1, y, '#')
for kx, ky in ((21, 13), (23, 16), (22, 19)): c.blk('KK\nKK', kx, ky)
OUT['i_saksofon'] = {'pal': dict(a='#b8f5a0', b='#5fd04a', c='#2e9a32', o='#ff9a2a', m='#2f4f6f', K='#3f8bd0'), 'g': c.txt()}
# ======== Trąbka zaokrąglona ========
c = C(29, 29)
cy = 10
tubeA = set()
for x in range(3, 20):
    for y in (cy - 1, cy, cy + 1): tubeA.add((x, y))
bell = set()
for x in range(19, 27):
    h = 1.6 + 5.2 * ((x - 19) / 7) ** 2.0
    for y in range(29):
        if abs(y + .5 - (cy + .5)) <= h: bell.add((x, y))
loop = {(x, y) for x in range(29) for y in range(29)
        if 0.52 <= ((x + .5 - 11.5) / 7.4) ** 2 + ((y + .5 - 13.2) / 4.3) ** 2 <= 1.0 and y >= cy}
for (x, y) in tubeA:
    c.set(x, y, 'a' if y == cy - 1 else ('c' if y == cy + 1 else 'b'))
for (x, y) in bell:
    d = y - cy
    c.set(x, y, 'o' if x >= 25 else ('a' if d < -2 else ('c' if d > 2 else 'b')))
for (x, y) in loop:
    if (x, y) not in tubeA: c.set(x, y, 'p' if y < 13 else ('q' if y < 16 else 'r'))
# wnętrze pętli białe
for y in range(cy + 2, 19):
    for x in range(29):
        if c.get(x, y) == '.' and ((x + .5 - 11.5) / 7.4) ** 2 + ((y + .5 - 13.2) / 4.3) ** 2 < 0.52 and y >= cy + 2: c.set(x, y, 'W')
# ustnik
for (x, y) in ((0, 9), (0, 10), (0, 11), (1, 8), (1, 9), (1, 10), (1, 11), (1, 12), (2, 9), (2, 10), (2, 11)): c.set(x, y, 'm')
# 3 guziki: trzpień + okrągła główka, na środku
for x0 in (7, 11, 15):
    for y in (6, 7, 8): c.set(x0, y, 'S')
    for (dx, dy) in ((-1, -3), (0, -3), (1, -3), (-1, -2), (0, -2), (1, -2)): c.set(x0 + dx, 5 + dy, 'K')
    c.set(x0 - 1, 8, 'S'); c.set(x0 + 1, 8, 'S')
# rączka na środku (pod pętlą)
for x in range(8, 16): c.set(x, 19, 'o'); c.set(x, 20, 'o')
for y in (17, 18): c.set(9, y, 'o'); c.set(14, y, 'o')
for x in range(7, 17): c.set(x, 21, 'o') if False else None
OUT['i_trabka'] = {'pal': dict(a='#fff4a0', b='#ffd23f', c='#e0a010', o='#ff8a3c', p='#ffd23f', q='#ffd23f', r='#e0a010', m='#2f4f6f', W='#ffffff', S='#d0d8e0', K='#3f8bd0'), 'g': c.txt()}
if __name__ == '__main__':
    from ipv import preview
    for k in OUT: print(k, max(map(len, OUT[k]['g'])), len(OUT[k]['g']))
    preview(OUT, list(OUT), '/tmp/w/in/one.png', S=12)
