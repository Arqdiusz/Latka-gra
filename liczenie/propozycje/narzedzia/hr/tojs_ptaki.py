import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
NAMES={'p_sowa':'Sowa','p_tukan':'Tukan','p_pingwin':'Pingwin A','p_pingwinB':'Pingwin B','p_ara':'Ara','p_kogut':'Kogut','p_labedz':'Łabędź','p_kaczka':'Kaczka','p_pelikan':'Pelikan'}
items=parse(sys.argv[1])
out={k:{'n':NAMES[k],'pal':v['pal'],'g':v['g']} for k,v in items.items()}
js='''// Ptaki rysowane ręcznie piksel po pikselu (siatka 29) według wzorów autora. Generator: narzedzia/hr/ptaki.txt + tojs_ptaki.py. Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const PRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(PRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/ptaki-rys.js','w').write(js)
