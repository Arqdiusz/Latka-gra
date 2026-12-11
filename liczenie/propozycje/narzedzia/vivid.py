# Żywe kolory: każdy piksel → najbliższy kolor z ręcznej palety przedmiotu; samotne czarne piksele usuwane (poza tymi z kropkami)
import json, sys
from collections import Counter
PAL = {
 'w_brokul': ['#2f9a6a', '#a8d04a'], 'w_papryka': ['#ff4f86', '#e0306a', '#4caf50'], 'w_marchewka': ['#ff7a2e', '#6cc84a'],
 'w_cytryna': ['#ffb22e', '#ffc93c', '#ffe9a0', '#ffffff'], 'w_pomidor': ['#ff4a5a', '#3faa5a'],
 'w_kukurydza': ['#ffc93c', '#4cc070', '#2e9a58'], 'w_cebula': ['#a8359a', '#ffc3e6', '#ffffff'],
 'w_kalafior': ['#fff0e0', '#3faa6a', '#2a8050'],
 'o_jablko': ['#ff4a4a', '#8a5530', '#5cc84a'], 'o_gruszka': ['#6cd060', '#8a5530', '#5cc84a'], 'o_banan': ['#ffd23f', '#8a5530'],
 'o_pomarancza': ['#ff9a2a', '#8a5530', '#5cc84a'], 'o_truskawka': ['#ff3f5f', '#ffe9a0', '#4cc070'], 'o_malina': ['#ff4a7a', '#4cc070'],
 'o_winogrono': ['#a860e0', '#5cc84a'], 'o_borowki': ['#4a50d8', '#2a2a9a'],
 'o_ananas': ['#ffaa2e', '#d9761a', '#4cc070'], 'o_krazek': ['#ffaa2e', '#ffd65a', '#ffffff'], 'o_arbuz': ['#4cc070', '#2e8a50'],
 'o_kawalek': ['#ff4a6a', '#4cc070', '#f4f8d8'], 'o_kiwi': ['#9a6040', '#a8d84a', '#fff3b0'], 'o_awokado': ['#3e9a40', '#d8f07a', '#a0603a'],
 'o_smoczy': ['#ff3f7a', '#5cc84a'], 'o_grejpfrut': ['#ffa63c', '#fff0d0', '#ff5a5a', '#ff9a90'],
 'o_truspol': ['#ff3f5f', '#ffb0c0', '#4cc070', '#ffffff'], 'o_arbuzpol': ['#ff4a6a', '#4cc070', '#f4f8d8'],
 'o_smoczypol': ['#ff3f7a', '#ffffff', '#5cc84a'], 'o_cytryna': ['#ffc93c', '#5cc84a', '#8a5530'],
}
DOTS = {'w_brokul', 'o_kawalek', 'o_kiwi', 'o_smoczypol', 'o_arbuzpol', 'o_truspol', 'w_cytryna', 'o_borowki'}
rgb = lambda h: (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))
def near(c, pal):
    r, g, b = rgb(c)
    def d(p):
        R, G, B = rgb(p); rm = (r + R) / 2
        return (2 + rm / 256) * (r - R) ** 2 + 4 * (g - G) ** 2 + (2 + (255 - rm) / 256) * (b - B) ** 2
    return min(pal, key=d)
s = open(sys.argv[1]).read(); D = json.loads(s[s.index('{'):s.rindex('}') + 1])
for id_, d in D.items():
    pal = PAL[id_]; g = d['g']; H, W = d['h'], d['w']
    g = [[(None if v is None else 'K' if v == 'K' else near(v, pal)) for v in r] for r in g]
    if id_ not in DOTS:
        g2 = [r[:] for r in g]
        for j in range(H):
            for i in range(W):
                if g[j][i] != 'K': continue
                nb = [g[jj][ii] for jj in range(j-1, j+2) for ii in range(i-1, i+2) if (jj, ii) != (j, i) and 0 <= jj < H and 0 <= ii < W]
                if nb.count('K') == 0:
                    c = Counter(x for x in nb if x not in (None, 'K'))
                    if c: g2[j][i] = c.most_common(1)[0][0]
        g = g2
    if id_ == 'o_krazek': g = [[(None if v == '#ffffff' else v) for v in r] for r in g]
    d['g'] = g; d['pal'] = pal
print('const WZPIX = ' + json.dumps(D, ensure_ascii=False) + ';')
