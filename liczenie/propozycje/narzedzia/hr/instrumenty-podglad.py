# podgląd: wzór nad wynikiem
import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import render
from PIL import Image, ImageDraw
def preview(OUT, ids, fn, S=7):
    wz=Image.open('/tmp/w/in/wzory.png'); W=29*S+12
    im=Image.new('RGB',(len(ids)*W+12,128+29*S+30+70),'#fff8ea'); d=ImageDraw.Draw(im)
    for k,id_ in enumerate(ids):
        ORD=['i_akordeon','i_gitara','i_elektryczna','i_trabka','i_saksofon','i_rog','i_pianino','i_harfa','i_tuba']; j=ORD.index(id_)
        x=12+k*W; im.paste(wz.crop((j*128,0,j*128+128,128)),(x+(29*S-128)//2,4))
        if id_ not in OUT: continue
        g=render(OUT[id_]); 
        for y in range(29):
            for xx in range(29):
                col=g[y][xx] or '#ffffff'
                d.rectangle([x+xx*S,136+y*S,x+xx*S+S-1,136+y*S+S-1],fill=col)
        for y in range(29):
            for xx in range(29):
                if g[y][xx]: d.rectangle([x+xx*2+40,136+29*S+20+y*2,x+xx*2+41,136+29*S+21+y*2],fill=g[y][xx])
    im.save(fn)
