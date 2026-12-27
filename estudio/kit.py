import cairocffi as C, math, json, random, sys
W,H=1920,1080
PROJ=sys.argv[1]
J=json.load(open(PROJ+'/tempos.json')); T=J['T']; FIM=J['fim']
S=[x[2] for x in T]; E_=[x[3] for x in T]
hexc=lambda h:tuple(int(h[i:i+2],16)/255 for i in(1,3,5))
NAVY,CREAM,TEAL,AMB,RED,INK,STEEL,WHITE,COP=map(hexc,['#121D33','#F3E9D6','#1B7F86','#FFB81C','#D8452A','#1A1D2B','#8C95A3','#FFFFFF','#C8743A'])
BLACK='Archivo Black'; SANS='Fira Sans Medium'
cl=lambda x,a=0,b=1:max(a,min(b,x))
def P(t,a,d=.6):
    x=cl((t-a)/d); return x*x*(3-2*x)
def out(t,a,d=.5):
    x=cl((t-a)/d); return 1-(1-x)**3
mix=lambda a,b,k:tuple(p+(q-p)*k for p,q in zip(a,b))
lerp=lambda a,b,k:a+(b-a)*k
def rect(c,x,y,w,h,col,a=1,r=0):
    c.new_path()
    if r:
        r=min(r,w/2,h/2)
        c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2);c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,1.5*math.pi);c.close_path()
    else:c.rectangle(x,y,w,h)
    c.set_source_rgba(*col,a);c.fill()
def circ(c,x,y,r,col,a=1,lw=0):
    c.new_path();c.arc(x,y,max(r,.01),0,7);c.set_source_rgba(*col,a)
    if lw:c.set_line_width(lw);c.stroke()
    else:c.fill()
def poly(c,pts,col,a=1,close=True,lw=0):
    c.new_path()
    for p in pts:c.line_to(*p)
    c.set_source_rgba(*col,a)
    if lw:
        if close:c.close_path()
        c.set_line_width(lw);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_cap(C.LINE_CAP_ROUND);c.stroke()
    else:c.close_path();c.fill()
def txt(c,s,x,y,size,col,a=1,f=SANS,al='l'):
    if a<=0:return 0
    c.select_font_face(f);c.set_font_size(size);w=c.text_extents(s)[4]
    c.new_path();c.move_to(x-(w if al=='r' else w/2 if al=='c' else 0),y);c.set_source_rgba(*col,a);c.show_text(s);return w
def pill(c,s,x,y,size,bg,fg,a=1,f=SANS):
    if a<=0:return
    c.select_font_face(f);c.set_font_size(size);w=c.text_extents(s)[4]
    rect(c,x-w/2-size*.6,y-size*.95,w+size*1.2,size*1.5,bg,a,size*.35);txt(c,s,x,y+size*.13,size,fg,a,f,'c')
def glow(c,x,y,r,col,a):
    g=C.RadialGradient(x,y,0,x,y,r);g.add_color_stop_rgba(0,*col,a);g.add_color_stop_rgba(1,*col,0);c.set_source(g);c.new_path();c.arc(x,y,r,0,7);c.fill()
def vgrad(c,a,b,y0=0,y1=H):
    g=C.LinearGradient(0,y0,0,y1);g.add_color_stop_rgb(0,*a);g.add_color_stop_rgb(1,*b);c.set_source(g);c.rectangle(-W,-H,3*W,3*H);c.fill()
def along(pts,d):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        L=math.hypot(x1-x0,y1-y0)
        if d<=L and L>0:return x0+(x1-x0)*d/L,y0+(y1-y0)*d/L
        d-=L
    return pts[-1]
def plen(pts):return sum(math.dist(a,b) for a,b in zip(pts,pts[1:]))
def wire(c,pts,t,col=INK,lw=7,pulse=1,sp=420,gap=130,r=9,upto=1):
    poly(c,pts,col,1,False,lw)
    if pulse>0:
        L=plen(pts);d=(t*sp)%gap
        while d<L*upto:
            x,y=along(pts,d);glow(c,x,y,r*2.6,AMB,.45*pulse);circ(c,x,y,r,AMB,pulse);d+=gap
def arrow(c,x0,y0,x1,y1,col,lw=8,a=1):
    ang=math.atan2(y1-y0,x1-x0);poly(c,[(x0,y0),(x1,y1)],col,a,False,lw);k=lw*3
    poly(c,[(x1+math.cos(ang)*k*.6,y1+math.sin(ang)*k*.6),(x1+math.cos(ang+2.5)*k,y1+math.sin(ang+2.5)*k),(x1+math.cos(ang-2.5)*k,y1+math.sin(ang-2.5)*k)],col,a)
def num(n):return f'{int(round(n)):,}'.replace(',','.')

PAL=json.load(open(PROJ+'/palavras.json'))
def Q(n,pal):
    """instante em que a palavra e dita na frase n"""
    for w,a,b,p,k in PAL:
        if k==n and w.lower().startswith(pal.lower()):return a
    raise SystemExit(f'palavra {pal} nao esta na frase {n}')
def grupos():
    G=[];g=[]
    for i,w in enumerate(PAL):
        g.append(w);L=sum(len(x[0])+1 for x in g);nx=PAL[i+1] if i+1<len(PAL) else None
        if nx is None or (w[3] and w[3]!='|') or (w[3]=='|' and L>6) or nx[4]!=w[4] or L+len(nx[0])>25 or (len(g)>=4 and len(w[0])>2):G.append(g);g=[]
    k=1
    while k<len(G):
        p,q=G[k-1],G[k]
        if len(q)==1 and p[0][4]==q[0][4] and p[-1][3] in('','|') and sum(len(x[0])+1 for x in p+q)<=33:G[k-1:k+1]=[p+q]
        elif len(p)==1 and len(p[0][0])<=5 and p[0][4]==q[0][4] and p[0][3] in('','|',',') and sum(len(x[0])+1 for x in p+q)<=27:G[k-1:k+1]=[p+q]
        else:k+=1
    o=[]
    for i,g in enumerate(G):
        a=g[0][1]-.06;b=g[-1][2]+.35
        if i+1<len(G):b=min(b,G[i+1][0][1]-.06)
        o.append((a,b,g))
    return o
CH=grupos()
def surf(w,h):
    s=C.ImageSurface(C.FORMAT_RGB24,w,h);return s,C.Context(s)
def novo():return surf(W,H)
OUT=hexc('#0B1222')
def forte(c,tx,x,y,size,col,lw=0,al='l'):
    c.select_font_face(BLACK);c.set_font_size(size);w=c.text_extents(tx)[4];x-=w/2 if al=='c' else 0
    c.set_line_join(C.LINE_JOIN_ROUND);c.new_path();c.move_to(x,y);c.text_path(tx)
    if lw:c.set_source_rgb(*OUT);c.set_line_width(lw);c.stroke_preserve()
    c.set_source_rgb(*col);c.fill();return w
def balao(c,x,y,w,h,r,col,lw,lado=1):
    def p():
        X=lambda f:x+w*(f if lado>0 else 1-f)
        c.new_path();c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2)
        for f,e in ((.42,0),(.17,.26),(.22,0)) if lado>0 else ((.22,0),(.17,.26),(.42,0)):c.line_to(X(f),y+h*(1+e))
        c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,1.5*math.pi);c.close_path()
    c.set_line_join(C.LINE_JOIN_ROUND);p();c.set_source_rgb(*OUT);c.set_line_width(lw);c.stroke();p();c.set_source_rgb(*col);c.fill()
def raios(c,x,y,r,b,n=20,g=0):
    for i in range(n):
        t0=g+i/n*2*math.pi;poly(c,[(x,y),(x+math.cos(t0)*r,y+math.sin(t0)*r),(x+math.cos(t0+math.pi/n)*r,y+math.sin(t0+math.pi/n)*r)],b)
def marca(c,x,y,s,g=0):
    """logo do canal"""
    c.save();c.translate(x,y);c.scale(s,s);c.translate(-400,-355);balao(c,115,150,570,410,100,hexc('#FFC42E'),30);forte(c,'Ah,',182,312,160,OUT);forte(c,'tá!',338,512,205,OUT);c.restore()
def legenda(c,t):
    for a,b,g in CH:
        if a<=t<b:break
    else:return
    c.select_font_face(BLACK);c.set_font_size(66);sp=25;ws=[c.text_extents(x[0])[4] for x in g];tot=sum(ws)+sp*(len(g)-1);y=950
    e=.45+.55*out(t,a,.12);c.save();c.translate(960,y-22);c.scale(.86+.14*e,.86+.14*e);c.translate(-960,-y+22);x=960-tot/2;c.set_line_join(C.LINE_JOIN_ROUND)
    at=max([k for k,w in enumerate(g) if t>=w[1]-.04] or [0])
    for k,(w,l) in enumerate(zip(g,ws)):
        on=k==at;z=1+.09*(1-P(t,w[1]+.05,.2)) if on else 1
        c.save();c.translate(x+l/2,y-22);c.scale(z,z);c.translate(-l/2,22);c.select_font_face(BLACK);c.set_font_size(66)
        c.new_path();c.move_to(0,0);c.text_path(w[0]);c.set_source_rgba(*OUT,e);c.set_line_width(17);c.stroke_preserve();c.set_source_rgba(*(AMB if on else WHITE),e);c.fill();c.restore();x+=l+sp
    c.restore()
ORD=[];INI={}
for x in T:
    if x[0] not in INI:ORD.append(x[0]);INI[x[0]]=x[2]
CUT=[0]+[INI[n]-.6 for n in ORD[1:]]+[FIM+1];TR=.75
def rota(c,t,passos,ts,ini,fim):
    a=P(t,ini)*(1-P(t,fim))
    if a<=0:return
    rect(c,0,985,W,95,INK,.96*a);n=len(passos);xs=[230+j*(1460/(n-1)) for j in range(n)];poly(c,[(xs[0],1022),(xs[-1],1022)],hexc('#4B5268'),a,False,6);x=xs[0]
    for j in range(1,n):x=lerp(x,xs[j],P(t,ts[j-1],.9))
    poly(c,[(xs[0],1022),(x,1022)],AMB,a,False,6)
    for j,p in enumerate(passos):
        on=x>=xs[j]-4;circ(c,xs[j],1022,11,AMB if on else hexc('#4B5268'),a);txt(c,p,xs[j],1064,27,CREAM if on else hexc('#8089A0'),a,SANS,'c')
    glow(c,x,1022,40,AMB,.7*a);circ(c,x,1022,14,WHITE,a)
def quadro(c,t,F,extra=None,leg=True):
    i=max(j for j in range(len(ORD)) if t>=CUT[j]);u=(t-CUT[i])/TR
    if i and u<1:
        k=cl(u);k=k*k*k*(k*(6*k-15)+10)
        for n,dx in((i-1,-W*k),(i,W*(1-k))):
            c.save();c.rectangle(dx,0,W,H);c.clip();c.translate(dx,0);F[ORD[n]](c,t);c.restore()
    else:c.save();F[ORD[i]](c,t);c.restore()
    if extra:extra(c,t)
    if leg:legenda(c,t)
    f=P(t,FIM-.6,.55) if leg else 0
    if f:rect(c,-5,-5,W+10,H+10,(0,0,0),f)
def troca(c,t,partes,tipo='x',d=.55):
    """partes=[(inicio,funcao)]: troca de quadro dentro da cena. tipo: x, -x, y, -y ou iris"""
    i=max([j for j,p in enumerate(partes) if t>=p[0]] or [0]);u=cl((t-partes[i][0])/d);f=partes[i][1]
    if i==0 or u>=1:c.save();f(c,t);c.restore();return
    k=u*u*(3-2*u);tp=partes[i][2] if len(partes[i])>2 else tipo;c.save();partes[i-1][1](c,t);c.restore();c.save()
    if tp=='iris':c.new_path();c.arc(960,480,1250*k+.1,0,7);c.clip()
    else:
        dx,dy={'x':(W,0),'-x':(-W,0),'y':(0,H),'-y':(0,-H)}[tp];ox,oy=dx*(1-k),dy*(1-k);c.rectangle(ox,oy,W,H);c.clip();c.translate(ox,oy)
    f(c,t);c.restore()
def oval(c,x,y,rx,ry,col,a=1,lw=0,rot=0):
    c.save();c.translate(x,y);c.rotate(rot);c.scale(max(rx,.01),max(ry,.01));c.new_path();c.arc(0,0,1,0,7);c.restore();c.set_source_rgba(*col,a)
    if lw:c.set_line_width(lw);c.stroke()
    else:c.fill()
def curva(c,pts,col,lw=10,a=1,fecha=False):
    """linha suave que passa pelos pontos"""
    c.new_path();c.move_to(*pts[0]);n=len(pts);g=lambda i:pts[max(0,min(n-1,i))]
    for i in range(n-1):
        p0,p1,p2,p3=g(i-1),g(i),g(i+1),g(i+2);c.curve_to(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,*p2)
    c.set_source_rgba(*col,a);c.set_line_join(C.LINE_JOIN_ROUND);c.set_line_cap(C.LINE_CAP_ROUND)
    if fecha:c.close_path();c.fill()
    else:c.set_line_width(lw);c.stroke()
