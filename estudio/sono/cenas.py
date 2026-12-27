from kit import *
YEL=hexc('#FFC42E');GRN=hexc('#2BB673');VER=hexc('#E8432A');LAR=hexc('#F58A2C');ROX=hexc('#6C4AB6');ROSA=hexc('#F7A6A0');AZN=hexc('#141B4D')
PELE=hexc('#C98A5E');CAB=hexc('#2A1A14');SANG=hexc('#D9302C');LUA=hexc('#FFE9A8')
ss=lambda x:math.sin(x)
# ---------- objetos do tema ----------
def cara(c,x,y,r,ol=1,boca=0,pele=PELE,cab=CAB,rot=0,longo=0,olheira=0):
    """rosto grande; ol=abertura do olho 0..1; boca 0 reta 1 sorriso 2 bocejo -1 triste"""
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(r,.001),max(r,.001))
    if longo:rect(c,-1.12,-.85,2.24,2.1,cab,1,.75)
    for s in(-1,1):circ(c,s*.98,.1,.2,mix(pele,OUT,.12))
    rect(c,-.95,-1,1.9,2.05,pele,1,.85)
    c.new_path();c.move_to(-1.02,-.1);c.curve_to(-1.15,-1.35,1.15,-1.35,1.02,-.1);c.curve_to(.85,-.75,.1,-.45,-.35,-.72);c.curve_to(-.6,-.6,-.9,-.5,-1.02,-.1);c.set_source_rgb(*cab);c.fill()
    for s in(-1,1):
        ex=s*.42
        if olheira:oval(c,ex,.26,.24,.13,mix(pele,ROX,.45),olheira)
        if ol<.08:
            c.new_path();c.arc(ex,.0,.22,.25,math.pi-.25);c.set_source_rgb(*OUT);c.set_line_width(.075);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
        else:
            circ(c,ex,.06,.235,WHITE);circ(c,ex,.09,.125,OUT);circ(c,ex+.045,.045,.04,WHITE)
            c.save();c.new_path();c.arc(ex,.06,.25,0,7);c.clip();rect(c,ex-.3,-.2,.6,.5*(1-ol),mix(pele,OUT,.16));rect(c,ex-.3,-.23+.5*(1-ol),.6,.05,OUT);c.restore()
        poly(c,[(ex-.2,-.33+.06*(1-ol)*(1 if s>0 else 1)),(ex+.2,-.33+.06*(1-ol))],cab,1,False,.085)
    if boca==2:oval(c,0,.62,.2,.27,hexc('#5A1D1A'));oval(c,0,.75,.13,.1,ROSA)
    elif boca==0:poly(c,[(-.18,.6),(.18,.6)],OUT,1,False,.08)
    else:
        c.new_path()
        if boca>0:c.arc(0,.42,.3,.35,math.pi-.35)
        else:c.arc(0,.88,.3,math.pi+.4,-.4)
        c.set_source_rgb(*OUT);c.set_line_width(.085);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
    c.restore()
def zzz(c,x,y,t,s=1,col=WHITE,n=3,a=1):
    for i in range(n):
        u=(t*.45+i/n)%1;txt(c,'Z',x+70*s*u*1.4+18*ss(u*6+i),y-210*s*u,(46+66*u)*s,col,a*min(1,u*5)*(1-u)**.6,BLACK,'c')
def prato(c,x,y,s,cheio=1,rosto=0,a=1):
    """prato feito visto de cima"""
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));circ(c,8,14,172,OUT,.18*a);circ(c,0,0,170,WHITE,a);circ(c,0,0,170,hexc('#C9D0DB'),a,6);circ(c,0,0,122,hexc('#EEF1F6'),a)
    if cheio>0:
        c.save();c.scale(max(cheio,.001),max(cheio,.001));oval(c,-42,-36,66,54,hexc('#FFF8E6'));
        for i in range(16):oval(c,-42+46*math.cos(i*2.4)*(i%4+1)/4,-36+36*math.sin(i*2.4)*(i%4+1)/4,8,4,hexc('#E8DCC0'),1,0,i)
        oval(c,44,-40,50,46,hexc('#6B3323'))
        for i in range(9):oval(c,44+32*math.cos(i*2.1)*(i%3+1)/3,-40+28*math.sin(i*2.1)*(i%3+1)/3,9,6,hexc('#8E4A33'),1,0,i*1.3)
        oval(c,-36,48,56,34,hexc('#A5572D'),1,0,-.25);oval(c,-42,42,38,16,hexc('#C4713F'),1,0,-.25)
        for i,(p,q) in enumerate([(36,44),(66,34),(54,68),(24,72)]):circ(c,p,q,20,[GRN,hexc('#5CCB7B'),VER,GRN][i])
        c.restore()
    if rosto:
        for s_ in(-1,1):circ(c,s_*48,-14,24,WHITE);circ(c,s_*48,-10,12,OUT);poly(c,[(s_*72,-52),(s_*30,-62)],OUT,1,False,10)
        c.new_path()
        if rosto>0:c.arc(0,34,36,.3,math.pi-.3)
        else:c.arc(0,80,34,math.pi+.35,-.35)
        c.set_source_rgb(*OUT);c.set_line_width(11);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
    c.restore()
def talher(c,x,y,s,tipo):
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));col=hexc('#D8DEE8')
    rect(c,-11,-10,22,190,col,1,11)
    if tipo=='g':
        rect(c,-34,-90,68,96,col,1,26)
        for i in(-1,1):rect(c,i*13-4,-168,8,90,col,1,0)
        for i in(-29,-10,10,29):rect(c,i-6,-170,12,100,col,1,6)
    else:c.new_path();c.move_to(-11,0);c.line_to(-11,-170);c.curve_to(48,-140,40,-40,11,0);c.close_path();c.set_source_rgb(*col);c.fill()
    c.restore()
def relog(c,x,y,r,h,cor=VER,face=WHITE,num_=1):
    circ(c,x,y,r*1.12,OUT);circ(c,x,y,r*1.04,cor);circ(c,x,y,r*.88,face)
    for i in range(12):
        an=i*math.pi/6;q=.76;circ(c,x+math.sin(an)*r*q,y-math.cos(an)*r*q,r*(.05 if i%3 else .075),OUT)
    m=(h%1)*2*math.pi;ha=(h%12)/12*2*math.pi
    poly(c,[(x,y),(x+math.sin(ha)*r*.44,y-math.cos(ha)*r*.44)],OUT,1,False,r*.11);poly(c,[(x,y),(x+math.sin(m)*r*.66,y-math.cos(m)*r*.66)],cor,1,False,r*.07);circ(c,x,y,r*.09,OUT)
def lua(c,x,y,r,col=LUA,rosto=1):
    circ(c,x,y,r,col);circ(c,x-r*.4,y-r*.45,r*.16,mix(col,OUT,.12));circ(c,x+r*.45,y-r*.55,r*.1,mix(col,OUT,.12));circ(c,x+r*.55,y+r*.3,r*.14,mix(col,OUT,.12))
    if rosto:
        for s in(-1,1):c.new_path();c.arc(x+s*r*.33,y-r*.05,r*.17,.2,math.pi-.2);c.set_source_rgb(*OUT);c.set_line_width(r*.08);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
        c.new_path();c.arc(x,y+r*.25,r*.2,.3,math.pi-.3);c.stroke()
def cerebro(c,x,y,s,col=hexc('#F49A94'),sulco=hexc('#C9605E')):
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));rect(c,20,95,62,110,mix(col,OUT,.12),1,26);oval(c,110,92,66,46,mix(col,OUT,.1))
    for p,q,r in((-120,20,78),(-85,-62,82),(0,-98,86),(90,-72,84),(140,8,76),(60,46,80),(-50,52,74)):circ(c,p,q,r,col)
    for P_ in([(-165,-10),(-120,-20),(-95,20),(-60,10)],[(-110,-105),(-80,-60),(-30,-70),(-10,-25)],[(20,-165),(10,-110),(55,-90),(50,-40)],[(110,-130),(105,-80),(150,-60),(140,-10)],[(-90,80),(-40,55),(0,80),(50,50)],[(60,10),(110,25),(165,15)]):curva(c,P_,sulco,11)
    c.restore()
def xis(c,x,y,r,k,col=VER,lw=26):
    for cc,l in((WHITE,lw+16),(col,lw)):
        for s,q in((1,cl(k*2)),(-1,cl(k*2-1))):
            if q>0:poly(c,[(x-r*s,y-r),(x-r*s+2*r*s*q,y-r+2*r*q)],cc,1,False,l)
def certo(c,x,y,r,k):
    if k>0:circ(c,x,y,r*k,GRN);poly(c,[(x-r*.42*k,y+r*.02),(x-r*.1*k,y+r*.34*k),(x+r*.45*k,y-r*.32*k)],WHITE,1,False,r*.2)
def notebook(c,x,y,s,t=0,borra=0):
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));rect(c,-300,-380,600,390,OUT,1,30);rect(c,-276,-356,552,342,hexc('#EAF2FF'),1,14);c.save();c.rectangle(-276,-356,552,342);c.clip()
    n=5 if borra>0 else 1
    for k in range(n):
        d=(k-(n-1)/2)*borra*17;dx=d*math.cos(t*1.7);dy=d*.7*ss(t*1.3);a=1 if n==1 else .34
        rect(c,-250+dx,-330+dy,502,46,hexc('#3E7CC4'),a,10)
        for i in range(5):rect(c,-250+dx,-262+i*44+dy,[290,250,300,210,270][i],22,hexc('#8FA3C4'),a,11)
        for i in range(4):rect(c,90+i*42+dx,-60-[60,110,80,150][i]+dy,30,[60,110,80,150][i],[LAR,GRN,ROX,VER][i],a,6)
    c.restore();rect(c,-370,4,740,36,hexc('#B9C2D0'),1,18);rect(c,-70,4,140,14,hexc('#8F9BAE'),1,7);c.restore()
def nuvem(c,x,y,s,col=WHITE,a=1):
    for dx,dy,r in((-120,10,70),(-40,-34,92),(62,-22,82),(130,16,62),(0,30,80)):circ(c,x+dx*s,y+dy*s,r*s,col,a)
# ---------- 1 inicio ----------
def ini_a(c,t):
    vgrad(c,hexc('#FFB257'),hexc('#F27F2E'));ol=1-.92*P(t,Q(0,'fechar')-1.2,1.8)+.35*max(0,ss(t*3))*(t>Q(0,'fechar')+.6)*.5
    # janela com sol de tarde
    rect(c,1290,90,430,380,OUT,1,24);rect(c,1308,108,394,344,hexc('#BFE6F5'),1,12);circ(c,1600,200,58,YEL);nuvem(c,1430,330,.55);rect(c,1497,108,16,344,OUT);rect(c,1308,272,394,14,OUT)
    rect(c,150,120,330,250,OUT,1,16);rect(c,164,134,302,222,hexc('#FFE2B8'),1,8);relog(c,315,245,82,13.05+(t*.02),TEAL)
    cab=26*P(t,Q(0,'fechar')-1,1.8)+6*ss(t*1.6);rot=.09*ss(t*.9)*P(t,2)
    rect(c,700,610,520,400,TEAL,1,120);rect(c,900,540,120,130,mix(PELE,OUT,.14),1,40);cara(c,960,395+cab,205,cl(ol,.03,1),0 if t<Q(0,'fechar') else 2 if ss(t*1.2)>.55 else 0,rot=rot)
    rect(c,0,790,W,300,hexc('#8A4B2A'));rect(c,0,790,W,22,hexc('#A9623A'))
    ch=1-P(t,Q(0,'almoça')-.1,1.3);c.save();c.translate(420,800);c.scale(1,.42);prato(c,0,0,1.25,max(.02,ch));c.restore();c.save();c.translate(690,800);c.scale(1,.5);talher(c,0,0,1,'g');c.restore()
    notebook(c,1400,800,.72)
    if t>Q(0,'fechar'):zzz(c,1190,330,t,1.1,WHITE,3,P(t,Q(0,'fechar')))
def ini_b(c,t):
    rect(c,0,0,W,H,hexc('#2B3F73'));b=P(t,Q(1,'borrão')-1.3,1.6)
    c.save();c.translate(960,480);z=1+.03*ss(t*1.5);c.scale(max(z,.001),max(z,.001));c.rotate(.02*ss(t*1.1)*(1+b));notebook(c,0,330,1.95,t,.12+1.6*b);c.restore()
    # palpebras fechando sobre a tela
    f=(.1+.32*P(t,Q(1,'pesa')-.2,1)+.16*ss(t*1.4))*P(t,S[1]-.2,.8);f=cl(f,0,.55)
    for s in(0,1):
        c.new_path();y0=-20 if s==0 else H+20;y1=f*560 if s==0 else H-f*330
        c.move_to(-20,y0);c.line_to(W+20,y0);c.line_to(W+20,y1-(120 if s==0 else -90));c.curve_to(1300,y1+(110 if s==0 else -90),620,y1+(110 if s==0 else -90),-20,y1-(120 if s==0 else -90));c.close_path();c.set_source_rgb(*hexc('#1B1433'));c.fill()
def dedo_ap(c,x,y,rot,s=1,pele=PELE,manga=TEAL):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001));rect(c,-420,-52,230,124,manga,1,20);rect(c,-210,-46,150,112,pele,1,44);rect(c,-110,-40,170,44,pele,1,22)
    for i in range(3):rect(c,-120,2+i*24,72,28,mix(pele,OUT,.1+.03*i),1,14)
    rect(c,26,-32,28,24,mix(pele,WHITE,.5),1,10);c.restore()
def ini_c(c,t):
    rect(c,0,0,W,H,hexc('#B9281A'));raios(c,960,450,1500,hexc('#C93A2B'),26,t*.05);k=out(t,S[2]-.1,.5);tr=5*ss(t*38)*(t>Q(2,'culpa'))
    prato(c,960+tr,440,1.45*k,1);prato(c,960+tr,440,1.45*k,0,-1) if 0 else None
    for i,(x,y,r,p,m) in enumerate([(610,250,.42,hexc('#8A5636'),YEL),(1310,250,math.pi-.42,PELE,GRN),(560,560,-.12,hexc('#F0C3A0'),ROX),(1360,560,math.pi+.12,hexc('#5B3A28'),LAR)]):
        a=out(t,Q(2,'culpa')-.35+i*.12,.35);v=lerp(700,0,a)+12*ss(t*5+i);dedo_ap(c,x-math.cos(r)*v,y-ss(r)*v,r,1,p,m)
    a=out(t,Q(2,'prato')-.15,.3)
    if a>0:c.save();c.translate(960,770);c.rotate(-.05);c.scale(max(a,.001),max(a,.001));rect(c,-250,-62,500,124,OUT,1,16);rect(c,-238,-50,476,100,YEL,1,10);txt(c,'culpado!',0,28,86,OUT,1,BLACK,'c');c.restore()
def ini_d(c,t):
    vgrad(c,hexc('#2F8F8B'),hexc('#176064'));k=out(t,S[3]-.1,.6)
    prato(c,lerp(-300,520,k),470,1.35,0);talher(c,lerp(-600,215,k),450,1.35,'g');talher(c,lerp(0,820,k),450,1.35,'f')
    a=P(t,Q(3,'não')-.1,.4);txt(c,'nem',520,452,72,hexc('#8F9BAE'),a,BLACK,'c');txt(c,'almoçou',520,530,72,hexc('#8F9BAE'),a,BLACK,'c')
    b=out(t,Q(3,'sono')-.2,.5);rect(c,1130,700+(1-b)*500,520,500,LAR,1,120);cara(c,1390,480+(1-b)*700+14*ss(t*1.5),215,cl(.75-.75*P(t,Q(3,'aparecer'),1),.02,1),0,hexc('#8A5636'),hexc('#1D1210'),.08*ss(t),1);zzz(c,1640,400,t,1.25,YEL,3,P(t,Q(3,'aparecer')+.4))
def ini_e(c,t):
    rect(c,0,0,W,H,LAR);raios(c,960,430,1500,hexc('#FF9D45'),24,t*.03);k=out(t,S[4]-.2,.45)
    c.save();c.translate(960,410);c.scale(max(k,.001)*(1+.015*ss(t*4)),max(k,.001)*(1+.015*ss(t*4)))
    for dc,col in((26,OUT),(0,WHITE)):
        for p,q,r in((-520,20,170),(-360,-110,190),(-120,-150,210),(150,-150,210),(380,-100,190),(530,30,165),(330,130,190),(60,150,200),(-240,150,200)):circ(c,p,q,r+dc,col)
        rect(c,-500,-120,1000,240,col)
        circ(c,-500,300,48+dc,col);circ(c,-600,390,26+dc*.8,col)
    forte(c,'Como',0,-45,170,VER,0,'c');forte(c,'funciona isso?',0,110,132,OUT,0,'c');c.restore()
def inicio(c,t):troca(c,t,[(0,ini_a),(S[1]-.25,ini_b,'iris'),(S[2]-.35,ini_c,'y'),(S[3]-.35,ini_d,'-x'),(S[4]-.3,ini_e,'iris')])
# ---------- 2 mito ----------
def boneco(c,x,y,s,cor):
    """corpo de frente, cabeca transparente p/ o cerebro"""
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));rect(c,-46,-150,92,120,cor,1,30);rect(c,-210,-70,420,900,cor,1,150);rect(c,-290,-30,120,470,cor,1,60);rect(c,170,-30,120,470,cor,1,60);rect(c,-165,-440,330,330,cor,1,160);c.restore()
def estomago(c,x,y,s,t,chei=1):
    c.save();c.translate(x,y);c.scale(s*(1+.02*ss(t*4)),s*(1-.02*ss(t*4)));c.new_path();c.move_to(-30,-130);c.curve_to(-20,-60,-40,-60,-90,-40);c.curve_to(-190,10,-150,150,-20,140);c.curve_to(70,135,90,80,140,80);c.line_to(140,30);c.curve_to(80,20,70,-20,60,-60);c.curve_to(40,-90,25,-90,20,-130);c.close_path();c.set_source_rgb(*hexc('#E86A5E'));c.fill_preserve();c.set_source_rgb(*hexc('#A83A34'));c.set_line_width(12);c.stroke()
    if chei:
        for i in range(8):circ(c,-60+42*math.cos(t*1.3+i*.8)*(1+i%2*.5),62+28*ss(t*1.7+i*1.1),13,[GRN,YEL,hexc('#6B3323'),WHITE][i%4])
    c.restore()
def mito_a(c,t):
    vgrad(c,hexc('#FFE3DC'),hexc('#F9C2B7'));cor=hexc('#F0A79B');sai=P(t,Q(6,'sai'),1.6)*(1-P(t,S[8]-.1,.8));ch=P(t,Q(6,'barriga')-1,1.2)
    boneco(c,960,480,1.02,cor);vx=[(960,330),(960,560)]
    rect(c,934,250,52,330,mix(SANG,cor,.35),1,20);n=t*(1 if t>Q(6,'sai') else .15)
    for i in range(7):
        u=(t*.55+i/7)%1
        if t>Q(6,'sai')-.2:circ(c,960+13*ss(i*2.4),260+u*310,12,SANG,P(t,Q(6,'sai')-.2))
    cerebro(c,950,165,.72,mix(hexc('#F49A94'),hexc('#CFC6CC'),sai*.9),mix(hexc('#C9605E'),hexc('#9C939B'),sai*.9))
    glow(c,960,670,330,SANG,.55*ch);estomago(c,960,665,1.2,t,1)
    a=P(t,S[5],.5)*(1-P(t,S[6]-.2,.4))
    if a>0:txt(c,'a explicação',330,330,72,VER,a,BLACK,'c');txt(c,'mais famosa',330,415,72,VER,a,BLACK,'c')
    a=P(t,Q(6,'sai')-.1,.4)*(1-P(t,S[8]-.3,.3))
    if a>0:
        txt(c,'menos',1470,170,78,hexc('#7E6A78'),a,BLACK,'c');txt(c,'sangue?',1470,250,78,hexc('#7E6A78'),a,BLACK,'c');arrow(c,1260,190,1150,190,hexc('#7E6A78'),14,a)
        b=P(t,Q(6,'barriga')-.2,.4)*a;txt(c,'mais',1530,650,88,SANG,b,BLACK,'c');txt(c,'sangue',1530,735,88,SANG,b,BLACK,'c');arrow(c,1310,670,1180,670,SANG,14,b)
    a=out(t,S[7]+.2,.4)*(1-P(t,S[8]-.3,.3))
    if a>0:certo(c,1790,650,50,a);pill(c,'digestão: isso é verdade',400,690,46,GRN,WHITE,a,BLACK)
    a=out(t,Q(8,'cérebro')-.1,.45)
    if a>0:
        for i in range(12):an=i*math.pi/6+t*.4;poly(c,[(960+math.cos(an)*225,165+ss(an)*225),(960+math.cos(an)*(225+45*a),165+ss(an)*(225+45*a))],YEL,1,False,14)
        txt(c,'eu me viro!',340,190,80,VER,a,BLACK,'c');arrow(c,620,165,695,165,VER,12,a)
def mito_b(c,t):
    vgrad(c,hexc('#7D1526'),hexc('#4E0C1C'));ab=P(t,Q(9,'abre'),.45);ap=P(t,Q(9,'aperta'),.45);r=150+80*ab-130*ap+90*P(t,Q(9,'continuar')-.2,.6);r+=6*ss(t*6)
    cx=960
    for s in(-1,1):
        c.new_path();c.move_to(-20,470+s*170)
        c.curve_to(500,470+s*170,650,470+s*r,cx,470+s*r);c.curve_to(1270,470+s*r,1420,470+s*170,W+20,470+s*170);c.line_to(W+20,470+s*330);c.line_to(-20,470+s*330);c.close_path();c.set_source_rgb(*hexc('#E0625C'));c.fill()
        c.new_path();c.move_to(-20,470+s*170);c.curve_to(500,470+s*170,650,470+s*r,cx,470+s*r);c.curve_to(1270,470+s*r,1420,470+s*170,W+20,470+s*170);c.set_source_rgb(*hexc('#FFB3A8'));c.set_line_width(16);c.stroke()
        for i in(-1,0,1):rect(c,cx+i*120-34,470+s*(r+76)-46,68,92,hexc('#A62B36'),1,22)
    for i in range(26):
        x=(t*430+i*173)%2250-150;k=math.exp(-((x-cx)/330)**2);h=lerp(135,max(20,r-34),k);y=470+h*ss(i*2.399)*.86;oval(c,x,y,36,29,SANG);oval(c,x,y,17,12,hexc('#9E1C1E'))
    pal='abre' if ab>.3 and ap<.4 else 'aperta' if ap>=.4 and t<Q(9,'continuar')-.2 else ''
    if pal:
        d=1 if pal=='abre' else -1;txt(c,pal,960,120,120,YEL,1,BLACK,'c')
        for s in(-1,1):arrow(c,960+470,470+s*(200 if d>0 else 330),960+470,470+s*(330 if d>0 else 200),YEL,20)
    a=P(t,Q(9,'continuar')-.1,.35);txt(c,'o sangue continua chegando',960,118,86,YEL,a,BLACK,'c')
def mito_c(c,t):
    vgrad(c,hexc('#FFE3DC'),hexc('#F9C2B7'));cor=hexc('#F0A79B');k=out(t,S[10]-.2,.5)
    c.save();c.translate(-420,0);boneco(c,960,480,1.02,cor);rect(c,934,250,52,330,mix(SANG,cor,.35),1,20)
    for i in range(7):u=(t*.4+i/7)%1;circ(c,960+13*ss(i*2.4),260+u*310,12,SANG)
    cerebro(c,950,165,.72);estomago(c,960,665,1.2,t);c.restore()
    txt(c,'só isso',1290,330,130,OUT,P(t,Q(10,'história')-.2),BLACK,'c');txt(c,'não explica',1290,470,130,VER,P(t,Q(10,'não')-.1),BLACK,'c');txt(c,'o sono',1290,610,130,OUT,P(t,Q(10,'sono')-.2),BLACK,'c')
def mito(c,t):troca(c,t,[(0,mito_a),(S[9]-.3,mito_b,'iris'),(S[10]-.35,mito_c,'y')])
# ---------- 3 relogio ----------
def estrelas(c,a=1,n=80,h=900):
    for i in range(n):circ(c,(ss(i*12.99)*43758.5)%1*1920,(ss(i*78.23)*24634.6)%1*h,1.6+i%3,WHITE,a*(.45+.4*ss(i*1.7)))
def rel_a(c,t):
    vgrad(c,hexc('#101645'),hexc('#2B2F78'));estrelas(c);k=out(t,INI['relogio']-.3,.7)
    # cabeca de perfil
    c.save();c.translate(900,520);c.scale(1.05,1.05);c.new_path();c.move_to(-170,430);c.line_to(-150,250);c.curve_to(-330,180,-390,-20,-330,-190);c.curve_to(-260,-400,60,-450,210,-290);c.curve_to(290,-200,280,-110,290,-70);c.line_to(350,30);c.curve_to(360,60,320,70,300,70);c.line_to(300,120);c.curve_to(300,135,290,140,280,142);c.curve_to(300,150,298,165,285,175);c.curve_to(300,250,250,275,130,260);c.line_to(130,430);c.close_path();c.set_source_rgb(*hexc('#F2A65E'));c.fill();c.restore()
    c.new_path();c.arc(1130,470,34,.2,math.pi-.2);c.set_source_rgb(*OUT);c.set_line_width(12);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
    glow(c,840,370,330,YEL,.5);h=6+(t-S[11])*2.0;z=out(t,Q(11,'relógio')-.35,.45)
    if z>0:relog(c,840,370,190*z,h,VER)
    b=P(t,Q(12,'acordar')-.1,.4);d=P(t,Q(12,'dormir')-.1,.4)
    if b>0:
        circ(c,1560,290,95*b,YEL)
        for i in range(12):an=i*math.pi/6+t*.3;poly(c,[(1560+math.cos(an)*120,290+ss(an)*120),(1560+math.cos(an)*152,290+ss(an)*152)],YEL,b,False,14)
        txt(c,'acordar',1560,500,72,YEL,b,BLACK,'c')
    if d>0:lua(c,330,300,100*d);txt(c,'dormir',330,500,72,LUA,d,BLACK,'c')
def onda(h):
    """vontade de dormir ao longo do dia (desenho ilustrativo): pico de madrugada, onda menor as 14h"""
    g=lambda m,w,a:a*math.exp(-((h-m)/w)**2)
    return .08+g(3,3.2,.86)+g(14,1.7,.34)+g(26.5,3,.8)
def rel_b(c,t):
    hx=lambda h:150+h*(1620/24);hh=lerp(0,4.2,P(t,S[13]-.2,2.2));hh=lerp(hh,14,P(t,S[14]-.1,Q(14,'horas')-S[14]+.3));dia=cl(1-abs(hh-13)/8.5)
    dia=dia*dia*(3-2*dia);vgrad(c,mix(hexc('#0E1440'),hexc('#3FA3DC'),dia),mix(hexc('#2C2F7A'),hexc('#FFDFA0'),dia),0,900);estrelas(c,1-dia,70,520)
    for h in range(0,25,3):
        x=hx(h);rect(c,x-2,180,4,600,WHITE,.13);txt(c,f'{h}h',x,850,40,mix(WHITE,OUT,P(dia,.35,.3)),.95,BLACK,'c')
    txt(c,'vontade de dormir',150,130,54,WHITE,P(t,S[13]-.2),BLACK);txt(c,'desenho ilustrativo',1770,120,32,WHITE,.85*P(t,S[13]-.2),SANS,'r')
    pts=[(hx(i*.25),780-onda(i*.25)*560) for i in range(0,97)];lim=hh+ (24-14)*P(t,Q(14,'menor')+.2,1.0);n=max(2,int(lim/.25)+1)
    c.new_path();c.move_to(pts[0][0],780)
    for p in pts[:n]:c.line_to(*p)
    c.line_to(pts[n-1][0],780);c.close_path();c.set_source_rgba(*hexc('#8C6BE0'),.62);c.fill();poly(c,pts[:n],WHITE,1,False,12);rect(c,150,778,1620,8,WHITE)
    a=out(t,Q(13,'sono')-.1,.4)
    if a>0:pill(c,'madrugada',hx(3)+390,262,50,ROX,WHITE,a,BLACK)
    a=out(t,Q(14,'segunda')-.1,.4)
    if a>0:
        for i in range(2):circ(c,hx(14),780-onda(14)*560,60+i*26+8*ss(t*5),YEL,.8*a,9)
        arrow(c,hx(14)+190,370,hx(14)+62,480,YEL,16,a);txt(c,'segunda onda',hx(14)+110,340,70,YEL if dia<.4 else OUT,a,BLACK)
    x=hx(hh);y=780-onda(hh)*560;cara(c,x,y-74,62,cl(1.05-onda(hh)*1.25,.02,1),0)
def rel_c(c,t):
    rect(c,0,0,W,H,hexc('#59607E'))
    poly(c,[(0,0),(420,190),(1500,190),(W,0)],hexc('#6E7699'));poly(c,[(0,H),(420,760),(1500,760),(W,H)],hexc('#3E4461'));rect(c,420,190,1080,570,hexc('#7F88AE'))
    glow(c,960,240,420,hexc('#FFF2C4'),.5);rect(c,952,0,16,150,OUT);poly(c,[(880,215),(920,145),(1000,145),(1040,215)],OUT);oval(c,960,218,70,16,YEL)
    a=out(t,S[15]-.1,.5);rect(c,770,690,380,260,GRN,1,110);cara(c,960,540+14*ss(t*1.6),165,cl(.9-.88*P(t,Q(15,'aparecer'),1.4),.02,1),0,hexc('#F0C3A0'),hexc('#7A4424'),.07*ss(t*.9))
    zzz(c,1140,440,t,1.1,WHITE,3,P(t,Q(15,'aparecer')+.7))
    b=out(t,Q(15,'não')-.2,.4)
    if b>0:prato(c,330,430,.92*b,0);xis(c,330,430,120,P(t,Q(15,'almoçou')-.1,.4));txt(c,'sem almoço',330,680,58,WHITE,b,BLACK,'c')
    b=out(t,Q(15,'nem')-.1,.4)
    if b>0:relog(c,1590,430,145*b,10+t*3);xis(c,1590,430,120,P(t,Q(15,'horas')-.2,.4));txt(c,'sem relógio',1590,680,58,WHITE,b,BLACK,'c')
def pernas(c,x,y,t,an,col=OUT):
    for s in(-1,1):p=an*ss(t*9+s*1.57)*38;poly(c,[(x+s*34,y),(x+s*34+p,y+95),(x+s*34+p+26,y+95)],col,1,False,17)
def rel_d(c,t):
    vgrad(c,hexc('#8E6BE6'),hexc('#F6A87C'),0,900);rect(c,0,800,W,300,hexc('#5B3E9C'));oval(c,960,830,560,50,hexc('#7A59C4'))
    u=P(t,Q(16,'almoço')-.4,Q(16,'encontro')-Q(16,'almoço'));an=1-P(t,Q(16,'encontro')-.3,.3);b=abs(ss(t*9))*16*an
    rect(c,940,330,40,480,OUT);relog(c,960,250,150,14,VER)
    x=lerp(-220,610,u);pernas(c,x,705,t,an);prato(c,x,560-b,.9,0,1)
    x2=lerp(W+220,1310,u);pernas(c,x2,705,t+1,an);lua(c,x2,560-b,150)
    if u>.5:zzz(c,1480,430,t,.9,WHITE)
    txt(c,'o almoço',610,350,64,WHITE,P(t,Q(16,'almoço')),BLACK,'c');txt(c,'o sono',1310,350,64,WHITE,P(t,Q(16,'sono')),BLACK,'c')
    a=out(t,Q(16,'mesmo')-.1,.4)
    if a>0:pill(c,'2 da tarde',960,500,62,YEL,OUT,a,BLACK)
def relogio(c,t):troca(c,t,[(0,rel_a),(S[13]-.35,rel_b,'y'),(S[15]-.35,rel_c,'iris'),(S[16]-.35,rel_d,'x')])
# ---------- 4 botao ----------
def acucar(c,x,y,s,r=0):
    c.save();c.translate(x,y);c.rotate(r);c.scale(max(s,.001),max(s,.001));poly(c,[(-40,-24),(0,-46),(40,-24),(0,-2)],WHITE);poly(c,[(-40,-24),(0,-2),(0,46),(-40,24)],hexc('#D9E2F0'));poly(c,[(40,-24),(0,-2),(0,46),(40,24)],hexc('#B9C6DC'));c.restore()
def celula(c,x,y,r,t,i,lig):
    if lig>.05:glow(c,x,y,r*2.6,YEL,.55*lig)
    col=mix(hexc('#5A4B8C'),YEL,lig);n=7
    for j in range(n):
        an=j*2*math.pi/n+i+.12*ss(t*2+j);l=r*(1.65+.2*ss(t*3+j*2+i));curva(c,[(x,y),(x+math.cos(an+.15)*l*.6,y+ss(an+.15)*l*.6),(x+math.cos(an)*l,y+ss(an)*l)],col,r*.2);circ(c,x+math.cos(an)*l,y+ss(an)*l,r*.13,col)
    circ(c,x,y,r*.82,col);circ(c,x,y,r*.4,mix(hexc('#3B2F66'),hexc('#FFF3C8'),lig))
    if lig>.5:
        for s in(-1,1):circ(c,x+s*r*.28,y-r*.05,r*.1,OUT)
        c.new_path();c.arc(x,y+r*.08,r*.24,.3,math.pi-.3);c.set_source_rgb(*OUT);c.set_line_width(r*.08);c.stroke()
    else:
        for s in(-1,1):poly(c,[(x+s*r*.38,y),(x+s*r*.18,y)],WHITE,.7,False,r*.07)
def bot_a(c,t):
    vgrad(c,hexc('#F6D9FF'),hexc('#D9B3F2'))
    if t<S[18]-.35:
        k=out(t,INI['botao']-.2,.5);c.save();c.translate(960,430);prato(c,8*ss(t*2),0,1.5*k,1);c.restore();a=out(t,Q(17,'inocente')-.35,.35)
        if a>0:
            c.save();c.translate(960,430);c.rotate(-.16);c.scale(max(a,.001),max(a,.001));rect(c,-520,-85,1040,170,WHITE,1,20);rect(c,-508,-73,1016,146,ROX,1,14);txt(c,'também é culpada',0,34,98,WHITE,1,BLACK,'c');c.restore()
def bot_b(c,t):
    vgrad(c,hexc('#241647'),hexc('#3B2470'));lig=P(t,Q(18,'botão')-.1,.4);aq=P(t,Q(21,'freia')-.1,1.2);l=lig*(1-.88*aq)
    # cerebro grande a esquerda
    z=P(t,Q(18,'grupo')-.6,1.0);cerebro(c,520,440,1.75,mix(hexc('#C27BB8'),hexc('#8A5A9E'),.3),hexc('#5F3A78'));circ(c,560,560,96,OUT,.55*z);circ(c,560,560,96,YEL,z,8);
    for i in range(3):circ(c,560+[-34,30,0][i],560+[-14,-20,30][i],17,mix(hexc('#8072B0'),YEL,l),z)
    # lupa
    if z>0:
        poly(c,[(620,485),(1010,190)],YEL,.5*z,False,5);poly(c,[(620,635),(1010,700)],YEL,.5*z,False,5)
        X=1330;c.save();c.translate(X,440);c.scale(max(z,.001),max(z,.001));circ(c,0,0,360,YEL);circ(c,0,0,346,hexc('#1B1038'));c.new_path();c.arc(0,0,346,0,7);c.clip()
        for i,(x,y,r) in enumerate([(-150,-120,72),(110,-160,66),(10,20,82),(-190,130,60),(190,90,74),(20,230,58)]):celula(c,x,y,r,t,i,l*(.85+.15*ss(t*4+i)))
        if t>S[20]:
            for i in range(11):
                u=cl((t-Q(20,'açúcar')+.2-i*.16)/1.3);
                if u>0:an=i*2.4;R_=70+(i%4)*68;acucar(c,math.cos(an)*R_+18*ss(t+i),lerp(-430,ss(an)*R_,1-(1-u)**2)+8*ss(t*2+i),.62,t*.4+i)
        c.restore()
        a=P(t,Q(19,'alerta')-.1,.35)*(1-P(t,S[20]-.2,.3));txt(c,'alerta!',1330,860,90,YEL,a,BLACK,'c')
    a=P(t,Q(18,'acordado')-.6,.4)*(1-P(t,S[19]-.1,.3))
    if a>0:pill(c,'botão de ficar acordado',1330,840,50,YEL,OUT,a,BLACK)
    a=P(t,Q(20,'açúcar')-.1,.4)
    if a>0:
        rect(c,70,150,92,560,WHITE,a,46);n=P(t,Q(20,'sobe')-1,1.3);h=70+420*n;rect(c,82,698-h,68,h,VER,a,34);txt(c,'açúcar',190,205,46,WHITE,a,BLACK);txt(c,'no sangue',190,257,46,WHITE,a,BLACK)
def rato(c,x,y,s,t):
    c.save();c.translate(x,y);c.scale(max(s,.001),max(s,.001));curva(c,[(-200,60),(-310,40),(-340,-50+20*ss(t*3)),(-420,-60)],hexc('#E79AA0'),16);oval(c,-40,20,190,120,hexc('#B9B2C4'));circ(c,150,-20,92,hexc('#B9B2C4'));poly(c,[(200,-70),(290,10),(190,50)],hexc('#B9B2C4'));circ(c,284,8,15,hexc('#E06A78'));circ(c,95,-110,58,hexc('#B9B2C4'));circ(c,95,-110,38,hexc('#F2B8BE'));circ(c,190,-34,14,OUT);circ(c,194,-38,5,WHITE)
    for d in(-14,4,22):poly(c,[(250,20),(330,d+20)],OUT,.6,False,4)
    for p in(-150,-75,25,100):oval(c,p,138,34,16,hexc('#E79AA0'))
    c.restore()
def bot_c(c,t):
    vgrad(c,hexc('#D8F0EE'),hexc('#A9DAD8'));rect(c,0,740,W,340,hexc('#5D9EA0'));k=out(t,S[21]-.1,.6);rato(c,lerp(-500,470,k),600,1.25,t)
    aq=P(t,Q(21,'freia')-.2,1.0);rect(c,1010,110,760,560,OUT,1,40);rect(c,1026,126,728,528,hexc('#1B1038'),1,28)
    for i,(x,y) in enumerate([(1190,300),(1420,250),(1600,350),(1300,480),(1520,520)]):celula(c,x,y,70,t,i,1-.93*aq)
    for i in range(12):
        u=out(t,Q(21,'açúcar')-.3+i*.05,.7);an=i*.524
        if u>0:x,y=[(1190,300),(1420,250),(1600,350),(1300,480),(1520,520)][i%5];acucar(c,lerp(1390+math.cos(an)*300,x+52*math.cos(i*2.1),u),lerp(60,y+52*ss(i*2.1),u),.62,i)
    a=out(t,Q(21,'freia')-.1,.35)
    if a>0:pill(c,'freio',1390,150,72,VER,WHITE,a,BLACK)
def bot_d(c,t):
    l=1-.86*P(t,Q(22,'baixasse')-.1,1.3);rect(c,0,0,W,H,mix(hexc('#1A1230'),hexc('#F4C987'),l));rect(c,0,760,W,320,mix(hexc('#120C22'),hexc('#9C5B34'),l))
    glow(c,520,320,760,hexc('#FFF1B8'),.85*l);rect(c,512,300,16,470,OUT);oval(c,520,770,110,24,OUT);poly(c,[(400,330),(450,150),(590,150),(640,330)],mix(hexc('#4A3A5C'),YEL,l))
    so=mix(hexc('#2A2148'),TEAL,l);rect(c,860,500,820,300,so,1,60);rect(c,800,560,140,260,mix(so,OUT,.2),1,50);rect(c,1600,560,140,260,mix(so,OUT,.2),1,50);cara(c,1270,470,130,cl(l*1.1-.1,.02,1),0,mix(hexc('#3B2A33'),PELE,.3+.7*l),CAB);rect(c,1110,600,320,190,mix(hexc('#3A2030'),LAR,l),1,70)
    # controle de luz
    rect(c,120,330,130,360,WHITE,.9,30);rect(c,175,370,20,280,hexc('#9AA3B8'),1,10);circ(c,185,lerp(630,390,l),38,VER)
    if l<.4:zzz(c,1450,380,t,1,WHITE)
def bot_e(c,t):
    vgrad(c,hexc('#EDE3FF'),hexc('#CDB8F5'));k=out(t,S[23]-.2,.5);c.save();c.translate(960,440+(1-k)*900);c.rotate(-.03);rect(c,-560,-330,1120,660,OUT,1,26);rect(c,-546,-316,1092,632,WHITE,1,16)
    for i in range(7):rect(c,-500,-200+i*76,1000,4,hexc('#D9E2F0'))
    for i in range(9):circ(c,-480+i*120,-316,17,OUT)
    cara(c,-330,30,130,1,0);txt(c,'em gente:',-130,-60,84,ROX,1,BLACK);a=P(t,Q(23,'ainda')-.1,.4);txt(c,'ainda em',-130,60,96,OUT,a,BLACK);txt(c,'estudo',-130,165,96,OUT,a,BLACK);c.restore()
    x=1470+40*ss(t*1.6);y=560+30*math.cos(t*2);circ(c,x,y,120,WHITE,.35);circ(c,x,y,120,OUT,1,26);poly(c,[(x+86,y+86),(x+190,y+190)],OUT,1,False,42)
def botao(c,t):troca(c,t,[(0,bot_a),(S[18]-.35,bot_b,'iris'),(S[21]-.35,bot_c,'x'),(S[22]-.35,bot_d,'y'),(S[23]-.35,bot_e,'x')])
# ---------- 5 prato ----------
def carro(c,x,y,s,cor,rot=0):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001));rect(c,-66,-120,132,240,OUT,1,44)
    for p in(-1,1):
        for q in(-70,60):rect(c,p*66-14,q-26,28,56,OUT,1,8)
    rect(c,-58,-112,116,224,cor,1,38);rect(c,-46,-54,92,46,hexc('#BFE6F5'),1,14);rect(c,-42,56,84,30,hexc('#BFE6F5'),1,10);rect(c,-46,0,92,48,mix(cor,WHITE,.25),1,10)
    for p in(-1,1):circ(c,p*38,-100,10,YEL)
    c.restore()
def pra_a(c,t):
    vgrad(c,hexc('#3DBB7E'),hexc('#1F8F66'));u=.09*ss(t*2.2);c.save();c.translate(960,300);rect(c,-20,0,40,520,OUT,1,14);rect(c,-200,500,400,44,OUT,1,20);circ(c,0,0,34,YEL);c.rotate(u);rect(c,-520,-14,1040,28,OUT,1,14)
    for s,z in((-1,.72),(1,1.2)):
        for d in(-90,90):poly(c,[(s*480,0),(s*480+d,150)],OUT,1,False,7)
        c.save();c.translate(s*480,190);c.scale(1,.55);prato(c,0,0,z,1);c.restore()
    c.restore();txt(c,'?',960,225,170,YEL,P(t,Q(24,'faz')-.1),BLACK,'c')
def pra_b(c,t):
    rect(c,0,0,W,H,hexc('#F2E6CC'));cs=[(PELE,CAB),(hexc('#F0C3A0'),hexc('#7A4424')),(hexc('#8A5636'),hexc('#1D1210')),(hexc('#5B3A28'),hexc('#15100E'))]
    ol=1-.55*P(t,Q(25,'dormido')-.2,.6)
    for i in range(12):
        a=out(t,Q(25,'12')-.5+i*.06,.4);x=310+(i%6)*260;y=250+(i//6)*330
        if a>0:circ(c,x,y+10,118*a,[TEAL,LAR,ROX,GRN,VER,hexc('#3E7CC4')][(i*5)%6]);cara(c,x,y+8,78*a,ol,0,*cs[(i*3+i//6)%4],.05*ss(t*1.4+i),0,P(t,Q(25,'dormido')-.2))
    a=P(t,Q(25,'jovens')-.2,.4);txt(c,'12 motoristas, noite mal dormida',960,800,70,OUT,a,BLACK,'c')
def pra_c(c,t):
    vgrad(c,hexc('#FFD66B'),hexc('#FBB13C'));k=out(t,S[26]-.2,.5);p=out(t,S[27]-.1,.5)
    rect(c,940,120,10,640,OUT,.25)
    c.save();c.translate(480,360);prato(c,0,0,1.15*k,.55);c.restore();txt(c,'almoço leve',480,130,70,OUT,k,BLACK,'c')
    if p>0:
        prato(c,1430,375,1.38*p,1.12);txt(c,'almoço pesado',1430,100,70,VER,p,BLACK,'c')
    # barras de caloria
    for x,n,col,t0 in((480,1,GRN,Q(26,'leve')),(1430,3,VER,Q(27,'3'))):
        for i in range(n):
            a=out(t,t0-.1+i*.22,.3)
            if a>0:rect(c,x-n*105+i*210+8,680,194*a,96,OUT,1,20);rect(c,x-n*105+i*210+16,688,max(1,178*a),80,col,1,14);txt(c,'calorias',x-n*105+i*210+105,741,38,WHITE,P(a,.8,.2),BLACK,'c')
def pista(c,t,x,w,cor=hexc('#4A5068'),v=620):
    rect(c,x-w/2,-10,w,1110,cor);rect(c,x-w/2+16,-10,14,1110,WHITE);rect(c,x+w/2-30,-10,14,1110,WHITE)
    for i in range(-1,8):rect(c,x-8,i*180+(t*v)%180,16,96,YEL)
def pra_d(c,t):
    # simulador: tela com estrada em perspectiva e volante
    rect(c,0,0,W,H,hexc('#20263F'));rect(c,230,50,1460,650,OUT,1,40);c.save();c.rectangle(256,76,1408,598);c.clip();vgrad(c,hexc('#79C6EE'),hexc('#D7F0FA'),60,380);rect(c,0,360,W,400,hexc('#5DB765'));cx=960+70*ss(t*.8)
    for i in range(5):circ(c,300+i*330,370,110+i%2*50,hexc('#4AA257'))
    rect(c,0,372,W,400,hexc('#5DB765'));poly(c,[(cx-24,370),(cx+24,370),(1500,700),(420,700)],hexc('#4A5068'))
    for i in range(7):
        u=((i+t*1.6)%7)/7;u2=min(1,u+.07);a,b=u**2.2,u2**2.2;f=lambda q:lerp(cx,960,q);poly(c,[(f(a)-1-9*a,370+330*a),(f(a)+1+9*a,370+330*a),(f(b)+1+9*b,370+330*b),(f(b)-1-9*b,370+330*b)],YEL)
    c.restore();c.save();c.translate(960,930);c.rotate(.14*ss(t*.8));circ(c,0,0,265,OUT,1,56);circ(c,0,0,265,hexc('#39415F'),1,34);circ(c,0,0,72,OUT);
    for an in(0,math.pi*.5,math.pi):poly(c,[(0,0),(math.cos(an)*250,ss(an)*250)],OUT,1,False,40)
    c.restore();a=out(t,Q(28,'2')-.1,.4)
    if a>0:pill(c,'2 horas de estrada',960,150,58,OUT,YEL,a,BLACK)
    a=P(t,Q(28,'simulador')-.1,.4);txt(c,'simulador',1690,800,1,WHITE,0)
def pra_e(c,t):
    rect(c,0,0,W,H,hexc('#4FA85B'));tot=P(t,S[30]-.1,.4)
    for i in range(18):circ(c,(i*397)%1920,((i*211)+t*620)%1250-80,46+i%3*18,hexc('#3F9650'))
    for x,col,n,pes in((560,GRN,'almoço leve',0),(1360,VER,'almoço pesado',1)):
        pista(c,t,x,430);d=8*ss(t*2.1+pes);r=.02*ss(t*2.1+pes+1.2)
        if pes:e=P(t,Q(30,'pesado')-.2,.8);d+=e*(180*ss((t-Q(30,'pesado'))*2.3));r+=e*.3*math.cos((t-Q(30,'pesado'))*2.3)
        carro(c,x+108+d if not pes else x+108+d,600,1.15,col,r);pill(c,n,x,110,50,WHITE,OUT,1,BLACK)
        if pes and e>.5 and ss((t-Q(30,'pesado'))*2.3)>.35:txt(c,'!',x+108+d,425,150,YEL,1,BLACK,'c')
    a=out(t,Q(29,'empate')-.15,.35)*(1-tot)
    if a>0:c.save();c.translate(960,400);c.scale(max(a,.001),max(a,.001));circ(c,0,0,190,OUT);circ(c,0,0,176,YEL);txt(c,'=',0,-6,190,OUT,1,BLACK,'c');txt(c,'empate',0,70,68,OUT,1,BLACK,'c');c.restore()
    a=P(t,Q(29,'meia')-.2,.3)*(1-tot);txt(c,'30 min',960,740,1,WHITE,0)
    if a>0:pill(c,'primeira meia hora',960,790,52,OUT,WHITE,a,BLACK)
    a=out(t,Q(30,'escaparam')-.1,.4)
    if a>0:pill(c,'mais fora da faixa',1360,790,56,OUT,YEL,a,BLACK)
def prato_cena(c,t):troca(c,t,[(0,pra_a),(S[25]-.35,pra_b,'y'),(S[26]-.35,pra_c,'x'),(S[28]-.35,pra_d,'iris'),(S[29]-.35,pra_e,'-y')])
# ---------- 6 receita ----------
def soma(c,t):
    rect(c,0,0,W,H,hexc('#2C8C99'))
    for i in range(17):
        for j in range(8):rect(c,i*120+4,j*120+4,112,112,hexc('#34A0AD') if (i+j)%2 else hexc('#3097A4'),1,8)
    rect(c,0,800,W,290,hexc('#F2E6CC'));rect(c,0,800,W,18,hexc('#D9C8A5'))
    n=sum(P(t,q+.35,.3) for q in(Q(32,'onda'),Q(33,'prato'),Q(34,'noite')));f=P(t,Q(34,'forte')-.2,.4);tr=(2+4*f)*ss(t*30)*(n>2.5)
    for i in range(9):u=(t*.5+i/9)%1;circ(c,960+(i-4)*46+30*ss(u*6+i),500-u*330,24+46*u,WHITE,.09*n*(1-u))
    zzz(c,960,430,t,(1.1+.8*f),YEL,4,P(n,2.4,.4))
    c.save();c.translate(960+tr,640);rect(c,-390,-60,90,60,OUT,1,24);rect(c,300,-60,90,60,OUT,1,24);oval(c,0,-150,330,64,OUT);oval(c,0,-150,304,48,mix(hexc('#5A3B2A'),ROX,min(1,n/3)))
    for i in range(7):u=(t*1.2+i/7)%1;circ(c,-220+i*74,-150+14*ss(i*3),18*ss(u*3.14),mix(hexc('#8A5A3E'),hexc('#A98BE8'),min(1,n/3)))
    c.new_path();c.move_to(-330,-150);c.curve_to(-330,-70,330,-70,330,-150);c.line_to(310,120);c.curve_to(300,190,-300,190,-310,120);c.close_path();c.set_source_rgb(*VER);c.fill();rect(c,-250,20,500,34,WHITE,.25,17);c.restore()
    for i in range(9):poly(c,[(760+i*50-22,842),(760+i*50+7*ss(t*14+i),806-22*abs(ss(t*9+i*2))),(760+i*50+22,842)],[AMB,LAR][i%2])
    k=1-P(t,S[32]-.2,.35)
    for q,x,fn,nm in((Q(32,'onda'),330,lambda x,y,r:relog(c,x,y,110,14,YEL),'relógio'),(Q(33,'prato'),1590,lambda x,y,r:prato(c,x,y,.78,1),'prato cheio'),(Q(34,'noite'),330,lambda x,y,r:lua(c,x,y,115),'noite ruim')):
        u=cl((t-q+.45)/.95);xx=lerp(x,960,cl((u-.35)/.65));yy=lerp(330,460,u)-240*ss(cl((u-.35)/.65)*3.14)
        ap=out(t,q-.75,.3)
        if 0<ap and u<1:c.save();c.translate(xx,yy);z=ap*(1-.35*u);c.scale(max(z,.001),max(z,.001));fn(0,0,0);c.restore()
        a=out(t,q+.4,.35);i={'relógio':0,'prato cheio':1,'noite ruim':2}[nm]
        if a>0:pill(c,nm,[330,1590,330][i],[420,420,660][i],50,WHITE,OUT,a,BLACK);certo(c,[330,1590,330][i],[325,325,565][i],40,a)
    if k>0:
        k2=out(t,S[31]-.1,.4)*k;c.save();c.translate(960,230);c.scale(max(1,.001),max(1,.001));rect(c,-560,-110,1120,200,OUT,k2,30);rect(c,-546,-96,1092,172,WHITE,k2,20);txt(c,'receita do sono da tarde',0,12,76,VER,k2,BLACK,'c');c.restore()
# ---------- 7 cochilo ----------
def bolhas(c,x,y,t,n=6):
    for i in range(n):u=(t*.5+i/n)%1;circ(c,x+22*ss(u*8+i*2),y-u*190,5+9*(i%3)/2+4*u,WHITE,.6*(1-u),4)
def mergulhador(c,x,y,s,ol,rot=0,ton=0,t=0):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(s,.001),max(s,.001));rect(c,-60,70,120,190,hexc('#FF7A59'),1,50);rect(c,-150,95,110,44,PELE,1,22);rect(c,40,95,110,44,PELE,1,22);cara(c,0,0,95,ol,1 if ol>.8 else 0 if not ton else -1)
    rect(c,-106,-104,212,40,hexc('#FFF1C9'),1,20);poly(c,[(-90,-84),(90,-84),(130,-190)],ROX);circ(c,132,-192,24,WHITE);c.restore()
    if ton:
        for i in range(5):an=t*3+i*1.256;xx=x+math.cos(an)*150*s;yy=y-135*s+ss(an)*38*s;poly(c,[(xx+18*math.cos(j*1.2566-1.57)*(1 if j%1==0 else .5),yy+18*ss(j*1.2566-1.57)) for j in(0,2,4,1,3)],YEL)
def cochilo(c,t):
    lon=P(t,S[37]-.2,.6);cam=lerp(0,0,lon)
    vgrad(c,hexc('#CDEBFA'),hexc('#8FD0F0'),0,330);circ(c,1800,90,50,YEL);nuvem(c,330,120,.6);nuvem(c,1200,90,.45)
    g=C.LinearGradient(0,300,0,1080)
    for o,h in((0,'#4FC3E0'),(.35,'#2380BE'),(.7,'#1B3F8F'),(1,'#101A55')):g.add_color_stop_rgb(o,*hexc(h))
    c.new_path();c.move_to(0,1080)
    for i in range(0,49):x=i*40;c.line_to(x,300+12*ss(x*.012+t*2))
    c.line_to(W,1080);c.close_path();c.set_source(g);c.fill()
    for i in range(6):
        x=(i*340+t*30)%2100-90;y=470+(i*97)%330;col=[LAR,YEL,ROSA][i%3];oval(c,x,y,30,17,col);poly(c,[(x-26,y),(x-54,y-18),(x-54,y+18)],col);circ(c,x+15,y-4,4,OUT)
    for y,n,a in((400,'sono leve',P(t,Q(36,'curto')-.2)),(770,'sono pesado',P(t,Q(37,'1')-.2) )):
        if a>0:
            for i in range(48):rect(c,i*40,y+62,22,4,WHITE,.35*a)
            txt(c,n,60,y+40,52,WHITE,a,BLACK)
    # mergulho curto
    a=out(t,S[35]-.1,.5)
    q=P(t,S[36]-.1,.9)*(1-P(t,Q(36,'costuma')-.2,.8));x=lerp(960,620,lon);y=lerp(250,430,q)-(1-a)*500;fe=1-P(t,Q(35,'cochilo')-.2,.5)*(1-P(t,Q(36,'costuma')+.1,.4))
    mergulhador(c,x,y+10*ss(t*2),1-.12*lon,cl(fe,.02,1),.05*ss(t*1.3))
    if q>.3 or (t<Q(36,'costuma') and t>Q(35,'cochilo')):zzz(c,x+140,y-60,t,.8,OUT if y<330 else WHITE)
    if q>.4:bolhas(c,x-90,y,t)
    b=out(t,Q(36,'20')-.1,.4)
    if b>0:pill(c,'20 min',x,lerp(700,745,lon)-60,60,YEL,OUT,b,BLACK)
    b=out(t,Q(36,'esperta')-.2,.4)
    if b>0:certo(c,x+190,190,60,b);txt(c,'esperto!',x+275,212,64,OUT,b*(1-lon),BLACK)
    # mergulho longo
    if lon>0:
        d=P(t,Q(37,'1')-.6,1.6);u=P(t,Q(38,'levantar')-.3,1.0);y=lerp(lerp(240,745,d),250,u);ol=.02 if t<Q(38,'acordar') else .55 if t<Q(38,'levantar') else .4;x=1330
        mergulhador(c,x,y-(1-lon)*400+8*ss(t*2),.88 if d<.5 or u>.5 else .8,ol,.16*ss(t*2.2)*u+.04*ss(t),u>.6,t)
        if u<.3 and d>.4:zzz(c,x+130,y-60,t,.8);bolhas(c,x-90,y,t)
        b=out(t,Q(37,'1')-.1,.4)
        if b>0:pill(c,'1 hora',x+300,690,60,ROX,WHITE,b,BLACK)
        a=P(t,Q(38,'zonzo')-.1,.35);txt(c,'zonzo...',x+165,215,72,VER,a,BLACK)
# ---------- 8 fim ----------
def fim_a(c,t):
    vgrad(c,hexc('#BFE8B5'),hexc('#6FBF73'))
    for i in range(14):oval(c,(i*193)%1920,90+(i*71)%760,120,46,hexc('#5AAE63'),.55,0,i*.7)
    c.save();c.translate(0,-10);rect(c,-20,180,W+40,54,hexc('#6B4226'),1,26);bal=.06*ss(t*1.6);c.translate(960,210);c.rotate(bal)
    for x in(-170,170):rect(c,x-38,-60,76,320,hexc('#A58A6E'),1,38);[rect(c,x-34+j*24,-78,14,50,hexc('#F3E9D6'),1,7) for j in range(3)]
    oval(c,0,330,270,190,hexc('#A58A6E'));oval(c,0,360,190,130,hexc('#C4AA8C'));circ(c,0,300,150,hexc('#B89C7E'));oval(c,0,310,122,104,hexc('#F0DFC4'))
    for s in(-1,1):oval(c,s*56,296,44,24,hexc('#7A5C44'),1,0,s*.5);c.new_path();c.arc(s*52,290,16,.2,math.pi-.2);c.set_source_rgb(*WHITE);c.set_line_width(8);c.stroke()
    oval(c,0,330,24,16,OUT);c.new_path();c.arc(0,336,44,.4,math.pi-.4);c.set_source_rgb(*OUT);c.set_line_width(9);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke();c.restore()
    k=P(t,Q(39,'preguiça')-.1,.5);xis(c,960,500,230,k,VER,48);txt(c,'preguiça?',960,800,1,WHITE,0)
def fim_b(c,t):
    f=(t-S[40]+.4)/(E_[40]-S[40]+.6);h=(7+f*24)%24;dia=cl(1-abs(h-13)/8);dia=dia*dia*(3-2*dia);vgrad(c,mix(hexc('#101645'),hexc('#5CB8E8'),dia),mix(hexc('#3A3180'),hexc('#FFE6B0'),dia));estrelas(c,1-dia)
    an=(h-6)/12*math.pi;circ(c,960-800*math.cos(an),860-720*ss(an),84,YEL);lua(c,960+800*math.cos(an),860+720*ss(an),80)
    circ(c,960,470,342,OUT);circ(c,960,470,326,WHITE)
    c.save();c.translate(960,470)
    for a0,a1,col in((0,24,hexc('#EAF2FF')),(-1,7,hexc('#5B4BB0')),(13,15.2,hexc('#A98BE8'))):c.new_path();c.move_to(0,0);c.arc(0,0,318,a0/24*2*math.pi-math.pi/2,a1/24*2*math.pi-math.pi/2);c.close_path();c.set_source_rgb(*col);c.fill()
    for i in range(0,24,3):q=i/24*2*math.pi;txt(c,f'{i}h',ss(q)*272,-math.cos(q)*272+14,38,WHITE if i<7 else OUT,1,BLACK,'c')
    circ(c,0,0,205,WHITE);q=h/24*2*math.pi;c.restore();on=onda(h if h<24 else h-24);cara(c,960,470,135,cl(1.05-on*1.25,.02,1),1 if on<.2 else 0);circ(c,960+ss(q)*322,470-math.cos(q)*322,34,OUT);circ(c,960+ss(q)*322,470-math.cos(q)*322,24,VER)
    a=P(t,Q(40,'todo')-.1,.4);txt(c,'todo dia igual',1640,560,1,WHITE,0)
def fim_c(c,t):
    rect(c,0,0,W,H,hexc('#C9D3E4'))
    for i in range(9):rect(c,0,90+i*95,W,5,hexc('#94A3BF'));txt(c,str(200-i*10),70,82+i*95,34,hexc('#7485A6'),1,BLACK)
    rect(c,0,820,W,260,hexc('#6E7FA0'));k=out(t,S[41]-.2,.5);x=lerp(-300,960,k);oval(c,x,835,190,22,OUT,.3);pernas(c,x,700,t,1-k);prato(c,x,520,1.25,0,-1)
    rect(c,x-215,560,430,120,OUT,k,12);rect(c,x-205,570,410,100,WHITE,k,8);txt(c,'14:00',x,646,82,OUT,k,BLACK,'c')
    for q,x2,l in((Q(41,'lugar'),390,'lugar errado'),(Q(41,'hora'),1530,'hora errada')):
        a=out(t,q-.1,.35)
        if a>0:c.save();c.translate(x2,330);c.rotate(.06 if x2>900 else -.06);c.scale(max(a,.001),max(a,.001));rect(c,-280,-70,560,140,OUT,1,20);rect(c,-268,-58,536,116,YEL,1,12);txt(c,l,0,25,70,OUT,1,BLACK,'c');c.restore()
def fim_d(c,t):
    rect(c,0,0,W,H,TEAL);raios(c,960,480,1500,hexc('#228E95'),24,t*.08);z=out(t,S[42]-.3,.35);m=P(t,E_[42]+.9,.6);marca(c,lerp(960,480,m),470,lerp(1.25,1.0,m)*(z+.04*ss(t*5)))
    if m>0:txt(c,'no próximo vídeo',960,290,56,CREAM,m);txt(c,'Por que o avião',958,410,80,WHITE,m,BLACK);txt(c,'não cai quando',958,510,80,WHITE,m,BLACK);txt(c,'o motor para?',958,610,80,YEL,m,BLACK)
def fim(c,t):troca(c,t,[(0,fim_a),(S[40]-.3,fim_b,'iris'),(S[41]-.35,fim_c,'x'),(S[42]-.4,fim_d,'iris')])
F=dict(inicio=inicio,mito=mito,relogio=relogio,botao=botao,prato=prato_cena,soma=soma,cochilo=cochilo,fim=fim)
SONS=dict(clique=[Q(18,'botão'),Q(22,'baixasse'),Q(28,'2')],
 ding=[Q(7,'digestão'),Q(14,'segunda'),Q(26,'leve'),Q(29,'empate'),Q(32,'onda')+.45,Q(33,'prato')+.45,Q(34,'noite')+.45,Q(36,'esperta')],
 pop=[Q(2,'culpa')-.3,Q(2,'prato')-.1,S[4]-.2,Q(11,'relógio')-.3,Q(12,'acordar'),Q(12,'dormir'),Q(16,'mesmo'),Q(17,'inocente')-.3,Q(20,'açúcar'),Q(27,'3'),S[42]-.25],
 nao=[Q(10,'não'),Q(15,'almoçou'),Q(15,'horas'),Q(21,'freia'),Q(30,'escaparam'),Q(39,'preguiça')])
