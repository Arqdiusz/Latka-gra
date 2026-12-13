# Arkusz „zwierzęta safari” od autora (PNG z przezroczystością, 12 główek, siatka 3x4) -> podmiana ikon w
# assets/sklep/z_daleko.png (wszystkie 8: panda, koala, papuga, kangur, tukan, leniwiec, lama, krokodyl)
# i w assets/sklep/z_safari.png (4 z 8: lew, żyrafa, małpka, tygrys; słoń, zebra, hipcio, nosorożec zostają stare).
# Skaluje NEAREST. Uruchomienie (z katalogu liczenie/): python3 propozycje/narzedzia/safari-arkusz-pixel.py <arkusz.png>
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA")
W, H = im.size; COLS, ROWS = 3, 4; cw, ch = W // COLS, H // ROWS
def cell(i):
    r, c = divmod(i, COLS)
    t = im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)); px = t.load(); w, h = t.size
    for y in range(h):
        for x in range(w):
            if px[x, y][3] < 24: px[x, y] = (0, 0, 0, 0)
    # usuń drobne zabłąkane piksele (małe spójne plamy)
    seen = set()
    for y0 in range(h):
        for x0 in range(w):
            if px[x0, y0][3] and (x0, y0) not in seen:
                comp, st = [], [(x0, y0)]; seen.add((x0, y0))
                while st:
                    x, y = st.pop(); comp.append((x, y))
                    for dx in (-1, 0, 1):
                        for dy in (-1, 0, 1):
                            n = (x + dx, y + dy)
                            if 0 <= n[0] < w and 0 <= n[1] < h and n not in seen and px[n][3]:
                                seen.add(n); st.append(n)
                if len(comp) < 60:
                    for p in comp: px[p] = (0, 0, 0, 0)
    ob = t.crop(t.getbbox()); s = 58 / max(ob.size)
    ob = ob.resize((max(1, round(ob.size[0] * s)), max(1, round(ob.size[1] * s))), Image.NEAREST)
    c64 = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    c64.alpha_composite(ob, ((64 - ob.size[0]) // 2, (64 - ob.size[1]) // 2)); return c64
def patch(path, mapping):  # mapping: slot paska -> numer w arkuszu
    st = Image.open(path).convert("RGBA")
    for slot, i in mapping.items():
        st.paste((0, 0, 0, 0), (slot * 64, 0, slot * 64 + 64, 64)); st.alpha_composite(cell(i), (slot * 64, 0))
    st.save(path); print("zapisano", path, st.size)
patch("assets/sklep/z_daleko.png", {i: i for i in range(8)})
patch("assets/sklep/z_safari.png", {0: 8, 2: 9, 4: 11, 6: 10})
