import sys
from PIL import Image
import numpy as np
U='/mnt/user-data/uploads/'
files=['bff7cbca-7145.png','56764a12-7146.png','b12585d0-7147.png','25f396b0-7148.png','69add341-7149.png']
names=[['bombka','sniezynka','ostrokrzew','ciastko'],['renifer','pingwin','laska','pierniczek'],['wieniec','balwan','sweter','dzwonki'],['chatka','lampki','prezent','galazka'],['lisek','choinka','skarpety','cukierek']]
out={}
for f,nm in zip(files,names):
    im=Image.open(U+f).convert('RGB'); a=np.asarray(im).astype(int)
    m=(a.sum(2)<720)
    H,W=m.shape; print(f)
    for qi,k in enumerate(nm):
        qy,qx=qi//2,qi%2
        sub=m[qy*H//2:(qy+1)*H//2, qx*W//2:(qx+1)*W//2]
        ys,xs=np.nonzero(sub); y0,y1,x0,x1=ys.min()+qy*H//2-6,ys.max()+qy*H//2+7,xs.min()+qx*W//2-6,xs.max()+qx*W//2+7
        c=im.crop((x0,y0,x1,y1)); s=max(c.size); sq=Image.new('RGB',(s,s),'white'); sq.paste(c,((s-c.size[0])//2,(s-c.size[1])//2))
        out[k]=sq.resize((128,128),Image.LANCZOS)
ids=sys.argv[1].split(',')
strip=Image.new('RGB',(128*len(ids),128),'white')
for i,k in enumerate(ids): strip.paste(out[k],(i*128,0))
strip.save(sys.argv[2])
