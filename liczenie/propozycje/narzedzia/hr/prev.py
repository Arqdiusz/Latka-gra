# podgląd ręcznych rysunków: plik .txt z blokami "== id" / "pal x=#hex ..." / wiersze
import sys, json, re
from PIL import Image
sys.path.insert(0,'/tmp/w/pix')
def parse(fn):
    items={}; cur=None
    for line in open(fn):
        line=line.rstrip('\n')
        if line.startswith('== '): cur=line[3:].strip(); items[cur]={'pal':{},'g':[]}
        elif line.startswith('pal '):
            for t in line[4:].split(): k,v=t.split('='); items[cur]['pal'][k]=v
        elif cur and line.strip() and not line.startswith('//'): items[cur]['g'].append(line.split()[-1] if ' ' in line.strip() else line)
    return items
def lum(h): r,g,b=[int(h[i:i+2],16) for i in (1,3,5)]; return .3*r+.59*g+.11*b
def mix(h,o,t):
    a=[int(h[i:i+2],16) for i in (1,3,5)]; b=[int(o[i:i+2],16) for i in (1,3,5)]
    return '#%02x%02x%02x'%tuple(round(x+(y-x)*t) for x,y in zip(a,b))
def render(it,N=29):
    g=it['g']; H=len(g); W=max(len(r) for r in g)
    G=[[None]*N for _ in range(N)]; flat=set(); LINES=set()
    oy=(N-H)//2; ox=(N-W)//2
    for y,r in enumerate(g):
        for x,c in enumerate(r):
            if c=='%': LINES.add((oy+y,ox+x)); continue
            if c=='.' or c==' ': continue
            col='#000000' if c=='#' else it['pal'][c]
            G[oy+y][ox+x]=col
            if c=='#' or c.isupper(): flat.add((oy+y,ox+x))
    at=lambda x,y: None if x<0 or y<0 or x>=N or y>=N else G[y][x]
    out=[r[:] for r in G]
    for y in range(N):
        for x in range(N):
            v=G[y][x]
            if not v or (y,x) in flat or lum(v)<60: continue
            w=lum(v)>235
            if not at(x+1,y) or not at(x,y+1): out[y][x]=mix(v,'#000000',.13 if w else .26)
            elif not at(x+2,y): out[y][x]=mix(v,'#000000',.06 if w else .13)
            elif not at(x-1,y) or not at(x,y-1): out[y][x]=v if w else mix(v,'#ffffff',.32)
    for y in range(N):
        for x in range(N):
            if not G[y][x] and any([at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)]): out[y][x]='#000000'
    for (y,x) in LINES: out[y][x]='#000000'
    return out
if __name__=='__main__':
    items=parse(sys.argv[1]); ids=sys.argv[2].split(','); S=6
    boxes=json.load(open('/tmp/w/boxes2.json'))
    im=Image.new('RGB',(len(ids)*190+10,390),'white')
    for k,id_ in enumerate(ids):
        f,(y0,x0,y1,x1)=boxes[id_]; c=Image.open('/mnt/user-data/uploads/'+f).convert('RGB').crop((x0,y0,x1,y1)); c.thumbnail((174,174)); im.paste(c,(10+k*190,5))
        if id_ in items:
            o=render(items[id_])
            for y,r in enumerate(o):
                for x,v in enumerate(r):
                    if v:
                        for dy in range(S):
                            for dx in range(S): im.putpixel((10+k*190+x*S+dx,200+y*S+dy),tuple(int(v[i:i+2],16) for i in (1,3,5)))
    im.save(sys.argv[3])
