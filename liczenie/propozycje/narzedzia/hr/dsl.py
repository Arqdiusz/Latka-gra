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

def body(c, p0, p1, wf, L='a', B='b', D='c', only=None, lo=-0.45, hi=0.45):
    # bryła wzdłuż osi p0→p1, wf(t) = pół-szerokość, t∈[0,1]; światło z lewej-góry
    ax, ay = p1[0] - p0[0], p1[1] - p0[1]; ln = math.hypot(ax, ay); ux, uy = ax / ln, ay / ln
    nx, ny = -uy, ux
    if nx + ny > 0: nx, ny = -nx, -ny  # normalna w stronę światła (lewo-góra)
    for y in range(c.H):
        for x in range(c.W):
            dx, dy = x - p0[0], y - p0[1]; t = (dx * ux + dy * uy) / ln; v = dx * nx + dy * ny
            if t < 0 or t > 1: continue
            w = wf(t)
            if w <= 0 or abs(v) > w: continue
            if only is not None and c.g[y][x] not in only: continue
            q = v / w
            c.g[y][x] = L if q > 0.5 else (D if q < -0.45 else B)
def thick(c, x0, y0, x1, y1, ch, r=0.8):
    n = int(max(abs(x1 - x0), abs(y1 - y0)) * 2) + 1
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n; y = y0 + (y1 - y0) * i / n
        for yy in range(int(y - r - 1), int(y + r + 2)):
            for xx in range(int(x - r - 1), int(x + r + 2)):
                if (xx - x) ** 2 + (yy - y) ** 2 <= r * r: c.set(xx, yy, ch)

def tube(c, pts, rf, L='a', B='b', D='c', only=None, stripe=None):
    # bryła wzdłuż łamanej pts (gęsto próbkowanej); rf(t) promień; światło z lewej-góry
    n = len(pts)
    for y in range(c.H):
        for x in range(c.W):
            best = None
            for i, (px, py) in enumerate(pts):
                d = (x - px) ** 2 + (y - py) ** 2
                if best is None or d < best[0]: best = (d, i)
            d, i = best; t = i / (n - 1); r = rf(t)
            if d > r * r or r <= 0: continue
            if only is not None and c.g[y][x] not in only: continue
            i0, i1 = max(0, i - 1), min(n - 1, i + 1)
            tx, ty = pts[i1][0] - pts[i0][0], pts[i1][1] - pts[i0][1]; tl = math.hypot(tx, ty) or 1
            nx, ny = -ty / tl, tx / tl
            if nx + ny > 0: nx, ny = -nx, -ny
            q = ((x - pts[i][0]) * nx + (y - pts[i][1]) * ny) / r
            ch = L if q > 0.5 else (D if q < -0.45 else B)
            if stripe and stripe(q, t): ch = stripe(q, t)
            c.g[y][x] = ch
def bezpts(p0, p1, p2, n=80):
    return [((1-t)**2*p0[0] + 2*(1-t)*t*p1[0] + t*t*p2[0], (1-t)**2*p0[1] + 2*(1-t)*t*p1[1] + t*t*p2[1]) for t in [i / n for i in range(n + 1)]]
def blade(c, p0, p1, w, ctrl=None):
    pts = bezpts(p0, ctrl or ((p0[0]+p1[0])/2, (p0[1]+p1[1])/2), p1, 30)
    tube(c, pts, lambda t: 0.4 + w * math.sin(math.pi * min(1, t * 1.1)) ** 0.7, L='h', B='g', D='G')
