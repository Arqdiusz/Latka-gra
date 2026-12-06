# Usuwa wrysowaną miskę (i kropelki) z dawnych klatek picia a01 (5, 6, 11, 12) — zostaje sam piesek.
# W grze w to miejsce rysowana jest niebieska miska z mini gry (js/minigame-water.js, REGULY §90).
# Uruchom z katalogu repo: python3 source/drink/oczysc-klatki.py  → assets/sprites/drink/a01-N.png
from PIL import Image
import sys
SRC='assets/sprites/latka-animacje-01.webp'
im=Image.open(SRC).convert('RGBA')
def cell(f): return im.crop(((f-1)%6*128,(f-1)//6*128,((f-1)%6+1)*128,((f-1)//6+1)*128))
def bluish(c):
    r,g,b,a=c
    return a>40 and b>r+30 and b>=g-10
def dark(c):
    r,g,b,a=c
    return a>40 and r+g+b<150
def dogcol(c):
    r,g,b,a=c
    return a>40 and not bluish(c) and not dark(c)
out={}
for f in [5,6,11,12]:
    c=cell(f); p=c.load()
    # sylwetka miski: w wierszach 86..113 zakres x pikseli niebieskich (z marginesem na kontur)
    span={}
    for y in range(84,115):
        xs=[x for x in range(70,128) if bluish(p[x,y])]
        if xs: span[y]=(min(xs)-2,max(xs)+2)
    ys=sorted(span); top=ys[0]-2; bot=ys[-1]+2
    for y in range(top,ys[0]): span[y]=span[ys[0]]
    for y in range(ys[-1]+1,bot+1): span[y]=span[ys[-1]]
    inside=lambda x,y: y in span and span[y][0]<=x<=span[y][1]
    clean=c.copy(); cp=clean.load()
    over=Image.new('RGBA',c.size); op=over.load()
    for y in range(128):
        for x in range(128):
            px=p[x,y]
            if px[3]==0: continue
            grey=max(px[:3])-min(px[:3])<28 and 95<sum(px[:3])/3<225  # szare resztki kropelek (krawędzie)
            if bluish(px) or grey or (px[0]>170 and px[1]>200 and px[2]>230):  # woda, miska, kropelki, odblaski
                cp[x,y]=(0,0,0,0); continue
            if inside(x,y):
                if dark(px):
                    near=any(dogcol(p[x+dx,y+dy]) for dx in (-1,0,1) for dy in (-1,0,1) if 0<=x+dx<128 and 0<=y+dy<128)
                    nearb=any(bluish(p[x+dx,y+dy]) for dx in (-2,-1,0,1,2) for dy in (-2,-1,0,1,2) if 0<=x+dx<128 and 0<=y+dy<128)
                    if nearb and not near: cp[x,y]=(0,0,0,0); continue
                op[x,y]=px
    # zostaje tylko największe skupisko (piesek) — resztki konturu miski i kropelki znikają
    seen=set(); comps=[]
    for y0 in range(128):
        for x0 in range(128):
            if (x0,y0) in seen or cp[x0,y0][3]<40: continue
            comp=[];st=[(x0,y0)];seen.add((x0,y0))
            while st:
                x,y=st.pop();comp.append((x,y))
                for dx in (-1,0,1):
                    for dy in (-1,0,1):
                        q=(x+dx,y+dy)
                        if 0<=q[0]<128 and 0<=q[1]<128 and q not in seen and cp[q][3]>=40:
                            seen.add(q);st.append(q)
            comps.append(comp)
    comps.sort(key=len,reverse=True)
    keep=set(comps[0])
    for y in range(128):
        for x in range(128):
            if (x,y) not in keep:
                cp[x,y]=(0,0,0,0); op[x,y]=(0,0,0,0)
    out[f]=(clean,over,span,top,bot)
    clean.save(f'assets/sprites/drink/a01-{f}.png')
    print(f,'sylwetka y',top,bot,'x',min(v[0] for v in span.values()),max(v[1] for v in span.values()))
