import sys, json
from PIL import Image, ImageDraw
B=json.load(open('/tmp/w/ptaki-boxes.json'))
ids=sys.argv[1].split(','); S=20; N=29
im=Image.new('RGB',(len(ids)*(N*S+10),N*S+10),'white'); d=ImageDraw.Draw(im)
for k,id_ in enumerate(ids):
    f,(y0,x0,y1,x1)=B[id_]
    c=Image.open('/mnt/user-data/uploads/'+f).convert('RGB').crop((x0,y0,x1,y1)).resize((27*S,27*S))
    ox=k*(N*S+10); im.paste(c,(ox+S,S))
    for i in range(N+1):
        col=(255,0,0) if i%5==0 else (190,190,255)
        d.line([(ox+i*S,0),(ox+i*S,N*S)],fill=col); d.line([(ox,i*S),(ox+N*S,i*S)],fill=col)
    for i in range(0,N,5): d.text((ox+i*S+2,2),str(i),fill=(255,0,0)); d.text((ox+2,i*S+2),str(i),fill=(255,0,0))
im.save(sys.argv[2])
