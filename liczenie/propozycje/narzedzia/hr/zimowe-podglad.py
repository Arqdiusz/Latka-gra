import sys
sys.path.insert(0,'/tmp/w/hr'); from prev import parse, render
from PIL import Image, ImageDraw
ORD=['z_bombka','z_sniezynka','z_ostrokrzew','z_laska','z_wieniec','z_balwan','z_sweter','z_dzwonki','z_prezent','z_choinka','z_skarpety','z_lampki']
items=parse(sys.argv[1]); only=sys.argv[3].split(',') if len(sys.argv)>3 else ORD
wz=Image.open('/tmp/w/in/zimowe-wzory.png'); S=7; W=29*S+12
im=Image.new('RGB',(len(only)*W+12,128+29*S+100),'#fff8ea'); d=ImageDraw.Draw(im)
for k,id_ in enumerate(only):
    j=ORD.index(id_); x=12+k*W
    im.paste(wz.crop((j*128,0,j*128+128,128)),(x+(29*S-128)//2,4))
    if id_ not in items: continue
    it=items[id_]; h=len(it['g']); w=max(map(len,it['g']))
    if max(h,w)>27: print(id_,'ZA DUŻE',w,h)
    g=render(it)
    for y in range(29):
        for xx in range(29):
            d.rectangle([x+xx*S,136+y*S,x+xx*S+S-1,136+y*S+S-1],fill=g[y][xx] or '#ffffff')
    for bg,ox,z in (('#ffffff',10,2),('#bfe3f7',90,2)):
        d.rectangle([x+ox-2,136+29*S+12,x+ox+29*z+2,136+29*S+14+29*z],fill=bg)
        for y in range(29):
            for xx in range(29):
                if g[y][xx]: d.rectangle([x+ox+xx*z,136+29*S+13+y*z,x+ox+xx*z+z-1,136+29*S+13+y*z+z-1],fill=g[y][xx])
im.save(sys.argv[2])
