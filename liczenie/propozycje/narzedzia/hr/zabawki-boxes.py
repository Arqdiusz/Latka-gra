from PIL import Image
import numpy as np, json
spec={'1278edbb-7151.png':(2,2,['robot','domino','ksylofon','latawiec']),'4943279d-7152.png':(2,2,['hulajnoga','konik','samolot','wrotki']),'aefadd57-7153.png':(2,3,['klocki','lew','bak','koraliki','wiatraczek','piramidka']),'956869a4-7150.png':(1,2,['dino','kij'])}
B={}
for f,(c,r,names) in spec.items():
    im=Image.open('up/'+f).convert('L'); a=np.array(im)<180; H,W=a.shape
    for k,n in enumerate(names):
        i,j=k%c,k//c; sub=a[j*H//r:(j+1)*H//r, i*W//c:(i+1)*W//c]
        ys,xs=np.nonzero(sub); y0,y1=ys.min()+j*H//r,ys.max()+j*H//r; x0,x1=xs.min()+i*W//c,xs.max()+i*W//c
        s=max(y1-y0,x1-x0)+12; cy,cx=(y0+y1)//2,(x0+x1)//2
        B[n]=[f,[int(v) for v in (cy-s//2,cx-s//2,cy+s//2,cx+s//2)]]
json.dump(B,open('zab-boxes.json','w')); print(B)
