from kit import *;from cenas import *
s,c=surf(1920,1080);vgrad(c,hexc('#2E1A63'),hexc('#6C3FC4'),0,1080);raios(c,1330,520,1700,hexc('#5A34A8'),22,.1);glow(c,1330,520,700,hexc('#B79BFF'),.5)
def f2(x,cor,v,cc,a,fn):
    fone(c,x,560,1.32,cor,'',a);txt(c,v,0,84,94,cc,1,BLACK,'c');c.restore();fn(c,x+(-14 if a<0 else 14),385,132)
f2(1050,VOCE,'−100',VOCE,-.07,eu);f2(1590,PUR,'+100',GRN,.07,ana)
nota(c,1320,850,1.6,-.12);xis(c,1320,850,135,1,hexc('#FF3B1F'),40)
def ft(tx,x,y,z,col,lw):forte(c,tx,x,y,z,col,lw)
ft('O PIX',60,280,190,WHITE,40);ft('NÃO',60,572,280,hexc('#FF4A2B'),46);ft('VIAJA!',60,775,190,YEL,40)
s.write_to_png(PROJ+'/thumb.png')
