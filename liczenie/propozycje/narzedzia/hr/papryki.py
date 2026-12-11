import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
GR = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
RED = dict(a='#ff7a66', b='#f2302a', c='#c41a16', m='#ff8a78', n='#ff5a4a', o='#e0342a', w='#ffd0c8')
def sm(a, b, t): t = max(0, min(1, t)); t = t * t * (3 - 2 * t); return a + (b - a) * t
def pepper(c, cx, top, bot, Ws, Ww, Wb, line='c', front=False, ym=None):
    H = bot - top; ym = ym if ym is not None else top + H * 0.55
    def hw(y):
        if y < top + H * 0.3: return Ws
        if y < ym: return sm(Ws, Ww, (y - top - H * 0.3) / (ym - top - H * 0.3))
        return sm(Ww, Wb, (y - ym) / (bot - ym - H * 0.12))
    def yt(x):
        d = abs(x - cx); return top + 1.6 * math.exp(-d * d / 5) + 4.2 * (d / Ws) ** 4
    def yb(x):
        d = abs(x - cx); return bot - 3.6 * (d / Wb) ** 4 - 1.6 * math.exp(-((d - Wb * 0.36) ** 2) / 1.2)
    for y in range(c.H):
        for x in range(c.W):
            X, Y = x + 0.5, y + 0.5
            w = hw(Y)
            if abs(X - cx) <= w and yt(X) <= Y <= yb(X):
                q = (X - cx) / max(w, 1)
                c.set(x, y, 'a' if q < -0.62 else ('c' if q > 0.55 else 'b'))
    for y in range(top + 3, bot - 1):
        w = hw(y + 0.5)
        for sg in (-1, 1):
            x = math.floor(cx + sg * w * 0.36)
            if c.get(x, y) != '.' and c.get(x, y + 1) != '.': c.set(x, y, line)
        if front:
            for x in range(c.W):
                if abs(x + 0.5 - cx) < w * 0.36 - 0.5 and c.get(x, y) in ('a', 'b', 'c'):
                    q = (x + 0.5 - cx) / (w * 0.36)
                    c.set(x, y, 'm' if q < -0.3 else ('o' if q > 0.55 else 'n'))
    return hw
def shine(c, pts):
    for x, y in pts: c.set(x, y, 'w')
# A: bieżąca, z liściem, ciemne linie płatów
c = C(28, 29)
pepper(c, 14, 6, 27, 9.5, 7, 8.2, 'c')
shine(c, [(8, 10), (7, 11), (7, 12), (7, 13), (7, 14)])
c.blk('...GG\n...gG\n..gg.\n.gg..', 11, 3); blade(c, (15, 6), (25, 3), 2.4, (20, 2))
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'w'))
save('n_papryka_A', c, dict(**RED, **GR))
# B: jak wzór — jaśniejszy płat z przodu, czarne linie, sam ogonek
c = C(28, 29)
pepper(c, 14, 6, 27, 9.5, 6.8, 8.5, '#', front=True)
shine(c, [(12, 10), (11, 11), (11, 12), (11, 13)])
c.blk('...GG\n..gG.\n.gg..\n.gg..', 11, 2)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'm', 'n', 'o', 'w'))
save('n_papryka_B', c, dict(**RED, **GR))
# C: wyższa, zielona czapeczka-gwiazdka, bez linii (tylko cień)
c = C(28, 29)
pepper(c, 14, 7, 28, 8.5, 6.4, 7.6, 'b')
shine(c, [(9, 11), (8, 12), (8, 13), (8, 14), (8, 15)])
c.blk('''
....GG.
....G..
.ggggggg.
ggggggggg
.g.g.g.g.
''', 9, 3)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'w'))
save('n_papryka_C', c, dict(**RED, **GR))
# D: smukła, głęboka talia, ogonek wygięty, mały liść
c = C(28, 29)
pepper(c, 14, 6, 28, 8.8, 5.6, 7.8, 'c', ym=16)
shine(c, [(8, 9), (7, 10), (7, 11), (7, 12)])
c.blk('.....GG\n...gggG\n..gg...\n.gg....', 12, 2)
c.edge('#', ('g', 'G', 'h'), into=('a', 'b', 'c', 'w'))
save('n_papryka_D', c, dict(**RED, **GR))
with open('/tmp/w/hr/papryki.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
