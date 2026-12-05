#!/usr/bin/env python3
"""Dodaje obrazki do puzzli „Naprawiamy naczynie” (js/minigame-puzzle.js).

Wystarczy podać plik z obrazkiem. Skrypt sam:
  1. tnie arkusz po RÓŻOWYCH liniach (magenta, jak w arkuszu 2×2) — albo bierze cały obrazek,
  2. kadruje każdy kawałek do kwadratu (max 512×512),
  3. zapisuje oryginał PNG do  source/puzzle/<nazwa>.png,
  4. zapisuje WebP do          assets/puzzle/<nazwa>.webp   (kompresja z niewielką stratą, ok. 10 KB),
  5. dopisuje wpis do          data/puzzle.json            (lista, z której korzysta gra).
Nic w kodzie gry zmieniać nie trzeba — nowy obrazek może wypaść przy następnym stłuczeniu naczynia.

Przykłady (z katalogu głównego repozytorium):
    python3 tools/puzzle-dodaj.py arkusz.png --nazwy doniczka,kubek,szklanka,dzbanek --skorupy 0,1,2,3
    python3 tools/puzzle-dodaj.py kotek.png --nazwa kotek --skorupy 1
    python3 tools/puzzle-dodaj.py --odswiez        # ponownie zrób WebP ze wszystkich source/puzzle/*.png

--skorupy = które skorupy leżą na podłodze przy tym obrazku (numer od 0 w assets/sprites/naczynia.webp,
            40×40 px na naczynie: 0 doniczka, 1 kubek, 2 szklanka/wazon, 3 dzbanek). Jedna liczba dla
            wszystkich albo lista po przecinku (po jednej na obrazek). Bez tego skorupy są losowe.
Ten sam wpis (ta sama nazwa) zostaje zastąpiony — wtedy podbij `window.ART_V` w index.html (docs/REGULY.md §59).
Po dodaniu nowego RODZAJU naczynia: dopisz skorupy jako kolejne 40×40 px na prawym końcu
source/animacje/naczynia.png i uruchom tools/png-to-webp.py; gra liczy ich ilość sama.
"""
import argparse, json, os, re, sys
from PIL import Image

SRC_DIR, OUT_DIR, MANIFEST = "source/puzzle", "assets/puzzle", "data/puzzle.json"
MAX_SIDE, TRIM, WEBP_Q = 512, 4, 92  # TRIM: ile px odciąć przy różowej linii (rozmycie krawędzi)


def is_magenta(p):
    return p[0] > 180 and p[1] < 100 and p[2] > 180


def bands(flags):
    """Zakresy [od, do) kolejnych True."""
    out, start = [], None
    for i, f in enumerate(flags + [False]):
        if f and start is None:
            start = i
        elif not f and start is not None:
            out.append((start, i))
            start = None
    return out


def split_sheet(im):
    """Arkusz z różowymi liniami → lista kawałków (wiersz po wierszu). Bez linii → cały obrazek."""
    w, h = im.size
    px = im.load()
    step = 4
    col = [sum(is_magenta(px[x, y]) for y in range(0, h, step)) >= 0.85 * len(range(0, h, step)) for x in range(w)]
    row = [sum(is_magenta(px[x, y]) for x in range(0, w, step)) >= 0.85 * len(range(0, w, step)) for y in range(h)]
    cb, rb = bands(col), bands(row)

    def cuts(total, bs):
        edges, prev = [], 0
        for a, b in bs:
            edges.append((prev, a))
            prev = b
        edges.append((prev, total))
        # odetnij TRIM px od strony linii; puste/zbyt małe kawałki pomiń
        out = []
        for i, (a, b) in enumerate(edges):
            if i > 0:
                a += TRIM
            if i < len(edges) - 1:
                b -= TRIM
            if b - a > 32:
                out.append((a, b))
        return out

    xs, ys = cuts(w, cb), cuts(h, rb)
    return [im.crop((x0, y0, x1, y1)) for (y0, y1) in ys for (x0, x1) in xs]


def square(im):
    w, h = im.size
    s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
    return im.resize((MAX_SIDE, MAX_SIDE), Image.LANCZOS) if s > MAX_SIDE else im


def load_manifest():
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf-8") as f:
            return json.load(f)
    return {"pictures": []}


def save_manifest(m):
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(m, f, ensure_ascii=False, indent=2)
        f.write("\n")


def to_webp(name):
    os.makedirs(OUT_DIR, exist_ok=True)
    src, dst = f"{SRC_DIR}/{name}.png", f"{OUT_DIR}/{name}.webp"
    Image.open(src).convert("RGB").save(dst, "WEBP", quality=WEBP_Q, method=6)
    print(f"  {src} -> {dst} ({os.path.getsize(dst) // 1024} KB)")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("plik", nargs="?", help="arkusz z różowymi liniami albo pojedynczy obrazek")
    ap.add_argument("--nazwy", help="nazwy kawałków po przecinku (litery, cyfry, myślnik); domyślnie obrazek-N")
    ap.add_argument("--nazwa", help="nazwa pojedynczego obrazka")
    ap.add_argument("--skorupy", help="numer(y) skorup 0–… (jedna liczba dla wszystkich albo lista)")
    ap.add_argument("--odswiez", action="store_true", help="przeładuj WebP ze wszystkich source/puzzle/*.png")
    a = ap.parse_args()

    if a.odswiez:
        for f in sorted(os.listdir(SRC_DIR)):
            if f.endswith(".png"):
                to_webp(f[:-4])
        return
    if not a.plik:
        ap.error("podaj plik z obrazkiem (albo --odswiez)")

    pieces = split_sheet(Image.open(a.plik).convert("RGB"))
    if not pieces:
        sys.exit("Nie znalazłem żadnego obrazka w pliku.")
    m = load_manifest()
    used = {p["id"] for p in m["pictures"]}

    names = [n.strip() for n in a.nazwy.split(",")] if a.nazwy else ([a.nazwa] if a.nazwa else [])
    if names and len(names) != len(pieces):
        sys.exit(f"Znalazłem {len(pieces)} obrazków, a podano {len(names)} nazw.")
    n = 1
    while len(names) < len(pieces):
        while f"obrazek-{n}" in used or f"obrazek-{n}" in names:
            n += 1
        names.append(f"obrazek-{n}")
    shards = [s.strip() for s in a.skorupy.split(",")] if a.skorupy else []
    if len(shards) == 1:
        shards *= len(pieces)
    if shards and len(shards) != len(pieces):
        sys.exit(f"Znalazłem {len(pieces)} obrazków, a podano {len(shards)} numerów skorup.")

    for name in names:
        if not re.fullmatch(r"[a-z0-9-]+", name):
            sys.exit(f"Nazwa „{name}”: tylko małe litery bez polskich znaków, cyfry i myślnik.")
    os.makedirs(SRC_DIR, exist_ok=True)
    for i, (im, name) in enumerate(zip(pieces, names)):
        square(im).save(f"{SRC_DIR}/{name}.png")
        to_webp(name)
        entry = {"id": name, "file": f"{name}.webp"}
        if shards:
            entry["shards"] = int(shards[i])
        old = next((p for p in m["pictures"] if p["id"] == name), None)
        if old:
            if "shards" in old and "shards" not in entry:
                entry["shards"] = old["shards"]
            m["pictures"][m["pictures"].index(old)] = entry
        else:
            m["pictures"].append(entry)
    save_manifest(m)
    print(f"Gotowe: {len(pieces)} obrazków. Lista w {MANIFEST} ma teraz {len(m['pictures'])} pozycji.")


if __name__ == "__main__":
    main()
