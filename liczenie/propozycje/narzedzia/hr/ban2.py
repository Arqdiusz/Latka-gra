import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
def banana():
    c = C(28, 28)
    cx, cy, R = 7, 4, 18
    t0, t1 = math.radians(-5), math.radians(118)
    for y in range(c.H):
        for x in range(c.W):
            r = math.hypot(x - cx, y - cy); th = math.atan2(y - cy, x - cx)
            if not (t0 <= th <= t1): continue
            s = (th - t0) / (t1 - t0)
            w = 1.8 + 6.6 * math.sin(math.pi * min(1, max(0, s * 0.95 + 0.03))) ** 0.7
            if R - w <= r <= R:
                q = (r - (R - w)) / w  # 0 = wewnętrzna (jasna), 1 = zewnętrzna
                ch = 'a' if q < 0.22 else ('c' if q > 0.78 else 'b')
                if abs(q - 0.5) < 0.09 and 0.15 < s < 0.85: ch = 'd'
                if s > 0.93: ch = 't'
                c.set(x, y, ch)
    return c
c = banana()
# ogonek przy górnym końcu
top = min((x, y) for y in range(c.H) for x in range(c.W) if c.g[y][x] != '.' and y < 4 for _ in [0])
ys = [y for y in range(c.H) if any(c.g[y][x] != '.' for x in range(c.W))]
y0 = ys[0]; xs = [x for x in range(c.W) if c.g[y0][x] != '.']
xm = (xs[0] + xs[-1]) // 2
for k in range(3): c.set(xm - 1 + k, y0 - 1, 'e')
for k in range(2): c.set(xm + k, y0 - 2, 'e')
c.set(xm, y0 - 3, 'f'); c.set(xm + 1, y0 - 3, 'f')
# samotne piksele
for y in range(c.H):
    for x in range(c.W):
        if c.g[y][x] != '.' and sum(c.get(x+a, y+b) != '.' for a, b in ((1,0),(-1,0),(0,1),(0,-1))) <= 1: c.g[y][x] = '.'
print('\n'.join(c.txt()))
BAN = c
