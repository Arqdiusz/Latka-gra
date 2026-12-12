# Arkusz „Plaża” od autora (pixel art w JPEG, 16 ikon w siatce 4x4) -> assets/sklep/z_plaza.png i z_plaza2.png
# Czyści białe tło (zalewanie od brzegu), zdejmuje białą poświatę i smugi JPEG przy czarnym konturze,
# skaluje NEAREST (pixel art zostaje ostry).
# Uruchomienie: python3 narzedzia/plaza-arkusz-pixel.py <plik.jpg> <wyjscie.png> <1|2>
import sys
from PIL import Image
from collections import deque

src_path, out_path = sys.argv[1], sys.argv[2]
part = int(sys.argv[3]) if len(sys.argv) > 3 else 1
CELL_OUT, INNER, COLS, ROWS = 64, 58, 4, 4
im = Image.open(src_path).convert("RGBA")
W, H = im.size
cw, ch = W // COLS, H // ROWS
cells = []
for r in range(ROWS):
    for c in range(COLS):
        t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)).convert("RGBA")
        px = t.load(); w, h = t.size
        light = lambda p: p[3] < 24 or (p[0] > 224 and p[1] > 224 and p[2] > 224)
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
        # smugi JPEG: jasne/szare piksele dotykające przezroczystości
        for _ in range(6):
            kill = []
            for y in range(h):
                for x in range(w):
                    p = px[x, y]
                    if p[3] < 24: continue
                    mx, mn = max(p[:3]), min(p[:3])
                    if p[3] < 200 or (mx > 202 and mx - mn < 30):
                        if any(0 <= x + dx < w and 0 <= y + dy < h and px[x + dx, y + dy][3] < 24
                               for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                            kill.append((x, y))
            if not kill: break
            for x, y in kill: px[x, y] = (0, 0, 0, 0)
        bb = t.getbbox()
        ob = t.crop(bb)
        s = INNER / max(ob.size)
        ob = ob.resize((max(1, round(ob.size[0] * s)), max(1, round(ob.size[1] * s))), Image.NEAREST)
        cell = Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0))
        cell.alpha_composite(ob, ((CELL_OUT - ob.size[0]) // 2, (CELL_OUT - ob.size[1]) // 2))
        cp = cell.load()
        for y in range(CELL_OUT):
            for x in range(CELL_OUT):
                r_, g_, b_, a_ = cp[x, y]
                if 0 < a_ < 150 and min(r_, g_, b_) > 196: cp[x, y] = (0, 0, 0, 0)
        # zamknięte białe obszary (zalewanie od brzegu ich nie łapie), v1.70: wiaderko (uchwyt), koło (płytka i dziura).
        # Białe pasy pierścienia koła zostają.
        idx = r * COLS + c
        if idx in (2, 6):
            cp = cell.load()
            for y in range(CELL_OUT):
                for x in range(CELL_OUT):
                    rr, gg, bb, aa = cp[x, y]
                    if aa < 24 or min(rr, gg, bb) <= 215: continue
                    d = ((x - 31.5) ** 2 + (y - 31.5) ** 2) ** 0.5
                    if idx == 2 and y <= 22: cp[x, y] = (0, 0, 0, 0)          # uchwyt wiaderka
                    if idx == 6 and (d > 26 or d < 13): cp[x, y] = (0, 0, 0, 0)  # płytka wokół i dziura koła
        cells.append(cell)
# 1: dawny zestaw Plaża (piłka, łopatka, wiaderko, lody, parasol, zamek, koło, skrzynia)
# 2: nowy zestaw Letnie skarby (klapki, okulary, krem, palma, krab, deska, muszla, kokos)
ORDER = list(range(8)) if part == 1 else list(range(8, 16))
cells = [cells[i] for i in ORDER]
out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells): out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
