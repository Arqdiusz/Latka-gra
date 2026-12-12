# zimowe.py → /tmp/zs/zimowe.txt → zimowe-skarby-rys.js (uruchom: python3 zimowe.py; python3 tojs_zimowe.py /tmp/zs/zimowe.txt)
import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
N={'z_bombka':'Bombka','z_sniezynka':'Śnieżynka','z_ostrokrzew':'Ostrokrzew','z_laska':'Cukrowa laska','z_wieniec':'Wieniec','z_balwan':'Bałwanek','z_sweter':'Sweter','z_dzwonki':'Dzwonki','z_prezent':'Prezent','z_choinka':'Choinka','z_skarpety':'Skarpety','z_lampki':'Lampki'}
it=parse(sys.argv[1]); out={k:{'n':N[k],'pal':it[k]['pal'],'g':it[k]['g']} for k in N}
js='''// Zimowe skarby (siatka 29) według wzorów autora, propozycja — w grze nieużywane. Generator: narzedzia/hr/zimowe.py → tojs_zimowe.py.
// Litery = kolory z pal, "#" = czarna linia, "%" = cienka czarna kreska bez konturu, wielka litera = bez cieniowania.
const ZSRYS = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(ZSRYS).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: 1, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2), lines = [];
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "%") { lines.push([ox + x, oy + y]); return; } if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        let x0 = 29, y0 = 29, x1 = -1, y1 = -1;
        P.g.forEach((r, y) => r.forEach((v, x) => { if (v) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
        const sx = Math.floor((28 - x1 - x0) / 2), sy = Math.floor((28 - y1 - y0) / 2);
        const out = PX.finish(P, {});
        lines.forEach(([x, y]) => { if (out[y + sy] && x + sx >= 0 && x + sx < 29) out[y + sy][x + sx] = "#000000"; });
        return out;
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/zimowe-skarby-rys.js','w').write(js)
