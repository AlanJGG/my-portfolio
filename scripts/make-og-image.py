# Draws public/og-image.png (1200x630 share image). Run: python3 scripts/make-og-image.py public/og-image.png
import sys
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/opentype/inter/'
W,H=1200,630
ink=(20,22,26); accent=(11,93,99); mist=(241,246,245); line=(201,211,210); white=(255,255,255)
im=Image.new('RGB',(W,H),white); d=ImageDraw.Draw(im)
bold=lambda s: ImageFont.truetype(F+'InterDisplay-Bold.otf',s)
semi=lambda s: ImageFont.truetype(F+'Inter-SemiBold.otf',s)
reg=lambda s: ImageFont.truetype(F+'Inter-Regular.otf',s)
d.text((80,92),'alanguzman.dev',font=semi(28),fill=accent)
d.text((80,150),'Alan Guzman',font=bold(84),fill=ink)
d.text((80,258),'Software developer',font=semi(40),fill=ink)
for i,t in enumerate(['Full-stack and cloud applications,','from React to containers on AWS.']):
    d.text((80,330+i*42),t,font=reg(30),fill=(51,55,61))
cta='Open to a Summer 2027 co-op'; cw=d.textlength(cta,font=semi(24))
d.rounded_rectangle((80,470,80+cw+48,530),radius=12,fill=accent)
d.text((104,485),cta,font=semi(24),fill=white)
x0,y0,x1,y1=670,70,1130,560
d.rounded_rectangle((x0,y0,x1,y1),radius=28,fill=mist)
cx=(x0+x1)//2
d.rounded_rectangle((cx-130,110,cx+130,170),radius=14,fill=ink)
t='alan-guzman / core'; f=semi(22); w=d.textlength(t,font=f); d.text((cx-w/2,126),t,font=f,fill=white)
d.line((cx,170,cx,215),fill=ink,width=3)
names=['AlteniaVenta','Fragments','CREAMEDIC','EMA']
cols=[(0,0),(1,0),(0,1),(1,1)]
bw=(x1-x0-95)//2; bx=[x0+40,cx+15]; bh=110
d.line((bx[0]+bw//2,215,bx[1]+bw//2,215),fill=ink,width=3)
dots={'AlteniaVenta':(217,119,6),'Fragments':accent,'CREAMEDIC':(22,163,74),'EMA':(22,163,74)}
labels={'AlteniaVenta':'deploying','Fragments':'demo video','CREAMEDIC':'App Store','EMA':'live'}
for n,(c,r) in zip(names,cols):
    x=bx[c]; y=250+r*(bh+40)
    d.line((x+bw//2,215 if r==0 else 250+bh,x+bw//2,y),fill=ink,width=3)
    sel=n=='Fragments'
    d.rounded_rectangle((x,y,x+bw,y+bh),radius=16,fill=accent if sel else white,outline=None if sel else line,width=2)
    d.text((x+20,y+22),n,font=semi(23),fill=white if sel else ink)
    d.ellipse((x+20,y+70,x+32,y+82),fill=(184,245,208) if sel else dots[n])
    d.text((x+42,y+62),labels[n],font=reg(19),fill=white if sel else (74,79,87))
im.save(sys.argv[1],optimize=True)
