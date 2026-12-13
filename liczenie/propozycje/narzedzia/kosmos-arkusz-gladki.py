# Arkusz „Kosmos" od autora (pixel art, 12 ikon, siatka 3x4, czarne tło) -> assets/sklep/z_kosmos.png
# Czarne tło zalewane flood-fill od narożników komórki.
# Uruchomienie: python3 narzedzia/kosmos-arkusz-gladki.py <plik.png> <wyjscie.png>
import sys
from PIL import Image
from collections import deque

src_path, out_path = sys.argv[1], sys.argv[2]
CELL_OUT, INNER, COLS, ROWS, N = 64, 56, 3, 4, 12

im = Image.open(src_path).convert("RGBA")
W, H = im.size
cw, ch = W // COLS, H // ROWS

def flood_alpha(img, threshold=40):
    """Zalewanie od narożników: piksele ciemne (brightness < threshold) stają się przezroczyste."""
    px = img.load()
    w, h = img.size
    visited = [[False] * h for _ in range(w)]
    q = deque()
    for sx, sy in [(0, 0), (w-1, 0), (0, h-1), (w-1, h-1)]:
        if not visited[sx][sy]:
            r, g, b, a = px[sx, sy]
            bright = (r + g + b) / 3
            if bright < threshold:
                q.append((sx, sy))
                visited[sx][sy] = True
    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for dx, dy in [(-1,0),(1,0),(0,-1),(0,1)]:
            nx, ny = x+dx, y+dy
            if 0 <= nx < w and 0 <= ny < h and not visited[nx][ny]:
                r, g, b, a = px[nx, ny]
                bright = (r + g + b) / 3
                if bright < threshold:
                    visited[nx][ny] = True
                    q.append((nx, ny))
    return img

cells = []
for i in range(N):
    r, c = divmod(i, COLS)
    t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
    t = flood_alpha(t, threshold=40)
    bb = t.getbbox()
    if bb is None:
        cells.append(Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0)))
        continue
    ob = t.crop(bb)
    s = INNER / max(ob.size)
    ob = ob.resize((max(1, round(ob.size[0] * s)), max(1, round(ob.size[1] * s))), Image.LANCZOS)
    cell = Image.new("RGBA", (CELL_OUT, CELL_OUT), (0, 0, 0, 0))
    cell.alpha_composite(ob, ((CELL_OUT - ob.size[0]) // 2, (CELL_OUT - ob.size[1]) // 2))
    cells.append(cell)

out = Image.new("RGBA", (CELL_OUT * len(cells), CELL_OUT), (0, 0, 0, 0))
for i, c in enumerate(cells):
    out.alpha_composite(c, (i * CELL_OUT, 0))
out.save(out_path)
print("zapisano", out_path, out.size)
