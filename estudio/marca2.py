import sys;sys.path.insert(0,'/home/claude/piloto')
from cena import *
import cairocffi as C
OUT=hexc('#0B1222')
def surf(w,h):
    s=C.ImageSurface(C.FORMAT_RGB24,w,h);return s,C.Context(s)
def forte(c,tx,x,y,size,col,lw=0,al='l'):
    c.select_font_face(BLACK);c.set_font_size(size);w=c.text_extents(tx)[4];x-=w/2 if al=='c' else 0
    c.set_line_join(C.LINE_JOIN_ROUND);c.new_path();c.move_to(x,y);c.text_path(tx)
    if lw:c.set_source_rgb(*OUT);c.set_line_width(lw);c.stroke_preserve()
    c.set_source_rgb(*col);c.fill();return w
def balao(c,x,y,w,h,r,col,lw):
    def p():
        c.new_path();c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2);c.line_to(x+w*.42,y+h);c.line_to(x+w*.17,y+h*1.26);c.line_to(x+w*.22,y+h);c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,1.5*math.pi);c.close_path()
    c.set_line_join(C.LINE_JOIN_ROUND);p();c.set_source_rgb(*OUT);c.set_line_width(lw);c.stroke();p();c.set_source_rgb(*col);c.fill()
def raios(c,x,y,r,a,b,n=20):
    for i in range(n):
        t0=i/n*2*math.pi;poly(c,[(x,y),(x+math.cos(t0)*r,y+math.sin(t0)*r),(x+math.cos(t0+math.pi/n)*r,y+math.sin(t0+math.pi/n)*r)],a if 1 else b,b)
# perfil
s,c=surf(800,800);rect(c,0,0,800,800,hexc('#E8432A'));raios(c,400,400,700,hexc('#F2603C'),1)
balao(c,115,150,570,410,100,hexc('#FFC42E'),44)
forte(c,'Ah,',182,312,160,OUT);forte(c,'tá!',338,512,205,OUT)
s.write_to_png('foto_de_perfil.png')
# objetos gerais
def aviao(c,x,y,s,a=-.2):
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
    poly(c,[(-20,0),(-110,120),(-60,120),(60,0)],hexc('#C6CEDA'));rect(c,-190,-32,360,64,WHITE,1,32);poly(c,[(-180,-10),(-225,-95),(-170,-95),(-110,-20)],hexc('#E8432A'))
    for i in range(7):circ(c,-90+i*32,-8,8,hexc('#2C7FA8'))
    poly(c,[(10,4),(-70,70),(-30,70),(80,4)],hexc('#9AA6B8'));c.restore()
def celular(c,x,y,s,a=.15):
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);rect(c,-80,-150,160,300,OUT,1,28);rect(c,-68,-130,136,260,TEAL,1,14);circ(c,0,-30,46,AMB);txt(c,'R$',0,-14,42,OUT,1,BLACK,'c');rect(c,-44,50,88,20,WHITE,1,10);rect(c,-30,84,60,14,hexc('#A6E3E4'),1,7);c.restore()
def planeta(c,x,y,r):
    circ(c,x,y,r,hexc('#F2A25C'));c.save();c.new_path();c.arc(x,y,r,0,7);c.clip();rect(c,x-r,y-r*.4,2*r,r*.25,hexc('#D9803B'));rect(c,x-r,y+r*.15,2*r,r*.3,hexc('#FFC98F'));c.restore()
    c.save();c.translate(x,y);c.rotate(-.35);c.scale(1,.28);c.new_path();c.arc(0,0,r*1.6,-.25,math.pi+.25);c.restore();c.set_source_rgb(*CREAM);c.set_line_width(r*.14);c.stroke()
def foguete(c,x,y,s,a=.35):
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);poly(c,[(-28,120),(0,215),(28,120)],AMB);poly(c,[(-55,60),(-105,140),(-45,120)],hexc('#E8432A'));poly(c,[(55,60),(105,140),(45,120)],hexc('#E8432A'))
    c.new_path();c.move_to(0,-190);c.curve_to(80,-110,70,40,50,125);c.line_to(-50,125);c.curve_to(-70,40,-80,-110,0,-190);c.set_source_rgb(*WHITE);c.fill();circ(c,0,-40,32,OUT);circ(c,0,-40,23,hexc('#6CC5E0'));c.restore()
def engr(c,x,y,r,col,n=9,a=0):
    P=[]
    for i in range(n):
        for d,k in((-.28,.78),(-.2,1),(.2,1),(.28,.78)):t=a+(i+d)/n*2*math.pi;P.append((x+math.cos(t)*r*k,y+math.sin(t)*r*k))
    poly(c,P,col);circ(c,x,y,r*.34,hexc('#17264A'))
def xicara(c,x,y,s):
    c.save();c.translate(x,y);c.scale(s,s);circ(c,95,-10,42,CREAM,1,20);rect(c,-90,-70,180,140,CREAM,1,40);rect(c,-90,-70,180,40,CREAM);rect(c,-76,-62,152,22,hexc('#6B3F24'),1,11);rect(c,-120,78,240,18,CREAM,1,9)
    for i in(-40,0,40):poly(c,[(i+9*math.sin(j*.9),-95-j*11) for j in range(8)],CREAM,.7,False,9)
    c.restore()
def tomada(c,x,y,s):
    c.save();c.translate(x,y);c.scale(s,s);rect(c,-90,-90,180,180,WHITE,1,30);rect(c,-62,-48,124,96,hexc('#DDE2EA'),1,48)
    for dx,dy in((-34,5),(34,5),(0,-14)):circ(c,dx,dy,12,OUT)
    c.restore()
# capa
s,c=surf(2560,1440);vgrad(c,hexc('#16244A'),hexc('#1E3A72'),0,1440)
for i in range(40):
    for j in range(24):circ(c,i*68+(34 if j%2 else 0),j*62,4,WHITE,.07)
planeta(c,250,300,120);aviao(c,800,300,1.05);foguete(c,2240,350,1.0);engr(c,1600,260,125,AMB,9,.2);engr(c,1770,350,80,hexc('#E8432A'),8,.1)
celular(c,280,760,1.05,-.15);xicara(c,2270,800,1.15)
tomada(c,480,1190,1.15);casinha(c,1010,1310,.85,1);engr(c,2180,1190,120,TEAL,10,.1);circ(c,1640,1190,112,OUT);circ(c,1640,1190,98,CREAM);[circ(c,1640+math.cos(i*math.pi/6)*78,1190+math.sin(i*math.pi/6)*78,6,OUT) for i in range(12)];poly(c,[(1640,1190),(1640,1128)],OUT,1,False,12);poly(c,[(1640,1190),(1684,1212)],hexc('#E8432A'),1,False,10);circ(c,1640,1190,11,OUT)
balao(c,655,560,560,262,80,hexc('#FFC42E'),30);forte(c,'Ah, tá!',935,738,136,OUT,0,'c')
forte(c,'Como',1275,648,104,CREAM);forte(c,'funciona isso?',1275,752,84,hexc('#FFC42E'));txt(c,'Tudo tem uma explicação simples.',1279,818,42,CREAM,.95,SANS)
s.write_to_png('capa_do_canal.png')
