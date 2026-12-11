import sys, math; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
OUT = {}
def save(id_, c, pal): OUT[id_] = (pal, c.txt())
LEAF = dict(g='#3fb84a', G='#23893a', h='#7ddc5a')
LV = {'apple': '\n.......hhhh.\n....hhhhhhhh\n..hhhhhhhGg.\n.hhhGGGGgg..\nhGGGgggggg..\n.ggggggg....\n...ggg......', 'pear': '\n.........h\n.......hhh\n.....hhhhg\n....hhhGg.\n..hhhGgg..\n.hhGggg...\nhGggg.....\n.gg.......', 'orangeL': '\n..hhhh..\n.hhhhhhh\nhhhGGggg\n.gggggg.\n..ggg...', 'lemon': '\n...hhhhhh...\n.hhhhhhhhhh.\nhGGGGGGGGGgg\n.gggggggggg.\n...gggggg...', 'peachL': '\n..hh\n.hhh\n.hhg\nhhGg\nhGg.\nhGg.\nGg..\ng...', 'grape': '\n..hh...hh..\n.hhhh.hhhh.\nhhhhhhhhhhh\nhhhhhGhhhhh\n.hhhGGGhhh.\nhhhhhGggggg\n.ggggGgggg.\n...ggggg...'}
def lf(c, name, x0, y0, flip=False):
    t = LV[name].strip('\n')
    if flip: t = '\n'.join(r[::-1] for r in t.split('\n'))
    fr = set(ch for r in c.g for ch in r) - set('.#ghGs')
    c.blk(t, x0, y0)
    c.edge('#', ('g', 'h', 'G'), into=tuple(fr))
def leaf(c, x0, y0, flip=False):
    t = '''
.......hhh
....hhhhhg
..hhhhhGgg
.hhhGGgggg
hGGggggg.
.gggggg..
'''
    if flip: t = '\n'.join(r[::-1] for r in t.strip('\n').split('\n'))
    c.blk(t, x0, y0); return
def leaf_old(c, x0, y0, flip=False):
    t = '''
.....gg
...hggg
..hgGgg
.hgGgg.
hgGgg..
gGg....
'''
    if flip: t = '\n'.join(r[::-1] for r in t.strip('\n').split('\n'))
    c.blk(t, x0, y0)
# Jabłko
c = C(27, 27)
inside = lambda x, y: (((x - 8.5) / 8) ** 2 + ((y - 15) / 9.5) ** 2 <= 1 or ((x - 17.5) / 8) ** 2 + ((y - 15) / 9.5) ** 2 <= 1) and not (abs(x - 13) <= 1 and y < 8) and not (abs(x - 13) <= 2 and y < 7)
shade_fn(c, inside, 13, 15, 12.5, 10)
c.fn(lambda x, y: y == 24 and 11 <= x <= 15, '.')
c.blk('w\nww\n.w', 6, 9); c.set(8, 8, 'w')
c.blk('.s\n.s\n.s\ns', 12, 3)
lf(c, 'apple', 13, 0)
save('n_jablko', c, dict(a='#ff7262', b='#f23b30', c='#c42018', w='#ffffff', s='#7a4a22', g='#4cc04a', G='#2a8a34', h='#8ee06a'))
# Gruszka
c = C(27, 27)
inside = lambda x, y: ((x - 13) / 8.5) ** 2 + ((y - 18) / 7.5) ** 2 <= 1 or ((x - 13) / 4.6) ** 2 + ((y - 9) / 6) ** 2 <= 1 or (abs(x - 13) <= 5.5 - (14 - y) * 0.0 and 9 <= y <= 14 and abs(x - 13) <= 4 + (y - 9) * 0.6)
shade_fn(c, inside, 13, 15, 9, 10)
c.blk('w\nw\n.w', 9, 13); c.set(11, 7, 'w')
c.blk('.s\n.s\ns', 12, 0)
lf(c, 'pear', 13, 0)
save('n_gruszka', c, dict(a='#e9f57a', b='#bfdc3a', c='#8fae1e', w='#ffffff', s='#7a4a22', g='#3aa848', G='#1f7a32', h='#6fd060'))
# Banan (łuk)
exec(open('/tmp/w/hr/ban2.py').read().replace("print('\\n'.join(c.txt()))", ''))
c = BAN
save('n_banany', c, dict(a='#fff27a', b='#ffd52e', c='#e8a412', d='#f5c21c', t='#5a3416', e='#8a9a2a', f='#4a3a16'))
# Pomarańcza
c = C(27, 27)
sell(c, 13, 15, 10.5, 10)
for x, y in ((9, 13), (14, 11), (17, 16), (11, 18), (15, 20), (19, 12), (7, 17)): 
    if c.get(x, y) == 'b': c.set(x, y, 'd')
c.blk('ww\nw', 7, 9); c.set(10, 8, 'w')
c.blk('ss\n.s', 12, 4)
lf(c, 'orangeL', 5, 2); lf(c, 'orangeL', 14, 2, True)
save('n_pomarancza', c, dict(a='#ffc04d', b='#ff9a1f', c='#e8700e', d='#f08414', w='#ffffff', s='#7a4a22', g='#2f9a3e', G='#1c6e2c', h='#5cc860'))
# Cytryna
c = C(28, 27)
an = -0.45; ca, sa = math.cos(an), math.sin(an)
def rt(x, y): dx, dy = x - 13.5, y - 14; return dx * ca + dy * sa, -dx * sa + dy * ca
inside = lambda x, y: (rt(x, y)[0] / 11) ** 2 + (rt(x, y)[1] / 8.5) ** 2 <= 1 or (abs(rt(x, y)[1]) <= 1.7 - 0.0 and abs(rt(x, y)[0]) <= 13)
shade_fn(c, inside, 13.5, 14, 11, 9)
c.blk('ww\nw', 7, 11); c.set(10, 9, 'w')
c.blk('s\ns', 12, 4); lf(c, 'lemon', 12, 1)
save('n_cytryna', c, dict(a='#fff27a', b='#ffd82a', c='#e9b10c', w='#ffffff', s='#7a4a22', g='#3aa848', G='#1f7a32', h='#7bd86a'))
# Brzoskwinia
c = C(27, 27)
sell(c, 13, 15, 10.5, 10, L='a', B='b', D='c')
c.fn(lambda x, y: (x - 6) ** 2 / 60 + (y - 10) ** 2 / 50 < 1, 'r', only=('a', 'b'))
c.fn(lambda x, y: (x - 5) ** 2 / 25 + (y - 9) ** 2 / 20 < 1, 'R', only=('r', 'a', 'b'))
for y in range(6, 19):
    x = round(13 + (y - 6) * 0.15 - (y - 12) ** 2 * 0.03)
    if c.get(x, y) != '.': c.set(x, y, 'k')
c.blk('ww\nw', 6, 10)
c.blk('s\ns\ns', 13, 3)
lf(c, 'peachL', 14, 0); lf(c, 'peachL', 9, 0, True)
save('n_brzoskwinia', c, dict(a='#ffd08a', b='#ffb05a', c='#f0803c', r='#ff8a6a', R='#ff6a5a', k='#e0603a', w='#ffffff', s='#7a4a22', g='#3aa848', G='#1f7a32', h='#7bd86a'))
# Winogrona
c = C(27, 28)
lf(c, 'grape', 14, 0)
c.blk('ss\n.s', 12, 2)
balls = [(9, 7), (16, 7), (6, 12), (12, 12), (18, 12), (9, 17), (15, 17), (12, 22)]
for k, (x, y) in enumerate(balls):
    m = [(xx, yy) for yy in range(c.H) for xx in range(c.W) if (xx - x) ** 2 + (yy - y) ** 2 <= 3.3 ** 2]
    for xx, yy in m:
        d = ((xx - x) + (yy - y)) * 0.7071 / 3.3
        c.set(xx, yy, 'c' if d > 0.35 else ('a' if d < -0.5 else 'b'))
    c.set(x - 1, y - 1, 'w')
    ring = set((xx + a, yy + b) for xx, yy in m for a, b in ((0,1),(1,0),(0,-1),(-1,0))) - set(m)
    later = balls[k + 1:]
    for xx, yy in ring:
        if c.get(xx, yy) in ('a', 'b', 'c', 'w', 'g', 'G', 'h'): c.set(xx, yy, '#')
save('n_winogrono', c, dict(a='#d58cf0', b='#a64fd6', c='#7a2fb0', w='#ffffff', s='#6b8a2a', g='#8acb3a', G='#5a9a22', h='#b8e86a'))
# Kiwi: brązowe z tyłu + połówka
c = C(28, 27)
sell(c, 9.5, 11.5, 8, 8.5, L='m', B='n', D='o')
c.ell(17.5, 16.5, 8.6, 8.6, 'S')
c.ell(17.5, 16.5, 7.4, 7.4, 'b'); c.ell(17.5, 16.5, 5.3, 5.3, 'a'); c.ell(17.5, 16.5, 2.2, 2.2, 'l')
for k in range(10):
    a_ = k * math.pi / 5 + 0.3
    c.set(round(17.5 + math.cos(a_) * 3.8), round(16.5 + math.sin(a_) * 3.8), 'k')
c.edge('#', ('S',), into=('m', 'n', 'o'))
c.blk('ww\nw', 4, 7)
save('n_kiwi', c, dict(m='#c99460', n='#a4703c', o='#7c5026', S='#8a5a2c', b='#5fc93a', a='#9fe85a', l='#f4ffd0', k='#2b2010', w='#ffffff'))
with open('/tmp/w/hr/owoce2.txt', 'w') as f:
    for id_, (pal, rows) in OUT.items():
        f.write('== ' + id_ + '\npal ' + ' '.join(k + '=' + v for k, v in pal.items()) + '\n' + '\n'.join(rows) + '\n')
