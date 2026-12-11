import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
# Jabłko
c = C()
c.blk('''
..............gggggg.....
.......ggg...sgggggg.....
.......gggg..s.ggg.......
.........ggg.s...........
...rrrrrr....s...rrrrrr..
.rrrrrrrrrr.....rrrrrrrr.
.rrrrrrrrrrrrrrrrrrrrrrr.
rrrrrrrrrrrrrrrrrrrrrrrrr
rrrrrrrrrrrrrrrrrrrrwwrrr
rrrrrrrrrrrrrrrrrrrrrwwrr
rrrrrrrrrrrrrrrrrrrrrrwrr
rrrrrrrrrrrrrrrrrrrrrrwrr
rrrrrrrrrrrrrrrrrrrrrrrrr
rrrrrrrrrrrrrrrrrrrrrrrrr
.rrrrrrrrrrrrrrrrrrrrrrr.
.rrrrrrrrrrrrrrrrrrrrrrr.
..rrrrrrrrrrrrrrrrrrrrr..
..rrrrrrrrrrrrrrrrrrrrr..
...rrrrrrrrrrrrrrrrrrr...
....rrrrrrrr.rrrrrrrr....
.....rrrrr.....rrrrr.....
''', 1, 2)
save('n_jablko', c, dict(r='#f4463c', g='#5dc75a', s='#7a4a22', w='#ffc2b8'))
# Gruszka: cała z tyłu, połówka z przodu
c = C()
c.ell(7, 15, 6.5, 8, 'y'); c.ell(7.5, 7, 3.6, 5, 'y')
c.ell(16.5, 15, 8.3, 8.6, 'Y'); c.ell(16.5, 15, 7, 7.4, 'c')
c.edge('#', ('Y',), into=('y',))
c.blk('''
.ss
.ss
ss.
s..
''', 6, 2)
c.blk('''
...gggg
.ggggggg
gggggggg
..gggg
''', 9, 1)
c.blk('''
...ss
..sss
.sss.
.ss..
''', 12, 13); c.blk('''
.ss
sss
ss.
''', 16, 15)
c.fn(lambda x, y: 0, '.')
save('n_gruszka', c, dict(y='#f6c34a', Y='#f6c34a', c='#fff0cf', g='#5dc75a', s='#6b3a1a'))
# Banany: 3 łuki Béziera (tył → przód)
c = C(28, 26)
def bez(ch, p0, p1, p2, tmax=5):
    for i in range(121):
        t = i / 120; x = (1-t)**2*p0[0] + 2*(1-t)*t*p1[0] + t*t*p2[0]; y = (1-t)**2*p0[1] + 2*(1-t)*t*p1[1] + t*t*p2[1]
        th = 1.0 + (tmax/2 - 1.0) * min(1, t / 0.45)
        if t > 0.85: th = th - (t - 0.85) * 6
        c.ell(x, y, th, th, ch)
    c.ell(p0[0], p0[1], 1.1, 1.1, 't', only=(ch,))
bez('A', (1, 7), (10, 10), (21, 2), 4.6); bez('B', (1, 12), (11, 16), (21, 3), 5); bez('C', (3, 17), (13, 22), (22, 4), 5.4)
c.edge('#', ('B',), into=('A',)); c.edge('#', ('C',), into=('B',))
c.blk('''
.ttt
tttt
ttt
''', 19, 0)
save('n_banany', c, dict(A='#ffd23a', B='#ffd23a', C='#ffd23a', t='#7a4a22'))
# Pomarańcza: cała + 2 plasterki z przodu
c = C(28, 28)
c.ell(13.5, 10.5, 9.5, 9, 'o')
slice_(c, 7, 19, 6.5, 'O', 'l', 'e', 4, 0.785); c.edge('#', ('O',), into=('o',))
slice_(c, 20, 19, 6.5, 'P', 'm', 'f', 4, 0.785); c.edge('#', ('P',), into=('o', 'O', 'l', 'e'))
c.blk('''
..gggg...s
gggggggg.s.
.ggggg..ss
''', 4, 0)
save('n_pomarancza', c, dict(o='#ffae2b', O='#ffae2b', P='#ffae2b', l='#ffe08a', m='#ffe08a', e='#ff5a2b', f='#ff5a2b', g='#5dc75a', s='#7a4a22'))
# Cytryna (ręcznie): góra cała, dół przekrój
c = C(27, 26)
c.blk('''
.......................yy
..........yyyyyyyyyyyyyyy
.......yyyyyyyyyyyyyyyyyy
.....yyyyyyyyyyyyyyyyyyy.
....yyyyyyyyyyyyyydyyyyy.
...yyyyyyyyyyyyyyyyyydyy.
..yyyyyyyyyyyyyyyydyyyyy.
..yyyyyyyyyyyyyyyyyyyyyy.
.yyyyyyyyyyyyyyyyyyyyyyy.
.yyyyyyyyyyyyyyyyyyyyyyy.
.yyyyyyyyyyyyyyyyyyyyyyy.
''', 0, 0)
cx, cy = 12.5, 11
c.fn(lambda x, y: y >= 11 and ((x - cx) / 12) ** 2 + ((y - cy) / 11) ** 2 <= 1, 'Y')
c.fn(lambda x, y: y == 11, '#', only=('Y',))
c.fn(lambda x, y: y >= 12 and ((x - cx) / 10.6) ** 2 + ((y - cy) / 9.6) ** 2 <= 1, 'l', only=('Y',))
c.fn(lambda x, y: y >= 13 and ((x - cx) / 9.4) ** 2 + ((y - cy) / 8.4) ** 2 <= 1, 'e', only=('l',))
for k in range(1, 5):
    a = math.pi * k / 5
    c.line(12, 12, round(cx + math.cos(a) * 10), round(cy + math.sin(a) * 9), 'l', only=('e',))
c.set(1, 18, 'Y'); c.set(0, 19, 'Y'); c.set(1, 19, 'Y'); c.set(2, 19, 'Y')
save('n_cytryna', c, dict(y='#ffcf2e', Y='#ffcf2e', l='#fff6c8', e='#ffb21a', d='#c98a00'))
# Brzoskwinia: cała + połówka z pestką
c = C(28, 28)
c.ell(10.5, 14, 10, 10, 'r'); c.fn(lambda x, y: x >= 11 and ((x - 10.5) / 10) ** 2 + ((y - 14) / 10) ** 2 <= 1, 'R', only=('r',))
c.fn(lambda x, y: x == 11 and 5 < y < 14, '#', only=('r', 'R'))
c.ell(18, 18.5, 7.5, 8, 'Y'); c.ell(18, 18.5, 6.3, 6.8, 'c'); c.ell(18.5, 19, 2.6, 3.8, 'p')
c.edge('#', ('Y',), into=('r', 'R')); c.edge('#', ('p',), into=('c',))
c.blk('''
s....ggggg
s..gggggggg
.s..gggggg
.s...ggg
''', 9, 0)
save('n_brzoskwinia', c, dict(r='#ff6b55', R='#ffa040', Y='#ffb84a', c='#ffd98a', p='#ff7a3a', g='#5dc75a', s='#7a4a22'))
# Winogrona: kiść kulek + liść
c = C(28, 28)
c.blk('''
.......gg..g.
....gggggggggg
...gggggggggggg
...ggggggggggggg
....gggggggggggg
.....ggggggggggg
.......gggggggg
.........gggg
''', 10, 4)
balls = [(5, 9), (11, 8), (8, 13), (14, 13), (3, 15), (11, 18), (17, 18), (5, 20), (8, 24), (14, 23)]
for k, (x, y) in enumerate(sorted(balls, key=lambda p: p[1])):
    ch = '0123456789'[k]
    c.ell(x, y, 3.2, 3.2, ch)
    c.edge('#', (ch,), into=tuple('0123456789'[:k]) + ('g',))
    c.set(x - 1, y - 1, 'w')
c.blk('''
.ss.
s..s
.s.s
..s.
''', 20, 22)
pal = {ch: '#c45fc8' for ch in '0123456789'}; pal.update(g='#5dc75a', w='#f3c4f5', s='#3e8a3a')
save('n_winogrono', c, pal)
# Kiwi: całe + plaster
c = C(28, 28)
c.ell(10, 12, 8, 9, 'b')
c.blk('''
....g.g
..gggggg
.ggGgggggg
gggGGgggg
..ggg
''', 15, 3)
c.blk('''
..gggg....
.gggggggg.
ggggggggggg
..ggggggggg
''', 0, 19)
c.ell(18, 17, 8, 8, 'K'); c.ell(18, 17, 6.8, 6.8, 'l'); c.ell(18, 17, 2.4, 2.4, 'c')
for k in range(10):
    a = k * math.pi / 5
    c.set(round(18 + math.cos(a) * 4), round(17 + math.sin(a) * 4), 's')
c.edge('#', ('K',), into=('b', 'g'))
save('n_kiwi', c, dict(G='#3e9a3a', b='#a8723f', g='#5dc75a', K='#6fbf3a', l='#a8f04a', c='#eaffb0', s='#2d2316'))
import json
with open('/tmp/w/hr/owoce.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
