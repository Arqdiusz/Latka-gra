# v3: regiony źródła (pola między konturami) → czyste pola, 1 px linie między regionami, kropki-pestki jako ciemny odcień
import sys, json, colorsys
sys.path.insert(0, '/tmp/w/pix')
exec(open('/tmp/w/pix/gen2.py').read().split('out = {}; boxes = {}')[0])
T = int(sys.argv[1]) if len(sys.argv) > 1 else 26
def pix3(a, fg, box):
    y0, x0, y1, x1 = box
    A, F = a[y0:y1, x0:x1], fg[y0:y1, x0:x1]
    h, w = F.shape; s = max(h, w) / T; H, W = max(1, round(h / s)), max(1, round(w / s))
    lum = A @ [0.3, 0.59, 0.11]
    D = (lum < 95) & F
    lab, n = nd.label(F & ~D)
    sizes = np.bincount(lab.ravel())
    big = sizes > max(60, (s * s) * 0.8); big[0] = False
    far = F & ~nd.binary_dilation(D, iterations=3)
    q = Image.fromarray(A[far].reshape(-1, 1, 3).astype('uint8')).quantize(colors=8, method=Image.Quantize.MEDIANCUT)
    pal = np.array(q.getpalette()[:24]).reshape(-1, 3)
    cnt = np.bincount(np.asarray(q).ravel(), minlength=8)
    pal = pal[[i for i in range(8) if cnt[i] > 0.02 * cnt.sum()]]
    idx = ((A[:, :, None, :] - pal[None, None, :, :]) ** 2).sum(-1).argmin(-1)
    # kolor regionu = dominujący kolor palety (cień w regionie zostaje, jeśli duży)
    G = [[None] * W for _ in range(H)]; R = [[0] * W for _ in range(H)]
    for j in range(H):
        for i in range(W):
            ys, ye = int(j * h / H), max(int((j + 1) * h / H), int(j * h / H) + 1)
            xs, xe = int(i * w / W), max(int((i + 1) * w / W), int(i * w / W) + 1)
            cf = F[ys:ye, xs:xe]
            if cf.mean() < 0.45: continue
            L = lab[ys:ye, xs:xe]; ok = big[L] & cf
            if ok.sum() < 0.12 * cf.size: G[j][i] = 'K'; continue
            R[j][i] = int(np.bincount(L[ok]).argmax())
            G[j][i] = int(np.bincount(idx[ys:ye, xs:xe][ok & (L == R[j][i])], minlength=len(pal)).argmax())
    # komórki K wewnątrz → kolor sąsiedniego regionu (linie dorysujemy na granicach)
    for _ in range(3):
        G2 = [r[:] for r in G]
        for j in range(H):
            for i in range(W):
                if G[j][i] != 'K': continue
                nb = [(jj, ii) for jj, ii in ((j-1,i),(j+1,i),(j,i-1),(j,i+1)) if 0 <= jj < H and 0 <= ii < W]
                if any(G[jj][ii] is None for jj, ii in nb): continue
                c = Counter((R[jj][ii], G[jj][ii]) for jj, ii in nb if G[jj][ii] != 'K')
                if c: (R[j][i], G2[j][i]) = c.most_common(1)[0][0]
        G = G2
    # pojedyncze piksele w obcym kolorze → sąsiedzi
    for j in range(H):
        for i in range(W):
            v = G[j][i]
            if v in (None, 'K'): continue
            nb = [G[jj][ii] for jj in range(j-1, j+2) for ii in range(i-1, i+2) if (jj, ii) != (j, i) and 0 <= jj < H and 0 <= ii < W]
            c = Counter(x for x in nb if x not in (None, 'K'))
            if nb.count(v) <= 1 and c and c.most_common(1)[0][1] >= 4: G[j][i] = c.most_common(1)[0][0]
    # linie 1 px na granicach regionów (komórka górna/lewa)
    out = [r[:] for r in G]
    for j in range(H):
        for i in range(W):
            if G[j][i] in (None, 'K'): continue
            for jj, ii in ((j+1, i), (j, i+1)):
                if jj < H and ii < W and G[jj][ii] not in (None, 'K') and R[jj][ii] != R[j][i]:
                    out[j][i] = 'K'
    # samotne linie (1 piksel K bez sąsiadów K) → usuń
    for j in range(H):
        for i in range(W):
            if out[j][i] == 'K' and G[j][i] not in (None, 'K'):
                if not any(0 <= jj < H and 0 <= ii < W and out[jj][ii] == 'K' for jj in range(j-1, j+2) for ii in range(i-1, i+2) if (jj, ii) != (j, i)): out[j][i] = G[j][i]
    # pestki/kropki: małe ciemne plamki niepołączone z konturem
    dl, dn = nd.label(D)
    for k, sl in enumerate(nd.find_objects(dl), 1):
        if sl is None: continue
        area = (dl[sl] == k).sum()
        if area > s * s * 1.6 or area < s * s * 0.15: continue
        cy, cx = nd.center_of_mass(dl == k)
        j, i = min(H-1, int(cy * H / h)), min(W-1, int(cx * W / w))
        if out[j][i] not in (None, 'K'): out[j][i] = ('D', out[j][i])
    # zewnętrzny kontur źródła zdejmuję
    o2 = [r[:] for r in out]
    for j in range(H):
        for i in range(W):
            if out[j][i] == 'K' and any(not (0 <= jj < H and 0 <= ii < W) or out[jj][ii] is None for jj, ii in ((j-1,i),(j+1,i),(j,i-1),(j,i+1))): o2[j][i] = None
    hexes = [vivid(c) for c in pal]
    def col(v):
        if v == 'K': return 'K'
        if v is None: return None
        if isinstance(v, tuple): return shade(hexes[v[1]])
        return hexes[v]
    return {'w': W, 'h': H, 'g': [[col(v) for v in r] for r in o2]}
out = {}
for f, names in zip(fs, NAMES):
    a, fg = load(U + f); cs = comps(fg, merge=20)
    for (id_, n), box in zip(names, cs):
        f2 = fg
        if id_ in CLOSE:
            y0, x0, y1, x1 = box; f2 = fg.copy()
            f2[y0:y1, x0:x1] |= nd.binary_fill_holes(nd.binary_closing(np.pad(fg[y0:y1, x0:x1], 20), iterations=CLOSE[id_]))[20:-20, 20:-20]
        out['n_' + id_] = dict(n=n, **pix3(a, f2, box))
print('const WZPIX2 = ' + json.dumps(out, ensure_ascii=False) + ';')
