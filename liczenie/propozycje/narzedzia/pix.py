import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as nd

def load(f):
    a = np.asarray(Image.open(f).convert('RGB')).astype(int)
    white = (a.min(axis=2) > 235)
    # tło = białe połączone z brzegiem
    lab, n = nd.label(white)
    border = set(lab[0, :]) | set(lab[-1, :]) | set(lab[:, 0]) | set(lab[:, -1])
    bg = np.isin(lab, [b for b in border if b])
    return a, ~bg

def comps(fg, merge=12):
    big = nd.binary_dilation(fg, iterations=merge)
    lab, n = nd.label(big)
    out = []
    for s in nd.find_objects(lab):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        if h * w > 1500: out.append((s[0].start, s[1].start, s[0].stop, s[1].stop))
    return out

def pixelize(a, fg, box, target=24, k=10, kth=0.3, dth=22):
    y0, x0, y1, x1 = box
    A, F = a[y0:y1, x0:x1], fg[y0:y1, x0:x1]
    h, w = F.shape
    s = max(h, w) / target
    H, W = max(1, round(h / s)), max(1, round(w / s))
    # paleta z pikseli rysunku
    px = A[F]
    img = Image.fromarray(px.reshape(-1, 1, 3).astype('uint8'))
    q = img.quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = np.array(q.getpalette()[:3 * k]).reshape(-1, 3)
    lum = pal @ [0.3, 0.59, 0.11]
    darks = [i for i in range(len(pal)) if ((pal[i] - [52, 42, 66]) ** 2).sum() ** 0.5 < dth]
    # przypisz każdy piksel do najbliższego koloru palety
    d = ((A[:, :, None, :] - pal[None, None, :, :]) ** 2).sum(-1)
    idx = d.argmin(-1)
    grid = [[None] * W for _ in range(H)]
    for j in range(H):
        for i in range(W):
            ys, ye = int(j * h / H), max(int((j + 1) * h / H), int(j * h / H) + 1)
            xs, xe = int(i * w / W), max(int((i + 1) * w / W), int(i * w / W) + 1)
            cf = F[ys:ye, xs:xe]
            if cf.mean() < 0.5: continue
            ci = idx[ys:ye, xs:xe][cf]
            cnt = np.bincount(ci, minlength=len(pal))
            dk = sum(cnt[i] for i in darks)
            if dk >= kth * cnt.sum(): grid[j][i] = 'K'
            else:
                for i2 in darks: cnt[i2] = 0
                grid[j][i] = int(cnt.argmax())
    # zewnętrzny kontur źródła zdejmuję (kontur doda PX.finish)
    for _ in range(1):
        g2 = [r[:] for r in grid]
        for j in range(H):
            for i in range(W):
                if grid[j][i] == 'K':
                    nb = [(j-1,i),(j+1,i),(j,i-1),(j,i+1)]
                    if any(not (0 <= a_ < H and 0 <= b_ < W) or grid[a_][b_] is None for a_, b_ in nb): g2[j][i] = None
        grid = g2
    # czyszczenie: pojedyncze piksele w obcym kolorze → kolor większości sąsiadów
    from collections import Counter
    for _ in range(2):
        g2 = [r[:] for r in grid]
        for j in range(H):
            for i in range(W):
                v = grid[j][i]
                if v is None or v == 'K': continue
                nb = [grid[jj][ii] for jj in range(j-1, j+2) for ii in range(i-1, i+2) if (jj, ii) != (j, i) and 0 <= jj < H and 0 <= ii < W]
                same = sum(1 for x in nb if x == v)
                c = Counter(x for x in nb if x not in (None, 'K', v))
                if same <= 1 and c and c.most_common(1)[0][1] >= 4: g2[j][i] = c.most_common(1)[0][0]
        grid = g2
    hexes = ['#%02x%02x%02x' % tuple(c) for c in pal]
    return {'w': W, 'h': H, 'pal': hexes, 'g': [[('K' if v == 'K' else (None if v is None else hexes[v])) for v in r] for r in grid]}

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'comps':
        a, fg = load(sys.argv[2]); print(comps(fg))

def pixelize2(a, fg, box, target=26, k=8, strong=0.55):
    y0, x0, y1, x1 = box
    A, F = a[y0:y1, x0:x1], fg[y0:y1, x0:x1]
    h, w = F.shape
    s = max(h, w) / target
    H, W = max(1, round(h / s)), max(1, round(w / s))
    OUT = np.array([52, 42, 66])
    dist = ((A - OUT) ** 2).sum(-1) ** 0.5
    D = (dist < 60) & F                                   # piksele konturu w źródle
    px = A[F & ~D & (dist > 90)]
    q = Image.fromarray(px.reshape(-1, 1, 3).astype('uint8')).quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = np.array(q.getpalette()[:3 * k]).reshape(-1, 3)
    idx = ((A[:, :, None, :] - pal[None, None, :, :]) ** 2).sum(-1).argmin(-1)
    fill = [[None] * W for _ in range(H)]; dfr = [[0] * W for _ in range(H)]
    for j in range(H):
        for i in range(W):
            ys, ye = int(j * h / H), max(int((j + 1) * h / H), int(j * h / H) + 1)
            xs, xe = int(i * w / W), max(int((i + 1) * w / W), int(i * w / W) + 1)
            cf = F[ys:ye, xs:xe]
            if cf.mean() < 0.5: continue
            cd = D[ys:ye, xs:xe]; dfr[j][i] = cd.sum() / max(1, cf.sum())
            m = cf & ~cd
            if m.sum() == 0: fill[j][i] = 'K'; continue
            cnt = np.bincount(idx[ys:ye, xs:xe][m], minlength=len(pal))
            fill[j][i] = int(cnt.argmax())
    g = [r[:] for r in fill]
    # granice między różnymi kolorami → 1 px linii (po stronie z większym udziałem konturu w źródle)
    for j in range(H):
        for i in range(W):
            a_ = fill[j][i]
            if a_ is None or a_ == 'K': continue
            for (jj, ii) in ((j, i + 1), (j + 1, i)):
                if jj < H and ii < W and fill[jj][ii] not in (None, 'K', a_):
                    if g[j][i] != 'K' and g[jj][ii] != 'K':
                        if dfr[j][i] >= dfr[jj][ii]: g[j][i] = 'K'
                        else: g[jj][ii] = 'K'
            if dfr[j][i] >= strong: g[j][i] = 'K'
    # kontur zewnętrzny źródła zdejmuję
    g2 = [r[:] for r in g]
    for j in range(H):
        for i in range(W):
            if g[j][i] == 'K' and any(not (0 <= jj < H and 0 <= ii < W) or g[jj][ii] is None for jj, ii in ((j-1,i),(j+1,i),(j,i-1),(j,i+1))): g2[j][i] = None
    hexes = ['#%02x%02x%02x' % tuple(c) for c in pal]
    return {'w': W, 'h': H, 'pal': hexes, 'g': [[('K' if v == 'K' else (None if v is None else hexes[v])) for v in r] for r in g2]}
