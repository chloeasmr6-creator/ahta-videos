from kit import *
YEL=hexc('#FFC42E');GRN=hexc('#2BB673');PUR=hexc('#6C4AB6');VOCE=hexc('#E8432A');ANA=PUR
def celular(c,x,y,s,cor,a=0):
    c.translate(x,y);c.rotate(a);c.scale(s,s);rect(c,-172,-332,344,664,OUT,1,54);rect(c,-150,-304,300,608,WHITE,1,34);rect(c,-150,-304,300,96,cor,1,34);rect(c,-150,-250,300,44,cor)
def fone(c,x,y,s,cor,titulo,a=0):
    c.save();celular(c,x,y,s,cor,a);txt(c,titulo,0,-238,34,WHITE,1,BLACK,'c')
def rosto(c,x,y,r,pele,cab,longo=0):
    if longo:rect(c,x-r*1.12,y-r*.75,r*2.24,r*1.85,cab,1,r*.7)
    circ(c,x,y,r,pele);c.save();c.new_path();c.arc(x,y,r*1.03,0,7);c.clip();circ(c,x,y-r*.95,r*.82,cab);c.restore()
    for d in(-.34,.34):circ(c,x+d*r,y+.08*r,r*.09,OUT)
    c.new_path();c.arc(x,y+.25*r,r*.32,.3,math.pi-.3);c.set_source_rgb(*OUT);c.set_line_width(r*.08);c.stroke()
def eu(c,x,y,r):rosto(c,x,y,r,hexc('#C98A5E'),hexc('#2A1A14'))
def ana(c,x,y,r):rosto(c,x,y,r,hexc('#8A5636'),hexc('#1D1210'),1)
def nota(c,x,y,s,a=0,al=1):
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);rect(c,-110,-54,220,108,OUT,al,12);rect(c,-103,-47,206,94,hexc('#6FC3C9'),al,8);circ(c,0,0,30,hexc('#BFE6E8'),al);txt(c,'100',0,13,34,OUT,al,BLACK,'c');rect(c,-92,-36,26,14,OUT,al*.5,3);rect(c,66,22,26,14,OUT,al*.5,3);c.restore()
def moeda(c,x,y,r,al=1):circ(c,x,y,r,OUT,al);circ(c,x,y,r*.88,AMB,al);txt(c,'R$',x,y+r*.28,r*.78,OUT,al,BLACK,'c')
def xis(c,x,y,r,k,col=VOCE,lw=24):
    if k>0:
        for s,q in((1,cl(k*2)),(-1,cl(k*2-1))):
            if q>0:poly(c,[(x-r*s,y-r),(x-r*s+2*r*s*q,y-r+2*r*q)],OUT,1,False,lw+14)
        for s,q in((1,cl(k*2)),(-1,cl(k*2-1))):
            if q>0:poly(c,[(x-r*s,y-r),(x-r*s+2*r*s*q,y-r+2*r*q)],col,1,False,lw)
def certo(c,x,y,r,k,col=GRN):
    if k>0:circ(c,x,y,r*k,col);poly(c,[(x-r*.42*k,y+r*.02),(x-r*.1*k,y+r*.34*k),(x+r*.45*k,y-r*.32*k)],WHITE,1,False,r*.2)
def predio(c,x,y,s,cor,nome):
    c.save();c.translate(x,y);c.scale(s,s);rect(c,-180,-40,360,44,OUT,1,8);rect(c,-155,-250,310,215,hexc('#F3E9D6'))
    for i in range(4):rect(c,-135+i*77,-235,38,195,mix(cor,WHITE,.25),1,6)
    poly(c,[(-190,-245),(0,-365),(190,-245)],cor);circ(c,0,-290,26,WHITE);txt(c,'$',0,-276,38,cor,1,BLACK,'c');rect(c,-190,-262,380,24,mix(cor,OUT,.35),1,5);txt(c,nome,0,68,50,WHITE,1,BLACK,'c');c.restore()
def cronometro(c,x,y,r,f,num_,al=1,col=AMB):
    rect(c,x-r*.14,y-r*1.36,r*.28,r*.3,OUT,al,8);circ(c,x,y,r*1.1,OUT,al);circ(c,x,y,r*.94,WHITE,al)
    c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,-math.pi/2,-math.pi/2+2*math.pi*f);c.close_path();c.set_source_rgba(*col,al);c.fill();circ(c,x,y,r*.66,WHITE,al);txt(c,num_,x,y+r*.2,r*.56,OUT,al,BLACK,'c')
def botao(c,x,y,w,h,col,s,size=36,al=1):rect(c,x-w/2,y-h/2,w,h,col,al,h*.32);txt(c,s,x,y+size*.36,size,WHITE,al,BLACK,'c')
def dedo(c,x,y):rect(c,x-26,y,52,520,hexc('#C98A5E'),1,26);rect(c,x-17,y+7,34,36,hexc('#EBC2A3'),1,14)
def central(c,x,y,s,t,lig=1):
    glow(c,x,y,300*s,AMB,.35*lig);rect(c,x-170*s,y-105*s,340*s,210*s,OUT,1,30*s);rect(c,x-156*s,y-91*s,312*s,182*s,hexc('#22407A'),1,22*s)
    for i in range(3):
        rect(c,x-134*s,y+(-72+i*52)*s,268*s,38*s,hexc('#14284F'),1,8*s)
        for j in range(6):circ(c,x+(-112+j*24)*s,y+(-53+i*52)*s,7*s,GRN if math.sin(t*5+i*2+j*1.7)>-.2 else hexc('#33508A'))
        rect(c,x+60*s,y+(-60+i*52)*s,58*s,14*s,AMB,.9,5*s)
def cofre(c,x,y,s,cor,val,brilho=0,aberto=0):
    if brilho>0:glow(c,x,y,330*s,AMB,.6*brilho)
    c.save();c.translate(x,y);c.scale(s,s);rect(c,-190,-180,380,360,OUT,1,34);rect(c,-174,-164,348,328,cor,1,24);rect(c,-140,-130,280,170,mix(cor,OUT,.45),1,18);circ(c,0,-45,64,hexc('#D5DBE5'));circ(c,0,-45,46,hexc('#8F9BAE'))
    c.save();c.translate(0,-45);c.rotate(aberto*3)
    for i in range(3):c.rotate(math.pi/3);rect(c,-58,-7,116,14,OUT,1,6)
    c.restore();rect(c,-150,66,300,70,WHITE,1,14);txt(c,val,0,116,44,OUT,1,BLACK,'c');c.restore()
def inicio(c,t):
    rect(c,-W,-H,3*W,3*H,hexc('#E8432A'));raios(c,960,480,1500,hexc('#EE5237'),24,t*.03)
    k=P(t,S[4]-.35,.45)
    ap=Q(0,'confirmar')+.35;cai=Q(0,'aparece')
    if k<1:
        c.save();c.translate(0,-1000*k)
        fone(c,480,470,1.12,VOCE,'Você');txt(c,'enviar',0,-130,34,STEEL,1,SANS,'c');v=out(t,S[0]+.2,.8);txt(c,'R$ '+num(100*v),0,-50,64,OUT,1,BLACK,'c');txt(c,'para Ana',0,20,36,STEEL,1,SANS,'c')
        ok=t>ap;botao(c,0,150,244,84,GRN if ok else VOCE,'enviado!' if ok else 'confirmar',34);c.restore()
        fx=out(t,S[0]+.9,.7)*(1-P(t,ap+.3,.5))
        if fx>0:dedo(c,520,lerp(1100,650,fx)-(14 if ap-.1<t<ap+.15 else 0))
        sh=6*math.sin(t*70)*(1-P(t,cai,.5)) if t>cai else 0
        fone(c,1440+sh,470,1.12,ANA,'Ana');b=out(t,cai,.45)
        txt(c,'saldo',0,-130,34,STEEL,1,SANS,'c');txt(c,'R$ '+num(80+100*b),0,-50,64,OUT,1,BLACK,'c')
        if b>0:
            c.save();c.translate(0,90);c.scale(b,b);rect(c,-128,-58,256,116,GRN,1,24);txt(c,'+ R$ 100',0,2,46,WHITE,1,BLACK,'c');txt(c,'Pix recebido',0,40,28,WHITE,1,SANS,'c');c.restore()
        c.restore();eu(c,265,215,72);ana(c,1660,215,72)
        # dinheiro que tenta viajar
        n1=out(t,S[1]+.1,.9);e=1-P(t,S[3]-.25,.35)
        if n1>0 and e>0:
            c.save();c.translate(0,-60*(1-e));nota(c,lerp(640,960,n1),330-70*math.sin(n1*math.pi)+6*math.sin(t*3),1.25,-.12,e);moeda(c,960,560+6*math.sin(t*3+1),72*out(t,S[1]+.5,.5),e)
            if e>.9:xis(c,960,330,92,P(t,Q(2,'nota'),.4));xis(c,960,560,72,P(t,Q(2,'moeda'),.4))
            c.restore()
        q=out(t,S[3]-.05,.5)
        if q>0:cronometro(c,960,450,170*q,((t-S[3])*.8)%1,'?')
        c.restore()
    if k>0:
        c.save();c.translate(0,1000*(1-k));z=1+.02*math.sin(t*4);c.translate(960,430);c.scale(z,z);balao(c,-620,-250,1240,430,120,YEL,34);forte(c,'Como',0,-75,170,OUT,0,'c');forte(c,'funciona isso?',0,95,140,OUT,0,'c');c.restore()
NOM=['Beto L.','Carla M.','Davi R.','Ana S.','Edu P.','Fabi T.','Gil N.','Helô C.','Igor V.','Júlia A.','Leo B.','Mara D.']
def chave(c,t):
    vgrad(c,hexc('#F9F1E0'),CREAM)
    k=P(t,S[10]-.45,.6)
    if k<1:
        c.save();c.translate(-W*k,0)
        fone(c,350,480,1.15,VOCE,'Pix');txt(c,'chave',-118,-120,32,STEEL);rect(c,-124,-100,248,74,hexc('#E9ECF2'),1,16)
        s='11 9••••-4321';n=int(cl((t-Q(6,'digita'))/1.3)*len(s));txt(c,s[:n]+('|' if int(t*2.5)%2 and t<S[7] else ''),-110,-52,29,OUT,1,BLACK)
        if t<S[6]:botao(c,0,130,244,84,VOCE,'confirmar',34)
        a=P(t,S[5]+.9,.4)*(1-P(t,S[6]-.1,.3))
        q=P(t,Q(6,'seu'),.4)*(1-P(t,Q(9,'essa'),.3))
        if q>0:circ(c,0,130,86*q,hexc('#D5DBE5'));txt(c,'?',0,168,110*q,OUT,q,BLACK,'c')
        r=out(t,Q(9,'essa'),.45)
        if r>0:circ(c,0,100,1,WHITE);ana(c,0,110,72*r);txt(c,'Ana S.',0,240,46,OUT,r,BLACK,'c')
        c.restore()
        if a>0:arrow(c,860,700,590,640,VOCE,14,a);txt(c,'antes disso...',880,722,76,VOCE,a,BLACK)
        # lista gigante
        g=out(t,S[7]+.5,.7)
        if g>0:
            X=lerp(2000,1050,g);rect(c,X-20,70,790,800,OUT,1,34);rect(c,X,90,750,760,WHITE,1,22);rect(c,X,90,750,110,hexc('#22407A'),1,22);rect(c,X,150,750,50,hexc('#22407A'));txt(c,'lista de chaves',X+375,164,52,WHITE,1,BLACK,'c')
            c.save();c.rectangle(X,204,750,640);c.clip();st=P(t,S[9]-.3,.9);v=(t-S[7])*520;alvo=3;tot=(alvo-2)*106
            stop=max(0,S[9]-.3-S[7])*520;base=math.ceil(stop/(12*106))*12*106+tot
            off=lerp(min(v,stop),base,st) if t>S[9]-.3 else v
            i0=int(off//106)
            for i in range(i0,i0+8):
                y=204+i*106-off;hit=st>=1 and i%12==alvo
                hl=P(t,S[9]+.65,.25) if i%12==alvo and i*106-off>100 and i*106-off<320 else 0
                if hl:rect(c,X+8,y+5,734,96,YEL,hl,14)
                circ(c,X+62,y+53,32,[VOCE,TEAL,PUR,AMB,GRN][i%5]);txt(c,NOM[i%12][0],X+62,y+67,38,WHITE,1,BLACK,'c');txt(c,NOM[i%12],X+118,y+66,40,OUT,1,BLACK);txt(c,'banco %d · conta ••%d'%(i*7%9+1,i*37%90+10),X+355,y+65,32,INK if hl else STEEL)
            c.restore();txt(c,'Banco Central',X+375,905,1,WHITE,0)
            # pergunta e resposta viajando
            for t0,x0,x1,tx,col in((S[7]+1.2,600,1000,'de quem é?',VOCE),(Q(9,'essa')-.35,1000,600,'é da Ana!',GRN)):
                u=(t-t0)/.9
                if 0<u<1.6:e=cl(u);e=e*e*(3-2*e);pill(c,tx,lerp(x0,x1,e)+20,420,52,col,WHITE,cl((1.6-u)*4),BLACK)
        b=P(t,S[8]+.7,.4)*(1-P(t,S[9]-.2,.3))
        if b>0:pill(c,'o país inteiro aqui',1425,790,60,VOCE,WHITE,b,BLACK)
        c.restore()
    if k>0:
        c.save();c.translate(W*(1-k),0);tr=P(t,Q(12,'perceber')-.1,.35)
        fone(c,600,480,1.25,VOCE,'conferir');txt(c,'você vai pagar',0,-140,32,STEEL,1,SANS,'c');txt(c,'R$ 100',0,-68,58,OUT,1,BLACK,'c');txt(c,'para',0,-12,30,STEEL,1,SANS,'c')
        p=P(t,S[11],.35);z=1+.05*math.sin(t*6)*p*(1-tr);rect(c,-138*z,4,276*z,86,mix(YEL,hexc('#FFB3A3'),tr),max(p,.0),18);txt(c,'Ana S.' if tr<.5 else 'Outro nome',0,62,46 if tr<.5 else 40,OUT if tr<.5 else VOCE,1,BLACK,'c')
        botao(c,0,190,244,84,GRN if tr<.5 else STEEL,'pagar',36);c.restore()
        if tr<.5:
            m=out(t,S[11]-.1,.5)*(1-tr*2)
            if m>0:c.save();c.translate(600,540);circ(c,0,0,238*m,OUT,1,26);circ(c,0,0,238*m,YEL,1,12);poly(c,[(170*m,170*m),(310*m,310*m)],OUT,1,False,44);poly(c,[(172*m,172*m),(306*m,306*m)],YEL,1,False,26);c.restore()
            txt(c,'o nome',1130,360,96,OUT,P(t,Q(10,'nome')),BLACK);txt(c,'aparece antes',1130,460,96,OUT,P(t,Q(10,'aparece')),BLACK);txt(c,'leia sempre!',1130,600,110,VOCE,P(t,S[11]),BLACK)
        else:
            xis(c,600,712,70,P(t,Q(12,'golpe')-.1,.35));txt(c,'nome diferente?',1060,420,86,OUT,tr,BLACK);txt(c,'não pague.',1060,550,130,VOCE,tr,BLACK)
        c.restore()
def banco(c,t):
    vgrad(c,hexc('#17767C'),hexc('#0F4C52'));k=P(t,S[14]-.3,.6)
    if k<1:
        c.save();c.translate(0,-1050*k);fone(c,960,470,1.2,VOCE,'senha')
        for i in range(4):
            on=t>S[13]+.35+i*.22;circ(c,-84+i*56,-110,17,OUT if on else hexc('#D5DBE5'))
        for i in range(9):
            pr=any(abs(t-(S[13]+.35+j*.22))<.09 and [4,1,8,2][j]==i for j in range(4));circ(c,-80+(i%3)*80,-20+(i//3)*84,32,YEL if pr else hexc('#EDF0F5'));txt(c,str(i+1),-80+(i%3)*80,-6+(i//3)*84,38,OUT,1,BLACK,'c')
        c.restore();c.restore()
    if k>0:
        c.save();c.translate(0,1050*(1-k));predio(c,360,760,1.35,VOCE,'seu banco');tm=[Q(15,'saldo'),Q(15,'limite'),Q(15,'fraude')];ruim=P(t,Q(16,'estranho'),.4)
        for i,(l,t0) in enumerate(zip(['tem saldo?','cabe no limite?','parece normal?'],tm)):
            y=150+i*210;a=out(t,S[14]+.5+i*.18,.5);x=lerp(2100,780,a);falha=i==2 and ruim>.5;rect(c,x-10,y-10,960,180,OUT,1,34);rect(c,x,y,940,160,mix(WHITE,hexc('#FFD9A0'),ruim) if i==2 else WHITE,1,26);txt(c,l,x+50,y+104,72,OUT,1,BLACK)
            z=out(t,t0+.25,.3)
            if falha:circ(c,x+840,y+80,54,AMB);txt(c,'!',x+840,y+112,90,OUT,1,BLACK,'c')
            else:certo(c,x+840,y+80,54,z)
        p=out(t,Q(16,'segurar'),.4)
        if p>0:c.save();c.translate(360,190);c.scale(p,p);rect(c,-262,-62,524,124,OUT,1,30);rect(c,-250,-50,500,100,AMB,1,22);txt(c,'em análise'+'.'*(int(t*3)%4),-205,20,58,OUT,1,BLACK);c.restore()
        c.restore()
def cofres(c,t):
    vgrad(c,hexc('#101B38'),hexc('#1F3563'));k=P(t,S[18]-.1,.8);v=P(t,S[19]-.1,.7)
    # rede de bancos -> central
    cy=lerp(430,190,k);cs=lerp(1.45,.95,k);bancos=[(250,300,VOCE,'seu banco'),(1670,300,ANA,'banco da Ana'),(250,820,TEAL,''),(1670,820,GRN,''),(620,840,AMB,''),(1300,840,hexc('#3E7CC4'),'')]
    a=1-k
    lg=P(t,Q(17,'liga')-.2,.8)
    if a>0:
        c.push_group()
        for i,(x,y,col,n) in enumerate(bancos):
            q=1 if i==0 else lg
            if q>0:poly(c,[(x,y-60),(lerp(x,960,q),lerp(y-60,430,q))],hexc('#5A74A8'),1,False,8)
        for i,(x,y,col,n) in enumerate(bancos):
            q=1 if i==0 else out(t,Q(17,'liga')-.2+i*.1,.4)
            if q>0:predio(c,x,y,.62*q,col,n)
        u=cl((t-Q(17,'aviso'))/1.1);u=u*u*(3-2*u)
        if 0<u<1:pill(c,'pagar R$ 100',lerp(330,960,u),lerp(240,430,u)-40,44,YEL,OUT,1,BLACK)
        c.pop_group_to_source();c.paint_with_alpha(a)
    central(c,960,cy,cs,t);txt(c,'central do Banco Central',960,cy-150*cs-20,lerp(58,1,min(1,k*3)),AMB,P(t,Q(17,'central')-.1,.4)*(1-min(1,k*3)),BLACK,'c')
    s=P(t,S[18],.35)*(1-P(t,S[19]-.2,.3))
    if s>0:txt(c,'o segredo',960,560,190,YEL,s,BLACK,'c')
    if v>0:
        rect(c,90,lerp(1200,330,v),1740,560,hexc('#16274D'),1,50);rect(c,90,lerp(1200,330,v),1740,560,hexc('#3B568F'),.0,50)
        dy=lerp(870,0,v);mv0=Q(23,'Tira')+.5;mv1=Q(23,'põe')+.6;u=cl((t-mv0)/(mv1-mv0));tira=P(t,mv0,.3);poe=P(t,mv1-.1,.3)
        for i,(x,col) in enumerate([(720,TEAL),(960,AMB),(1200,GRN)]):c.push_group();cofre(c,x,650+dy,.52,col,'•••••');c.pop_group_to_source();c.paint_with_alpha(.35 if t>S[20]-.2 else 1)
        cofre(c,360,610+dy,1.12,VOCE,num(5000-100*tira),P(t,S[23],.3)*(1-poe),tira);cofre(c,1560,610+dy,1.12,ANA,num(3000+100*poe),P(t,Q(23,'põe'),.3)*(1-P(t,S[25]+1.3,.5)),poe)
        txt(c,'seu banco',360,870+dy,48,CREAM,1,BLACK,'c');txt(c,'banco da Ana',1560,870+dy,48,CREAM,1,BLACK,'c')
        if 0<tira and u<1:
            e=u*u*(3-2*u);x=lerp(360,1560,e);y=600-250*math.sin(e*math.pi)
            for j in range(1,5):nota(c,x-j*26,y+j*5,.95,-.1,.12)
            nota(c,x,y,1.15,-.08+.1*math.sin(t*5))
        b=out(t,Q(20,'posso')-.1,.35)*(1-P(t,S[22]-.2,.3))
        if b>0:
            c.save();c.translate(700,150);c.scale(b,b);balao(c,-430,-95,430,150,55,YEL,18,-1);txt(c,'posso mandar?',-215,-3,48,OUT,1,BLACK,'c');c.restore()
        b=out(t,Q(21,'pode')-.05,.3)*(1-P(t,S[22]-.2,.3))
        if b>0:c.save();c.translate(1560,330);c.scale(b,b);balao(c,-150,-190,330,150,55,GRN,18);txt(c,'pode!',15,-92,72,WHITE,1,BLACK,'c');c.restore()
        b=P(t,S[22],.4)*(1-P(t,mv0-.1,.3));txt(c,'− 100   e   + 100',960,480,90,YEL,b,BLACK,'c')
        b=out(t,S[24]-.05,.35)
        if b>0 and t<S[25]-.1:certo(c,960,430,100,b)
        b=P(t,S[25]-.05,.35);txt(c,'só mudou',960,430,96,YEL,b,BLACK,'c');txt(c,'de cofre',960,525,96,YEL,b,BLACK,'c')
def saldo(c,t):
    vgrad(c,hexc('#FFD368'),hexc('#F7B53A'));k=P(t,S[29]-.3,.6)
    d1=P(t,Q(27,'diminui'),.6);d2=P(t,Q(28,'aumenta'),.6)
    if k<1:
        c.save();c.translate(-W*k,0)
        for x,cor,nome,v,dd,fn,n in((520,VOCE,'Você',350-100*d1,d1,eu,'− 100'),(1400,ANA,'Ana',80+100*d2,d2,ana,'+ 100')):
            sh=5*math.sin(t*70)*(S[26]+.9<t<S[26]+1.6);fone(c,x+sh,480,1.2,cor,nome);txt(c,'saldo',0,-130,34,STEEL,1,SANS,'c');txt(c,'R$ '+num(v),0,-46,62,OUT,1,BLACK,'c')
            if dd>0:txt(c,n,0,90-20*dd,84,VOCE if cor==VOCE else GRN,dd,BLACK,'c')
            c.restore();fn(c,x+(245 if fn is ana else -245),180,76)
        a=out(t,S[26]+.9,.4)*(1-P(t,S[27]+.2,.4))
        if a>0:
            for x in(760,1160):poly(c,[(960,300),(x,430)],OUT,a,False,12)
            central(c,960,270,.75*a,t)
        c.restore()
    if k>0:
        c.save();c.translate(W*(1-k),0);tr=P(t,Q(31,'troca'),.7);predio(c,960,840,1.95,TEAL,'');eu(c,330,330,105);ana(c,1590,330,105);txt(c,'você',330,510,54,OUT,1,BLACK,'c');txt(c,'Ana',1590,510,54,OUT,1,BLACK,'c')
        a=P(t,S[30]-.05,.4)*(1-P(t,S[31]-.1,.3))
        if a>0:c.push_group();central(c,960,470,.95,t,0);xis(c,960,470,120,P(t,S[30]+.4,.4));c.pop_group_to_source();c.paint_with_alpha(a)
        b=out(t,S[31],.45)
        if b>0:
            c.save();c.translate(960,520);c.scale(b,b);rect(c,-330,-170,660,340,OUT,1,34);rect(c,-316,-156,632,312,WHITE,1,24)
            for i,(n,v,dd,cc) in enumerate([('você',350-100*tr,'− 100',VOCE),('Ana',80+100*tr,'+ 100',GRN)]):y=-50+i*130;txt(c,n,-270,y+18,58,OUT,1,BLACK);txt(c,num(v),110,y+18,64,OUT,1,BLACK,'r');txt(c,dd,150,y+16,48,cc,tr,BLACK)
            poly(c,[(-280,8),(280,8)],hexc('#D5DBE5'),1,False,5);c.restore()
        txt(c,'mesmo banco',960,120,100,OUT,P(t,S[29]+.4),BLACK,'c');c.restore()
def rapido(c,t):
    f=(t-S[32])*.32;dia=.5-.5*math.cos(f*2*math.pi+1.2);vgrad(c,mix(hexc('#0C1426'),hexc('#3E9BD8'),dia),mix(hexc('#2A3F70'),hexc('#FFE2A8'),dia),0,900)
    for i in range(70):circ(c,(i*271)%1920,(i*137)%520,2.2,WHITE,(1-dia)*.8)
    an=f*2*math.pi+1.2-math.pi/2;circ(c,960+980*math.cos(an),800+640*math.sin(an)*1,80,hexc('#FFC42E'));circ(c,960-980*math.cos(an),800-640*math.sin(an),60,CREAM)
    rect(c,0,830,W,300,hexc('#22304F'));k=P(t,S[35]-.3,.5)
    c.save();c.translate(lerp(0,-430,k),0);rect(c,640,330,640,520,OUT,1,20);rect(c,656,346,608,504,hexc('#F3E9D6'),1,10);poly(c,[(600,350),(960,170),(1320,350)],hexc('#22407A'));central(c,960,520,1.05,t)
    p=out(t,S[33]+.2,.4)
    if p>0:c.save();c.translate(960,735);c.scale(p,p);rect(c,-262,-58,524,116,OUT,1,28);rect(c,-250,-46,500,92,GRN,1,20);txt(c,'sempre aberta',0,20,56,WHITE,1,BLACK,'c');c.restore()
    c.restore()
    for w,x,y,l in(('madrugada',330,300,'madrugada'),('domingo',1600,300,'domingo'),('Natal',1600,560,'Natal')):
        a=out(t,Q(34,w),.35)*(1-k)
        if a>0:c.save();c.translate(x,y);c.scale(a,a);pill(c,l,0,20,64,WHITE,OUT,1,BLACK);certo(c,0,-85,46,1);c.restore()
    if k>0:u=cl((t-Q(35,'quase'))/max(.1,Q(35,'10')-Q(35,'quase')));cronometro(c,1380,430,230,u,str(int(round(10*u))),k,GRN);txt(c,'segundos',1380,770,80,WHITE,k,BLACK,'c')
def golpe(c,t):
    vgrad(c,hexc('#B9281A'),hexc('#7D1710'));k=P(t,S[38]-.3,.5);k2=P(t,S[39]-.25,.5)
    if k<1:
        c.save();c.translate(-W*k,0);a=P(t,S[36],.4);b=P(t,S[37]-.2,.5)
        poly(c,[(960,190-60*b),(1210,630-60*b),(710,630-60*b)],AMB,a*(1-b));txt(c,'!',960,585,330,OUT,a*(1-b),BLACK,'c')
        if b>0:
            cofre(c,330,430,.95,VOCE,'− 100',0,1);cofre(c,1590,430,.95,GRN,'+ 100',0,1);u=out(t,S[37]+.2,1);arrow(c,560,300,lerp(570,1340,u),300,YEL,18,b)
            botao(c,960,520,560,170,hexc('#5B6478'),'cancelar',84,b);xis(c,960,520,150,P(t,Q(37,'não'),.5),YEL,34)
        c.restore()
    if 0<k and k2<1:
        c.save();c.translate(W*(1-k)-W*k2,0);l=Q(38,'avise');fone(c,560,480,1.2,VOCE,'seu banco');cc=t>l
        for i in range(3):
            r=(t*1.1+i/3)%1
            if cc:circ(c,0,20,60+110*r,GRN,(1-r)*.6,10)
        circ(c,0,20,70,GRN if cc else STEEL);c.save();c.translate(0,20);c.rotate(-.7+.12*math.sin(t*30)*cc);rect(c,-44,-12,88,24,WHITE,1,12);rect(c,-46,-14,28,40,WHITE,1,8);rect(c,18,-14,28,40,WHITE,1,8);c.restore();txt(c,'ligando...' if cc else 'ajuda',0,210,42,OUT,1,BLACK,'c');c.restore()
        txt(c,'caiu em golpe?',930,350,104,CREAM,P(t,S[38]),BLACK);txt(c,'avise o banco',930,500,104,YEL,P(t,l),BLACK);txt(c,'na hora!',930,625,134,YEL,P(t,Q(38,'hora')-.2),BLACK);c.restore()
    if k2>0:
        c.save();c.translate(W*(1-k2),0);pts=[(330,560),(720,360),(1110,600),(1540,400)];q=cl((t-S[39]-.3)/2.6)
        poly(c,pts,CREAM,.6,False,10)
        for i,(x,y) in enumerate(pts):cofre(c,x,y,.56,[VOCE,TEAL,PUR,hexc('#3E7CC4')][i],'?')
        x,y=along(pts,plen(pts)*min(q,.97));ach=P(t,Q(39,'encontrado')-.1,.35)
        circ(c,x,y,118,YEL,.25);
        if ach>0:moeda(c,x,y,80*ach)
        circ(c,x,y,122,OUT,1,30);circ(c,x,y,122,YEL,1,16);poly(c,[(x+88,y+88),(x+175,y+175)],OUT,1,False,44);poly(c,[(x+90,y+90),(x+172,y+172)],YEL,1,False,26)
        txt(c,'dá para pedir a devolução',960,130,84,CREAM,P(t,S[39]+.1),BLACK,'c');c.restore()
def fim(c,t):
    vgrad(c,hexc('#101B38'),hexc('#274684'));k=P(t,S[42]-.3,.5);k3=P(t,S[44]-.35,.4)
    if k<1:
        c.push_group();a=1-P(t,S[41]-.25,.4)
        n=330e6*out(t,Q(40,'aconteceu'),2.6)
        for i in range(140):
            u=(t*.45+i*.618)%1;y=(i*83)%800+30;d=1 if i%2 else -1;x=960+d*(-1100+2200*u);circ(c,x,y,6+i%4*2,[YEL,GRN,hexc('#6FC3C9')][i%3],.55*P(t,S[40]+1,1.2))
        txt(c,'em dezembro de 2026, mais de',960,230,64,CREAM,a*P(t,S[40]+.2),SANS,'c')
        txt(c,num(n),960,470,205,YEL,a*P(t,Q(40,'aconteceu')-.1),BLACK,'c');txt(c,'Pix em um único dia',960,590,84,WHITE,a*P(t,Q(40,'vezes')-.2),BLACK,'c');txt(c,'Fonte: Banco Central (18 de dezembro de 2026)',960,690,34,STEEL,a*P(t,Q(40,'vezes')),SANS,'c')
        b=P(t,S[41],.35);txt(c,'quase 4.000',960,430,200,YEL,b,BLACK,'c');txt(c,'Pix por segundo',960,570,110,WHITE,b,BLACK,'c')
        c.pop_group_to_source();c.paint_with_alpha(1-k)
    if k>0 and k3<1:
        c.push_group();txt(c,'no fundo, é só isso:',960,170,72,CREAM,P(t,S[42]+.6)*1,SANS,'c')
        for x,t0,v,cor,n,fn in((520,Q(43,'diminuir'),350,VOCE,'− 100',eu),(1400,Q(43,'aumentar'),80,GRN,'+ 100',ana)):
            q=P(t,t0,.6);g=out(t,S[42]+.2,.5);rect(c,x-300,270,600,480*g,OUT,1,44);rect(c,x-284,286,568,max(1,480*g-32),WHITE,1,32)
            if g>.95:fn(c,x-170,400,70);txt(c,num(v+(100*q if cor==GRN else -100*q)),x+70,440,120,OUT,1,BLACK,'c');txt(c,n,x,660,130,cor,q,BLACK,'c')
        c.pop_group_to_source();c.paint_with_alpha(1-k3)
    if k3>0:
        c.push_group();rect(c,0,0,W,H,hexc('#E8432A'));raios(c,960,480,1500,hexc('#F2603C'),24,t*.08);z=out(t,S[44]-.3,.35);m=P(t,E_[44]+.9,.6)
        marca(c,lerp(960,480,m),470,lerp(1.25,1.0,m)*(z+.04*math.sin(t*5)));
        if m>0:txt(c,'no próximo vídeo',960,300,56,CREAM,m);txt(c,'Por que dá sono',958,420,82,WHITE,m,BLACK);txt(c,'depois do almoço?',958,520,82,YEL,m,BLACK)
        c.pop_group_to_source();c.paint_with_alpha(k3)
F=dict(inicio=inicio,chave=chave,banco=banco,cofres=cofres,saldo=saldo,rapido=rapido,golpe=golpe,fim=fim)
def extra(c,t):rota(c,t,['você','a chave','seu banco','a central','conta da Ana'],[S[6],CUT[2],S[17],Q(28,'aumenta')],CUT[1]+.6,CUT[5]-.1)

SONS=dict(clique=[Q(0,'confirmar')+.35,S[13]+.35,S[13]+.57,S[13]+.79,S[13]+1.01],ding=[Q(0,'aparece'),Q(9,'essa')+.4,Q(15,'saldo')+.25,Q(15,'limite')+.25,Q(15,'fraude')+.25,Q(21,'pode'),S[24],Q(28,'aumenta')],pop=[S[4]-.1,Q(20,'posso')-.1,Q(16,'segurar'),S[33]+.2,Q(34,'madrugada'),Q(34,'domingo'),Q(34,'Natal'),S[44]-.25],nao=[Q(2,'nota'),Q(2,'moeda'),Q(12,'golpe')-.1,S[30]+.4,Q(37,'não')])
