from foto import *
from rende import Pos,fo,cx
from PIL import Image,ImageDraw
TX=[[('NÃO',300,'#ff4a34',70,40),('ESTÁ NA',150,'#ffffff',70,360),('PAREDE!',165,'#ffffff',70,525)],[('SONO',290,'#ffffff',60,50),('DEPOIS DO',118,'#ffffff',66,370),('ALMOÇO?',200,'#ffd23a',60,505)],[('SEM MOTOR',212,'#ffffff',60,30),('NÃO CAI!',225,'#ffc42e',60,262)]]
import sys,json
P=object.__new__(Pos);P.v=0;P.W,P.H=1920,1080;P.hud=[];P.G=[];P.cache={};P.tit=None;P.vin=np.full((1080,1920,3),255,np.uint8)
with sync_playwright() as p:
    g=abre(p,'capa',1920,0,8395)
    for i,n in enumerate(['energia','sono','aviao']):
        x=P.fim(quad(g,i+.6),0);im=Image.fromarray(x[...,::-1]);d=ImageDraw.Draw(im)
        for t,s,c,X,Y in TX[i]:d.text((X,Y),t,font=fo(s),fill=cx(c),stroke_width=int(s*.085),stroke_fill=(13,20,36))
        if i==1:
            for s,X,Y in((150,1500,30),(100,1640,-6)):d.text((X,Y),'Z',font=fo(s),fill=(255,255,255),stroke_width=14,stroke_fill=(13,20,36))
        im.save(f'capa/{n}.jpg',quality=90)
o=Image.new('RGB',(1920,360))
for k,n in enumerate(['energia','sono','aviao']):o.paste(Image.open(f'capa/{n}.jpg').resize((640,360)),(k*640,0))
o.save('capa/v.jpg')
