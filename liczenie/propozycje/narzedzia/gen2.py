import sys, json, colorsys
sys.path.insert(0, '/tmp/w/pix')
from pix import comps
from scipy import ndimage as nd
GAP = 2
CLOSE = {'pasternak': 14}
def load(f):
    a = np.asarray(Image.open(f).convert('RGB')).astype(int)
    white = a.min(axis=2) > 235
    dark = (a @ [0.3, 0.59, 0.11]) < 120
    w2 = white & ~nd.binary_dilation(dark, iterations=GAP)
    lab, n = nd.label(w2)
    border = set(lab[0, :]) | set(lab[-1, :]) | set(lab[:, 0]) | set(lab[:, -1])
    bg = np.isin(lab, [b for b in border if b])
    bg = nd.binary_dilation(bg, iterations=GAP+1) & white
    return a, ~bg
import numpy as np
from PIL import Image
from collections import Counter
U = '/mnt/user-data/uploads/'
fs = ['133375e4-7101.png','17d6805a-7102.png','b2cb6ed8-7103.png','59573b54-7104.png','0fad76d2-7105.png','1255c585-7106.png','5bd3b9e7-7107.png','c897953d-7108.png','ceaa0614-7109.png']
NAMES = [
 [('borowki','Borówki'),('imbir','Imbir'),('brokul','Brokuł'),('banany','Banany'),('malina','Maliny'),('cebula','Cebula')],
 [('dynia','Dynia'),('cukinia','Cukinia'),('fistaszek','Orzeszek ziemny'),('brzoskwinia','Brzoskwinia'),('gruszka','Gruszka'),('pietruszka','Natka pietruszki')],
 [('salata','Sałata'),('burak','Burak'),('pomidor','Pomidor'),('ogorek','Ogórek'),('chili','Papryczki chili'),('szparagi','Szparagi')],
 [('winogrono','Winogrona'),('jablko','Jabłko'),('baklazan','Bakłażan'),('groszek','Groszek'),('wisnie','Wiśnie'),('melon','Melon')],
 [('pekinska','Kapusta pekińska'),('grzyby','Grzybki'),('papaja','Papaja'),('marchewka','Marchewka'),('kokos','Kokos'),('kukurydza','Kukurydza')],
 [('karczoch','Karczoch'),('czosnek','Czosnek'),('pasternak','Pasternak'),('kiwi','Kiwi'),('cytryna','Cytryna'),('mango','Mango')],
 [('mangostan','Mangostan'),('oliwki','Oliwki'),('pomarancza','Pomarańcza'),('papryka','Papryka'),('awokado','Awokado'),('ananas','Ananas')],
 [('smoczy','Smoczy owoc'),('granat','Granat'),('dymka','Dymka'),('ziemniak','Ziemniak'),('truskawki','Truskawki'),('arbuz','Arbuz')],
 [('kapusta','Kapusta'),('karambola','Karambola')],
]
def vivid(c):
    r, g, b = [v / 255 for v in c]
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    if s > 0.12: s = min(1, s * 1.3 + 0.05); v = min(1, v * 1.06)
    return '#%02x%02x%02x' % tuple(round(x * 255) for x in colorsys.hsv_to_rgb(h, s, v))
DETAIL = True
def similar(a, b):
    import colorsys as cs
    ha = cs.rgb_to_hsv(*[x/255 for x in a]); hb = cs.rgb_to_hsv(*[x/255 for x in b])
    dh = min(abs(ha[0]-hb[0]), 1-abs(ha[0]-hb[0]))
    return dh < 0.08 and ha[1] > 0.15 and hb[1] > 0.15
def shade(hx):
    r, g, b = [int(hx[i:i+2], 16)/255 for i in (1,3,5)]
    h, s_, v = colorsys.rgb_to_hsv(r, g, b)
    s_ = min(1, s_ * 1.15 + 0.1); v = v * 0.62
    return '#%02x%02x%02x' % tuple(round(x*255) for x in colorsys.hsv_to_rgb(h, s_, v))
def pix(a, fg, box, T=26, k=7, kth=0.3):
    y0, x0, y1, x1 = box
    A, F = a[y0:y1, x0:x1], fg[y0:y1, x0:x1]
    h, w = F.shape; s = max(h, w) / T; H, W = max(1, round(h / s)), max(1, round(w / s))
    lum = A @ [0.3, 0.59, 0.11]
    D = (lum < 70) & F
    # paleta tylko z „czystych” pikseli (z dala od konturu)
    far = F & ~__import__('scipy.ndimage', fromlist=['x']).binary_dilation(D, iterations=3)
    px = A[far]
    q = Image.fromarray(px.reshape(-1, 1, 3).astype('uint8')).quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = np.array(q.getpalette()[:3 * k]).reshape(-1, 3)
    cntp = np.bincount(np.asarray(q).ravel(), minlength=k)
    keep = [i for i in range(k) if cntp[i] > 0.015 * cntp.sum()]
    pal = pal[keep]
    idx = ((A[:, :, None, :] - pal[None, None, :, :]) ** 2).sum(-1).argmin(-1)
    g = [[None] * W for _ in range(H)]
    for j in range(H):
        for i in range(W):
            ys, ye = int(j * h / H), max(int((j + 1) * h / H), int(j * h / H) + 1)
            xs, xe = int(i * w / W), max(int((i + 1) * w / W), int(i * w / W) + 1)
            cf = F[ys:ye, xs:xe]
            if cf.mean() < 0.5: continue
            cd = D[ys:ye, xs:xe]
            if cd.sum() >= kth * cf.sum(): g[j][i] = 'K'; continue
            m = cf & ~cd
            g[j][i] = int(np.bincount(idx[ys:ye, xs:xe][m], minlength=len(pal)).argmax())
    # pojedyncze piksele obcego koloru → kolor sąsiadów
    for _ in range(2):
        g2 = [r[:] for r in g]
        for j in range(H):
            for i in range(W):
                v = g[j][i]
                if v is None: continue
                nb = [g[jj][ii] for jj in range(j-1, j+2) for ii in range(i-1, i+2) if (jj, ii) != (j, i) and 0 <= jj < H and 0 <= ii < W]
                if v == 'K':
                    if nb.count('K') == 0:
                        c = Counter(x for x in nb if x not in (None, 'K'))
                        if c and c.most_common(1)[0][1] >= 5: g2[j][i] = c.most_common(1)[0][0]
                    continue
                same = nb.count(v); c = Counter(x for x in nb if x not in (None, 'K', v))
                if same <= 1 and c and c.most_common(1)[0][1] >= 4: g2[j][i] = c.most_common(1)[0][0]
        g = g2
    # zewnętrzny kontur źródła zdejmuję (doda go PX.finish)
    g2 = [r[:] for r in g]
    for j in range(H):
        for i in range(W):
            if g[j][i] == 'K' and any(not (0 <= jj < H and 0 <= ii < W) or g[jj][ii] is None for jj, ii in ((j-1,i),(j+1,i),(j,i-1),(j,i+1))): g2[j][i] = None
    if DETAIL:
        g3 = [r[:] for r in g2]
        for j in range(H):
            for i in range(W):
                if g2[j][i] != 'K': continue
                if any(not (0 <= jj < H and 0 <= ii < W) or g2[jj][ii] is None for jj in range(j-1,j+2) for ii in range(i-1,i+2)): continue
                nb = Counter(g2[jj][ii] for jj in range(j-2,j+3) for ii in range(i-2,i+3) if 0 <= jj < H and 0 <= ii < W and g2[jj][ii] not in (None, 'K'))
                if not nb: continue
                top = nb.most_common(2)
                if len(top) == 1 or top[1][1] <= 2 or similar(pal[top[0][0]], pal[top[1][0]]): g3[j][i] = ('D', top[0][0])
        g2 = g3
    hexes = [vivid(c) for c in pal]
    def col(v):
        if v == 'K': return 'K'
        if v is None: return None
        if isinstance(v, tuple): return shade(hexes[v[1]])
        return hexes[v]
    return {'w': W, 'h': H, 'g': [[col(v) for v in r] for r in g2]}
out = {}; boxes = {}
for f, names in zip(fs, NAMES):
    a, fg = load(U + f); cs = comps(fg, merge=20)
    for (id_, n), box in zip(names, cs):
        f2 = fg
        if id_ in CLOSE:
            y0, x0, y1, x1 = box; f2 = fg.copy()
            sub = nd.binary_fill_holes(nd.binary_closing(np.pad(fg[y0:y1, x0:x1], 20), iterations=CLOSE[id_]))[20:-20, 20:-20]
            f2[y0:y1, x0:x1] |= sub
        out['n_' + id_] = dict(n=n, **pix(a, f2, box)); boxes['n_' + id_] = (f, box)
json.dump(boxes, open('/tmp/w/boxes2.json', 'w'))
print('const WZPIX2 = ' + json.dumps(out, ensure_ascii=False) + ';')
