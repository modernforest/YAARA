import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
RED=(238,20,0); GREEN=(0,92,56); GOLD=(201,140,20); GREY=(70,70,70)
W=1600
G='/usr/share/fonts/truetype/google-fonts/'
def vf(path,w,sz):
    f=ImageFont.truetype(path,sz)
    try: f.set_variation_by_axes([w] if 'montserrat' in path else [w,100])
    except Exception as e: pass
    return f
OS=G+'ofl/opensans/OpenSans[wdth,wght].ttf'; MON=G+'ofl/montserrat/Montserrat[wght].ttf'
CARDO=G+'ofl/cardo/Cardo-Regular.ttf'; CARDOB=G+'ofl/cardo/Cardo-Bold.ttf'
VAR={
 'A':dict(tag=lambda:vf(MON,500,58),tagsp=22,heb=lambda:vf(OS,400,60),hebc=GREY),
 'B':dict(tag=lambda:ImageFont.truetype(CARDO,66),tagsp=16,heb=lambda:vf(OS,500,60),hebc=GREY),
 'C':dict(tag=lambda:vf(MON,300,60),tagsp=26,heb=lambda:vf(OS,300,62),hebc=GREEN),
}
def build(v,bg,tagtxt):
    P=VAR[v]; im=Image.new('RGBA',(W,1500),bg); d=ImageDraw.Draw(im)
    mark=Image.open('/tmp/I2.png').convert('RGB')
    mark=mark.resize((int(mark.width*3.4),int(mark.height*3.4)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,80,2)).convert('RGBA')
    px=mark.load()
    for y in range(mark.height):
        for x in range(mark.width):
            r,g,b,a=px[x,y]; mn=min(r,g,b)
            if mn>235: px[x,y]=(r,g,b,0)
            elif mn>200: px[x,y]=(r,g,b,int(255*(235-mn)/35))
    im.alpha_composite(mark,((W-mark.width)//2,60)); y=60+mark.height+30
    f=ImageFont.truetype(G+'Poppins-Bold.ttf',170); t='MODERN FOREST'; bb=d.textbbox((0,0),t,font=f)
    d.text(((W-(bb[2]-bb[0]))//2-bb[0],y-bb[1]),t,font=f,fill=RED); y+=bb[3]-bb[1]+60
    f2=P['tag'](); sp=P['tagsp']; ws=[d.textlength(ch,font=f2) for ch in tagtxt]; tw=sum(ws)+sp*(len(tagtxt)-1)
    x0=(W-tw)/2; bb2=d.textbbox((0,0),'C',font=f2); x=x0
    for ch,cw in zip(tagtxt,ws): d.text((x,y-bb2[1]),ch,font=f2,fill=GREEN); x+=cw+sp
    cy=y+(bb2[3]-bb2[1])/2; gap=40; L=max(60,min(150,(W-tw)/2-gap-60))
    d.line([(x0-gap-L,cy),(x0-gap,cy)],fill=GOLD,width=4); d.line([(x0+tw+gap,cy),(x0+tw+gap+L,cy)],fill=GOLD,width=4)
    for cx in (x0-gap-L-12, x0+tw+gap+L+12): d.ellipse([cx-6,cy-6,cx+6,cy+6],fill=RED)
    y+=(bb2[3]-bb2[1])+60; f3=P['heb']()
    for line in ['ייעוץ ותכנון להגנה מאש','לנכסים גובלי יער ולשטחים מיוערים']:
        kw=dict(direction='rtl',language='he'); bb3=d.textbbox((0,0),line,font=f3,**kw)
        d.text(((W-(bb3[2]-bb3[0]))//2-bb3[0],y-bb3[1]),line,font=f3,fill=P['hebc'],**kw); y+=bb3[3]-bb3[1]+30
    return im.crop((0,0,W,int(y+50)))
if __name__=='__main__':
    ims=[build(v,(255,255,255,255),'CONTROLLING NATURE').convert('RGB') for v in 'ABC']
    h=max(i.height for i in ims); sheet=Image.new('RGB',(W*3+80,h+120),(230,230,230)); d=ImageDraw.Draw(sheet)
    for k,im in enumerate(ims):
        sheet.paste(im,(k*(W+40),120)); d.text((k*(W+40)+W//2-30,10),'ABC'[k],font=ImageFont.truetype(G+'Poppins-Bold.ttf',90),fill=(0,0,0))
    sheet.resize((sheet.width//3,sheet.height//3),Image.LANCZOS).save('variants.jpg',quality=90)
