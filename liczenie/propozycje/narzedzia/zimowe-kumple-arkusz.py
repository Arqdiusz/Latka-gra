# Arkusz „Zimowi kumple" (12 ikon pixel art, czarne tło, siatka 3x4) -> assets/sklep/z_zimapupile.png
# Uruchomienie: python3 narzedzia/zimowe-kumple-arkusz.py <arkusz.png> <wyjscie.png>
import sys
from PIL import Image
from collections import deque

src_path, out_path = sys.argv[1], sys.argv[2]
CELL_OUT, INNER, COLS, ROWS = 64, 55, 3, 4

im = Image.open(src_path).convert("RGBA")
W, H = im.size
cw, ch = W // COLS, H // ROWS
print(f"Arkusz {W}x{H}, komórka {cw}x{ch}")

cells = []
for r in range(ROWS):
    for c in range(COLS):
        t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)).convert("RGBA")
        px = t.load(); w, h = t.size

        # Czarne tło: zalewanie od brzegów (ciemne piksele)
        dark = lambda p: p[3] < 24 or (p[0] < 30 and p[1] < 30 and p[2] < 30)
        seen = [[False] * w for _ in range(h)]
        q = deque()
        for x in range(w):
            for y in (0, h - 1):
                if dark(px[x, y]) and not seen[y][x]:
                    q.append((x, y)); seen[y][x] = True
        for y in range(h):
            for x in (0, w - 1):
                if dark(px[x, y]) and not seen[y][x]:
                    q.append((x, y)); seen[y][x] = True
        while q:
            x, y = q.popleft(); px[x, y] = (0, 0, 0, 0)
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and dark(px[nx, ny]):
                    seen[ny][nx] = True; q.append((nx, ny))

        bb = t.getbbox()
        if bb is None:
            cells.append(Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0)))
            continue
        ob = t.crop(bb)
        s = INNER / max(ob.size)
        new_w = max(1, round(ob.size[0] * s))
        new_h = max(1, round(ob.size[1] * s))
        ob = ob.resize((new_w, new_h), Image.NEAREST)
        cell = Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0))
        cell.alpha_composite(ob, ((CELL_OUT - new_w) // 2, (CELL_OUT - new_h) // 2))
        cells.append(cell)
        print(f"  r{r}c{c}: bbox={bb}, skalowanie {ob.size}")

ORDER = list(range(12))
cells = [cells[i] for i in ORDER]
out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells):
    out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
