#!/usr/bin/env python3
"""Rysuje całe naczynia (48×48 px, 4 w rzędzie) do puzzli „Naprawa naczynia” (js/minigame-puzzle.js).

Kolejność jak w naczynia.png (skorupy): 0 doniczka, 1 kubek, 2 wazon, 3 dzbanek.
Każdy obrazek ma wzorzyste tło i półkę, żeby wszystkie 9 płytek dało się odróżnić.

    python3 tools/rysuj-naczynia.py                       # → source/animacje/naczynia-cale.png
    python3 tools/png-to-webp.py                          # → assets/sprites/naczynia-cale.webp
"""
from PIL import Image, ImageDraw
import sys
S = 48
K = (0x1a, 0x0f, 0x0a)  # kontur (miękka czerń jak w skorupach)

def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (255,)

class Pic:
    def __init__(self, bg, bg2, shelf_a, shelf_b):
        self.im = Image.new('RGBA', (S, S), hexc(bg))
        self.d = ImageDraw.Draw(self.im)
        self.bg2 = hexc(bg2); self.sa = hexc(shelf_a); self.sb = hexc(shelf_b)
    def p(self, x, y, c):
        if 0 <= x < S and 0 <= y < S: self.im.putpixel((x, y), c if isinstance(c, tuple) else hexc(c))
    def r(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1): self.p(x, y, c)
    def shelf(self, top=39):
        # deska półki z słojami + cień pod nią
        self.r(0, top, S - 1, top, self.sb)
        self.r(0, top + 1, S - 1, S - 1, self.sa)
        for x in range(0, S):
            if (x * 7 + top) % 11 == 0: self.p(x, top + 2, self.sb)
            if (x * 5 + 3) % 13 == 0: self.p(x, top + 5, self.sb)
        self.r(0, top + 3, S - 1, top + 3, self.sb)
        self.r(0, top + 7, S - 1, top + 7, self.sb)
        self.r(0, top, S - 1, top, hexc('#f2c27a'))
    def solid(self, rows, cx, fill, light, dark, hi=None, outline=K):
        """rows: {y: (halfLeft, halfRight)} sylwetka; kontur 1 px, cieniowanie lewa/prawa"""
        sil = set()
        for y, (hl, hr) in rows.items():
            for x in range(cx - hl, cx + hr + 1): sil.add((x, y))
        for (x, y) in sil:
            hl, hr = rows[y]; L, R = cx - hl, cx + hr
            w = max(1, R - L)
            t = (x - L) / w
            c = fill
            if t < 0.22: c = light
            elif t > 0.74: c = dark
            self.p(x, y, c if isinstance(c, tuple) else hexc(c))
        for (x, y) in sil:
            if any((x + dx, y + dy) not in sil for dx, dy in ((1,0),(-1,0),(0,1),(0,-1))):
                self.p(x, y, outline)
        return sil

def poly_rows(profile, y0):
    return {y0 + i: v for i, v in enumerate(profile)}

def pattern(pic, kind, c2):
    c = hexc(c2)
    for y in range(0, 38):
        for x in range(S):
            if kind == 'diamond':
                if (x + y) % 12 == 0 and (x - y) % 12 in (0,) : pass
                if ((x % 8 == 4 and y % 8 in (3, 5)) or (x % 8 in (3, 5) and y % 8 == 4)): pic.p(x, y, c)
            elif kind == 'dots':
                if x % 6 == 2 and y % 6 == 2 and (x // 6 + y // 6) % 2 == 0: pic.p(x, y, c)
                if x % 6 == 3 and y % 6 == 2 and (x // 6 + y // 6) % 2 == 0: pic.p(x, y, c)
            elif kind == 'stripe':
                if x % 8 in (0, 1): pic.p(x, y, c)
            elif kind == 'check':
                if (x // 4 + y // 4) % 2 == 0: pic.p(x, y, c)

def sun(pic, x, y):
    # słoneczko: kółko 4×4 bez rogów + cztery promyki
    for dy in range(4):
        for dx in range(4):
            if (dx in (0, 3)) and (dy in (0, 3)): continue
            pic.p(x + dx, y + dy, '#ffd54a')
    pic.p(x + 1, y + 1, '#fff3a0')
    for dx, dy in ((1,-2),(2,-2),(1,5),(2,5),(-2,1),(-2,2),(5,1),(5,2)): pic.p(x + dx, y + dy, '#ffb322')
def butterfly(pic, x, y, c1, c2):
    for dx, dy in ((-2,-1),(-1,-1),(-2,0),(-1,0),(1,-1),(2,-1),(1,0),(2,0)): pic.p(x+dx, y+dy, c1)
    for dx, dy in ((-1,1),(1,1)): pic.p(x+dx, y+dy, c2)
    pic.p(x, y-1, K); pic.p(x, y, K); pic.p(x, y+1, K)
def flower(pic, x, y, petal, mid='#ffd54a'):
    for dx, dy in ((-1,0),(1,0),(0,-1),(0,1)): pic.p(x+dx, y+dy, petal)
    pic.p(x, y, mid)
def leaf(pic, pts, c='#4caf50', d='#2e7d32'):
    for i, (x, y) in enumerate(pts): pic.p(x, y, c if i % 2 == 0 else d)

# ── 1. doniczka z kwiatkiem ────────────────────────────────────────────────
def pot():
    p = Pic('#fff2c8', '#f7d98a', '#c98b4a', '#a56a31')
    pattern(p, 'diamond', '#f4cf7a')
    sun(p, 6, 6); butterfly(p, 40, 9, '#ff8fb3', '#d6457a')
    p.shelf()
    # łodygi i liście
    for y in range(12, 20): p.p(24, y, '#2e7d32'); 
    for y in range(14, 20): p.p(17, y, '#2e7d32'); p.p(31, y+1, '#2e7d32')
    leaf(p, [(18,13),(19,12),(20,12),(19,13),(20,13),(21,14)])
    leaf(p, [(30,14),(29,13),(28,13),(29,14),(28,14),(27,15)])
    leaf(p, [(15,15),(14,14),(16,14),(15,16),(16,16)])
    leaf(p, [(33,16),(34,15),(32,15),(33,17),(32,17)])
    flower(p, 24, 10, '#ff5d73'); p.r(23, 9, 25, 11, '#ff5d73'); p.p(24, 10, '#ffd54a')
    p.p(22,10,'#ff5d73'); p.p(26,10,'#ff5d73'); p.p(24,8,'#ff5d73'); p.p(24,12,'#ff5d73')
    flower(p, 17, 12, '#ffffff')
    flower(p, 31, 13, '#b57cff')
    # doniczka: rant + korpus
    rim = poly_rows([(13,13)] * 5, 20)
    p.solid(rim, 24, '#c56636', '#e8925a', '#9b4a24')
    body = {}
    for i in range(17): body[25 + i] = (11 - i // 4, 11 - i // 4)
    p.solid(body, 24, '#c56636', '#e8925a', '#9b4a24')
    p.r(13, 21, 35, 21, '#e8925a'); p.r(13, 24, 35, 24, '#9b4a24')
    for x in range(12, 37): p.p(x, 20, K)
    # ziemia przy brzegu
    for x in range(14, 35): p.p(x, 20, '#4a2a15')
    p.r(16, 28, 17, 29, '#e8925a'); p.r(30, 33, 31, 33, '#9b4a24')
    # biedronka na półce
    p.r(6, 37, 9, 38, '#e53935'); p.p(7, 37, K); p.p(8, 38, K); p.p(6, 38, K); p.p(9, 37, K)
    return p.im

# ── 2. biały kubek z niebieskim paskiem ────────────────────────────────────
def cup():
    p = Pic('#dff3e6', '#bfe5cf', '#b98a5b', '#8f6539')
    pattern(p, 'dots', '#ffffff')
    sun(p, 41, 6); butterfly(p, 8, 10, '#8ec5ff', '#3f7fd6')
    p.shelf()
    # para nad kubkiem
    for (x, y) in ((22,6),(23,7),(23,8),(22,9),(22,10),(23,11),(29,8),(30,9),(30,10),(29,11),(29,12),(30,13)):
        p.p(x, y, '#ffffff'); p.p(x+1, y, '#d5e6ee')
    # spodek
    sau = {}
    for i, hw in enumerate([16,17,17,16]): sau[35 + i] = (hw, hw)
    p.solid(sau, 24, '#ecebe4', '#ffffff', '#bdbdbb')
    # korpus kubka
    body = {}
    for i in range(18): body[17 + i] = (12 - i // 5, 12 - i // 5)
    # uchwyt po prawej
    for (x, y) in ((37,21),(38,21),(39,22),(39,23),(39,24),(39,25),(38,26),(37,26),(36,27)):
        for dx in (0,): p.p(x, y, K)
    for (x, y) in ((37,22),(38,22),(38,23),(38,24),(38,25),(37,25)):
        p.p(x, y, '#dfdeda')
    for (x, y) in ((36,22),(36,26)): p.p(x, y, '#bdbdbb')
    p.solid(body, 24, '#ecebe4', '#ffffff', '#bdbdbb')
    # niebieski pasek
    for y in (22, 23, 24):
        for x in range(12, 37):
            c = p.im.getpixel((x, y))
            if c[:3] != K: p.p(x, y, '#3f7fd6' if y != 22 else '#6fa3ee')
    p.r(13, 24, 35, 24, '#2d5fb0')
    # serduszko
    for (x, y) in ((20,28),(21,28),(23,28),(24,28),(19,29),(20,29),(21,29),(22,29),(23,29),(24,29),(20,30),(21,30),(22,30),(23,30),(21,31),(22,31)):
        pass
    h = [(19,28),(20,28),(22,28),(23,28),(19,29),(20,29),(21,29),(22,29),(23,29),(20,30),(21,30),(22,30),(21,31)]
    for (x, y) in h: p.p(x + 3, y - 1, '#ff5d73')
    # herbata w kubku — brzeg
    p.r(13, 17, 35, 17, K)
    p.r(14, 18, 34, 18, '#8d5a3a')
    # ciasteczko na półce
    p.r(40, 36, 43, 38, '#e8b865'); p.p(40,36,K); p.p(43,36,K); p.p(41,37,'#8a5a2a'); p.p(42,38,'#8a5a2a')
    return p.im

# ── 3. szklany wazon z kwiatkiem ──────────────────────────────────────────
def vase():
    p = Pic('#f6e1f3', '#ecc8e6', '#c4966a', '#9a6e44')
    pattern(p, 'stripe', '#efd0ea')
    sun(p, 6, 8); butterfly(p, 41, 12, '#ffe066', '#f0a500')
    p.shelf()
    # łodygi i kwiaty
    for y in range(9, 21): p.p(24, y, '#2e7d32')
    for y in range(12, 21): p.p(21, y, '#2e7d32')
    for y in range(13, 21): p.p(27, y, '#2e7d32')
    leaf(p, [(25,14),(26,13),(27,13),(26,14),(27,14)])
    leaf(p, [(22,16),(21,15),(20,15),(21,16),(20,16)])
    p.r(23, 5, 25, 7, '#ff8fb3'); p.p(22,6,'#ff8fb3'); p.p(26,6,'#ff8fb3'); p.p(24,4,'#ff8fb3'); p.p(24,8,'#ff8fb3'); p.p(24,6,'#ffd54a')
    flower(p, 20, 11, '#ffd54a', '#ff8a3d')
    flower(p, 28, 12, '#ffffff', '#ffd54a')
    # wazon (szkło)
    prof = [(6,6),(5,5),(4,4),(4,4),(4,4),(5,5),(6,6),(8,8),(9,9),(10,10),(11,11),(11,11),(11,11),(11,11),(10,10),(10,10),(9,9),(8,8),(7,7),(7,7),(7,7)]
    rows = poly_rows(prof, 17)
    p.solid(rows, 24, '#9fd9e4', '#d9f4f8', '#6cb3c6')
    # woda
    for y in range(28, 37):
        hl, hr = rows[y]
        for x in range(24 - hl + 1, 24 + hr):
            c = p.im.getpixel((x, y))
            if c[:3] != K: p.p(x, y, '#6fc0d6' if x < 27 else '#4fa4bf')
    for x in range(14, 35):
        if p.im.getpixel((x, 28))[:3] != K: p.p(x, 28, '#bfeaf2')
    # łodygi w wodzie
    for y in range(28, 36): p.p(24, y, '#2e7d32'); p.p(21, y, '#2e7d32') if y < 34 else None; p.p(27, y, '#2e7d32') if y < 34 else None
    # blik
    for y in range(24, 33): p.p(16, y, '#ffffff')
    p.p(17, 23, '#ffffff'); p.p(18, 21, '#ffffff')
    # kamyczek na półce
    p.r(7, 37, 10, 38, '#b0a8b9'); p.p(7,37,K); p.p(10,37,K); p.r(8,37,9,37,'#d8d2de')
    return p.im

# ── 4. brązowy dzbanek ─────────────────────────────────────────────────────
def jug():
    p = Pic('#d8edfb', '#b9dcf3', '#b88c60', '#8b6238')
    pattern(p, 'check', '#c8e4f7')
    sun(p, 40, 7); butterfly(p, 8, 12, '#ffb870', '#e5762a')
    p.shelf()
    # korpus: szyjka z dzióbkiem po lewej, brzuch, podstawa
    prof = [(8,6),(7,6),(6,6),(5,5),(5,5),(5,5),(6,6),(8,8),(10,10),(11,11),(12,12),(12,12),(12,12),(12,12),(11,11),(11,11),(10,10),(9,9),(8,8),(8,8)]
    rows = poly_rows(prof, 17)
    # uchwyt po prawej
    for (x, y) in ((31,19),(32,19),(33,19),(34,20),(35,21),(36,22),(36,23),(36,24),(36,25),(36,26),(35,27),(34,28),(33,28),(32,28)):
        p.p(x, y, K)
    for (x, y) in ((31,20),(32,20),(33,20),(34,21),(35,22),(35,23),(35,24),(35,25),(35,26),(34,27),(33,27)):
        p.p(x, y, '#a05a26')
    for (x, y) in ((33,21),(34,22),(34,23),(34,24),(34,25),(33,26)): p.p(x, y, '#783721')
    p.solid(rows, 24, '#a05a26', '#c98240', '#783721')
    # brzeg i dzióbek
    p.r(16, 16, 29, 16, K); p.r(17, 17, 28, 17, '#783721')
    p.p(15, 17, K); p.p(16, 17, K)
    # kremowy pasek z kropkami
    for y in (26, 27):
        for x in range(13, 36):
            c = p.im.getpixel((x, y))
            if c[:3] != K: p.p(x, y, '#f5dfae')
    for x in range(15, 34, 3):
        p.p(x, 26, '#c07a3c'); 
    for x in range(16, 34, 3): p.p(x, 27, '#783721')
    # mleko / ptak? — mała gwiazdka na brzuchu
    for (x, y) in ((22,31),(21,32),(22,32),(23,32),(22,33)): p.p(x, y, '#f5dfae')
    # żołądź na półce
    p.r(38, 36, 40, 37, '#8a5a2a'); p.r(38, 35, 40, 35, '#5a3a1a'); p.p(39, 38, '#5a3a1a')
    return p.im

pics = [pot(), cup(), vase(), jug()]
sheet = Image.new('RGBA', (S * 4, S), (0, 0, 0, 0))
for i, im in enumerate(pics): sheet.paste(im, (i * S, 0))
out = sys.argv[1] if len(sys.argv) > 1 else 'source/animacje/naczynia-cale.png'
sheet.save(out)
