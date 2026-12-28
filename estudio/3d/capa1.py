# capa1.py <projeto com 1 cena> <saida.jpg> "TEXTO;tam;cor;x;y" ...   capa de um vídeo só
from foto import *
from rende import Pos,fo,cx
from PIL import Image,ImageDraw
import sys
P=object.__new__(Pos);P.v=0;P.W,P.H=1920,1080;P.hud=[];P.G=[];P.cache={};P.tit=None;P.vin=np.full((1080,1920,3),255,np.uint8)
with sync_playwright() as p:
    g=abre(p,sys.argv[1],1920,0,8396);x=P.fim(quad(g,.6),0);im=Image.fromarray(x[...,::-1]);d=ImageDraw.Draw(im)
    for a in sys.argv[3:]:
        t,s,c,X,Y=a.split(';');s=int(s);d.text((int(X),int(Y)),t,font=fo(s),fill=cx(c),stroke_width=int(s*.085),stroke_fill=(13,20,36))
    im.save(sys.argv[2],quality=90)
