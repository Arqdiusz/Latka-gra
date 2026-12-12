import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
def render(W, H, cx, cy, theta, k, classify, R=9):
    c = C(W, H); th = math.radians(theta); ct, st = math.cos(th), math.sin(th)
    for y in range(H):
        for x in range(W):
            dx, dy = x + 0.5 - cx, y + 0.5 - cy
            u = (dx * ct - dy * st) / k; v = (dx * st + dy * ct) / k
            q = (dx + dy) * 0.7071 / R
            global SX, SY
            SX, SY = x, y
            ch = classify(u, v, q)
            if ch: c.set(x, y, ch)
    return c
# ---------- Truskawka: pochylona w lewo ----------
def bw(v):
    if v < -9 or v > 11: return -1
    if v < -2: return 9.6 * math.sqrt(max(0, 1 - ((v + 2) / 7) ** 2))
    return 9.6 * (1 - (v + 2) / 13) ** 0.85
LEAVES = [(172, 7.5), (136, 8), (90, 5), (44, 8), (8, 7.5)]
def straw(u, v, q):
    for ph, L in LEAVES:
        a = math.radians(ph); dxl, dyl = math.cos(a), math.sin(a)
        ru, rv = u, v + 8.4
        t = ru * dxl + rv * dyl; p = -ru * dyl + rv * dxl
        if 0 <= t <= L:
            hwid = 2.3 * min(1, (t + 0.8) / 2.2) * (1 - t / L) ** 0.55
            if abs(p) <= hwid: return 'h' if p < -0.45 * hwid else ('G' if p > 0.45 * hwid else 'g')
    if -12.5 <= v < -8 and abs(u + 0.25 * (v + 8)) < 0.95: return 'G'
    w = bw(v)
    if w < 0 or abs(u) > w: return None
    if math.hypot(u + 5.2, v + 4.2) < 0.9 or math.hypot(u + 5.8, v + 3.0) < 0.7: return 'w'
    for r, vr in enumerate((-4.6, -1.2, 2.2, 5.6)):
        for kk in range(-3, 4):
            ur = kk * 4.3 + (r % 2) * 2.15
            if abs(ur) <= w - 2.6 and math.hypot(u - ur, v - vr) <= 1.2: return 's'
    return 'a' if q < -0.5 else ('c' if q > 0.42 else 'b')
c = render(30, 30, 15, 15, 17, 1.0, straw)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 's', 'w'))
save('n_truskawki', c, dict(a='#ff6a6a', b='#f0283c', c='#b0122a', s='#fff0a0', w='#ffd8d8', **GR))
# ---------- Ananas: pochylony w prawo ----------
BL = [(0, 12.5, 0), (-18, 11.5, -1.3), (18, 11.5, 1.3), (-40, 9.5, -2.5), (40, 9.5, 2.5), (-62, 7, -3.5), (62, 7, 3.5)]
def pine(u, v, q):
    if abs(u / 6.9) ** 3 + abs(v / 7.0) ** 3 <= 1:
        if math.hypot(u + 3.6, v + 3.2) < 1.0: return 'w'
        if (SX + SY) % 4 == 0 or (SX - SY) % 4 == 0: return 'd'
        if (SX + SY) % 4 == 2 and (SX - SY) % 4 == 0 and q > -0.3: return 'e'
        return 'a' if q < -0.5 else ('c' if q > 0.42 else 'b')
    for ph, L, u0 in BL:
        a = math.radians(ph); dx_, dy_ = math.sin(a), -math.cos(a)
        ru, rv = u - u0, v + 6.0
        t = ru * dx_ + rv * dy_; p = ru * dy_ * -1 + rv * dx_ * -1
        p = ru * math.cos(a) + rv * math.sin(a)
        hw = 2.2 * (1 - t / L) ** 0.9
        if 0 <= t <= L and abs(p) <= hw: return 'h' if p < -0.35 * hw else ('G' if p > 0.35 * hw else 'g')
    return None
c = render(34, 36, 17, 21, -12, 1.05, pine)
c.edge('#', ('a', 'b', 'c', 'd', 'e', 'w'), into=('g', 'G', 'h'))
save('n_ananas', c, dict(a='#ffd84a', b='#f5b81c', c='#d88a0c', d='#c46a08', e='#fff2a0', w='#ffffff', **GR))
with open('/tmp/w/hr/tr_an.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
