# Arkusz „W powietrzu” od autora (pixel art w JPEG, 12 ikon w siatce 3x4) -> assets/sklep/z_wpowietrzu.png
# Czyści białe tło (zalewanie od brzegu), zdejmuje białą poświatę i smugi JPEG przy czarnym konturze,
# skaluje NEAREST (pixel art zostaje ostry).
# Uruchomienie: python3 propozycje/narzedzia/powietrze-arkusz-pixel.py <plik.jpg> <wyjscie.png>
import sys
from PIL import Image
from collections import deque

src_path, out_path = sys.argv[1], sys.argv[2]
CELL_OUT, INNER, COLS, ROWS = 64, 58, 3, 4
im = Image.open(src_path).convert("RGBA")
W, H = im.size
cw, ch = W // COLS, H // ROWS
cells = []
for r in range(ROWS):
    for c in range(COLS):
        t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)).convert("RGBA")
        px = t.load(); w, h = t.size
        # latawiec (5) i balon (4): białe przerwy między linkami są zamknięte, więc zalewanie od brzegu ich nie łapie;
        # w tych dwóch ikonach nie ma białych elementów, więc czyścimy całą jasną bielę
        if r * COLS + c in (4, 5):
            for y in range(h):
                for x in range(w):
                    if px[x, y][3] >= 24 and min(px[x, y][:3]) > 225: px[x, y] = (0, 0, 0, 0)
        light = lambda p: p[3] < 24 or (p[0] > 232 and p[1] > 232 and p[2] > 232)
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
        cells.append(cell)
# kolejność = kolejność komórek w arkuszu (rząd po rzędzie): chmurka, biedronka, motylek, ptaszek, balon, latawiec, helikopter, tęcza, słońce, księżyc, samolot, samolocik
ORDER = list(range(12))
cells = [cells[i] for i in ORDER]
out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells): out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
