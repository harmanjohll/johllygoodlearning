import sys
from PIL import Image
out=sys.argv[1]; names=sys.argv[2:]
ims=[Image.open(n) for n in names]
ims=[i.crop((0,0,i.width,min(i.height,1500))) for i in ims]
w=sum(i.width for i in ims)+10*(len(ims)-1); h=max(i.height for i in ims)
s=Image.new('RGB',(w,h),'#888'); x=0
for i in ims:
    s.paste(i,(x,0)); x+=i.width+10
s.save(out)
