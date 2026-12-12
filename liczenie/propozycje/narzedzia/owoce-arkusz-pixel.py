# Arkusz "Owoce" od autora (pixel art, 12 ikon, siatka 3x4) -> assets/sklep/z_owoce.png (768x64). Jak stworki-arkusz-pixel.py + usuwanie zamknietych bialych obszarow (wisnie, banan).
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
        # zamkniete biale obszary (np. miedzy lodyzkami wisni): skladowe prawie-bialych pikseli > 500 px
        tight = lambda p: p[3] >= 24 and min(p[:3]) > 222 and max(p[:3]) - min(p[:3]) < 30
        ob0 = [(x, y) for y in range(h) for x in range(w) if px[x, y][3] >= 24 and not tight(px[x, y])]
        bx0, bx1 = min(a for a, b in ob0), max(a for a, b in ob0); by0, by1 = min(b for a, b in ob0), max(b for a, b in ob0)
        seen2 = [[False] * w for _ in range(h)]
        for y0 in range(h):
            for x0 in range(w):
                if seen2[y0][x0] or not tight(px[x0, y0]): continue
                comp = [(x0, y0)]; seen2[y0][x0] = True; i = 0
                while i < len(comp):
                    x, y = comp[i]; i += 1
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < w and 0 <= ny < h and not seen2[ny][nx] and tight(px[nx, ny]):
                            seen2[ny][nx] = True; comp.append((nx, ny))
                cx = sum(a for a, b in comp) / len(comp); cy = sum(b for a, b in comp) / len(comp)
                face = bx0 + .2 * (bx1 - bx0) < cx < bx1 - .2 * (bx1 - bx0) and by0 + .25 * (by1 - by0) < cy < by1 - .2 * (by1 - by0)
                if len(comp) > (700 if face else 12):
                    for x, y in comp: px[x, y] = (0, 0, 0, 0)
        # smugi JPEG: jasne/szare piksele dotykające przezroczystości (nie ruszamy półprzezroczystych skrzydeł: alfa już ustawiona przez JPEG nie występuje)
        for _ in range(10):
            kill = []
            for y in range(h):
                for x in range(w):
                    p = px[x, y]
                    if p[3] < 24: continue
                    mx, mn = max(p[:3]), min(p[:3])
                    if mn > 170 and mx - mn < 48:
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
