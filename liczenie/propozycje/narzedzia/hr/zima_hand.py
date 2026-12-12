# ręczne poprawki: łoś i lis rysowane wierszami (połówka 14 kolumn + lustro)
import sys; sys.path.insert(0, '/tmp/w/hr'); from dsl import *
def full(half): return [h + h[:13][::-1] for h in half]
def grid(rows, W=27):
    c = C(W, len(rows))
    for y, r in enumerate(rows):
        assert len(r) == W, (y, len(r), r)
        for x, ch in enumerate(r): c.g[y][x] = ch
    return c
def put(c, y, x0, s):
    for i, ch in enumerate(s):
        if ch != ' ': c.g[y][x0 + i] = ch
LOS = full([
"............uu",
"A..A..A....uuu",
"A..A..A...bbuu",
"AA.AA.AA.bbbbb",
"AAAAAAAA#bbbbb",
"AAAAAAAA#bbbbb",
".AAAAAAA#bbbbb",
"..AAAAA#nnnnnn",
"....AAA#nnnnnn",
"..eeee.#######",
".ePPPPe#hhhhhh",
"..ePPPe#hhhhhh",
"...eee..hhhhhh",
"........hhhhhh",
"........hhhhhh",
"........hhhhhh",
"........######",
".......fffffff",
"......ffffffff",
".....fffffffff",
".....fffffffff",
".....fffffffff",
".....fffffffff",
".....fffffffff",
"......ffffffff",
".......fffffff",
".........fffff"])
LIS = full([
"..............",
"..............",
"..............",
"..............",
".O............",
".OO...........",
".OIO..........",
".OIIO..#ZZZZZZ",
".OIIIO.#ZZZZZZ",
".OOOOO########",
".OOOOOOOOOOOOO",
"WW#OOOOOOOOOOO",
"WWW##OOOOOOOOO",
"WWWWW###OOOOOO",
".WWWWWWWW#OOOO",
".WWWWWWWWW#OOO",
"..WWWWWWWWW#OO",
"..WWWWWWWWW#OO",
"...WWWWWWWWW#O",
"....WWWWWWWW#O",
".....WWWWWWW#O",
"......WWWWWW##",
".........WWW##",
".............#"])
