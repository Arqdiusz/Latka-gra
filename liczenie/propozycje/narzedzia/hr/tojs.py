import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
NAMES={'n_truskawki':'Truskawka','n_wisnie':'Wiśnie','n_arbuz':'Arbuz','n_ananas':'Ananas','n_borowki':'Borówki','n_burak':'Burak','n_dynia':'Dynia','n_grzyby':'Grzyb'}
items={}
for f in sys.argv[1:]: items.update(parse(f))
out={k:dict({'pal':v['pal'],'g':v['g']}, **({'n':'Papryka '+k[-1]} if k.startswith('n_papryka_') else ({'n':NAMES[k]} if k in NAMES else {}))) for k,v in items.items()}
js='''// Owoce i warzywa rysowane ręcznie (siatka 29) według nowych wzorów autora. Generator: narzedzia/hr/*.py (dsl.py). Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const HRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(HRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n || (typeof WZPIX2 !== "undefined" && WZPIX2[id] ? WZPIX2[id].n : id), v: 2, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/owoce-rys.js','w').write(js)
