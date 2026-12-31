# as cenas do teste de abertura. cada uma: monta(d) -> f(t) que posiciona tudo no segundo t (d = duração)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from sala import *
import sala as S
W3=lambda a,b,u:tuple(mix(x,y,u) for x,y in zip(a,b))
suave=lambda u:u*u*(3-2*u)
def tremor(t,k=1.):  # câmera na mão, bem leve
    return V((.0016*sin(t*1.7)+.0009*sin(t*3.1+1),.0014*sin(t*1.3+2)+.0008*sin(t*2.7),.0015*sin(t*1.9+4)+.0007*sin(t*3.7)))*k
def janela_noite(f=1.):
    """noite de chuva do lado de fora: azul fundo + luz de rua, gotas no vidro"""
    ceu('#1a2c55',.35*f);luz('AREA',(-3.3,.2,2.2),(0,-1.2,0),45*f,(.4,.55,1),size=1.4)
    vid=material('vchuva',lambda n:(lambda vo:bsdf(n,cor('#cfdcff'),.03,Transmission_Weight=1.,IOR=1.3,Normal=n('ShaderNodeBump',{'Height':vo.outputs[0],'Strength':.6,'Distance':.006}).outputs[0]))(n('ShaderNodeTexVoronoi',{'Vector':n('ShaderNodeTexCoord').outputs['Object'],'Scale':46.})))
    o=plano(1.3,1.25,vid,(-2.5,.2,1.57),(PI/2,0,PI/2));o.visible_shadow=False
    e=emite('rua','#24365e',.7*f);plano(9,6,e,(-7,.2,1.8),(PI/2,0,PI/2))
    for y,z,r in((-1.2,1.5,.05),(.9,1.9,.07),(2.2,1.45,.04),(-.3,1.25,.035)):
        a=torno([(0,-r),(r*.7,-r*.7),(r,0),(r*.7,r*.7),(0,r)],emite('poste','#ffb35c',9*f),(-6.6,y*1.6,z),seg=16)
def vap(sel=(1,1,1,1),forca=.3):return [vapor((x,y,.795),seed=i+1,forca=forca) for i,(x,y,_) in enumerate(PRA) if sel[i]]
def c1(d):   # quatro pratos: rente à mesa, foco que anda
    janela_noite();P=sala(noite=True);R=posta(jar=None);R['copo'][0].location=(-.62,.24,.7625);g,l,b=lampada(1.5,62);F=vap(forca=.24);c=camera(50,2.);P0,P1=(-1.32,-.50,.965),(-1.12,-.60,.95)
    R['pao'].location.x=.16;R['pao'].location.y=-.20;R['pao'].rotation_euler=(0,0,1.15)
    def f(t):
        u=suave(t/d);p=V(W3(P0,P1,t/d))+tremor(t);mira(c,p,W3((-.1,.16,.80),(.10,.16,.80),t/d));c.data.dof.focus_distance=mix((V(PRA[0][:2]+(.78,))-p).length,(V((PRA[3][0],PRA[3][1],.78))-p).length,suave(sm(.3,.85,t/d)));[q(t+3) for q in F];g.rotation_euler=(.004*sin(t*1.1),.003*sin(t*1.3),0)
    return f,.0
def c2(d,ab=None):   # sala inteira à noite; o abalo chega
    ab=d*.5 if ab is None else ab;janela_noite();P=sala(noite=True);R=posta();g,l,b=lampada(1.5,62);F=vap();c=camera(27,2.8);Z=[(o,o.location.copy()) for o in R['copo']+R['prato']+[R['jarra']]]
    def f(t):
        p=V(W3((-.3,-2.8,1.58),(-.16,-2.35,1.45),t/d))+tremor(t);k=max(0,t-ab);e=(1-math.exp(-k*6))*math.exp(-k*.35);mira(c,p+V((.006*e*sin(t*61),0,.007*e*sin(t*73))),(.02,.5,1.0));c.data.dof.focus_distance=(V((0,.1,.8))-p).length;[q(t+6) for q in F]
        g.rotation_euler=(.10*e*sin(k*3.1),.13*e*sin(k*2.7),0);l.energy=62*(1-.55*e*max(0,sin(k*23)*sin(k*9.7))**.5 if e>.02 else 1)
        for i,(o,q0) in enumerate(Z):o.location=q0+V((.0012*e*sin(t*97+i),.0012*e*sin(t*89+2*i),.0011*e*abs(sin(t*83+i))))
    return f,.75
def c3(d):   # a lâmpada refletida na sopa se parte em ondas
    janela_noite();P=sala(noite=True);R=posta(cad=(1,1,1,0),jar=None);g,l,b=lampada(1.42,62);F=[]
    for o in bpy.data.objects:
        if o.parent==g and o!=b:o.visible_glossy=False
    c=camera(80,3.5);x,y,_=PRA[3];s=R['sopa'][3];rf=V((x,y,1.42-.789)).normalized();pr0=s.parent.location.copy()
    def f(t):
        p=V((x,y,.789))+rf*(.50-.03*t/d)+tremor(t,.5);mira(c,p,(x-.002,y-.002,.789),.35);c.data.dof.focus_distance=.50;e=math.exp(-((t%1.55)/1.0));ondas(s,t,.00052*(.22+e),k=128,w=17);s.parent.location=pr0+V((.0007*e*sin(t*88),.0006*e*sin(t*97),.0005*e*abs(sin(t*81))));g.rotation_euler=(.05*sin(t*3.1),.035*sin(t*2.6),0);[q(t+2) for q in F]
    return f,-.9
def dia(sol=34.,frio='#9fb4d6'):
    ceu(frio,.55);l=luz('SUN',(-6,-1,5),e=sol,c=(1,.88,.70),angle=.010);mira(l,(-4.,0,2.55),(.42,.42,.86));luz('AREA',(-2.75,.2,1.6),(0,-PI/2,0),26,(.66,.80,1),size=1.3,shape='RECTANGLE',size_y=1.25)
    plano(9,7,emite('fora','#dfe8f4',5.5),(-6.5,.2,1.6),(PI/2,0,PI/2)).visible_shadow=False
def c4(d):   # manhã fria: um prato limpo. foco na cadeira vazia
    dia(34.);P=sala(noite=False,cortina=2);R=posta((1,1,1,0),jar=(-.32,-.12));R['pao'].location=(-.62,-.24,.7625);g,l,b=lampada(1.5,0);b.data.materials[0]=liso('bulbo0','#d8cfc0',.3);neblina(.055,'#fff4e2',.45);po=poeira(420,((-1.,-.4,.8),(1.2,1.2,1.9)),(.0006,.0017));c=camera(42,2.);x,y,_=PRA[3];cx,cy,_=CAD[3]
    def f(t):
        u=t/d;p=V(W3((.62,-.93,1.25),(.57,-.77,1.20),u))+tremor(t);mira(c,p,W3((.36,.45,.89),(.36,.5,.91),u));c.data.dof.focus_distance=mix((V((x,y,.78))-p).length,(V((cx,cy+.24,1.))-p).length,suave(sm(.42,.75,u)));po(t)
    return f,.1
def c5(d):   # o campo de cadeiras vazias, contra a primeira luz do dia; nenhuma mesa igual à outra
    S.FOG=('aurora',.030,1.);s=bpy.context.scene;n=N(s.world);n.n.clear();tc=n('ShaderNodeTexCoord');au=aurora(n,tc.outputs['Generated']);z=n('ShaderNodeSeparateXYZ',{0:tc.outputs['Generated']});f_=n('ShaderNodeMapRange',{'Value':z.outputs[2],'From Min':.02,'From Max':.6,'To Min':0.,'To Max':1.})
    m=n.n.new('ShaderNodeMix');m.data_type='RGBA';n.l.new(f_.outputs[0],m.inputs[0]);n.l.new(au,m.inputs[6]);m.inputs[7].default_value=(.10,.15,.24,1);bg=n('ShaderNodeBackground',{0:m.outputs[2],1:1.});o=n('ShaderNodeOutputWorld');n.l.new(bg.outputs[0],o.inputs[0])
    l=luz('SUN',(0,0,5),e=6.5,c=(1,.74,.48),angle=.02);mira(l,(9,40,8.2),(0,0,0))
    def fc(n):
        a=n('ShaderNodeTexNoise',{'Vector':n('ShaderNodeTexCoord').outputs['Object'],'Scale':.9,'Detail':14.,'Roughness':.72});r=n('ShaderNodeValToRGB',{0:a.outputs[0]});e=r.color_ramp.elements;e[0].position=.35;e[0].color=cor('#1c1d16');e[1].position=.68;e[1].color=cor('#57523c');return bsdf(n,r.outputs[0],.95,Normal=n('ShaderNodeBump',{'Height':a.outputs[0],'Strength':1.,'Distance':.10}).outputs[0])
    plano(400,400,material('terra',fc));random.seed(4);VAR=[]
    def variante(k):
        col=bpy.data.collections.new('jogo%d'%k);antes=set(bpy.data.objects);rr=random.Random(k*7+1);pano=k%4!=2
        if k==0:posta((0,0,0,0),pano=True)
        else:
            mesa()
            if pano:toalha()
            ng=rr.choice([2,3,4,4]);
            for i,(x,y,r_) in enumerate(CAD):
                if i>=ng:continue
                q=rr.random();a=cadeira((x+rr.uniform(-.05,.16)*(1 if x>0 else -1),y+rr.uniform(0,.28)*(1 if y>0 else 0),0),r_+rr.uniform(-.45,.45))
                if q<.13:a.rotation_euler=(PI/2,0,rr.random()*6);a.location.z=.21;a.location.x*=1.25;a.location.y+=.35   # caída
                elif q<.24:chapeu((.185,.255,.955),(1.02,.30,0),a)
            for i,(x,y,r_) in enumerate(PRA[:ng]):
                if rr.random()<.85:prato((x,y,.7625 if pano else .7605),0,None,rz=r_+PI+rr.uniform(-.3,.3))
                if rr.random()<.6:copo((x+.17,y+rr.uniform(-.15,.1),.7625 if pano else .7605),None,0)
            if k%3==1:jarra((rr.uniform(-.2,.3),rr.uniform(-.15,.1),.7625))
            if k==5:mala((1.25,-.7,0),.6)
        if k in(3,6,8):torno([(0,0),(.032,0),(.034,.01),(.012,.018),(.011,.05),(.016,.06),(.011,.062),(.011,.16),(0,.162)],liso('vela','#e8dcc0',.5),(.05,.05,.7625));torno([(0,-.012),(.006,-.004),(.0065,.004),(.002,.02),(0,.026)],emite('chama','#ffb45e',260),(.05,.05,.945),seg=12)
        bpy.context.view_layer.update()
        for o in [o for o in bpy.data.objects if o not in antes]:
            for cc in list(o.users_collection):cc.objects.unlink(o)
            col.objects.link(o)
        return col
    VAR=[variante(k) for k in range(10)]
    for j in range(52):
        for i in range(-30-j//2,31+j//2):
            if abs(i)*3.9>13+j*3.3*.75:continue
            pri=i==0 and j==0
            if not pri and random.random()<.10:continue
            e=bpy.data.objects.new('i',None);e.instance_type='COLLECTION';e.instance_collection=VAR[0] if pri else VAR[random.randrange(1,10)];bpy.context.scene.collection.objects.link(e);e.location=(0,0,0) if pri else (i*3.9+(j%2)*1.95+random.uniform(-.75,.75),j*3.3+random.uniform(-.7,.7),0);e.rotation_euler=(0,0,0 if pri else random.gauss(0,.34));e.scale=[1 if pri else random.uniform(.94,1.05)]*3
    cap=material('mato',lambda n:bsdf(n,cor('#5a553a'),.9,Subsurface_Weight=.0));bm=bmesh.new()
    for k in range(13):
        a=k*2.4;h=.10+.12*random.random();v=[bm.verts.new((.012*cos(a)+dx*sin(a),.012*sin(a)-dx*cos(a),0)) for dx in(-.003,.003)]+[bm.verts.new((.07*cos(a),.07*sin(a),h))];bm.faces.new(v)
    gm=bpy.data.meshes.new('gr');bm.to_mesh(gm);bm.free();gm.materials.append(cap)
    for k in range(9000):
        r=random.random()**1.5*44;o=bpy.data.objects.new('gr',gm);bpy.context.scene.collection.objects.link(o);o.location=(random.uniform(-1,1)*(6+r*.8),-9+r,0);o.rotation_euler=(0,0,random.random()*6);o.scale=[random.uniform(.6,2.)]*3
    c=camera(35,2.8)
    def f(t):
        u=mix(t/d,suave(t/d),.55);p=V(W3((.36,-1.18,1.06),(1.9,-8.4,5.4),u**1.25))+tremor(t);mira(c,p,W3((.42,.75,.88),(1.2,13.,1.0),u));c.data.dof.focus_distance=mix(1.95,14,u**1.3)
    return f,.0
def corredor(l0=260.,luzz=1.7):
    return luz('AREA',(1.5,2.15+1.45,luzz),(PI/2,0,PI),l0,(1,.80,.55),size=.9)
def c6a(d,passos=(.9,1.75)):   # escuro. a fresta de luz embaixo da porta; dois pés param
    ceu('#1c2a48',.35);P=sala(noite=False);l=corredor(330,.42);l.rotation_euler=(PI/2,0,PI);c=camera(50,2.);R=posta((0,0,0,0))
    luz('AREA',(-2.7,.2,1.6),(0,-PI/2,0),30,(.4,.55,1),size=1.2);luz('AREA',(-.6,.3,2.4),(0,0,0),7,(.45,.6,1),size=1.5);pr=liso('preto','#050505',.9);pes=[]
    for k in(0,1):pes.append(caixa(.10,.27,.5,pr,(0,0,.25),b=.03))
    def f(t):
        u=t/d;p=V(W3((.55,-.45,.20),(.72,-.1,.17),u))+tremor(t);mira(c,p,(1.17,2.15,.13));c.data.dof.focus_distance=(V((1.17,2.15,.02))-p).length
        for k,o in enumerate(pes):
            a=passos[k];w=suave(sm(a-.42,a,t));o.location=(mix(2.5,1.02+.24*k,w),2.62+.05*k,.25+.1*sin(PI*w))
    return f,.9
def c6b(d,gira=(.9,1.9)):   # a maçaneta gira
    ceu('#1c2a48',.5);P=sala(noite=False);l=corredor(300);c=camera(70,2.8);a1=luz('AREA',(0,0,0),e=8,c=(.50,.66,1),size=.55);mira(a1,(.35,.9,1.7),(1.53,2.12,1.));a2=luz('AREA',(0,0,0),e=1.5,c=(1,.74,.42),size=.22);mira(a2,(2.05,1.55,1.18),(1.53,2.1,1.));m=P['maca'];X=1.53
    def f(t):
        u=t/d;p=V(W3((1.16,1.47,1.13),(1.20,1.54,1.10),u))+tremor(t,.6);mira(c,p,(X-.055,2.13,.982));c.data.dof.focus_distance=(V((X,2.10,1.0))-p).length;w=suave(sm(gira[0],gira[1],t));m.rotation_euler=(0,-.62*w-.02*sin(t*34)*sm(gira[0]-.3,gira[0]-.1,t)*(1-sm(gira[0],gira[0]+.2,t)),0);P['porta'].rotation_euler=(0,0,.028*suave(sm(gira[1],gira[1]+.5,t)))
    return f,.35
def silhueta(loc,h=1.80):
    a=TX+'homem.png'
    if not os.path.exists(a):
        from PIL import Image,ImageDraw,ImageFilter
        im=Image.new('L',(1000,2000),0);d=ImageDraw.Draw(im);E=lambda x0,y0,x1,y1:d.ellipse([x0,y0,x1,y1],fill=255)
        esp=lambda P:P+[(1000-x,y) for x,y in P[::-1]]
        E(421,150,579,392);d.polygon(esp([(500,330),(436,352),(424,430),(500,440)]),fill=255);d.polygon(esp([(500,385),(452,398),(424,372),(408,428),(500,470)]),fill=255)   # cabeça, pescoço, gola
        d.polygon(suaviza([(318,214),(400,200),(500,206),(600,198),(684,206),(610,226),(500,236),(392,228),(318,214)],6),fill=255);d.polygon(suaviza([(412,210),(420,120),(448,84),(500,98),(552,80),(582,118),(590,210)],8),fill=255)   # chapéu
        d.polygon(suaviza(esp([(500,412),(414,420),(330,446),(268,478),(243,540),(230,700),(224,880),(232,985),(262,1032),(292,1010),(296,900),(304,770),(312,900),(300,1100),(286,1330),(500,1342)]),6),fill=255)   # casaco e braços
        d.polygon([(350,1300),(494,1300),(484,1900),(384,1900)],fill=255);d.polygon([(506,1300),(650,1300),(616,1900),(516,1900)],fill=255);E(352,1868,488,1945);E(512,1868,648,1945)
        d.rounded_rectangle([590,1085,960,1335],22,fill=255);d.arc([690,1005,820,1140],180,360,fill=255,width=18)                      # mala
        im=im.filter(ImageFilter.GaussianBlur(5)).point(lambda v:max(0,min(255,int((v-110)*7))));o=Image.new('RGBA',im.size,(0,0,0,0));o.putalpha(im);o.save(a)
    m=material('homem',lambda n:(lambda im:(setattr(im,'image',bpy.data.images.load(a,check_existing=True)),n('ShaderNodeMixShader',{0:im.outputs[1],1:n('ShaderNodeBsdfTransparent').outputs[0],2:bsdf(n,cor('#0b0a09'),.9).outputs[0]}))[1])(n('ShaderNodeTexImage')))
    return plano(h/2*1.03,h*1.03,m,(loc[0],loc[1],h*.515-.04),(PI/2,0,0))
def c7(d,abre=(.3,2.6)):   # a porta abre e a luz atravessa a mesa
    ceu('#22345a',.16);P=sala(noite=False);R=posta((1,1,1,0),jar=(-.36,-.05));l=corredor(420,1.75);luz('AREA',(-2.7,.2,1.6),(0,-PI/2,0),9,(.42,.58,1),size=1.2);neblina(.0065,'#ffeed6',.4);c=camera(40,1.6);sp=luz('SPOT',(1.35,3.7,2.0),e=1300,c=(1,.76,.46),spot_size=.95,spot_blend=.5,shadow_soft_size=.05);mira(sp,(1.35,3.72,2.0),(.35,.1,.8));lp,l2,b2=lampada(1.5,0);b2.data.materials[0]=emite('bulbo1','#ffcf96',1.);h=silhueta((1.20,2.95,0));em=b2.data.materials[0].node_tree.nodes['Emission'] if 'Emission' in b2.data.materials[0].node_tree.nodes else None
    def f(t):
        u=t/d;p=V(W3((-.62,-1.55,1.22),(-.42,-1.25,1.17),suave(u)))+tremor(t);mira(c,p,W3((.56,.9,1.02),(.66,.95,1.06),u));c.data.dof.focus_distance=(V((.42,.92,.95))-p).length;P['porta'].rotation_euler=(0,0,.03+1.55*suave(sm(abre[0],abre[1],t)));h.location.y=mix(3.15,2.72,suave(sm(abre[0]+.4,d,t)));w=suave(sm(d*.62,d*.95,t));l2.energy=40*w
        if em:em.inputs[1].default_value=.3+36*w
    return f,.55
def c8(d):   # quatro pratos quentes; o chapéu largado na mesa ao lado do prato dele, a cadeira já puxada
    janela_noite(.8);P=sala(noite=True);R=posta(filho=(.10,.17,-.42),jar=(-.36,-.04));R['pao'].location=(-.60,-.27,.7625);g,l,b=lampada(1.5,64);F=vap(forca=.20);hp=vazio((.135,.215,.7628),(0,0,2.75));chapeu((0,0,.0),(0,0,0),hp);c=camera(42,2.2)
    for o in list(bpy.data.objects):   # tira o guardanapo de baixo do chapéu
        if o.type=='EMPTY' and o.children and len(o.children)==3 and abs(o.location.z-.7625)<1e-4 and (o.location.xy-V((.135,.215))).length<.2:
            for q in o.children:q.hide_render=True
    def f(t):
        u=t/d;p=V(W3((.20,-1.02,1.22),(-.02,-1.40,1.36),suave(u)))+tremor(t);mira(c,p,W3((.36,.46,.86),(.33,.5,.90),suave(u)));c.data.dof.focus_distance=mix((V((.135,.215,.82))-p).length,(V((PRA[3][0],PRA[3][1],.80))-p).length,suave(sm(.35,.7,u)));[q(t+9) for q in F];g.rotation_euler=(.004*sin(t),.003*sin(t*1.2),0);k=.085*math.exp(-t*2.6);hp.rotation_euler=(k*sin(t*15+.8),.6*k*sin(t*13),2.75);hp.location.z=.7628+abs(k)*.055*abs(sin(t*15+.8))
    return f,.1
CENAS={'1':(c1,3.6),'2':(lambda d:c2(d,4.15),5.4),'3':(c3,3.),'4':(c4,7.1),'5':(c5,8.),'6a':(lambda d:c6a(d,(2.5,3.3)),4.2),'6b':(lambda d:c6b(d,(1.6,2.7)),3.8),'7':(lambda d:c7(d,(.3,2.7)),7.),'8':(c8,5.5)}
if __name__=='__main__':   # cenas.py quais largura amostras [frações]
    import time
    for q in sys.argv[1].split(','):
        t0=time.time();S.FOG=None;s=limpa();fn,d=CENAS[q];f,ex=fn(d);print(q,'montou %.1f'%(time.time()-t0),flush=True)
        for u in [float(x) for x in (sys.argv[4] if len(sys.argv)>4 else '.5').split(',')]:
            t0=time.time();f(u*d);W=int(sys.argv[2]);render(f'/tmp/c{q}_{int(u*100):02d}.png',W,int(round(W*804/1920)),int(sys.argv[3]),claro=ex);print(q,u,'render %.1f'%(time.time()-t0),flush=True)
