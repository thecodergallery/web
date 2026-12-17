import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
d='/mnt/project-files/components-20/screens/'+sys.argv[1]
H=1100; parts=[]
for f,cw in [('ts-css-1440',1440),('ts-tw-1440',1440),('ts-css-390',390),('ts-tw-390',390),('ts-css-320',320)]:
    try: im=Image.open(f'{d}/{f}.jpg').convert('RGB')
    except Exception: continue
    crop=im.crop((0,0,im.width,min(im.height, int(im.width*2.0) if im.width>1000 else int(im.width*6))))
    s=H/crop.height; parts.append(crop.resize((max(1,int(crop.width*s)),H)))
W=sum(p.width for p in parts)+8*len(parts); out=Image.new('RGB',(W,H),(70,70,70)); x=0
for p in parts: out.paste(p,(x,0)); x+=p.width+8
out.save(f'{d}/sheet.jpg',quality=72); print(f'{d}/sheet.jpg', out.size)
