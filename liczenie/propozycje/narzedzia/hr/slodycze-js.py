import json
d=json.load(open('/tmp/w/sl.json'))
N={'s_rozek':'Lody w rożku','s_patyk':'Lody na patyku','s_arbuz':'Arbuzowy lód','s_puchar':'Puchar lodów','s_piernik':'Pierniczek','s_ciastko':'Ciastko','s_cukierek':'Cukierek','s_czekolada':'Czekolada','s_lizak':'Lizak','s_makaronik':'Makaroniki','s_galaretka':'Galaretka','s_precel':'Precel'}
out={k:{'n':N[k],'pal':d[k]['pal'],'g':d[k]['g']} for k in N}
for k in N:
    h,w=len(d[k]['g']),max(map(len,d[k]['g'])); print(k,w,'x',h,'ZA DUŻE' if max(h,w)>27 else '')
js='''// Słodycze (siatka 29) według wzorów autora, propozycja — w grze nieużywane. Generator: narzedzia/hr/slodycze.py (dsl.py), potem slodycze-js.py. Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const SLRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(SLRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/slodycze-rys.js','w').write(js)
