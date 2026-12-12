import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import parse
N={'zm_jelen':'Jelonek','zm_los':'Łoś','zm_lis':'Lisek','zm_sowa':'Sówka','zm_pingwin':'Pingwinek','zm_mis':'Miś','zm_jez':'Jeżyk','zm_zajac':'Zajączek','z_jez':'Jeżyk'}
V={'z_jez':8}
it=parse(sys.argv[1]); out={k:{'n':N[k],'v':V.get(k,1),'pal':it[k]['pal'],'g':it[k]['g']} for k in N}
js='''// Zimowe pupile: główki zwierząt w czapkach, szalikach i nausznikach, rysowane ręcznie (siatka 29) według wzorów autora.
// Generator: narzedzia/hr/zima.py (+ zima_hand.py) → tojs_zima.py. Litery = kolory z pal, "#" = czarna linia, wielka litera = bez cieniowania.
const ZIMA = '''+json.dumps(out,ensure_ascii=False)+''';
Object.entries(ZIMA).forEach(([id, d]) => {
    RYS.push({ id, n: d.n, v: d.v, draw() {
        const P = PX.canvas(29), H = d.g.length, W = Math.max(...d.g.map((r) => r.length));
        const ox = Math.floor((29 - W) / 2), oy = Math.floor((29 - H) / 2);
        d.g.forEach((r, y) => [...r].forEach((c, x) => { if (c === ".") return; if (c === "#") P.set(ox + x, oy + y, "#000000", true); else P.set(ox + x, oy + y, d.pal[c], c !== c.toLowerCase()); }));
        return PX.finish(P, {});
    } });
});
'''
open('/home/user/Latka-gra/liczenie/propozycje/zima-rys.js','w').write(js)
