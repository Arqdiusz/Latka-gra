import json, sys
from PIL import Image, ImageDraw
s=open('/tmp/w/wzpix.js').read(); d=json.loads(s[s.index('{'):s.rindex('}')+1])
ids=sys.argv[2].split(','); S=12
out=Image.new('RGB',(len(ids)*29*S,29*S),'white'); dr=ImageDraw.Draw(out)
for k,id_ in enumerate(ids):
  g=d[id_]['g']; ox=k*29*S+(29-d[id_]['w'])//2*S; oy=(29-d[id_]['h'])//2*S
  for y,r in enumerate(g):
    for x,c in enumerate(r):
      if c: dr.rectangle([ox+x*S,oy+y*S,ox+x*S+S-1,oy+y*S+S-1],fill='#000000' if c=='K' else c)
out.save(sys.argv[1])
