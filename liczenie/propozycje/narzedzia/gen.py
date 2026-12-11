import json, sys
sys.path.insert(0, '/tmp/w/pix')
from pix import load, comps, pixelize
U = '/mnt/user-data/uploads/'
veg = [('w_brokul','Brokuł','08677271-7089.png'),('w_papryka','Papryka','b3185d7d-7090.png'),('w_marchewka','Marchewka','dfe168fc-7091.png'),('w_cytryna','Cytryna','d28a1064-7092.png'),('w_pomidor','Pomidor','0165a6bb-7093.png'),('w_kukurydza','Kukurydza','ee357cd5-7094.png'),('w_cebula','Cebula','031b095f-7095.png'),('w_kalafior','Kalafior','93d25dcd-7096.png')]
sheets = {'30aeb6fb-7097.png': [('o_malina','Malina'),('o_truskawka','Truskawka'),('o_truspol','Połówka truskawki'),('o_arbuz','Arbuz'),('o_arbuzpol','Połówka arbuza'),('o_kawalek','Kawałek arbuza')],
 'b57decaa-7098.png': [('o_ananas','Ananas'),('o_krazek','Krążek ananasa'),('o_smoczy','Smoczy owoc'),('o_smoczypol','Połówka smoczego owocu')],
 'fedfe4c9-7099.png': [('o_pomarancza','Pomarańcza'),('o_winogrono','Winogrona'),('o_cytryna','Cytryna'),('o_kiwi','Kiwi')],
 '6caf7850-7100.png': [('o_grejpfrut','Grejpfrut'),('o_jablko','Jabłko'),('o_gruszka','Gruszka'),('o_awokado','Awokado'),('o_banan','Banan'),('o_borowki','Borówki')]}
T = int(sys.argv[1]) if len(sys.argv) > 1 else 24
out = {}
for id_, n, f in veg:
    a, fg = load(U + f); c = comps(fg); box = max(c, key=lambda b: (b[2]-b[0])*(b[3]-b[1]))
    out[id_] = dict(n=n, **pixelize(a, fg, box, T))
for f, names in sheets.items():
    a, fg = load(U + f)
    for (id_, n), box in zip(names, comps(fg)):
        out[id_] = dict(n=n, **pixelize(a, fg, box, T, k=6, dth=48, kth=0.26))
print('const WZPIX = ' + json.dumps(out, ensure_ascii=False) + ';')
