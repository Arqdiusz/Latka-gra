"""Poprawki klatek pieska do prototypu miski (proto/miska/img):
- dalsza przednia łapa (ta „w tyle”) była krótsza i wisiała nad ziemią → wydłużona do ziemi z łapką,
- klatka 9 = klatka 4 (stoi wyprostowany) z lekko otwartym pyskiem — do żucia po jedzeniu.
Oryginały w source/feed/ (od autora gry), wynik w assets/sprites/feed/."""
import numpy as np
from PIL import Image

SRC = "source/feed/"  # uruchamiać z katalogu repozytorium
DST = "assets/sprites/feed/"
C = {
    "#": (0, 0, 0, 255),
    "b": (0x5A, 0x33, 0x2C, 255),
    "t": (0xAF, 0x6A, 0x3B, 255),
    "d": (0x3E, 0x20, 0x21, 255),
    "r": (0x7C, 0x3D, 0x2E, 255),
    "p": (0xE2, 0x7C, 0x8C, 255),
    "m": (0x4A, 0x14, 0x18, 255),  # wnętrze pyska
}


def load(k):
    return np.array(Image.open(SRC + f"dog{k}.png").convert("RGBA"))


def extend(a, x0, x1, paw_top, outline, new_outline, shaft=None):
    """Łapa: blok łapki (wiersze paw_top..outline, kolumny x0..x1) przesunięty w dół do new_outline,
    luka wypełniona wierszem trzonu (domyślnie wiersz nad łapką). Rysuje tylko na pustych pikselach."""
    d = new_outline - outline
    if d <= 0:
        return a
    shaft = paw_top - 1 if shaft is None else shaft
    H, W = a.shape[:2]
    # powiększ płótno, jeśli trzeba
    if new_outline >= H:
        a = np.concatenate([a, np.zeros((new_outline - H + 1, W, 4), np.uint8)], 0)
    block = a[paw_top : outline + 1, x0 : x1 + 1].copy()
    row = a[shaft, x0 : x1 + 1].copy()
    a[paw_top : outline + 1, x0 : x1 + 1] = 0
    for r in range(paw_top, paw_top + d):
        for i in range(x1 - x0 + 1):
            if row[i, 3] and not a[r, x0 + i, 3]:
                a[r, x0 + i] = row[i]
    for rr in range(block.shape[0]):
        for i in range(block.shape[1]):
            if block[rr, i, 3] and not a[paw_top + d + rr, x0 + i, 3]:
                a[paw_top + d + rr, x0 + i] = block[rr, i]
    return a


def toes(a, x0, x1, row):
    """Palce: co drugi kolorowy piksel w wierszu nad konturem łapy ciemniejszy (jak na dalszej przedniej łapie)."""
    xs = [x for x in range(x0, x1 + 1) if a[row, x, 3] and tuple(a[row, x, :3]) != (0, 0, 0)]
    for i, x in enumerate(xs[1:-1]):
        if i % 2 == 0:
            a[row, x] = C["d"]
    return a


def patch(a, x0, y0, rows, over=False):
    for dy, line in enumerate(rows):
        for dx, ch in enumerate(line):
            if ch == ".":
                continue
            y, x = y0 + dy, x0 + dx
            if over or not a[y, x, 3] or ch == "#":
                a[y, x] = C[ch]
    return a


out = {}
# 1 (37 wierszy): łapka wiersze 32–33, kontur 34 → do 36
out[1] = extend(load(1), 33, 40, 32, 34, 36, shaft=31)
# 3: łapka 32, kontur 33 → 36
out[3] = extend(load(3), 29, 36, 32, 33, 36, shaft=31)
# 4 (40): łapka 35–36, kontur 37 → 39
out[4] = extend(load(4), 28, 35, 35, 37, 39, shaft=34)
# 5 (41): łapka 36–37, kontur 38 → 40
out[5] = extend(load(5), 32, 40, 36, 38, 40, shaft=35)
# 8 (41): łapka 36–37, kontur 38 → 40
out[8] = extend(load(8), 28, 35, 36, 38, 40, shaft=35)
# 7: łapka 32, kontur 33 → 36 (trzon z wiersza 31: kontur szczęki służy za prawy kontur łapy)
out[7] = extend(load(7), 28, 33, 32, 33, 36, shaft=31)
# 2: łapa schowana za głową — wychodzi spod szczęki i stoi na ziemi
a = load(2)
a = patch(a, 30, 33, ["#r", "#rr", "#rdr#", "####"])
out[2] = a
# 6: łapy nie było (zasłania ją głowa) — krótki odcinek między bliższą łapą a szczęką, do ziemi
a = load(6)
a = patch(a, 27, 30, [".rr", ".rrd", "#rrd", "#rrd", "#rdr", "#rdr#", ".####"])
out[6] = a

# DALSZA TYLNA ŁAPA (też krótsza, wisiała 2 px nad ziemią) → do linii bliższej tylnej łapy, z palcami
HIND = {  # klatka: (x0, x1, łapka od, kontur, nowy kontur, trzon)
    1: (13, 20, 31, 32, 34, 30),
    2: (12, 19, 30, 31, 33, 29),
    3: (11, 17, 30, 31, 33, 29),
    4: (11, 17, 33, 34, 36, 32),
    5: (14, 20, 35, 36, 38, 34),
    6: (13, 19, 30, 31, 33, 29),
    7: (10, 16, 30, 31, 33, 29),
    8: (11, 17, 34, 35, 37, 33),
}
for k, (x0, x1, pt, ol, no, sh) in HIND.items():
    out[k] = extend(out[k] if k in out else load(k), x0, x1, pt, ol, no, shaft=sh)
    out[k] = toes(out[k], x0, x1, no - 1)

# białe piksele-śmieci na dalszej tylnej łapie (klatki 2 i 6) → kontur
for k in (2, 6):
    for x, y in ((17, 27), (18, 28)):
        if tuple(out[k][y, x, :3]) == (255, 255, 255) or out[k][y, x, :3].min() > 200:
            out[k][y, x] = C["#"]

# 9: klatka 4 z lekko otwartym pyskiem — żuchwa opada jak na zawiasie: przy kąciku pyska (x ≤ 32)
# zostaje, x 33–34 o 1 px, przód (x 35–38) o 2 px. Linia szyi pod brodą i kącik pyska stoją w miejscu,
# w szczelinie ciemne wnętrze pyska, z przodu język. (Wcześniej: cała żuchwa równo o 1 px w dół
# — przesuwała się linia łączenia szczęki z szyją.)
a = out[4].copy()
src4 = out[4]
JAW_ROWS = {31: (18, 18), 32: (19, 19), 33: (18, 20), 34: (18, 20), 35: (19, 20), 36: (19, 20), 37: (19, 20), 38: (19, 19)}
SHIFT = {31: 0, 32: 0, 33: 1, 34: 1, 35: 2, 36: 2, 37: 2, 38: 2}
for xx, (y0, y1) in JAW_ROWS.items():
    s_ = SHIFT[xx]
    if not s_:
        continue
    col = src4[y0 : y1 + 1, xx].copy()
    for i in range(col.shape[0]):  # żuchwa w dół
        if col[i, 3]:
            a[y0 + s_ + i, xx] = col[i]
    for i in range(s_):  # szczelina: ciemne wnętrze, na dole z przodu język
        a[y0 + i, xx] = C["p"] if (s_ == 2 and i == 1 and 35 <= xx <= 37) else C["m"]
# przód otwartego pyska: kontur (górna warga kończy się w kolumnie 40, żuchwa w 38)
for yy in (19, 20):
    a[yy, 39] = C["#"]
out[9] = a

for k, arr in out.items():
    Image.fromarray(arr, "RGBA").save(DST + f"dog{k}.png")

# podgląd: przed / po
S = 9
ks = list(range(1, 10))
prev = Image.new("RGB", (len(ks) * 48 * S, 2 * 44 * S), (200, 225, 200))
for i, k in enumerate(ks):
    for row, src in enumerate([SRC, DST]):
        p = src + f"dog{k}.png"
        try:
            im = Image.open(p)
        except FileNotFoundError:
            continue
        big = im.resize((im.width * S, im.height * S), Image.NEAREST)
        prev.paste(big, (i * 48 * S, row * 44 * S + (42 - im.height) * S), big)
prev.save("/tmp/legs-fixed.png")
print("ok", {k: v.shape[:2] for k, v in out.items()})

# piksele dorysowanej łapy (różnice względem oryginału) — w scenie jedzenia należą do warstwy
# „tułów i łapy” (za miską), nawet jeśli leżą w kolumnach głowy
import json
mask = {}
for k in (2, 6, 7):
    src = load(k)
    o = out[k]
    h = min(src.shape[0], o.shape[0])
    diff = np.argwhere((o[:h] != src[:h]).any(2))
    mask[k] = [[int(x), int(y)] for y, x in diff]
json.dump(mask, open(DST + "legmask.json", "w"))
print("legmask", {k: len(v) for k, v in mask.items()})
