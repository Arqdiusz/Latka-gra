import math
class C:
    def __init__(s, W=27, H=27): s.W, s.H = W, H; s.g = [['.'] * W for _ in range(H)]
    def set(s, x, y, ch):
        if 0 <= x < s.W and 0 <= y < s.H: s.g[y][x] = ch
    def get(s, x, y): return s.g[y][x] if 0 <= x < s.W and 0 <= y < s.H else '.'
    def blk(s, txt, x0=0, y0=0, tr='.'):
        for y, r in enumerate(t for t in txt.strip('\n').split('\n')):
            for x, ch in enumerate(r.strip() if False else r):
                if ch != tr and ch != ' ': s.set(x0 + x, y0 + y, ch)
    def ell(s, cx, cy, rx, ry, ch, only=None):
        for y in range(s.H):
            for x in range(s.W):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 and (only is None or s.g[y][x] in only): s.g[y][x] = ch
    def fn(s, f, ch, only=None):
        for y in range(s.H):
            for x in range(s.W):
                if f(x, y) and (only is None or s.g[y][x] in only): s.g[y][x] = ch
    def edge(s, ch, of, into='.'):
        # obwódka 1 px z ch wokół pikseli "of", na polach "into"
        pts = [(x, y) for y in range(s.H) for x in range(s.W) if s.g[y][x] in into and any(s.get(x+a, y+b) in of for a, b in ((1,0),(-1,0),(0,1),(0,-1)))]
        for x, y in pts: s.g[y][x] = ch
    def line(s, x0, y0, x1, y1, ch, only=None):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1):
            x, y = round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n)
            if only is None or s.get(x, y) in only: s.set(x, y, ch)
    def txt(s):
        rows = [''.join(r) for r in s.g]
        while rows and set(rows[0]) == {'.'}: rows.pop(0)
        while rows and set(rows[-1]) == {'.'}: rows.pop()
        l = min(len(r) - len(r.lstrip('.')) for r in rows); rr = max(len(r.rstrip('.')) for r in rows)
        return [r[l:rr] for r in rows]
def slice_(c, cx, cy, r, rind, ring, seg, n=6, rot=0):
    c.ell(cx, cy, r, r, rind); c.ell(cx, cy, r - 1.2, r - 1.2, ring); c.ell(cx, cy, r - 2.2, r - 2.2, seg)
    for k in range(n):
        a = rot + k * 2 * math.pi / n
        c.line(round(cx), round(cy), round(cx + math.cos(a) * (r - 1.5)), round(cy + math.sin(a) * (r - 1.5)), ring, only=(seg,))
    c.set(round(cx), round(cy), ring)

def shade_fn(c, inside, cx, cy, rx, ry, L='a', B='b', D='c', lo=-0.55, hi=0.42, only=None):
    for y in range(c.H):
        for x in range(c.W):
            if not inside(x, y) or (only is not None and c.g[y][x] not in only): continue
            u, v = (x - cx) / rx, (y - cy) / ry
            d = (u + v) * 0.7071
            c.g[y][x] = D if d > hi else (L if d < lo else B)
def sell(c, cx, cy, rx, ry, L='a', B='b', D='c', **k):
    shade_fn(c, lambda x, y: ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, cx, cy, rx, ry, L, B, D, **k)

def leaf2(c, bx, by, ang, L=8.5, W=2.8, only=None):
    ca, sa = math.cos(ang), math.sin(ang)
    for y in range(c.H):
        for x in range(c.W):
            dx, dy = x - bx, y - by; u = dx * ca + dy * sa; v = -dx * sa + dy * ca
            if 0 <= u <= L:
                w = W * math.sin(math.pi * (u / L) ** 0.8)
                if abs(v) <= w + 0.15 and (only is None or c.g[y][x] in only):
                    c.g[y][x] = 'G' if abs(v) < 0.5 and 1.5 < u < L - 1.5 else ('h' if v < 0 else 'g')
