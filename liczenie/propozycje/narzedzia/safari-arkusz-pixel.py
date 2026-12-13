# (v1.78: używać z safari-pelny-ikony-autor.png) Arkusz „zwierzęta safari” od autora (PNG z przezroczystością, 12 główek, siatka 3x4) -> podmiana ikon w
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
    if i == 10:  # flaming: białe/przezroczyste kropki wewnątrz szyi -> wypełnij kolorem sąsiada (zalewanie od brzegu odróżnia dziury od tła)
        out = set(); st = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
        while st:
            x, y = st.pop()
            if (x, y) in out or not (0 <= x < w and 0 <= y < h) or px[x, y][3]: continue
            out.add((x, y)); st += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
        for y in range(h):
            for x in range(w):
                if not px[x, y][3] and (x, y) not in out:
                    for dx in range(1, 40):
                        if x - dx >= 0 and px[x - dx, y][3]: px[x, y] = px[x - dx, y]; break
    ob = t.crop(t.getbbox()); s = 58 / max(ob.size)
    ob = ob.resize((max(1, round(ob.size[0] * s)), max(1, round(ob.size[1] * s))), Image.NEAREST)
    c64 = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    c64.alpha_composite(ob, ((64 - ob.size[0]) // 2, (64 - ob.size[1]) // 2)); return c64
def build(path):
    out = Image.new('RGBA', (64 * 12, 64), (0, 0, 0, 0))
    for i in range(12): out.alpha_composite(cell(i), (i * 64, 0))
    out.save(path); print('zapisano', path, out.size)
def patch(path, mapping):  # mapping: slot paska -> numer w arkuszu
    st = Image.open(path).convert("RGBA")
    for slot, i in mapping.items():
        st.paste((0, 0, 0, 0), (slot * 64, 0, slot * 64 + 64, 64)); st.alpha_composite(cell(i), (slot * 64, 0))
    st.save(path); print("zapisano", path, st.size)
# v1.78: pełny arkusz Safari (12 główek w kolejności zestawu) -> z_safari.png 768x64; Dalekie kraje bez zmian (v1.77, patch())
build("assets/sklep/z_safari.png")
