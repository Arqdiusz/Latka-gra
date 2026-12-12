import sys, json
sys.path.insert(0, '/tmp/w/hr')
from prev import parse, render
from PIL import Image
B = json.load(open('/tmp/w/ptaki-boxes.json'))
items = parse(sys.argv[1]); ids = sys.argv[2].split(','); S = int(sys.argv[4]) if len(sys.argv)>4 else 7; N = 29; CW = N * S + 16
im = Image.new('RGB', (len(ids) * CW + 10, 2 * CW + 10), 'white')
for k, id_ in enumerate(ids):
    f, (y0, x0, y1, x1) = B[id_.split('_')[1]]
    c = Image.open('/mnt/user-data/uploads/' + f).convert('RGB').crop((x0, y0, x1, y1)).resize((N * S - 10, N * S - 10)); im.paste(c, (10 + k * CW + 5, 10))
    if id_ in items:
        o = render(items[id_])
        for y, r in enumerate(o):
            for x, v in enumerate(r):
                if v:
                    col = tuple(int(v[i:i + 2], 16) for i in (1, 3, 5))
                    for dy in range(S):
                        for dx in range(S): im.putpixel((10 + k * CW + x * S + dx, CW + 10 + y * S + dy), col)
im.save(sys.argv[3])
