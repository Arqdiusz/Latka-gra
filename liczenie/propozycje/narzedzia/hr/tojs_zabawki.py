import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
NAMES={'t_robot':'Robot','t_latawiec':'Latawiec','t_konik':'Konik na biegunach','t_klocki':'Klocki','t_piramidka':'Piramidka','t_wiatraczek':'Wiatraczek','t_dino':'Dinozaur','t_samolot':'Samolocik'}
items=parse(sys.argv[1])
out={k:{'n':NAMES[k],'pal':v['pal'],'g':v['g']} for k,v in items.items()}
js='''// Zabawki rysowane piksel po pikselu (siatka 29) według wzorów autora. Generator: narzedzia/hr/zabawki.py → zabawki.txt + tojs_zabawki.py. Litery = kolory z pal, "#" = czarna linia, "%" = cienka czarna kreska bez konturu (sznurek), wielka litera = bez cieniowania.
const ZABRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(ZABRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2), lines = [];
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "%") { lines.push([ox + x, oy + y]); return; } if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        let x0 = 29, y0 = 29, x1 = -1, y1 = -1;
        P.g.forEach((r, y) => r.forEach((v, x) => { if (v) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
        const sx = Math.floor((28 - x1 - x0) / 2), sy = Math.floor((28 - y1 - y0) / 2);   // to samo przesunięcie co w PX.finish
        const out = PX.finish(P, {});
        lines.forEach(([x, y]) => { if (out[y + sy] && x + sx >= 0 && x + sx < 29) out[y + sy][x + sx] = "#000000"; });
        return out;
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/zabawki-rys.js','w').write(js)
