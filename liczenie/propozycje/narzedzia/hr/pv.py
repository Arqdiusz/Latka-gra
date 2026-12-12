import sys, json; sys.path.insert(0,'/tmp/w/hr')
from prev import parse, render
from PIL import Image, ImageDraw
items=parse(sys.argv[1]); ids=sys.argv[2].split(','); S=int(sys.argv[4]) if len(sys.argv)>4 else 10
boxes=json.load(open('/tmp/w/boxes2.json')); cw=29*S+20
im=Image.new('RGB',(len(ids)*cw+10,cw*2+90),'white')
for k,id_ in enumerate(ids):
    f,(y0,x0,y1,x1)=boxes[id_]; c=Image.open('/mnt/user-data/uploads/'+f).convert('RGB').crop((x0,y0,x1,y1)); c.thumbnail((29*S,29*S)); im.paste(c,(10+k*cw,5))
    if id_ in items:
        o=render(items[id_])
        for y,r in enumerate(o):
            for x,v in enumerate(r):
                if v: ImageDraw.Draw(im).rectangle([10+k*cw+x*S, cw+10+y*S, 10+k*cw+x*S+S-1, cw+10+y*S+S-1], fill=v)
                elif (x+y)%2==0: ImageDraw.Draw(im).rectangle([10+k*cw+x*S, cw+10+y*S, 10+k*cw+x*S+S-1, cw+10+y*S+S-1], fill='#f4f4f4')
        for y,r in enumerate(o):
            for x,v in enumerate(r):
                if v:
                    for d in range(2):
                        im.putpixel((10+k*cw+x*2+d%2, 2*cw+20+y*2), tuple(int(v[i:i+2],16) for i in (1,3,5)))
                        im.putpixel((10+k*cw+x*2+d%2, 2*cw+21+y*2), tuple(int(v[i:i+2],16) for i in (1,3,5)))
im.save(sys.argv[3])
