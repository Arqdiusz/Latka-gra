import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
NAMES={'k_saturn':'Saturn','k_rakieta':'Rakieta','k_ksiezyc':'Księżyc','k_slonce':'Słońce','k_kosmita':'Kosmita','k_ufo':'UFO','k_teleskop':'Teleskop','k_gwiazda':'Spadająca gwiazda'}
items=parse(sys.argv[1])
out={k:{'n':NAMES[k],'pal':v['pal'],'g':v['g']} for k,v in items.items()}
js='''// Kosmos rysowany ręcznie (siatka 29) według wzorów autora. Generator: narzedzia/hr/kosmos.py + tojs_kosmos.py. Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const KRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(KRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/kosmos-rys.js','w').write(js)
