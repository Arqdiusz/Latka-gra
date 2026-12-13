# Arkusz „Słodycze” od autora (pixel art, 12 ikon, siatka 3x4) -> assets/sklep/z_slodycze.png
# PNG ma już przezroczyste tło, więc tylko przycinamy, skalujemy do komórki i sklejamy w pasek.
# Uruchomienie: python3 narzedzia/slodycze-arkusz-gladki.py <plik.png> <wyjscie.png>
import sys
from PIL import Image

src_path, out_path = sys.argv[1], sys.argv[2]
CELL_OUT, INNER, COLS, ROWS, N = 64, 50, 3, 4, 12  # INNER 50 = ~87% (Arek: mniejsze, by nie wychodziły za obiekty)
im = Image.open(src_path).convert("RGBA")
W, H = im.size
cw, ch = W // COLS, H // ROWS
cells = []
for i in range(N):
    r, c = divmod(i, COLS)
    t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
    px = t.load()
    for y in range(t.size[1]):
        for x in range(t.size[0]):
            p = px[x, y]
            if p[3] < 24: px[x, y] = (0, 0, 0, 0)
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
