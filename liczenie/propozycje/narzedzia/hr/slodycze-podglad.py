# podgląd: wzór nad wynikiem (render jak PX.finish)
import sys, json
sys.path.insert(0,'/tmp/w/hr'); from prev import render
from PIL import Image
items=json.load(open(sys.argv[1])); ids=list(items)
wz=Image.open('/tmp/w/wz.png'); S=6; K=29*S+12
order=['s_rozek','s_patyk','s_arbuz','s_puchar','s_piernik','s_ciastko','s_cukierek','s_czekolada','s_lizak','s_makaronik','s_galaretka','s_precel']
sel=[k for k in order if k in items]
im=Image.new('RGB',(len(sel)*K+10,140+K+130),'white')
for i,k in enumerate(sel):
    j=order.index(k); im.paste(wz.crop((j*128,0,j*128+128,128)),(10+i*K+(K-128)//2,5))
    o=render(items[k])
    for y,r in enumerate(o):
        for x,v in enumerate(r):
            if v:
                col=tuple(int(v[q:q+2],16) for q in (1,3,5))
                for dy in range(S):
                    for dx in range(S): im.putpixel((10+i*K+x*S+dx,140+y*S+dy),col)
                for bg,yy in (((255,255,255),140+K+5),((191,227,247),140+K+5+32)):
                    pass
    # mała wersja
    for row,bg in enumerate(((255,255,255),(191,227,247))):
        y0=140+K+2+row*32
        for yy in range(y0,y0+32):
            for xx in range(10+i*K,10+i*K+K): pass
im.save(sys.argv[2])
