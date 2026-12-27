from kit import *
YEL=hexc('#FFC42E');GRN=hexc('#2BB673');VER=hexc('#E8432A');LAR=hexc('#F58A2C');ROX=hexc('#6C4AB6');CEU=hexc('#2E9BDB');CEU2=hexc('#BFE8FA');MAR=hexc('#0C2B57');PRATA=hexc('#C6CEDA');CHUM=hexc('#8592A8');FRIO=hexc('#9FDDF7')
PELE=hexc('#C98A5E');CAB=hexc('#2A1A14')
ss=math.sin;co=math.cos
# ---------- objetos do tema ----------
def nuvem(c,x,y,s,col=WHITE,a=1):
    c.push_group()
    for dx,dy,r in((-130,14,66),(-45,-34,92),(62,-22,84),(138,18,58),(0,28,76)):circ(c,x+dx*s,y+dy*s,r*s,col)
    c.pop_group_to_source();c.paint_with_alpha(a)
def ceu(c,t,v=1,a=CEU,b=CEU2,n=7,al=.92):
    vgrad(c,a,b)
    for i in range(n):
        sp=(60+45*(i%3))*v;x=2300-((i*377+t*sp)%2700);nuvem(c,x,110+(i*211)%700,.45+.25*(i%3),WHITE,al*(.55+.15*(i%3)))
def leque(c,x,y,r,ang,lig=1):
    """boca do motor vista de frente"""
    circ(c,x,y,r*1.16,OUT);circ(c,x,y,r*1.08,PRATA);circ(c,x,y,r*.92,hexc('#2A3350'))
    for i in range(14):
        q=ang+i*math.pi/7;poly(c,[(x+co(q)*r*.2,y+ss(q)*r*.2),(x+co(q-.05)*r*.88,y+ss(q-.05)*r*.88),(x+co(q+.24)*r*.88,y+ss(q+.24)*r*.88)],mix(CHUM,WHITE,.25 if i%2 else .05))
    circ(c,x,y,r*.27,OUT);circ(c,x,y,r*.22,PRATA);c.new_path();c.arc(x,y,r*.12,ang,ang+4.4);c.set_source_rgb(*OUT);c.set_line_width(r*.05);c.stroke()
def jato(c,x,y,s,rot=0,mot=1,cor=VER,t=0,trem=0,asa=None,luz=1):
    """aviao de passageiros de lado, voando para a direita"""
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001))
    poly(c,[(-60,-40),(-190,-150),(-130,-150),(70,-40)],CHUM)                       # asa de tras
    poly(c,[(-420,-34),(-520,-215),(-430,-215),(-290,-60)],cor);poly(c,[(-455,-150),(-490,-215),(-430,-215),(-395,-150)],mix(cor,WHITE,.35))
    c.new_path();c.move_to(-500,-30);c.curve_to(-440,-80,-300,-84,-200,-84);c.line_to(300,-84);c.curve_to(420,-84,500,-30,512,8);c.curve_to(505,44,430,66,330,66);c.line_to(-160,66);c.curve_to(-300,60,-420,10,-500,-30);c.close_path();c.set_source_rgb(*WHITE);c.fill_preserve();c.save();c.clip();rect(c,-520,22,1060,60,PRATA);rect(c,-520,14,1060,12,cor);c.restore()
    c.new_path();c.move_to(400,-66);c.curve_to(450,-52,478,-34,490,-20);c.line_to(410,-20);c.close_path();c.set_source_rgb(*OUT);c.fill()
    for i in range(15):rect(c,-250+i*40,-44,22,30,mix(hexc('#2A3350'),YEL,.0 if luz else .85) if luz else YEL,1,9)
    poly(c,[(-470,-34),(-560,-6),(-500,-6),(-360,-16)],CHUM)
    # motor
    rect(c,-20,72,190,84,OUT,1,40);rect(c,-14,78,150,72,mix(cor,WHITE,.05),1,34);rect(c,110,74,46,80,PRATA,1,20);rect(c,-44,92,40,44,hexc('#4A5570'),1,10)
    if mot>0:
        for i in range(5):
            u=(t*2.6+i/5)%1;rect(c,-90-u*230,100+(i%3)*12,70*(1-u)+12,9,WHITE,.75*mot*(1-u),4)
    poly(c,[(130,20),(-170,190),(-250,190),(-90,20)],asa or CHUM);poly(c,[(130,20),(-170,190),(-190,190),(60,20)],mix(asa or CHUM,WHITE,.35))
    if trem:
        for px in(340,-60):rect(c,px-6,60,12,72,OUT);circ(c,px-16,142,20,OUT);circ(c,px+16,142,20,OUT)
    c.restore()
def placa(c,s_,x,y,z,bg,fg,a,rot=0):
    if a<=0:return
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(a,.001),max(a,.001));c.select_font_face(BLACK);c.set_font_size(z);w=c.text_extents(s_)[4]
    rect(c,-w/2-z*.55-12,-z*.95-12,w+z*1.1+24,z*1.6+24,OUT,1,22);rect(c,-w/2-z*.55,-z*.95,w+z*1.1,z*1.6,bg,1,14);txt(c,s_,0,z*.22,z,fg,1,BLACK,'c');c.restore()
def xis(c,x,y,r,k,col=VER,lw=26):
    for cc,l in((WHITE,lw+16),(col,lw)):
        for s,q in((1,cl(k*2)),(-1,cl(k*2-1))):
            if q>0:poly(c,[(x-r*s,y-r),(x-r*s+2*r*s*q,y-r+2*r*q)],cc,1,False,l)
def certo(c,x,y,r,k):
    if k>0:circ(c,x,y,r*k,GRN);poly(c,[(x-r*.42*k,y+r*.02),(x-r*.1*k,y+r*.34*k),(x+r*.45*k,y-r*.32*k)],WHITE,1,False,r*.2)
def seta(c,x0,y0,x1,y1,col,w=46,a=1):
    """seta cheia com contorno"""
    L=math.hypot(x1-x0,y1-y0)
    if L<w or a<=0:return
    c.save();c.translate(x0,y0);c.rotate(math.atan2(y1-y0,x1-x0));h=min(w*1.5,L*.6);pt=[(0,-w/2),(L-h,-w/2),(L-h,-w*1.05),(L,0),(L-h,w*1.05),(L-h,w/2),(0,w/2)];poly(c,pt,OUT,a,True,18);poly(c,pt,col,a);c.restore()
def mostrador(c,x,y,r,f,nome,un='',a=1):
    circ(c,x,y,r*1.12,OUT,a);circ(c,x,y,r,hexc('#22305A'),a)
    for i in range(11):q=math.pi*.75+i*math.pi*.15;poly(c,[(x+co(q)*r*.74,y+ss(q)*r*.74),(x+co(q)*r*.9,y+ss(q)*r*.9)],VER if i<3 else WHITE,a,False,r*.05)
    q=math.pi*.75+f*math.pi*1.5;poly(c,[(x,y),(x+co(q)*r*.68,y+ss(q)*r*.68)],YEL,a,False,r*.08);circ(c,x,y,r*.12,WHITE,a);txt(c,nome,x,y+r*.5,r*.15,WHITE,a,BLACK,'c')
# ---------- 1 inicio ----------
def ini_a(c,t):
    q=1-P(t,Q(0,'some')-.5,.6);ceu(c,t,2.2);jato(c,960+8*ss(t*1.1),430+12*ss(t*1.4),1.25,-.02,q,VER,t)
    # ondas do barulho
    for i in range(9):
        h=(40+70*abs(ss(t*9+i*1.3)))*q+8;rect(c,570+i*92,760-h/2,46,h,YEL if q>.05 else WHITE,1,20)
    a=P(t,Q(0,'some')+.25,.3)*(1-P(t,S[1]-.3,.3));txt(c,'silêncio...',960,690,64,WHITE,a,BLACK,'c')
def ini_b(c,t):
    rect(c,0,0,W,H,hexc('#1B2647'));raios(c,960,450,1500,hexc('#22305A'),22,0);k=t-S[1]+.3
    for x,t0 in((560,Q(1,'dois')-.25),(1360,Q(1,'pararam')-.1)):
        u=t-t0;ang=t*16 if u<0 else t0*16+16*.5*(1-math.exp(-u/.5));leque(c,x,410,255,ang);a=out(t,t0+.35,.35);placa(c,'parou',x,745,66,VER,WHITE,a,-.05 if x<900 else .05)
def ini_c(c,t):
    ceu(c,t,.6,hexc('#23527E'),hexc('#7FB2CF'));k=P(t,Q(2,'despencar')-.5,.6)
    jato(c,760,300+8*ss(t*2),.95,.05,0,VER,t)
    if k>0:
        n=9
        for i in range(n):
            if i/n<k:u=i/n;x=900+430*u;y=390+430*u**1.25*1.05;rect(c,x-14,y-14,30,30,YEL,1,8)
        c.push_group();jato(c,1380,770,.55,1.05,0,VER,t);c.pop_group_to_source();c.paint_with_alpha(.42*k);txt(c,'?',1530,480,300,YEL,k,BLACK,'c')
def ini_d(c,t):
    ceu(c,t,1.5);k=P(t,S[3]-.3,.8);jato(c,lerp(300,960,k),430+16*ss(t*1.7),1.3,.035,0,VER,t);pts=[(x,470+14*ss(x*.01+t*2)) for x in range(-20,int(lerp(-10,330,k)),30)]
    placa(c,'continua voando!',960,780,76,GRN,WHITE,out(t,Q(3,'continua')-.1,.4))
def ini_e(c,t):
    ceu(c,t,1.2,hexc('#F58A2C'),hexc('#FFDf9E'));k=1-out(t,S[4]-.35,.75);x0=k*1900
    # aviaozinho puxando faixa
    c.save();c.translate(x0,0);w=[(330+i*56,430+22*ss(i*.55-t*5)*(1-i/30)) for i in range(20)]
    for d,col in((16,OUT),(0,WHITE)):
        c.new_path()
        for (x,y) in w:c.line_to(x-(d if x<340 else 0),y-190-d)
        for (x,y) in reversed(w):c.line_to(x-(d if x<340 else 0),y+190+d)
        c.close_path();c.set_source_rgb(*col);c.fill()
    dy=8*ss(t*5);forte(c,'Como',850,405+dy,165,VER,0,'c');forte(c,'funciona isso?',850,560+dy*.6,116,OUT,0,'c')
    poly(c,[(1394,250),(1470,430),(1394,610)],OUT,1,False,7);poly(c,[(1470,430),(1545,430)],OUT,1,False,7)
    c.translate(1665,425+10*ss(t*3));rect(c,-120,-34,210,68,VER,1,34);poly(c,[(-110,-10),(-160,-80),(-100,-80),(-60,-20)],VER);rect(c,-30,-78,120,20,OUT,1,8);rect(c,-20,26,130,20,OUT,1,8);circ(c,10,-34,26,PELE);circ(c,16,-38,12,OUT);z=ss(t*50);rect(c,92,-64*abs(z)-4,12,128*abs(z)+8,OUT,1,6);circ(c,98,0,13,YEL);c.restore()
def inicio(c,t):troca(c,t,[(0,ini_a),(S[1]-.3,ini_b,'iris'),(S[2]-.35,ini_c,'y'),(S[3]-.3,ini_d,'-x'),(S[4]-.35,ini_e,'-y')])
# ---------- 2 asa ----------
def asa_a(c,t):
    vgrad(c,hexc('#FFE9B8'),hexc('#FFC864'));m=P(t,Q(5,'motor')-.3,.4);j=P(t,S[6]-.25,.4);y=430+10*ss(t*1.5)
    for i in range(3):oval(c,960,820,520-i*120,34-i*8,OUT,.07)
    jato(c,960,y,1.45,0,1-j*.6,TEAL,t,0,mix(CHUM,VER,j))
    if j<1:
        for s in(-1,1):seta(c,960+s*330,y+330,960+s*330,y+150,WHITE,40,P(t,Q(5,'segura')-.1,.4)*(1-m))
        txt(c,'quem segura?',960,170,84,OUT,P(t,Q(5,'segura')-.1)*(1-m),BLACK,'c');xis(c,1070,y+165,120,m*(1-j),VER,34)
        txt(c,'não é o motor',960,170,96,VER,m*(1-j),BLACK,'c')
    if j>0:txt(c,'é a asa!',960,180,150,VER,j,BLACK,'c');seta(c,800,850,800,lerp(850,y+300,j),VER,54,j)
def asa_b(c,t):
    ceu(c,t,3.5,hexc('#35A7A0'),hexc('#C9F0E4'));k=P(t,Q(7,'empurra')-.2,.7);jato(c,760+90*k,430+8*ss(t*2),1.15,0,1,VER,t);seta(c,1450,420,1450+330*k,420,YEL,70,k);txt(c,'o motor empurra',960,160,92,OUT,P(t,Q(7,'motor')),BLACK,'c');txt(c,'para a frente',960,780,92,OUT,P(t,Q(7,'frente')-.3),BLACK,'c')
def perfil(c,x,y,s,rot,col=VER):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001));c.new_path();c.move_to(-420,20);c.curve_to(-430,-70,-250,-120,-80,-105);c.curve_to(120,-85,300,-20,430,40);c.curve_to(250,42,-100,50,-300,62);c.curve_to(-380,64,-415,45,-420,20);c.close_path();c.set_source_rgb(*col);c.fill_preserve();c.set_source_rgb(*OUT);c.set_line_width(14);c.set_line_join(C.LINE_JOIN_ROUND);c.stroke();rect(c,-300,-20,420,14,WHITE,.35,7);c.restore()
def asa_c(c,t):
    vgrad(c,hexc('#12305E'),hexc('#2A68A8'));v=P(t,S[8]-.2,.8);b=P(t,Q(8,'baixo')-.7,.8);u_=P(t,Q(9,'empurrão')-.2,.6);X,Y=880,420-28*u_+5*ss(t*3)
    # filetes de ar
    for i in range(9):
        y0=130+i*76;pts=[]
        for j in range(0,49):
            x=-40+j*42;d=(x-X)/420;up=math.exp(-((d+.25)/.7)**2);sg=-1 if y0<430 else 1;perto=math.exp(-((y0-430)/230)**2)
            y=y0+(sg*92*up*perto if sg<0 else 40*up*perto)+b*150*cl((d+.2)/1.7)**1.3*perto
            pts.append((x,y))
        poly(c,pts,FRIO,.35,False,7);L=plen(pts)
        for q in range(4):
            p=along(pts,(t*760*(.4+.6*v)+q*L/4+i*97)%L);p2=along(pts,max(0,(t*760*(.4+.6*v)+q*L/4+i*97)%L-70));poly(c,[p2,p],WHITE,.95,False,10)
    perfil(c,X,Y,1.05,.13,VER);txt(c,'asa cortada, vista de lado',X,Y+12,1,WHITE,0)
    pill(c,'a asa',300,110,60,OUT,WHITE,P(t,Q(8,'asa')-.1),BLACK)
    a=P(t,Q(8,'baixo')-.2,.4);seta(c,1560,420,1560,420+300*a,FRIO,70,a);pill(c,'ar para baixo',1560,370,54,OUT,WHITE,a,BLACK)
    if u_>0:seta(c,820,300,820,300-215*u_,YEL,96,u_);pill(c,'empurrão para cima',1330,130,60,OUT,YEL,u_,BLACK)
def asa_d(c,t):
    ceu(c,t,3,hexc('#2E9BDB'),hexc('#D3F0FB'));f=P(t,Q(10,'velocidade')-.5,.9);mostrador(c,430,430,265,.15+.6*f+.015*ss(t*13),'velocidade');jato(c,1290,470-40*f,.95,-.03,0,VER,t,0,mix(CHUM,YEL,P(t,Q(10,'asa')-.1,.4)))
    a=P(t,Q(10,'asa')-.1,.4)
    for s in(-190,150):seta(c,1290+s,300,1290+s,300-190*a,YEL,48,a)
    placa(c,'a asa funciona',1290,770,68,GRN,WHITE,out(t,Q(10,'funciona')-.15,.35))
def asa(c,t):troca(c,t,[(0,asa_a),(S[7]-.3,asa_b,'x'),(S[8]-.35,asa_c,'iris'),(S[10]-.3,asa_d,'y')])
# ---------- 3 ladeira ----------
def lad_a(c,t):
    vgrad(c,hexc('#5B3FB0'),hexc('#A98BE8'));k=P(t,S[12]-.2,.5)
    if k<1:
        c.push_group();mostrador(c,960,420,300,.62-.4*P(t,S[11]+1,2.2)+.012*ss(t*15),'velocidade');txt(c,'?',1480,560,420,YEL,P(t,Q(11,'onde')-.1),BLACK,'c');leque(c,310,430,165,1);xis(c,310,430,125,P(t,Q(11,'motor')-.1,.4));c.pop_group_to_source();c.paint_with_alpha(1-k)
    if k>0:
        c.push_group();rect(c,300,100,34,720,WHITE,1,17)
        for i in range(11):rect(c,334,112+i*69,60 if i%5==0 else 34,8,WHITE)
        rect(c,0,820,W,260,hexc('#2F8F5B'));h=P(t,S[12]-.1,.8);y=lerp(760,230,h);jato(c,1130,y,.85,0,0,VER,t);poly(c,[(400,y),(660,y)],YEL,1,False,8);seta(c,1130,800,1130,y+190,YEL,60,h);txt(c,'altura',1560,560,130,WHITE,h,BLACK,'c');c.pop_group_to_source();c.paint_with_alpha(k)
def bike(c,x,y,s,rot,ang,ped,t):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001))
    for wx in(-92,92):
        circ(c,wx,-60,60,OUT,1,13);
        for i in range(4):q=ang+i*math.pi/4;poly(c,[(wx-co(q)*54,-60-ss(q)*54),(wx+co(q)*54,-60+ss(q)*54)],CHUM,1,False,3)
    for a,b in(((-92,-60),(-14,-60)),((-14,-60),(-46,-165)),((-46,-165),(-92,-60)),((-46,-150),(60,-160)),((-14,-60),(60,-160)),((56,-190),(92,-60))):poly(c,[a,b],VER,1,False,13)
    poly(c,[(56,-190),(86,-206)],OUT,1,False,12);rect(c,-78,-182,62,16,OUT,1,8)
    for s_,col in((math.pi,mix(hexc('#3E7CC4'),OUT,.3)),(0,hexc('#3E7CC4'))):
        q=ped+s_;px,py=-14+co(q)*28,-60+ss(q)*28;kx,ky=(-46+px)/2+52,(-185+py)/2-8;curva(c,[(-46,-190),(kx,ky),(px,py)],col,26);rect(c,px-12,py-6,40,14,OUT,1,7)
    poly(c,[(-46,-195),(-4,-300)],GRN,1,False,54);curva(c,[(0,-300),(40,-240),(80,-212)],PELE,20);circ(c,16,-362,42,PELE);c.new_path();c.arc(16,-368,46,math.pi,0);c.close_path();c.set_source_rgb(*YEL);c.fill();circ(c,38,-358,6,OUT);c.new_path();c.arc(36,-346,12,.2,2.2);c.set_source_rgb(*OUT);c.set_line_width(5);c.stroke();c.restore()
def morro(x):return 455+315*(1/(1+math.exp(-(x-900)/230)))
def lad_b(c,t):
    vgrad(c,hexc('#7CCBF2'),hexc('#E5F7FD'));circ(c,1640,170,80,YEL);nuvem(c,1200,190,.7);nuvem(c,620,130,.5)
    for i in range(9):poly(c,[(i*260-80,820),(i*260+90,520+(i%3)*50),(i*260+260,820)],hexc('#A5D9B0'))
    c.new_path();c.move_to(0,H)
    for i in range(0,97):c.line_to(i*20,morro(i*20))
    c.line_to(W,H);c.close_path();c.set_source_rgb(*hexc('#4FA85B'));c.fill();curva(c,[(i*60,morro(i*60)) for i in range(33)],hexc('#8A6A4A'),20)
    k=cl((t-Q(14,'para')+.1)/(E_[14]-Q(14,'para')+.6));x=lerp(120,330,P(t,S[13]-.3,2.6))+(1330)*k**1.7;rot=math.atan2(morro(x+20)-morro(x-20),40);ped=t*6 if t<Q(14,'para') else 0;bike(c,x,morro(x)-10,1.0,rot,x/60,ped,t)
    if k>.25:
        for i in range(4):poly(c,[(x-190-i*36,morro(x)-150-i*40-60),(x-270-i*50,morro(x)-175-i*40-90)],WHITE,.9,False,9)
    placa(c,'sem pedalar',480,760,70,YEL,OUT,out(t,Q(14,'pedalar')-.1,.35))
def lad_c(c,t):
    ceu(c,t,1,hexc('#2A7FC4'),hexc('#BFE8FA'));k=P(t,Q(16,'desce')-.2,.8);u=cl((t-S[15]+.2)/(S[18]-S[15]));x=lerp(150,1560,u);y=lerp(230,560,cl((u-.12)/.88));a=P(t,Q(16,'aponta')-.1,.5)
    if k>0:
        for i in range(24):
            q=i/23
            if q<k:X=-20+i*86;Y=lerp(330,735,q);rect(c,X,Y,50,14,WHITE,.95,7)
        c.new_path();c.move_to(-20,350);c.line_to(lerp(-20,W+20,k),lerp(350,755,k));c.line_to(lerp(-20,W+20,k),H);c.line_to(-20,H);c.close_path();c.set_source_rgba(*WHITE,.22);c.fill()
    jato(c,x,y,.82,.2*a,0,VER,t);b=out(t,Q(17,'planar')-.12,.4)
    if b>0:c.save();c.translate(560,250);c.scale(max(b,.001),max(b,.001));forte(c,'planar',0,0,230,YEL,34,'c');c.restore()
    a=P(t,Q(16,'ladeira')-.1,.4);txt(c,'ladeira invisível',420,680,64,WHITE,a,BLACK,'c')
def lad_d(c,t):
    rect(c,0,0,W,H,hexc('#FDF8E8'))
    for i in range(16):rect(c,0,60+i*68,W,3,hexc('#BFD3EA'))
    rect(c,190,0,5,H,hexc('#F2A5A0'));u=cl((t-S[18]+.3)/3.4);p=lambda q:(lerp(-100,1700,q)-240*ss(q*6.28)*(q>.0),lerp(230,640,q)-150*ss(q*7.5+.3))
    tr=[p(u*i/60) for i in range(61)]
    for i in range(0,60,2):poly(c,[tr[i],tr[i+1]],hexc('#6E86B8'),1,False,7)
    x,y=p(u);x2,y2=p(min(1,u+.01));x1,y1=p(max(0,u-.01));r=math.atan2(y2-y1,x2-x1);c.save();c.translate(x,y);c.rotate(r);c.scale(1.5,1.5)
    poly(c,[(150,0),(-120,-86),(-70,0)],WHITE);poly(c,[(150,0),(-120,-86),(-70,0)],OUT,1,True,7);poly(c,[(150,0),(-70,0),(-100,62)],hexc('#D5DEEE'));poly(c,[(150,0),(-70,0),(-100,62)],OUT,1,True,7);poly(c,[(150,0),(-70,0),(-140,20)],WHITE);poly(c,[(150,0),(-70,0),(-140,20)],OUT,1,True,7);c.restore()
    placa(c,'motor: nenhum',1400,190,72,VER,WHITE,out(t,Q(18,'sem')-.1,.35),.04)
def ladeira(c,t):troca(c,t,[(0,lad_a),(S[13]-.35,lad_b,'x'),(S[15]-.35,lad_c,'iris'),(S[18]-.35,lad_d,'y')])
# ---------- 4 rotina ----------
def rot_a(c,t):
    # dentro da cabine de passageiros
    vgrad(c,hexc('#F4EFE6'),hexc('#DCD3C4'));d=P(t,Q(19,'descer') if 0 else S[20]+1,3)
    for x in(330,960,1590):
        rect(c,x-165,90,330,460,hexc('#CFC5B4'),1,150);rect(c,x-140,115,280,410,OUT,1,130);c.save();rect(c,x-128,127,256,386,CEU,1,120);c.new_path();c.arc(x,255,128,math.pi,0);c.line_to(x+128,385);c.arc(x,385,128,0,math.pi);c.close_path();c.clip();vgrad(c,CEU,CEU2,100,520);[nuvem(c,2100-((i*330+t*150)%2500),200+(i*97)%260,.42) for i in range(8)];c.restore()
    rect(c,0,640,W,440,hexc('#3C5C9A'));
    for i in range(4):x=80+i*560;rect(c,x,560,330,520,hexc('#2D4A84'),1,70);rect(c,x+40,520,250,150,hexc('#E8E2D6'),1,50)
    a=P(t,Q(19,'percebe')-.4,.5);txt(c,'?',960,400,240,YEL,a,BLACK,'c')
def rot_b(c,t):
    # manete de potencia
    vgrad(c,hexc('#222B45'),hexc('#141A2E'));k=P(t,Q(20,'deixa')-.1,1.6)
    rect(c,120,110,700,720,hexc('#39435F'),1,50);rect(c,150,140,640,660,hexc('#2A3350'),1,36)
    for x in(340,600):
        rect(c,x-16,230,32,480,OUT,1,16);y=lerp(300,640,k);rect(c,x-18,y,36,lerp(420,80,k)*0+60,CHUM,1,10);rect(c,x-80,y-46,160,92,OUT,1,30);rect(c,x-70,y-36,140,72,WHITE,1,24);rect(c,x-70,y-6,140,12,VER)
    txt(c,'força',470,200,54,WHITE,1,BLACK,'c');txt(c,'máx',215,320,38,CHUM,1,BLACK,'c');txt(c,'mín',215,660,38,YEL,1,BLACK,'c')
    # vista do aviao descendo
    c.save();rect(c,900,110,900,720,OUT,1,50);c.new_path();c.rectangle(920,130,860,680);c.clip();ceu(c,t,1.4);poly(c,[(920,360),(1780,600),(1780,820),(920,820)],WHITE,.25);poly(c,[(920,360),(1780,600)],WHITE,.9,False,8);u=P(t,Q(20,'hora')-.3,4.5);jato(c,lerp(1150,1480,u),lerp(310,410,u),.62,.16*P(t,Q(20,'hora')-.2,.7),1-.95*k,VER,t);c.restore()
    placa(c,'quase sem força',1350,740,60,YEL,OUT,out(t,Q(20,'quase')-.1,.35))
def rot_c(c,t):
    vgrad(c,hexc('#F4EFE6'),hexc('#DCD3C4'));rect(c,170,60,620,800,hexc('#CFC5B4'),1,270);rect(c,215,105,530,710,OUT,1,240);c.save();c.new_path();c.arc(480,355,248,math.pi,0);c.line_to(728,565);c.arc(480,565,248,0,math.pi);c.close_path();c.clip();vgrad(c,CEU,CEU2,100,800);hz=lerp(760,640,P(t,S[21],3));poly(c,[(100,hz+60),(900,hz-40),(900,900),(100,900)],hexc('#5DB765'))
    for i in range(6):nuvem(c,1000-((i*260+t*170)%1300),180+(i*131)%400,.55)
    poly(c,[(140,640),(700,480),(728,520),(420,700)],PRATA);poly(c,[(700,480),(728,520),(735,430)],VER);c.restore()
    rect(c,1000,250,560,900,hexc('#2D4A84'),1,120);rect(c,1060,190,440,250,hexc('#E8E2D6'),1,80)
    x,y=1280,470+8*ss(t*1.5);rect(c,1080,640,400,500,LAR,1,130);circ(c,x,y,165,PELE);c.save();c.new_path();c.arc(x,y,170,0,7);c.clip();circ(c,x,y-155,135,CAB);c.restore()
    for s in(-1,1):
        c.new_path();c.arc(x+s*62,y+8,32,.25,math.pi-.25);c.set_source_rgb(*OUT);c.set_line_width(12);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke();rect(c,x+s*170-30,y-50,60,110,OUT,1,28)
    c.new_path();c.arc(x,y-10,178,math.pi,0);c.set_source_rgb(*OUT);c.set_line_width(20);c.stroke();c.new_path();c.arc(x,y+62,38,.3,math.pi-.3);c.set_line_width(11);c.stroke()
    for i in range(3):u=(t*.5+i/3)%1;px=1480+100*u+18*ss(u*7);py=390-230*u;circ(c,px-18,py+30,17,TEAL,1-u);rect(c,px-7,py-40,10,72,TEAL,1-u,4);rect(c,px-7,py-42,40,14,TEAL,1-u,5)
    placa(c,'nem nota',1660,700,64,GRN,WHITE,out(t,Q(21,'nota')-.2,.35),.05)
def rotina(c,t):troca(c,t,[(0,rot_a),(S[20]-.3,rot_b,'-y'),(S[21]-.35,rot_c,'x')])
# ---------- 5 caso real ----------
def noite(c,n=110):
    vgrad(c,hexc('#070D26'),hexc('#1C2E66'),0,800)
    for i in range(n):circ(c,(ss(i*12.99)*43758.5)%1*1920,(ss(i*78.23)*24634.6)%1*640,1.5+i%3,WHITE,.35+.4*abs(ss(i*1.7)))
def mar(c,t,y0=770):
    rect(c,0,y0,W,H-y0,MAR)
    for i in range(26):x=(i*173+t*18)%2050-70;rect(c,x,y0+26+(i*37)%190,60+i%4*22,6,hexc('#3E6CB0'),.6,3)
def ilha(c,x,y,s,t,al=1):
    c.push_group();c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));c.new_path();c.move_to(-230,0);c.curve_to(-180,-60,-120,-60,-90,-110);c.curve_to(-50,-170,10,-150,40,-90);c.curve_to(80,-60,190,-60,240,0);c.close_path();c.set_source_rgb(*hexc('#245C4A'));c.fill();rect(c,-190,-14,390,18,hexc('#59617A'),1,6)
    for i in range(9):circ(c,-170+i*43,-8,8,YEL);glow(c,-170+i*43,-8,34,YEL,.45+.25*ss(t*5-i))
    c.restore();c.pop_group_to_source();c.paint_with_alpha(al)
def real_a(c,t):
    noite(c);k=out(t,INI['real']-.1,.6);c.save();c.translate(960,440);c.rotate(-.035);c.scale(max(k,.001),max(k,.001));rect(c,-380,-290,760,600,OUT,1,44);rect(c,-362,-272,724,564,WHITE,1,32);rect(c,-362,-272,724,160,VER,1,32);rect(c,-362,-180,724,70,VER);txt(c,'agosto',0,-155,110,WHITE,1,BLACK,'c');txt(c,'2001',0,130,250,OUT,1,BLACK,'c')
    for x in(-220,220):rect(c,x-16,-330,32,90,CHUM,1,14)
    c.restore();placa(c,'aconteceu de verdade',960,800,58,YEL,OUT,out(t,Q(22,'valer')-.4,.4))
def tanque(c,x,y,f,a):
    rect(c,x-70,y-150,140,300,OUT,a,30);rect(c,x-56,y-136,112,272,hexc('#22305A'),a,20);h=272*f;rect(c,x-56,y+136-h,112,h,YEL if f>.3 else VER,a,min(20,h/2));txt(c,'combustível',x,y+205,40,WHITE,a,BLACK,'c')
def real_b(c,t):
    noite(c);mar(c,t);p=P(t,Q(24,'acabou')-1.0,2.0);mot=1-P(t,Q(25,'pararam')-.3,.5)
    for i in range(6):nuvem(c,2200-((i*430+t*160)%2700),620+(i*53)%90,.5,hexc('#3A4E8C'),.5)
    y=330+8*ss(t*1.4);jato(c,990,y,1.1,0,mot,GRN,t,0,None,0)
    a=P(t,Q(23,'306')-.2,.4)*(1-P(t,S[24]-.3,.3))
    if a>0:txt(c,'306 pessoas',960,640,130,YEL,a,BLACK,'c');txt(c,'oceano atlântico',960,850,48,hexc('#8FB3E8'),P(t,Q(23,'Oceano')),BLACK,'c')
    a=P(t,S[24]-.2,.4)
    if a>0:
        tanque(c,1740,330,1-p,a)
        if p<1:
            for i in range(9):u=(t*1.7+i/9)%1;circ(c,990-10-u*330,y+165+u*u*300,9*(1-u*.5),YEL,(1-u)*a)
    a=P(t,Q(25,'10')-.3,.5)
    if a>0:
        seta(c,240,765,240,765-420*a,WHITE,30,a);txt(c,'mais de',290,520,50,WHITE,a,BLACK);txt(c,'10 km',290,610,104,YEL,a,BLACK)
    a=P(t,Q(25,'pararam')-.1,.3);xis(c,1075,y+128,70,a,VER,22)
def rampa(u):return lerp(260,1610,u),lerp(170,690,u)
def real_c(c,t):
    noite(c);mar(c,t);ilha(c,1660,772,.95,t);k=P(t,Q(26,'120')-.4,1.0);u=cl((t-S[27]+.1)/(S[29]-S[27]))*.9;u=u*u*(3-2*u)*.6+u*.4;x,y=rampa(u)
    for i in range(40):
        q=i/39
        if t>S[27]-.3:px,py=rampa(q);circ(c,px,py+40,5,YEL if q<u else hexc('#6F86C0'),1 if q<u else .8)
    jato(c,x,y,.42,.17*P(t,S[27]-.3,.5),0,GRN,t,0,None,0)
    b=1-P(t,S[28]-.3,.3)
    if k>0 and b>0:
        X=lerp(260,1610,k);poly(c,[(260,838),(X,838)],YEL,b,False,9);poly(c,[(260,815),(260,861)],YEL,b,False,9);poly(c,[(X,815),(X,861)],YEL,b,False,9);placa(c,'120 km',935,838,54,YEL,OUT,k*b)
    a=out(t,Q(27,'19')-.15,.4)*(1-P(t,S[28]-.3,.3))
    if a>0:
        X,Y=1330,235;circ(c,X,Y,150*a,OUT);circ(c,X,Y,134*a,WHITE);f=cl((t-Q(27,'19')+.1)/1.6)*19/60;c.new_path();c.move_to(X,Y);c.arc(X,Y,122*a,-math.pi/2,-math.pi/2+f*2*math.pi);c.close_path();c.set_source_rgb(*YEL);c.fill();circ(c,X,Y,82*a,WHITE);txt(c,'19',X,Y+18,80*a,OUT,1,BLACK,'c');txt(c,'min',X,Y+54,34*a,OUT,1,BLACK,'c')
    # proporcao 1 : 11
    a=P(t,S[28]-.2,.4)
    if a>0:
        x0,y0,l=740,200,68
        c.push_group();rect(c,620,60,1150,250,hexc('#0A1433'),.88,30);d=P(t,Q(28,'desceu')-.3,.4);n=cl((t-Q(28,'andou')+.1)/1.5)*11.4;rect(c,x0-l-14,y0-l,l*d,l*d,VER,1,8);txt(c,'desce 1 km',x0-l-14,y0+66,46,hexc('#FF8B75'),d,BLACK)
        for i in range(12):
            w=cl(n-i)
            if w>0:rect(c,x0+i*(l+8),y0-l,l*(w if i<11 else min(w,.4)),l,GRN,1,8)
        txt(c,'anda mais de 11 km',x0+400,y0+66,46,hexc('#7DE3AE'),P(t,Q(28,'andou')),BLACK);txt(c,'→',0,0,1,WHITE,0);c.pop_group_to_source();c.paint_with_alpha(a)
def real_d(c,t):
    noite(c,70);rect(c,0,700,W,400,hexc('#2A3247'));rect(c,0,700,W,10,WHITE);v=1-P(t,Q(30,'ferida')-.4,1.6);off=t*900 if v>=1 else 0
    t1=Q(30,'ferida')-.4;dist=900*(min(t,t1))+(900*1.6*.5*P(t,t1,1.6) if t>t1 else 0)
    for i in range(14):x=2050-((i*160-0+dist)%2240);circ(c,x,706,11,YEL);glow(c,x,706,60,YEL,.5);rect(c,x-40,800,90,14,WHITE,.8)
    q=P(t,Q(29,'chegaram')-.7,.9);y=lerp(260,468,q)-34*abs(ss((t-Q(30,'duro'))*5))*math.exp(-max(0,t-Q(30,'duro'))*2.2)*(t>Q(30,'duro'));jato(c,850,y,1.25,lerp(-.02,-.05,q)*(1-P(t,Q(30,'duro'),.6)),0,GRN,t,1,None,0)
    if q>=1 and v>.05:
        for i in range(12):u=(t*2.4+i/12)%1;circ(c,770-u*300,662-u*90*abs(ss(i*2.2)),10*(1-u),[YEL,LAR][i%2],v*(1-u))
    placa(c,'todos sobreviveram',960,850 if 0 else 160,84,GRN,WHITE,out(t,Q(30,'todos')-.1,.4))
def real(c,t):troca(c,t,[(0,real_a),(S[23]-.35,real_b,'iris'),(S[26]-.35,real_c,'x'),(S[29]-.4,real_d,'y')])
# ---------- 6 helice ----------
def tela(c,x,y,w,h,on,t,i):
    rect(c,x-10,y-10,w+20,h+20,OUT,1,22);rect(c,x,y,w,h,mix(hexc('#0C1022'),hexc('#153A63'),on),1,14)
    if on>.05:
        c.save();c.rectangle(x,y,w,h);c.clip()
        if i==0:poly(c,[(x,y+h*.55),(x+w,y+h*.45),(x+w,y+h),(x,y+h)],hexc('#B07A3E'),on);poly(c,[(x+w*.2,y+h*.5),(x+w*.8,y+h*.5)],YEL,on,False,9)
        elif i==1:
            for q in(.25,.42):circ(c,x+w/2,y+h*.6,h*q,hexc('#7DE3AE'),on,5)
            poly(c,[(x+w/2,y+h*.6),(x+w/2+h*.4*co(t),y+h*.6+h*.4*ss(t))],hexc('#7DE3AE'),on,False,6)
        else:
            for j in range(4):rect(c,x+24,y+26+j*h*.22,w*(.35+.4*abs(ss(j*2+t))),h*.11,[YEL,GRN,FRIO,LAR][j],on,6)
        c.restore()
def hel_a(c,t):
    on=1-P(t,Q(31,'motor')-.1,.7)+.0;fl=on if on in(0,1) else on*(.6+.4*ss(t*40));vgrad(c,hexc('#2A3350'),hexc('#151B30'))
    c.save();c.new_path();c.move_to(180,60);c.line_to(1740,60);c.line_to(1860,360);c.line_to(60,360);c.close_path();c.set_source_rgb(*OUT);c.fill_preserve();c.clip();vgrad(c,hexc('#0B1335'),hexc('#24407C'),0,400);[circ(c,(ss(i*12.99)*43758.5)%1*1920,(ss(i*78.23)*24634.6)%1*380,2+i%2,WHITE,.7) for i in range(60)];rect(c,945,0,30,400,OUT);c.restore()
    rect(c,60,400,1800,460,hexc('#39435F'),1,40)
    for i in range(3):tela(c,150+i*570,450,480,330,fl,t,i)
    txt(c,'?',960,690,260,YEL,P(t,Q(31,'onde')-.1),BLACK,'c')
def rat(c,x,y,s,t,g):
    """helice de emergencia"""
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));rect(c,-16,-190,32,190,CHUM,1,10);rect(c,-90,-36,150,72,PRATA,1,34);rect(c,-90,-36,60,72,VER,1,30)
    c.save();c.translate(72,0);z=abs(ss(t*(26 if g else 0)+.9));oval(c,0,0,26,175,FRIO,.35*g)
    for q in(-1,1):rect(c,-9,(0 if q>0 else -170*z-6),18,170*z+6,OUT,1,9);rect(c,-6,(0 if q>0 else -165*z-4),12,165*z+4,YEL,1,6)
    circ(c,2,0,26,OUT);circ(c,2,0,18,WHITE);c.restore();c.restore()
def hel_b(c,t):
    ceu(c,t,2.6,hexc('#3A8FCB'),hexc('#D7F1FC'));z=P(t,Q(32,'pequena')-.3,1.0);op=out(t,Q(33,'salta')-.1,.45);g=t>Q(33,'salta')+.3
    # barriga do aviao em close
    c.new_path();c.move_to(-50,60);c.line_to(W+50,60);c.line_to(W+50,300);c.curve_to(1500,430,500,440,-50,400);c.close_path();c.set_source_rgb(*WHITE);c.fill();c.new_path();c.move_to(-50,300);c.line_to(W+50,210);c.line_to(W+50,300);c.curve_to(1500,430,500,440,-50,400);c.close_path();c.set_source_rgb(*PRATA);c.fill();rect(c,-50,-60,W+100,122,WHITE)
    for i in range(12):rect(c,60+i*165,70,82,112,hexc('#2A3350'),1,34)
    rect(c,-50,230,W+100,16,VER)
    ca=P(t,Q(32,'escondida')-.2,.4)
    rect(c,770,318,380,100,OUT,1,20);rect(c,782,330,356,76,hexc('#4A5570'),1,14)
    if op<=0:
        for i in range(3):rect(c,820+i*100,352,60,32,YEL,.35+.4*ca*abs(ss(t*4)),10)
    rat(c,930,lerp(360,610,op),lerp(.45,1.15,op),t,g) if op>0 else None
    if op<1:rect(c,782,330,356,76*(1-op),mix(PRATA,WHITE,.3),1,10);[circ(c,x,368,7,CHUM,1-op) for x in(800,1120)]
    if op>0:poly(c,[(782,404),(782-90*op,404+130*op),(800-90*op,404+140*op),(806,404)],PRATA)
    if ca>0 and op<.2:circ(c,960,368,250,YEL,ca,12);txt(c,'fica escondida aqui',960,740,78,OUT,ca,BLACK,'c')
    if g:
        for i in range(9):u=(t*1.5+i/9)%1;y=480+i*36;poly(c,[(1850-u*700,y),(1990-u*700,y)],WHITE,.9*(1-u),False,9)
def hel_c(c,t):
    vgrad(c,hexc('#1B2647'),hexc('#2F4A8C'));e=P(t,Q(34,'alimenta')-.1,.8)
    for i in range(14):u=(t*1.3+i*.137)%1;y=150+(i*97)%600;poly(c,[(880-u*1000,y),(1050-u*1000,y)],FRIO,.7*ss(u*3.14),False,10)
    txt(c,'vento',220,150,64,FRIO,P(t,Q(34,'vento')-.1),BLACK,'c');rat(c,520,470,1.75,t,1)
    pts=[(640,470),(960,470),(960,250),(1230,250)];p2=[(960,470),(960,690),(1230,690)]
    if e>0:wire(c,pts,t,OUT,16,e,520,110,11);wire(c,p2,t,OUT,16,e,520,110,11)
    tela(c,1250,120,500,270,e,t,0);rect(c,1240,550,520,280,OUT,1,26);rect(c,1252,562,496,256,mix(hexc('#0C1022'),hexc('#39435F'),e),1,18);c.save();c.translate(1500,700);c.rotate(.25*ss(t*2)*e);col=mix(CHUM,WHITE,e);curva(c,[(-150,-70),(-150,40),(-60,50),(60,50),(150,40),(150,-70)],col,34);rect(c,-20,40,40,90,col,1,10);c.restore()
    txt(c,'instrumentos',1500,450,46,WHITE,e,BLACK,'c');txt(c,'controles',1500,530,1,WHITE,0);placa(c,'só o essencial',520,800,60,YEL,OUT,out(t,Q(34,'essencial')-.2,.35))
def helice(c,t):troca(c,t,[(0,hel_a),(S[32]-.35,hel_b,'y'),(S[34]-.05,hel_c,'x')])
# ---------- 7 um motor so ----------
def frente(c,x,y,s,a1,a2,rot=0):
    """aviao visto de frente"""
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001));poly(c,[(0,40),(-760,-60),(-770,-40),(-130,100),(130,100),(770,-40),(760,-60)],CHUM);poly(c,[(-14,-140),(14,-140),(24,-380),(-24,-380)],VER);poly(c,[(-260,-120),(260,-120),(120,-80),(-120,-80)],CHUM)
    circ(c,0,0,170,OUT);circ(c,0,0,160,WHITE);c.save();c.new_path();c.arc(0,0,160,0,7);c.clip();rect(c,-170,60,340,120,PRATA);rect(c,-170,48,340,14,VER);c.restore();poly(c,[(-105,-50),(-85,-100),(-8,-108),(-8,-55)],OUT);poly(c,[(105,-50),(85,-100),(8,-108),(8,-55)],OUT)
    for px,an in((-370,a1),(370,a2)):rect(c,px-14,10,28,60,CHUM);leque(c,px,108,82,an)
    c.restore()
def um_a(c,t):
    ceu(c,t,.5,hexc('#F2714D'),hexc('#FFD9A0'));t0=Q(35,'parar');a1=t*15 if t<t0 else t0*15+4*(1-math.exp(-(t-t0)*2));frente(c,960,440,1.05,a1,t*15,-.03*P(t,t0,.6)+.012*ss(t*2));k=P(t,Q(35,'só')-.3,.35);x1,y1=960-388,440+113;xis(c,x1,y1+8,92,k,VER,26)
    placa(c,'nem precisa planar',960,810,66,WHITE,OUT,out(t,Q(36,'precisa')-.2,.4))
    if t>Q(36,'precisa')-.2:circ(c,960+392,440+108,118+8*ss(t*6),GRN,1,14)
def um_b(c,t):
    vgrad(c,hexc('#8FD3C4'),hexc('#E3F6EE'));rect(c,0,790,W,300,hexc('#4B5468'));[rect(c,60+i*230-(t*300)%230,850,120,14,WHITE) for i in range(10)]
    u=P(t,Q(37,'subir')-1.1,2.0);u=cl((t-Q(37,'provar')+.3)/2.6);u=u*u*(3-2*u);x=lerp(330,790,u);y=lerp(640,300,u);jato(c,x,y,.72,-.2*ss(u*3.14*.6),1,TEAL,t,u<.35)
    if u>.05:poly(c,[(330,700),(x-60,y+70)],OUT,.35,False,8)
    # prancheta de teste
    rect(c,1240,110,540,700,hexc('#8A5A36'),1,30);rect(c,1270,160,480,620,WHITE,1,12);rect(c,1410,80,200,80,CHUM,1,20);txt(c,'teste',1510,250,78,OUT,1,BLACK,'c')
    for i,(l,q) in enumerate((('um motor',Q(37,'provar')),('desligado',99),('sobe?',Q(37,'subir')))):txt(c,l,1310,[350,410,520][i],54,OUT,1,BLACK)
    certo(c,1680,350,40,out(t,Q(37,'provar')+.2,.3));certo(c,1680,502,46,out(t,Q(37,'só')-.1,.3));k=P(t,Q(38,'não')-.2,.25)
    if t>S[38]-.3:
        n=P(t,S[38]-.2,.35);txt(c,'sem isso:',1310,630,46,CHUM,n,BLACK)
        if k>0:c.save();c.translate(1510,700);c.rotate(-.1);z=1+.8*(1-k);c.scale(max(z,.001),max(z,.001));rect(c,-215,-46,430,92,VER,k,12);rect(c,-205,-36,410,72,WHITE,k,8);txt(c,'não voa',0,24,66,VER,k,BLACK,'c');c.restore()
def um(c,t):troca(c,t,[(0,um_a),(S[37]-.35,um_b,'x')])
# ---------- 8 fim ----------
def fim_a(c,t):
    ceu(c,t,1.2,hexc('#2A8BC9'),hexc('#CDEDFB'));rect(c,0,800,W,300,hexc('#4FA85B'));d=cl((t-S[40]+.2)/(E_[40]-S[40]));y=lerp(230,520,d)
    k=P(t,Q(39,'mágica')-.4,.35)*(1-P(t,S[40]-.3,.3))
    if k>0:
        for i in range(10):an=i*.628+t;poly(c,[(1430+co(an)*(110+30*ss(t*4+i)),300+ss(an)*(110+30*ss(t*4+i))),(1430+co(an)*170,300+ss(an)*170)],YEL,k,False,12)
        c.save();c.translate(1430,300);c.rotate(-.6);rect(c,-120,-13,240,26,OUT,k,8);rect(c,70,-13,50,26,WHITE,k,8);c.restore();xis(c,1430,300,130,P(t,Q(39,'mágica')-.05,.35))
    jato(c,880,y,.95,.07*(d>0),0,VER,t)
    a=P(t,S[40]-.2,.4)
    if a>0:
        rect(c,90,130,110,650,OUT,a,40);h=lerp(610,200,d);rect(c,108,762-h,74,h,mix(VER,GRN,1-d),a,28);txt(c,'altura',230,180,50,OUT,a,BLACK)
        p=P(t,Q(40,'achar')-.4,.6)
        if p>0:poly(c,[(1340,800),(1700,800),(1840,1080),(1080,1080)],hexc('#4B5468'),p);[poly(c,[(1515-3-j*3,815+j*50),(1521+3+j*3,815+j*50),(1521+4+j*4,840+j*52),(1515-4-j*4,840+j*52)],WHITE,p) for j in range(5)];c.save();c.translate(1520,690-14*abs(ss(t*4)));circ(c,0,-60,62,VER,p);poly(c,[(-52,-30),(52,-30),(0,60)],VER,p);circ(c,0,-60,26,WHITE,p);c.restore();txt(c,'pista',1520,540,64,OUT,p,BLACK,'c')
def fim_b(c,t):
    vgrad(c,hexc('#F9D877'),hexc('#F2A93B'));k=out(t,S[41]-.2,.5);b=P(t,S[42]-.3,.5);f=cl((t-S[41])/8)
    X=lerp(960,430,b)
    c.save();c.translate(X,440);c.scale(max(k,.001),max(k,.001))
    c.new_path();c.move_to(-170,-270);c.curve_to(-170,-90,-30,-60,-30,0);c.curve_to(-30,60,-170,90,-170,270);c.line_to(170,270);c.curve_to(170,90,30,60,30,0);c.curve_to(30,-60,170,-90,170,-270);c.close_path();c.set_source_rgb(*hexc('#EAF6FC'));c.fill_preserve();c.save();c.clip();rect(c,-200,-270+40+190*f,400,240-190*f,CEU);rect(c,-200,270-60-170*f,400,300,CEU);rect(c,-7,-20,14,300,CEU);c.restore();c.set_source_rgb(*OUT);c.set_line_width(16);c.stroke();rect(c,-215,-318,430,56,OUT,1,22);rect(c,-215,262,430,56,OUT,1,22)
    c.save();c.rectangle(-150,-250,300,180);c.clip();jato(c,0,-170+60*f,.2,.05,0,VER,t);c.restore();c.restore()
    txt(c,'tempo',1450,500,190,OUT,P(t,Q(41,'tempo')-.1)*(1-b),BLACK,'c');txt(c,'altura',480,500,130,OUT,P(t,Q(41,'altura')-.1)*(1-b),BLACK,'c');
    if t<S[42]:txt(c,'=',0,0,1,OUT,0)
    if b>0:
        c.push_group();g=P(t,Q(42,'vento')-.6,1.2);ang=t*3+max(0,t-Q(42,'vento')+.6)**2*5
        for i in range(12):u=(t*1.4+i*.19)%1;y=190+i*44;poly(c,[(1880-u*420,y),(1960-u*420,y)],WHITE,.95*ss(u*3.14)*(.3+.7*g),False,11)
        leque(c,1200,430,250,ang);
        if g>.7:glow(c,1200,430,420,YEL,.4*(g-.7)/.3)
        placa(c,'ligar de novo',1200,780,62,GRN,WHITE,out(t,Q(42,'ligar')-.1,.4));txt(c,'vento',1700,150,64,OUT,P(t,Q(42,'vento')-.1),BLACK,'c');c.pop_group_to_source();c.paint_with_alpha(b)
def fim_c(c,t):
    ceu(c,t,.8,hexc('#4B3FA0'),hexc('#FFB38A'));p=lambda q:(lerp(120,1800,q),760-520*ss(min(q/.42,1)*1.5708) if q<.42 else lerp(240,770,((q-.42)/.58)**1.25));u=lerp(0,.42,P(t,S[43]-.2,2.1));u=lerp(u,.97,cl((t-Q(44,'altura')+.6)/2.9)) if t>Q(44,'altura')-.6 else u
    rect(c,0,810,W,280,hexc('#3B2F72'));n=60
    for i in range(n):
        q=i/n
        if q<u:x,y=p(q);circ(c,x,y+30,7,YEL if q<.42 else WHITE)
    x,y=p(u);x2,y2=p(min(1,u+.01));x1,y1=p(max(0,u-.01));jato(c,x,y,.5,math.atan2(y2-y1,x2-x1)*.6,1 if u<.41 else 0,VER,t)
    pill(c,'motor paga a subida',345,100,46,YEL,OUT,P(t,Q(43,'leva')-.1),BLACK);pill(c,'altura paga a volta',1500,130,50,WHITE,OUT,P(t,Q(44,'paga')-.3),BLACK)
def fim_d(c,t):
    rect(c,0,0,W,H,hexc('#1F6FB5'));raios(c,960,480,1500,hexc('#2A7DC4'),24,t*.08);z=out(t,S[45]-.3,.35);m=P(t,E_[45]+.9,.6);marca(c,lerp(960,480,m),470,lerp(1.25,1.0,m)*(z+.04*ss(t*5)))
    if m>0:txt(c,'no próximo vídeo',960,290,56,CREAM,m);txt(c,'Quem decidiu',958,410,80,WHITE,m,BLACK);txt(c,'que a semana',958,510,80,WHITE,m,BLACK);txt(c,'tem 7 dias?',958,610,80,YEL,m,BLACK)
def fim(c,t):troca(c,t,[(0,fim_a),(S[41]-.35,fim_b,'iris'),(S[43]-.35,fim_c,'x'),(S[45]-.45,fim_d,'iris')])
F=dict(inicio=inicio,asa=asa,ladeira=ladeira,rotina=rotina,real=real,helice=helice,um=um,fim=fim)
SONS=dict(clique=[Q(1,'dois'),Q(1,'pararam'),Q(20,'quase'),Q(25,'pararam'),Q(35,'parar')],
 ding=[Q(3,'continua'),Q(10,'funciona'),Q(17,'planar'),Q(29,'chegaram')+.1,Q(30,'todos'),Q(34,'alimenta')+.3,Q(37,'só'),Q(42,'ligar')],
 pop=[S[4]-.3,Q(6,'asa')-.2,Q(9,'empurrão'),Q(12,'altura'),Q(14,'pedalar'),Q(18,'sem'),Q(26,'120'),Q(27,'19'),Q(33,'salta'),Q(36,'precisa'),Q(40,'achar'),S[45]-.25],
 nao=[Q(2,'despencar'),Q(5,'motor'),Q(24,'acabou'),Q(31,'motor'),Q(38,'não'),Q(39,'mágica')])
