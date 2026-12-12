# Arkusz „Małe stworki” od autora (pixel art w JPEG, 12 ikon w siatce 3x4) -> assets/sklep/z_stworki.png (768x64, 1:1 na 12 komórek)
# Czyści białe tło (zalewanie od brzegu), zdejmuje białą poświatę i smugi JPEG przy czarnym konturze,
# skaluje NEAREST (pixel art zostaje ostry). Przezroczyste skrzydła (ważka, pszczółka, świetlik) zostają jak są.
# Uruchomienie: python3 stworki-arkusz-pixel.py <plik.jpg> <wyjscie.png>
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
        # smugi JPEG: jasne/szare piksele dotykające przezroczystości (nie ruszamy półprzezroczystych skrzydeł: alfa już ustawiona przez JPEG nie występuje)
        for _ in range(6):
            kill = []
            for y in range(h):
                for x in range(w):
                    p = px[x, y]
                    if p[3] < 24: continue
                    mx, mn = max(p[:3]), min(p[:3])
                    if mx > 202 and mx - mn < 30:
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
        cells.append(cell)
out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells): out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
