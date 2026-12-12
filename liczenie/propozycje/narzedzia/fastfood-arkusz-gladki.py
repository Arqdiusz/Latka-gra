# Arkusz „Fast food” od autora (gładka grafika, 512x512, 4x4 ikony) -> arkusz sklepu z_fastfood.png
# (12 komórek 64x64, przezroczyste tło, bez białej obwódki przy konturze).
# Uruchomienie: python3 narzedzia/fastfood-arkusz-gladki.py <plik.png> <wyjscie.png>
import sys
from PIL import Image
from collections import deque

src_path = sys.argv[1] if len(sys.argv) > 1 else "fastfood-ikony.png"
out_path = sys.argv[2] if len(sys.argv) > 2 else "z_fastfood.png"
CELL_OUT, INNER, COLS, ROWS = 64, 58, 4, 3

im = Image.open(src_path).convert("RGBA")
# pasy z rysunkami wykrywane same (arkusz ma puste marginesy na dole)
_px = im.load(); _W, _H = im.size
_dark = lambda p: p[3] > 20 and not (p[0] > 232 and p[1] > 232 and p[2] > 232)
_rows, _s = [], None
for _y in range(_H):
    _v = any(_dark(_px[_x, _y]) for _x in range(_W))
    if _v and _s is None: _s = _y
    if not _v and _s is not None: _rows.append((_s, _y)); _s = None
if _s is not None: _rows.append((_s, _H))
ROWS = len(_rows)
W, H = _W, _H
cw = W // COLS
cells = []
for r in range(ROWS):
    y0, y1 = _rows[r]
    y0, y1 = max(0, y0 - 6), min(H, y1 + 6)
    for c in range(COLS):
        t = im.crop((c * cw, y0, (c + 1) * cw, y1)).convert("RGBA")
        px = t.load(); w, h = t.size
        light = lambda p: p[3] < 24 or (p[0] > 232 and p[1] > 232 and p[2] > 232)
        # 1) tło: wypełnienie od brzegu po jasnych pikselach
        seen = [[False] * w for _ in range(h)]
        q = deque()
        for x in range(w):
            for y in (0, h - 1):
                if light(px[x, y]): q.append((x, y)); seen[y][x] = True
        for y in range(h):
            for x in (0, w - 1):
                if light(px[x, y]) and not seen[y][x]: q.append((x, y)); seen[y][x] = True
        while q:
            x, y = q.popleft(); px[x, y] = (0, 0, 0, 0)
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and light(px[nx, ny]):
                    seen[ny][nx] = True; q.append((nx, ny))
        # 2) biała poświata przy konturze: jasne piksele dotykające przezroczystości, 3 przebiegi
        for _ in range(3):
            kill = []
            for y in range(h):
                for x in range(w):
                    p = px[x, y]
                    if p[3] < 24: continue
                    if p[3] < 200 or (p[0] > 214 and p[1] > 214 and p[2] > 214):
                        if any(0 <= x + dx < w and 0 <= y + dy < h and px[x + dx, y + dy][3] < 24
                               for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                            kill.append((x, y))
            if not kill: break
            for x, y in kill: px[x, y] = (0, 0, 0, 0)
        bb = t.getbbox()
        ob = t.crop(bb)
        s = INNER / max(ob.size)
        ob = ob.resize((max(1, round(ob.size[0] * s)), max(1, round(ob.size[1] * s))), Image.LANCZOS)
        cell = Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0))
        cell.alpha_composite(ob, ((CELL_OUT - ob.size[0]) // 2, (CELL_OUT - ob.size[1]) // 2))
        # po skalowaniu: resztki półprzezroczystej bieli przy brzegu
        cp = cell.load()
        for y in range(CELL_OUT):
            for x in range(CELL_OUT):
                r_, g_, b_, a_ = cp[x, y]
                if 0 < a_ < 150 and r_ > 200 and g_ > 200 and b_ > 200: cp[x, y] = (0, 0, 0, 0)
        cells.append(cell)
# kolejnosc w sklepie (ceny rosna): napoj, rogalik, frytki, paczek, precel, babeczka, hot dog, pizza,
# kanapka, udko, sushi, pierozki, burrito, hot dog w bulce, kebab, burger
# v1.61: arkusz rozbity na dwa zestawy po 8 — numer zestawu w 3. argumencie (1 = Na mieście, 2 = Smakołyki)
ORD1 = [15, 11, 7, 5, 3, 1, 0, 12]   # napoj, frytki, hot dog, pizza, kanapka, hot dog w bulce, kebab, burger
ORD2 = [10, 13, 6, 14, 4, 2, 8, 9]   # rogalik, precel, paczek, babeczka, pierozki, sushi, udko, burrito
ORDER = ORD2 if (len(sys.argv) > 3 and sys.argv[3] == "2") else ORD1
cells = [cells[i] for i in ORDER]
out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells): out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
