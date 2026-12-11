import sys, json
from PIL import Image
U='/mnt/user-data/uploads/'
boxes=json.load(open('/tmp/w/boxes2.json'))
ids=sys.argv[1].split(','); pixf=sys.argv[2]; out=sys.argv[3]
CW=212; W=20+len(ids)*CW
im=Image.new('RGB',(W,212),(255,248,234))
for k,id_ in enumerate(ids):
    f,(y0,x0,y1,x1)=boxes[id_]; c=Image.open(U+f).convert('RGB').crop((x0,y0,x1,y1)); c.thumbnail((180,180),Image.LANCZOS)
    cell=Image.new('RGB',(192,192),'white'); cell.paste(c,((192-c.width)//2,(192-c.height)//2)); im.paste(cell,(20+k*CW,10))
b=Image.open(pixf).convert('RGB')
o=Image.new('RGB',(max(im.width,b.width),im.height+b.height),(255,248,234)); o.paste(im,(0,0)); o.paste(b,(0,im.height)); o.save(out)
