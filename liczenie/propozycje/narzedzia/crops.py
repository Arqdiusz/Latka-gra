import sys, json
sys.path.insert(0, '/tmp/w/pix')
from pix import load, comps
from PIL import Image
exec(open('/tmp/w/pix/gen.py').read().split('T = int')[0])
boxes = {}
for id_, n, f in veg:
    a, fg = load(U + f); c = comps(fg); boxes[id_] = (f, max(c, key=lambda b: (b[2]-b[0])*(b[3]-b[1])))
for f, names in sheets.items():
    a, fg = load(U + f)
    for (id_, n), b in zip(names, comps(fg)): boxes[id_] = (f, b)
def strip(ids, out):
    CW = 212; W = 20 + len(ids) * CW
    im = Image.new('RGB', (W, 212), (255, 248, 234))
    for k, id_ in enumerate(ids):
        f, (y0, x0, y1, x1) = boxes[id_]
        c = Image.open(U + f).convert('RGB').crop((x0, y0, x1, y1)); c.thumbnail((180, 180), Image.LANCZOS)
        cell = Image.new('RGB', (192, 192), 'white'); cell.paste(c, ((192 - c.width) // 2, (192 - c.height) // 2))
        im.paste(cell, (20 + k * CW, 10))
    im.save(out)
G = json.loads(sys.argv[1])
for name, ids in G.items(): strip(ids, '/tmp/w/src-' + name + '.png')
