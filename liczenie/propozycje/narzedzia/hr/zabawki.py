import sys, math
sys.path.insert(0,'/tmp/w/hr'); sys.path.insert(0,__import__('os').path.dirname(__file__))
from dsl import C
OUT=[]
def emit(id_, pal, rows):
    OUT.append('== '+id_); OUT.append('pal '+pal); OUT.extend(rows)
def poly_in(p,poly):
    x,y=p; c=False
    for i in range(len(poly)):
        x1,y1=poly[i]; x2,y2=poly[i-1]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
def fillpoly(c,poly,ch):
    for y in range(c.H):
        for x in range(c.W):
            if poly_in((x+.5,y+.5),poly): c.set(x,y,ch)
def spans(c,sp,ch):
    for y,(a,b) in sp.items():
        for x in range(a,b+1): c.set(x,y,ch)

# --- robot (ręcznie)
emit('t_robot','r=#e8473d R=#ff8a7a y=#ffd23f Y=#fff2a0 o=#ff9a2a O=#ffb060 b=#3b84d0', '''
.......rrrrrrrrrrrrr.......
......rRRRRrrrrrrrrrr......
......rrr###rrr###rrr......
......rr#yyy#r#yyy#rr......
.bb.oorr#y#y#r#y#y#rroo.bb.
bbb##orr#yyy#r#yyy#rro##bbb
.bb.oorrr###rrr###rrroo.bb.
......rrrrrrrrrrrrrrr......
......rrrr#OOOOO#rrrr......
.......rrrrrrrrrrrrr.......
...........bbbbb...........
..bbboyyyyyyyyyyyyyyyobbb..
..bbb.yYYYyyyyyyyyyyy.bbb..
..bbb.yy###########yy.bbb..
..bbb.yyyyyyyyyyyyyyy.bbb..
..bbb.yy###########yy.bbb..
..bbb.yyyyyyyyyyyyyyy.bbb..
..bbb.yy###########yy.bbb..
..bbb.yyyyyyyyyyyyyyy.bbb..
..b.b..bbbb.....bbbb..b.b..
.......bbbb.....bbbb.......
.......bbbb.....bbbb.......
......rrrrrr...rrrrrr......
......rrrrrr...rrrrrr......
'''.strip().split('\n'))

# --- latawiec
c=C(27,27)
T,L,R,B=(9,0.5),(1,9.5),(20.5,4.5),(13.5,17.5)
def side(a,b,p): return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
for y in range(27):
    for x in range(27):
        p=(x+.5,y+.5)
        if poly_in(p,[T,R,B,L]):
            s1=side(T,B,p)>0; s2=side(L,R,p)>0
            c.set(x+2,y,'p' if s1==s2 else 'v')
g=c.g
def ln(a,b):
    n=60
    for i in range(n+1):
        x=a[0]+(b[0]-a[0])*i/n; y=a[1]+(b[1]-a[1])*i/n
        if g[int(y)][int(x)+2]!='.': g[int(y)][int(x)+2]='#'
ln((9,0.6),(13.4,17.4)); ln((1.6,9.4),(20.0,4.6))
for x,y,ch in [(x,y,'g') for y in (6,7,9,10) for x in (22,23,24)]+[(23,8,'G')]+[(x,y,'g') for y in (10,11,13,14) for x in (1,2,3)]+[(2,12,'G')]+[
               (12,19,'g'),(13,19,'g'),(12,20,'g'),(13,20,'g'),(12,21,'g'),(13,21,'g'),(14,20,'G'),(15,19,'g'),(16,19,'g'),(15,20,'g'),(16,20,'g'),(15,21,'g'),(16,21,'g')]:
    c.set(x,y,ch)
for x,y in [(14,18),(14,19),(14,21),(14,22),(15,23),(15,23),(16,24),(17,25),(18,25),(19,24),(20,23),(21,23),(22,24),(22,25),(23,26)]:
    c.set(x,y,'%')
emit('t_latawiec','p=#ff6fa8 v=#9b6be0 g=#4caf50 G=#2e8b3a',c.txt())

# --- konik na biegunach
c=C(27,27)
# płoza
for y in range(27):
    for x in range(27):
        d=math.hypot(x+.5-13.5,y+.5-3.2)
        if 18.0<=d<=20.2 and y>=16: c.set(x,y,'r')
spans(c,{15:(7,9),16:(6,8),17:(6,8),18:(5,7),19:(5,7)},'h')
spans(c,{15:(17,19),16:(18,20),17:(18,20),18:(19,21),19:(19,21)},'h')
body_ = {0:(7,7),1:(6,8),2:(4,9),3:(2,10),4:(1,10),5:(0,11),6:(0,11),7:(1,4),8:(6,12),9:(6,21),10:(6,21),11:(6,21),12:(6,21),13:(7,21),14:(7,20)}
spans(c,body_,'h'); spans(c,{7:(6,12)},'h')
spans(c,{1:(9,9),2:(10,10),3:(11,11),4:(11,12),5:(12,12),6:(12,13),7:(13,13),8:(13,14)},'m')  # grzywa
spans(c,{4:(21,23),5:(20,24),6:(20,20),7:(20,20),6.5:(0,-1)},'m')
spans(c,{6:(23,24),7:(23,24),8:(23,24),9:(23,24),10:(23,23)},'m')  # ogon
spans(c,{8:(13,18),9:(13,18),10:(13,18),11:(14,17),12:(14,17)},'s')  # siodło
c.set(5,4,'#'); c.set(1,6,'#'); spans(c,{8:(2,4)},'#')
for x in range(13,19): c.set(x,7,'#')
emit('t_konik','h=#f0b86a m=#ff6fa8 s=#4caf50 r=#e8473d k=#ff8a7a',c.txt())

# --- klocki
c=C(27,27)
for i in range(7): spans(c,{i:(7-i,10+i)},'g')
spans(c,{7:(1,16)},'#')
spans(c,{8:(1,16),9:(1,16),10:(1,16)},'v')
spans(c,{9:(7,10),10:(6,11)},'.'); c.set(8,8,'.'); c.set(9,8,'.')
spans(c,{11:(1,5)},'#'); spans(c,{11:(12,16)},'#')
for y in range(12,20): spans(c,{y:(1,5)},'y'); spans(c,{y:(12,16)},'y')
for i,(a,b) in enumerate([(21,22),(20,23),(19,24),(18,25)]): spans(c,{8+i:(a,b)},'r')
spans(c,{12:(18,25)},'#')
for y in range(13,20): spans(c,{y:(18,25)},'o')
spans(c,{14:(20,23),17:(20,23)},'#'); spans(c,{15:(19,19),16:(19,19)},'#'); spans(c,{15:(24,24),16:(24,24)},'#')
spans(c,{15:(20,23),16:(20,23)},'W')
spans(c,{20:(0,26)},'#')
for y in (21,22): spans(c,{y:(0,8)},'b'); spans(c,{y:(10,17)},'r'); spans(c,{y:(19,26)},'G')
c.set(9,21,'#'); c.set(9,22,'#'); c.set(18,21,'#'); c.set(18,22,'#')
emit('t_klocki','g=#4caf50 G=#4caf50 v=#9b6be0 y=#ffd23f r=#e8473d o=#ff9a2a b=#3b84d0 W=#ffffff',c.txt())

# --- piramidka
c=C(27,27)
spans(c,{0:(12,14),1:(11,15),2:(11,15),3:(12,14)},'o')
spans(c,{4:(13,13),5:(13,13)},'w')
cols=['r','y','g','b','v']; y=6
for k,ch in enumerate(cols):
    hw=[5,7,8,9,10][k]
    spans(c,{y:(13-hw+1,13+hw-1),y+1:(13-hw,13+hw),y+2:(13-hw+1,13+hw-1)},ch)
    if k<4: spans(c,{y+3:(13-hw+1,13+hw-1)},'#')
    y+=4 if k<4 else 0
    y+=0
emit('t_piramidka','o=#ff9a2a w=#c98a55 r=#e8473d y=#ffd23f g=#4caf50 b=#3b84d0 v=#9b6be0',c.txt())

# --- wiatraczek
c=C(27,27)
spans(c,{y:(12,13) for y in range(9,27)},'w')
cx,cy,S=13.5,9.5,9.5
base=[(0,0),(0,-S),(-S,-S)]
for k,ch in enumerate(['r','b','y','g']):
    pts=[]
    for x,y in base:
        for _ in range(k): x,y=-y,x
        pts.append((cx+x,cy+y))
    fillpoly(c,pts,ch)
    fp=[]
    for x,y in [(0,0),(-S*.8,-S*.8),(-S*.55,0)]:
        for _ in range(k): x,y=-y,x
        fp.append((cx+x,cy+y))
    fillpoly(c,fp,ch.upper())
spans(c,{8:(13,14),9:(12,15),10:(12,15),11:(13,14)},'W')
emit('t_wiatraczek','r=#e8473d R=#a7332d b=#3b84d0 B=#25599a y=#ffd23f Y=#e0a020 g=#4caf50 G=#2e8b3a W=#ffffff w=#c98a55',c.txt())

# --- dinozaur
c=C(27,27)
D={2:(3,12),3:(2,13),4:(1,14),5:(1,14),6:(1,15),7:(1,15),8:(1,15),9:(2,15),10:(7,15),11:(7,16),12:(6,16),13:(5,16),14:(5,17),15:(4,17),16:(4,18),17:(4,18),18:(4,19),19:(4,20),20:(4,21),21:(4,23),22:(5,25),23:(3,26)}
spans(c,D,'d')
for x0 in (5,9): spans(c,{1:(x0,x0+2),0:(x0+1,x0+1)},'o')
for r in (4,8,12,16,19):
    e=D[r][1]; spans(c,{r-1:(e+1,e+1),r:(e+1,e+2),r+1:(e+1,e+1)},'o')
e=D[21][1]; spans(c,{20:(e,e)},'o')
spans(c,{3:(9,11),7:(9,11)},'#'); spans(c,{4:(8,8),5:(8,8),6:(8,8),4.1:(0,-1)},'#'); spans(c,{4:(12,12),5:(12,12),6:(12,12)},'#')
spans(c,{4:(9,11),6:(9,11)},'W'); c.set(9,5,'W'); c.set(10,5,'#'); c.set(11,5,'#')
spans(c,{8:(2,6)},'#')
spans(c,{14:(8,11),16:(8,11)},'#'); c.set(8,15,'#')
for y,x in [(17,9),(18,8),(19,7),(20,7),(21,7),(22,8)]: c.set(x,y,'#')
emit('t_dino','d=#5cc85a o=#ff9a2a W=#ffffff',c.txt())

# --- samolot (ukośnie, dziób w górę i w prawo, jak emotka)
c=C(27,27)
R2=math.sqrt(2)
def uv(x,y):
    X,Y=x+.5-13.5,y+.5-13.5
    return (X-Y)/R2/1.14,(X+Y)/R2/1.14
def fus(u,v):
    if u<-10.5 or u>9: return False
    w=3.3 if u>-3 else 3.3-(-3-u)*0.22
    if u>5.5: w=min(w,math.sqrt(max(0,3.3**2*(1-((u-5.5)/3.6)**2))))
    return abs(v)<=w
def wing(u,v):
    t=min(abs(v)/11.5,1)
    return abs(v)<=11.5 and (-3.2+1.6*t)<=u<=(3.8-1.4*t)
def tail(u,v):
    t=min(abs(v)/6.2,1)
    return abs(v)<=6.2 and (-11+1.2*t)<=u<=(-7-1.5*t)
def prop(u,v):
    if not (9.4<=u<=11.6): return False
    a=abs(v); return 1.2<=a<=7 and abs(u-10.5)<=1.1*math.sqrt(max(0,1-((a-4.1)/2.9)**2))+0.05
for y in range(27):
    for x in range(27):
        u,v=uv(x,y)
        if wing(u,v) or tail(u,v): c.set(x,y,'y')
        if fus(u,v): c.set(x,y,'r')
        if 0.5<=u<=5 and abs(v)<=1.6: c.set(x,y,'c')
        if prop(u,v) and not fus(u,v): c.set(x,y,'b')
        if 8.2<=u<=10.6 and abs(v)<=1.4: c.set(x,y,'k')
# czarna linia tam, gdzie skrzydło styka się z kadłubem
pts=[(x,y) for y in range(27) for x in range(27) if c.get(x,y)=='y' and any(c.get(x+a,y+b) in 'rc' for a,b in ((1,0),(-1,0),(0,1),(0,-1)))]
for x,y in pts: c.set(x,y,'#')
emit('t_samolot','r=#e8473d y=#ffd23f c=#86c9f6 k=#6a4a2b b=#3b84d0',c.txt())
open('/home/user/Latka-gra/liczenie/propozycje/narzedzia/hr/zabawki.txt','w').write('\n'.join(OUT)+'\n')
