from PIL import Image
import json
src = Image.open("arkusz-boisko.png").convert("RGB")
W,H = src.size; cell = W//4
names = ["pacholek","rekawica","medal","bramka","getry","korek","reka","koszulka","pilka","megafon","puchar","stoper"]
out = {}
for i,nm in enumerate(names):
    cx,cy = (i%4)*cell, (i//4)*cell
    t = src.crop((cx+8, cy+8, cx+cell-8, cy+cell-8))
    px = t.load(); w,h = t.size
    bg = px[0,0]
    isbg = lambda c: all(abs(c[k]-bg[k])<22 for k in range(3))
    xs=[];ys=[]
    for y in range(h):
        for x in range(w):
            if not isbg(px[x,y]): xs.append(x);ys.append(y)
    ob = t.crop((min(xs),min(ys),max(xs)+1,max(ys)+1)).convert("RGBA")
    d = ob.load()
    for y in range(ob.size[1]):
        for x in range(ob.size[0]):
            r,g,b,a = d[x,y]
            if isbg((r,g,b)): d[x,y]=(0,0,0,0)
    ow,oh = ob.size; s = 23/max(ow,oh)
    nw,nh = max(1,round(ow*s)), max(1,round(oh*s))
    sm = ob.resize((nw,nh), Image.BOX)
    # kwantyzacja do 8 kolorów (tylko piksele nieprzezroczyste)
    rgb = Image.new("RGB",(nw,nh),(255,255,255)); rgb.paste(sm,(0,0),sm)
    q = rgb.quantize(colors=7, method=Image.MEDIANCUT, dither=Image.NONE).convert("RGB")
    qp = q.load(); ap = sm.load()
    grid=[[None]*29 for _ in range(29)]
    ox,oy=(29-nw)//2,(29-nh)//2
    for y in range(nh):
        for x in range(nw):
            if ap[x,y][3]>120:
                r,g,b = qp[x,y]
                grid[oy+y][ox+x] = "#%02x%02x%02x"%(r,g,b)
    # czarny kontur 1 px dookoła
    g2=[r[:] for r in grid]
    for y in range(29):
        for x in range(29):
            if grid[y][x]: continue
            if any(0<=y+dy<29 and 0<=x+dx<29 and grid[y+dy][x+dx] for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))):
                g2[y][x]="#000000"
    out[nm]=g2
open("/tmp/work/konw.json","w").write(json.dumps(out)); print("ok")
