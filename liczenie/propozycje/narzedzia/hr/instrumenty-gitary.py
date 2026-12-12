import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
def render(W, H, cx, cy, theta, classify):
    c = C(W, H); th = math.radians(theta); ct, st = math.cos(th), math.sin(th)
    for y in range(H):
        for x in range(W):
            dx, dy = x + .5 - cx, y + .5 - cy
            u = (dx * ct + dy * st) / K; v = (-dx * st + dy * ct) / K
            ch = classify(u, v, dx, dy)
            if ch: c.set(x, y, ch)
    return c
def cap(u, v, a, b, r):
    ax, ay = b[0] - a[0], b[1] - a[1]; L2 = ax * ax + ay * ay
    t = max(0, min(1, ((u - a[0]) * ax + (v - a[1]) * ay) / L2))
    return (u - a[0] - t * ax) ** 2 + (v - a[1] - t * ay) ** 2 <= r * r
def tone(f, u, v, d=1.0):
    # oświetlenie z lewej-góry ekranu: sprawdź przesunięcie w układzie ekranu przez lokalny obrót
    return None
# --- gitara akustyczna: lokalnie pionowa, v w dół ---
def gw(v):  # pół-szerokość pudła
    if -8.0 <= v <= 10.0:
        lo = 6.5 * math.sqrt(max(0, 1 - ((v - 4.0) / 6.0) ** 2))
        up = 4.6 * math.sqrt(max(0, 1 - ((v + 3.4) / 4.6) ** 2))
        return max(lo, up)
    return -1
def acoustic_body(u, v): w = gw(v); return w > 0 and abs(u) <= w
TH = 45
K = 1.0
def acoustic(u, v, dx, dy):
    ins = lambda du, dv: acoustic_body(u + du, v + dv)
    if -20.6 <= v <= -16.6 and abs(u) <= 1.6:
        if v > -16.9 and abs(u) > 1.1: return None
        return 'm'
    if -20.0 <= v <= -17.2 and 1.6 < abs(u) <= 2.5 and int(v) % 2 == 0: return '#'
    if -16.6 <= v <= -4.6 and abs(u) <= 1.05: return 'n'
    if not acoustic_body(u, v): return None
    if math.hypot(u, v + 2.4) <= 2.05: return 'H'
    if 6.0 <= v <= 7.3 and abs(u) <= 2.7: return 'h'
    if -3.0 <= v <= -2.6 + 0 and abs(u) <= 1.05: return 'n'
    # światło z lewej-góry ekranu
    th = math.radians(TH); ct, st = math.cos(th), math.sin(th)
    def lin(sx, sy): return acoustic_body(u + sx * ct + sy * st, v - sx * st + sy * ct)
    if not lin(-1.1, -1.1): return 'a'
    if not lin(1.1, 1.1): return 'c'
    return 'b'
OUT = {}
K = 1.12
c = render(29, 29, 14.0, 14.8, TH, acoustic)
OUT['i_gitara'] = {'pal': dict(a='#ffd88a', b='#ffa533', c='#e0781a', n='#8a5228', m='#6a3a1a', H='#4a2a12', r='#e0781a', h='#6a3a1a'), 'g': c.txt()}
# --- gitara elektryczna ---
def ebody(u, v):
    if (u / 6.4) ** 2 + ((v - 3.8) / 5.8) ** 2 <= 1: return True
    if cap(u, v, (-3.6, 1.0), (-4.3, -4.8), 2.1): return True
    if cap(u, v, (3.8, 1.5), (4.6, -2.0), 1.9): return True
    if abs(u) <= 3.0 and -1.5 <= v <= 2: return True
    return False
def electric(u, v, dx, dy):
    if -21.0 <= v <= -15.0 and -1.3 <= u <= 1.7 - (0 if v > -19 else 0):
        return 'm'
    if -20.6 <= v <= -15.6 and 1.7 < u <= 2.6 and int(math.floor(v)) % 2 == 0: return '#'
    if -15.0 <= v <= 0.5 and abs(u) <= 1.05: return 'n'
    if not ebody(u, v): return None
    if abs(v - 1.2) <= .5 and abs(u) <= 2.7: return 'W'
    if abs(v - 3.6) <= .5 and abs(u) <= 2.7: return 'W'
    if 5.6 <= v <= 7.4 and -1.6 <= u <= 1.6: return 'Y'
    th = math.radians(TH); ct, st = math.cos(th), math.sin(th)
    def lin(sx, sy): return ebody(u + sx * ct + sy * st, v - sx * st + sy * ct)
    if not lin(-1.1, -1.1): return 'a'
    if not lin(1.1, 1.1): return 'c'
    return 'b'
K = 1.12
c = render(29, 29, 13.6, 15.0, TH, electric)
OUT['i_elektryczna'] = {'pal': dict(a='#e0b8ff', b='#a65ee8', c='#7432b8', n='#ffe2a8', m='#7432b8', W='#ffffff', Y='#ffd23f'), 'g': c.txt()}
if __name__ == '__main__':
    from ipv import preview
    for k in OUT: print(k, max(map(len, OUT[k]['g'])), len(OUT[k]['g'])); print('\n'.join(OUT[k]['g']))
    preview(OUT, list(OUT), '/tmp/w/in/one.png', S=13)
