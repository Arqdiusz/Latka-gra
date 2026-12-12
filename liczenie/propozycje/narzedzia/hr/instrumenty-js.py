# instrumenty.py → instrumenty-rys.js (uruchom: python3 instrumenty.py, potem ten plik)
import sys, json
d = json.load(open('/tmp/w/in/instr.json'))
N = {'i_akordeon': 'Akordeon', 'i_gitara': 'Gitara', 'i_elektryczna': 'Gitara elektryczna', 'i_trabka': 'Trąbka', 'i_saksofon': 'Saksofon', 'i_rog': 'Róg', 'i_pianino': 'Fortepian', 'i_harfa': 'Harfa'}
out = {k: {'n': N[k], 'pal': d[k]['pal'], 'g': d[k]['g']} for k in N}
for k in N:
    h, w = len(d[k]['g']), max(map(len, d[k]['g'])); print(k, w, 'x', h, 'ZA DUŻE' if max(h, w) > 27 else '')
js = '''// Instrumenty bez perkusji (siatka 29) według wzorów autora, propozycja — w grze nieużywane. Generator: narzedzia/hr/instrumenty.py (dsl.py), potem instrumenty-js.py. Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const INRYS = ''' + json.dumps(out, ensure_ascii=False) + ''';
Object.entries(INRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/instrumenty-rys.js', 'w').write(js)
