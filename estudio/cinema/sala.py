# sala de jantar de 1939 em 3D realista (Blender/Cycles). Medidas em metros. Mesa no centro; janela à esquerda; porta ao fundo, à direita.
import bpy,bmesh,math,random,os
from mathutils import Vector as V,Matrix,noise
D=os.path.dirname(os.path.abspath(__file__));TX=D+'/tex/';PI=math.pi;sin,cos=math.sin,math.cos
sm=lambda a,b,x:(lambda u:u*u*(3-2*u))(min(1,max(0,(x-a)/(b-a))));mix=lambda a,b,t:a+(b-a)*t
FOG=None
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;MATS.clear();return s
MATS={}
def cor(h):
    h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255)/12.92 if int(h[i:i+2],16)/255<=.04045 else ((int(h[i:i+2],16)/255+.055)/1.055)**2.4) for i in(0,2,4))+(1,)
class N:
    """atalho para montar nós"""
    def __init__(s,m):s.t=m.node_tree;s.n=s.t.nodes;s.l=s.t.links
    def __call__(s,tipo,ent={},**k):
        o=s.n.new(tipo)
        for a,b in k.items():setattr(o,a,b)
        for a,b in ent.items():s.liga(b,o.inputs[a])
        return o
    def liga(s,b,i):
        if hasattr(b,'is_output'):s.l.new(b,i)
        elif hasattr(b,'outputs'):s.l.new(b.outputs[0],i)
        else:i.default_value=b
SOLD=V((9,40,5.0)).normalized()
def aurora(n,d):
    """cor da neblina conforme a direção do olhar: fria em volta, clarão quente onde o sol nasce"""
    k=n('ShaderNodeVectorMath',{0:d,1:tuple(SOLD)},operation='DOT_PRODUCT').outputs['Value'];k=n('ShaderNodeMath',{0:k,1:0.},operation='MAXIMUM').outputs[0]
    a=n('ShaderNodeMath',{0:k,1:5.},operation='POWER').outputs[0];b=n('ShaderNodeMath',{0:k,1:42.},operation='POWER').outputs[0]
    def mx(f,x,y):
        m=n.n.new('ShaderNodeMix');m.data_type='RGBA';n.l.new(f,m.inputs[0])
        for q,i in((x,6),(y,7)):
            if hasattr(q,'is_output'):n.l.new(q,m.inputs[i])
            else:m.inputs[i].default_value=q
        return m.outputs[2]
    return mx(b,mx(a,(.17,.215,.285,1),(.60,.50,.40,1)),(1.55,1.02,.60,1))
def material(nome,f,neblina=True):
    if nome in MATS:return MATS[nome]
    m=bpy.data.materials.new(nome);m.use_nodes=True;m.node_tree.nodes.clear();n=N(m);sh=f(n);out=n('ShaderNodeOutputMaterial')
    if FOG and neblina:
        cd=n('ShaderNodeCameraData');u=n('ShaderNodeMath',{0:cd.outputs['View Distance'],1:-FOG[1]},operation='MULTIPLY');e=n('ShaderNodeMath',{0:2.71828,1:u},operation='POWER');inv=n('ShaderNodeMath',{0:1.,1:e},operation='SUBTRACT')
        em=n('ShaderNodeEmission',{'Color':aurora(n,n('ShaderNodeVectorMath',{0:n('ShaderNodeNewGeometry').outputs['Incoming'],1:(-1.,-1.,-1.)},operation='MULTIPLY').outputs[0]) if FOG[0]=='aurora' else cor(FOG[0]),'Strength':FOG[2]});mx=n('ShaderNodeMixShader',{0:inv});n.l.new((sh.outputs[0] if hasattr(sh,'outputs') else sh),mx.inputs[1]);n.l.new(em.outputs[0],mx.inputs[2]);sh=mx
    n.l.new(sh.outputs[0] if hasattr(sh,'outputs') else sh,out.inputs['Surface']);MATS[nome]=m;return m
def bsdf(n,c,r,**k):
    e={'Base Color':c,'Roughness':r};e.update({a.replace('_',' '):b for a,b in k.items()});return n('ShaderNodeBsdfPrincipled',e)
def madeira(nome,c1,c2,esc=1,eixo=0,rug=.45,verniz=.0,desgaste=.5):
    def f(n):
        tc=n('ShaderNodeTexCoord');s=[22*esc]*3;s[eixo]=1.3*esc;info=n('ShaderNodeObjectInfo');off=n('ShaderNodeVectorMath',{0:tc.outputs['Object'],1:n('ShaderNodeCombineXYZ',{0:n('ShaderNodeMath',{0:info.outputs['Random'],1:9.},operation='MULTIPLY'),1:info.outputs['Random']})},operation='ADD')
        mp=n('ShaderNodeMapping',{'Vector':off.outputs[0],'Scale':s});a=n('ShaderNodeTexNoise',{'Vector':mp.outputs[0],'Scale':1.6,'Detail':8.,'Roughness':.62,'Distortion':.7});b=n('ShaderNodeTexNoise',{'Vector':mp.outputs[0],'Scale':9.,'Detail':5.,'Roughness':.7});g=n('ShaderNodeTexNoise',{'Vector':off.outputs[0],'Scale':3.1*esc,'Detail':6.})
        x=n('ShaderNodeMix',{'Factor':.38,'A':a.outputs[0],'B':b.outputs[0]});rp=n('ShaderNodeValToRGB',{0:x.outputs[0]});el=rp.color_ramp.elements;el[0].position=.34;el[0].color=cor(c1);el[1].position=.66;el[1].color=cor(c2)
        suj=n('ShaderNodeMapRange',{'Value':g.outputs[0],'From Min':.35,'From Max':.7,'To Min':1.,'To Max':1-desgaste*.55});cc=n('ShaderNodeMix',{'Factor':1.,'A':rp.outputs[0],'B':n('ShaderNodeCombineColor',{0:suj.outputs[0],1:suj.outputs[0],2:suj.outputs[0]}).outputs[0]},data_type='RGBA',blend_type='MULTIPLY') if False else None
        m=n.n.new('ShaderNodeMix');m.data_type='RGBA';m.blend_type='MULTIPLY';m.inputs[0].default_value=1;n.l.new(rp.outputs[0],m.inputs[6]);c3=n('ShaderNodeCombineColor',{0:suj.outputs[0],1:suj.outputs[0],2:suj.outputs[0]});n.l.new(c3.outputs[0],m.inputs[7])
        ru=n('ShaderNodeMapRange',{'Value':g.outputs[0],'From Min':.3,'From Max':.75,'To Min':rug-.13,'To Max':rug+.2});bp=n('ShaderNodeBump',{'Height':x.outputs[0],'Strength':.22,'Distance':.0016})
        return bsdf(n,m.outputs[2],ru.outputs[0],Normal=bp.outputs[0],Coat_Weight=verniz,Coat_Roughness=.18)
    return material(nome,f)
def liso(nome,c,r=.5,metal=0.,rel=0.,esc=40.,**k):
    def f(n):
        ent=dict(k)
        g=n('ShaderNodeTexNoise',{'Vector':n('ShaderNodeTexCoord').outputs['Object'],'Scale':esc,'Detail':6.});ru=n('ShaderNodeMapRange',{'Value':g.outputs[0],'From Min':.3,'From Max':.7,'To Min':max(.02,r-.07),'To Max':min(1.,r+.09)})
        if rel:ent['Normal']=n('ShaderNodeBump',{'Height':g.outputs[0],'Strength':rel,'Distance':.002}).outputs[0]
        return bsdf(n,cor(c),ru.outputs[0],Metallic=metal,**ent)
    return material(nome,f)
def imagem(nome,arq,r=.8,esc=(1,1,1),emi=0.,uv=True,rel=0.):
    def f(n):
        mp=n('ShaderNodeMapping',{'Vector':n('ShaderNodeTexCoord').outputs['UV'],'Scale':esc});im=n('ShaderNodeTexImage',{'Vector':mp.outputs[0]});im.image=bpy.data.images.load(TX+arq,check_existing=True)
        k={}
        if emi:k={'Emission_Color':im.outputs[0],'Emission_Strength':emi}
        if rel:k['Normal']=n('ShaderNodeBump',{'Height':im.outputs[0],'Strength':rel,'Distance':.002}).outputs[0]
        return bsdf(n,im.outputs[0],r,**k)
    return material(nome,f)
emite=lambda nome,c,f:material(nome,lambda n:n('ShaderNodeEmission',{'Color':cor(c),'Strength':f}))
def vidro(nome,c='#ffffff',r=.02):return material(nome,lambda n:bsdf(n,cor(c),r,Transmission_Weight=1.,IOR=1.46))
# ---------- formas
def obj(nome,me,mat=None,loc=(0,0,0),rot=(0,0,0),pai=None,suave=35):
    o=bpy.data.objects.new(nome,me);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot
    if mat:me.materials.append(mat)
    if pai:o.parent=pai
    if suave:
        me.shade_smooth();me.set_sharp_from_angle(angle=math.radians(suave))
    return o
def vazio(loc=(0,0,0),rot=(0,0,0),pai=None):
    o=bpy.data.objects.new('v',None);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot
    if pai:o.parent=pai
    return o
def caixa(l,p,a,mat,loc=(0,0,0),rot=(0,0,0),pai=None,b=.004,uv=0):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(l,p,a),verts=bm.verts)
    if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(b,l*.45,p*.45,a*.45),segments=2,affect='EDGES',profile=.6)
    me=bpy.data.meshes.new('cx');bm.to_mesh(me);bm.free()
    if uv:
        ul=me.uv_layers.new()
        for pl in me.polygons:
            n=pl.normal
            for li in pl.loop_indices:
                c=me.vertices[me.loops[li].vertex_index].co;ul.data[li].uv=((c.x if abs(n.y)>.5 or abs(n.z)>.5 else c.y)/uv,(c.y if abs(n.z)>.5 else c.z)/uv)
    return obj('cx',me,mat,loc,rot,pai)
def torno(perf,mat,loc=(0,0,0),rot=(0,0,0),pai=None,seg=48,suave=50):
    bm=bmesh.new();A=[]
    for r,z in perf:A.append([bm.verts.new((max(r,1e-5)*cos(2*PI*i/seg),max(r,1e-5)*sin(2*PI*i/seg),z)) for i in range(seg)])
    for a,b in zip(A,A[1:]):
        for i in range(seg):bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('to');bm.to_mesh(me);bm.free();return obj('to',me,mat,loc,rot,pai,suave)
def suaviza(P,n=8):
    R=[];Q=[P[0]]+list(P)+[P[-1]]
    for i in range(1,len(Q)-2):
        a,b,c,d=[V(x) for x in Q[i-1:i+3]]
        for k in range(n):t=k/n;R.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return R+[tuple(P[-1])]
def tubo(P,r,mat,loc=(0,0,0),rot=(0,0,0),pai=None,seg=12,quad=None):
    """r: raio ou função de u; quad=(lx,ly) faz seção retangular"""
    bm=bmesh.new();A=[];n=len(P);up=V((0,1,0.001))
    for i,p in enumerate(P):
        p=V(p);t=(V(P[min(i+1,n-1)])-V(P[max(i-1,0)])).normalized();x=t.cross(up).normalized();y=x.cross(t);R=r(i/(n-1)) if callable(r) else r
        if quad:q=[(sx*quad[0]/2*R,sy*quad[1]/2*R) for sx,sy in((-1,-1),(-.8,-1),(.8,-1),(1,-1),(1,-.8),(1,.8),(1,1),(.8,1),(-.8,1),(-1,1),(-1,.8),(-1,-.8))];q=[(a*(.94 if abs(abs(a)-quad[0]/2*R)<1e-9 and abs(abs(b)-quad[1]/2*R)<1e-9 else 1),b*(.94 if abs(abs(a)-quad[0]/2*R)<1e-9 and abs(abs(b)-quad[1]/2*R)<1e-9 else 1)) for a,b in q]
        else:q=[(R*cos(2*PI*k/seg),R*sin(2*PI*k/seg)) for k in range(seg)]
        A.append([bm.verts.new(p+x*a+y*b) for a,b in q])
    m=len(A[0])
    for a,b in zip(A,A[1:]):
        for k in range(m):bm.faces.new((a[k],a[(k+1)%m],b[(k+1)%m],b[k]))
    bm.faces.new(A[0]);bm.faces.new(A[-1][::-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('tb');bm.to_mesh(me);bm.free();return obj('tb',me,mat,loc,rot,pai,40)
def plano(l,a,mat,loc=(0,0,0),rot=(0,0,0),pai=None,nx=1,ny=1,f=None,uv=(1,1)):
    bm=bmesh.new();G=[[bm.verts.new(((i/nx-.5)*l,(j/ny-.5)*a,f(i/nx,j/ny) if f else 0)) for i in range(nx+1)] for j in range(ny+1)];ul=bm.loops.layers.uv.new()
    for j in range(ny):
        for i in range(nx):
            fc=bm.faces.new((G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]))
            for lp,(u,v) in zip(fc.loops,((i,j),(i+1,j),(i+1,j+1),(i,j+1))):lp[ul].uv=(u/nx*uv[0],v/ny*uv[1])
    me=bpy.data.meshes.new('pl');bm.to_mesh(me);bm.free();return obj('pl',me,mat,loc,rot,pai,180)
# ---------- móveis
MOV=lambda:madeira('mov','#2a140a','#6b3a1c',1,2,.38,.25);MOVX=lambda:madeira('movx','#2a140a','#6b3a1c',1,0,.38,.25)
def cadeira(loc=(0,0,0),rz=0,pai=None):
    g=vazio(loc,(0,0,rz),pai);m,mx=MOV(),MOVX()   # frente = -y; encosto em +y
    n,mm=22,22
    def ass(u,v):x,y=(u-.5)*2,(v-.5)*2;return .018-.022*(1-x*x)*(1-y*y)-.03*max(0,abs(x)**6+abs(y)**6-.55)
    p=plano(.45,.43,liso('couro','#2e3a26',.42,rel=.25,esc=55.),(0,0,.468),pai=g,nx=n,ny=mm,f=ass);
    for x,y,l,pr in((0,-.2,.44,.03),(0,.19,.40,.03)):caixa(l,pr,.055,mx,(x,y,.435),pai=g)
    for x in(-.205,.205):caixa(.03,.40,.055,madeira('movy','#2a140a','#6b3a1c',1,1,.38,.25),(x,0,.435),pai=g)
    pf=[(0,0),(.013,0),(.016,.02),(.013,.035),(.02,.06),(.024,.2),(.021,.33),(.016,.345),(.026,.36),(.026,.375),(.018,.385),(.027,.40),(.027,.455),(0,.455)]
    for x in(-.2,.2):torno(pf,m,(x,-.2,0),pai=g,seg=24)
    for x in(-.195,.195):tubo(suaviza([(x*1.02,.27,0),(x,.215,.2),(x,.2,.46),(x*1.0,.235,.72),(x*1.02,.30,.985)],8),lambda u:1-.18*abs(u-.45),m,pai=g,quad=(.034,.036))
    arco=lambda x:.025*(1-(x/.2)**2)
    for z,h,cur,y in((.93,.085,.028,.283),(.60,.035,.0,.214)):
        bm=bmesh.new();A=[];k=18
        for i in range(k+1):
            x=-.2+.4*i/k;yy=y+arco(x);top=h+cur*cos((x/.2)*PI/2);A.append([bm.verts.new((x,yy+a,z+b)) for a,b in((-.01,0),(.012,0),(.014+.1*top*.2,top),(-.006+.1*top*.2,top))])
        for a,b in zip(A,A[1:]):
            for q in range(4):bm.faces.new((a[q],a[(q+1)%4],b[(q+1)%4],b[q]))
        bm.faces.new(A[0][::-1]);bm.faces.new(A[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.9],offset=.004,segments=2,affect='EDGES');me=bpy.data.meshes.new('tr');bm.to_mesh(me);bm.free();obj('tr',me,mx,pai=g)
    for x in(-.12,-.04,.04,.12):tubo(suaviza([(x,.214+arco(x),.62),(x,.225+arco(x),.77),(x,.29+arco(x),.945)],5),1,m,pai=g,quad=(.03 if abs(x)<.1 else .022,.012))
    for y,z in((-.2,.15),):tubo([(-.2,y,z),(0,y,z),(.2,y,z)],.011,mx,pai=g)
    for x in(-.2,.2):tubo([(x,-.2,.11),(x,0,.11),(x,.235,.11)],.011,m,pai=g)
    return g
def mesa(pai=None):
    g=vazio(pai=pai);t=madeira('tampo','#2c190d','#6a4226',.8,0,.30,.12,.8);w=.93/5
    for i in range(5):caixa(1.72,w-.0012,.032,t,(0,(i-2)*w,.744),pai=g,b=.003)
    for y in(-.39,.39):caixa(1.5,.024,.09,MOVX(),(0,y,.683),pai=g)
    for x in(-.75,.75):caixa(.024,.78,.09,madeira('movy','#2a140a','#6b3a1c',1,1,.38,.25),(x,0,.683),pai=g)
    pf=[(0,0),(.02,0),(.028,.025),(.022,.05),(.034,.09),(.042,.2),(.036,.42),(.026,.47),(.044,.5),(.044,.53),(.03,.55),(.044,.575),(.044,.728),(0,.728)]
    for x in(-.74,.74):
        for y in(-.37,.37):torno(pf,MOV(),(x,y,0),pai=g,seg=28)
    return g
LOU=lambda:liso('louca','#e9e4d6',.16,Coat_Weight=.5,Coat_Roughness=.05,Subsurface_Weight=.05)
def prato(loc,sopa=1,pai=None,colher=1,rz=0.,sujo=0):
    g=vazio(loc,(0,0,rz),pai)
    torno([(0,.004),(.062,.004),(.064,0),(.07,0),(.072,.006),(.088,.028),(.094,.032),(.122,.038),(.1235,.0405),(.122,.042),(.095,.0365),(.086,.032),(.068,.010),(0,.008)],LOU(),pai=g,seg=72)
    for r in(.1165,.0985):
        z=.0425 if r>.11 else .0383;torno([(r-.0011,z),(r+.0011,z+.0006)],liso('friso','#27407a' if r>.11 else '#a8843a',.3),pai=g,seg=72)
    s=None
    if sopa:
        bm=bmesh.new();NR,NA=52,112;ce=bm.verts.new((0,0,0));A=[[bm.verts.new((.0845*k/NR*cos(2*PI*q/NA),.0845*k/NR*sin(2*PI*q/NA),0)) for q in range(NA)] for k in range(1,NR+1)]
        for q in range(NA):bm.faces.new((ce,A[0][q],A[0][(q+1)%NA]))
        for x_,y_ in zip(A,A[1:]):
            for q in range(NA):bm.faces.new((x_[q],y_[q],y_[(q+1)%NA],x_[(q+1)%NA]))
        me=bpy.data.meshes.new('sopa');bm.to_mesh(me);bm.free();s=obj('sopa',me,sopaM(),(0,0,.0265),pai=g,suave=180)
        random.seed(int(loc[0]*100)+7)
        for i in range(15):
            a,r=random.random()*6.28,.074*random.random()**.6;c=random.choice(['#a2481a','#a2481a','#b89a4a','#5d6e34','#c2b48a']);T=.0055+.0045*random.random();bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1)
            for v in bm.verts:
                c_=V([math.copysign(abs(q)**.62,q) for q in v.co]);v.co=V((c_.x*T*.62,c_.y*T*.5,c_.z*T*.42))*(1+.13*noise.noise(v.co*1.3+V((i*3.1,0,0))))
            me=bpy.data.meshes.new('leg');bm.to_mesh(me);bm.free();obj('leg',me,liso('leg'+c,c,.28,rel=.25,esc=160.,Subsurface_Weight=.25,Coat_Weight=.5,Coat_Roughness=.08),(r*cos(a),r*sin(a),.0265+T*.05),(random.random()*.5,random.random()*.5,a*3),g,80)
        for i in range(34):   # cheiro-verde picado e gotas de gordura
            a,r=random.random()*6.28,.08*random.random()**.55
            if i%3:caixa(.0022,.0012,.0003,liso('salsa','#3f5a22',.5),(r*cos(a),r*sin(a),.0269),(0,0,a*7),g,0)
            else:torno([(0,.0005),(.0016,.0003),(.0021,0)],liso('gordura','#c07a1c',.03,Coat_Weight=1.),(r*cos(a),r*sin(a),.0266),pai=g,seg=14)
    if colher:talher((.19,-.01,.0118),g)
    return g,s
def sopaM():
    def f(n):
        g=n('ShaderNodeTexNoise',{'Vector':n('ShaderNodeTexCoord').outputs['Object'],'Scale':38.,'Detail':5.});r=n('ShaderNodeValToRGB',{0:g.outputs[0]});e=r.color_ramp.elements;e[0].position=.35;e[0].color=cor('#4a1e05');e[1].position=.7;e[1].color=cor('#8a4a10');return bsdf(n,r.outputs[0],.06,Specular_IOR_Level=.6,Coat_Weight=.6,Coat_Roughness=.02)
    return material('sopa',f)
def talher(loc,pai,rz=PI/2):
    g=vazio(loc,(0,0,rz),pai);m=liso('prata','#c9c4b8',.24,1.,rel=.05,esc=90.)
    bm=bmesh.new();n=16;A=[]
    for j in range(n+1):
        u=j/n;x=-.028+.056*u;w=.0195*(max(0,sin(PI*min(1,u*1.02)))**.55)*(1-.16*u);A.append([bm.verts.new((x,w*k/4,.0035-.0085*(1-(k/4)**2)*sin(PI*u)**.7+.003*u)) for k in range(-4,5)])
    for a,b in zip(A,A[1:]):
        for k in range(8):bm.faces.new((a[k],a[k+1],b[k+1],b[k]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=5e-5);me=bpy.data.meshes.new('co');bm.to_mesh(me);bm.free();o=obj('co',me,m,pai=g,suave=80);md=o.modifiers.new('s','SOLIDIFY');md.thickness=.0011
    tubo(suaviza([(.027,0,.006),(.05,0,.011),(.1,0,.0075),(.14,0,.003),(.158,0,.0025)],6),lambda u:.35+.65*u**2 if u>.12 else .55,m,pai=g,quad=(.0028,.0145));return g
def copo(loc,pai=None,agua=1):
    g=vazio(loc,pai=pai);torno([(0,.004),(.026,.004),(.028,0),(.031,.002),(.034,.05),(.0365,.105),(.0355,.106),(.0325,.05),(.0285,.012),(0,.011)],vidro('vidro'),pai=g,seg=40)
    if agua:torno([(0,.0112),(.0284,.0122),(.0333,.066),(0,.0655)],vidro('agua','#eef6f4',.0),pai=g,seg=40)
    return g
def pao(loc,pai=None):
    g=vazio(loc,(0,0,.35),pai);caixa(.38,.21,.018,madeira('tabua','#4e3019','#8a6038',1.2,0,.65),(0,0,.009),pai=g,b=.006)
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=6,radius=1);cl=bm.loops.layers.color.new('corte');K={}
    for v in bm.verts:
        c=v.co.copy();k=1+.022*noise.noise(c*1.7+V((3,1,2)))+.007*noise.noise(c*9)+.0035*noise.noise(c*26);q=((c.x*2.6+c.y*.9+9.32)%1)-.5;dentro=sm(.30,.5,c.z)*(1-sm(.62,.86,abs(c.x)));co=math.exp(-(q/.13)**2)*dentro;bo=math.exp(-((abs(q)-.2)/.07)**2)*dentro;K[v]=co
        ex=abs(c.x)**1.0;v.co=V((c.x*.142*k,c.y*.058*k*(1-.12*ex**3),max(-.4,c.z)*.060*k*(1-.10*ex**2)-co*.0085+bo*.0032))
    for f in bm.faces:
        for lp in f.loops:x=K[lp.vert];lp[cl]=(x,x,x,1)
    me=bpy.data.meshes.new('pao');bm.to_mesh(me);bm.free()
    def f(n):
        t=n('ShaderNodeTexCoord');a=n('ShaderNodeTexNoise',{'Vector':t.outputs['Object'],'Scale':22.,'Detail':12.,'Roughness':.75});r=n('ShaderNodeValToRGB',{0:a.outputs[0]});e=r.color_ramp.elements;e[0].position=.3;e[0].color=cor('#4a220b');e[1].position=.72;e[1].color=cor('#9a5f2a')
        ct=n('ShaderNodeVertexColor',layer_name='corte');mx=n('ShaderNodeMix',data_type='RGBA');n.l.new(ct.outputs[0],mx.inputs[0]);n.l.new(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=cor('#d8b27a')
        fa=n('ShaderNodeTexNoise',{'Vector':t.outputs['Object'],'Scale':95.,'Detail':8.,'Roughness':.8});gz=n('ShaderNodeSeparateXYZ',{0:t.outputs['Object']});fm=n('ShaderNodeMath',{0:n('ShaderNodeMapRange',{'Value':fa.outputs[0],'From Min':.47,'From Max':.66,'To Min':0.,'To Max':.75}).outputs[0],1:n('ShaderNodeMapRange',{'Value':gz.outputs[2],'From Min':.0,'From Max':.05,'To Min':.1,'To Max':1.}).outputs[0]},operation='MULTIPLY')
        m2=n('ShaderNodeMix',data_type='RGBA');n.l.new(fm.outputs[0],m2.inputs[0]);n.l.new(mx.outputs[2],m2.inputs[6]);m2.inputs[7].default_value=cor('#e2d6bf');b=n('ShaderNodeTexNoise',{'Vector':t.outputs['Object'],'Scale':210.,'Detail':8.,'Roughness':.7})
        return bsdf(n,m2.outputs[2],.8,Specular_IOR_Level=.25,Normal=n('ShaderNodeBump',{'Height':b.outputs[0],'Strength':.75,'Distance':.003}).outputs[0])
    obj('pao',me,material('pao',f),(0,0,.041),pai=g,suave=0).data.shade_smooth()
    random.seed(12);mg=liso('migalha','#a8743c',.9)
    for i in range(26):
        x,y=random.gauss(0,.12),random.gauss(-.02,.07);q=.0011+.0016*random.random();caixa(q,q*.8,q*.7,mg,(x,y,.0185 if abs(x)<.18 and abs(y)<.1 else .001),(random.random(),random.random(),random.random()*6),g,.0003)
    return g
def jarra(loc,pai=None):
    g=vazio(loc,pai=pai);torno([(0,0),(.05,0),(.055,.008),(.07,.05),(.074,.09),(.06,.14),(.045,.175),(.05,.205),(.056,.215),(.052,.215),(.041,.178),(.055,.14),(.068,.09),(.062,.04),(0,.012)],liso('esmalte','#dfe3e0',.2,rel=.08,esc=9.,Coat_Weight=.4),pai=g)
    torno([(.0535,.213),(.057,.2155),(.0535,.2175)],liso('fazul','#1f3a6a',.3),pai=g);tubo(suaviza([(-.05,0,.185),(-.1,0,.175),(-.108,0,.12),(-.07,0,.07)],8),.006,liso('esmalte','#dfe3e0',.2),pai=g);return g
def lampada(alt=1.62,forca=38,pai=None):
    """pendente sobre a mesa; o vazio devolvido fica no teto, para balançar"""
    g=vazio((0,0,2.68),pai=pai);L=2.68-alt;torno([(0,0),(.06,0),(.055,-.02),(.012,-.035),(0,-.035)],liso('latao','#8a6a30',.35,1.),pai=g);tubo([(0,0,-.03),(0,0,-L/2),(0,0,-L+.1)],.0035,liso('fio','#2a2018',.8),pai=g,seg=8)
    def f(n):
        t=n('ShaderNodeBsdfTranslucent',{'Color':cor('#b8986a')});d=bsdf(n,cor('#cdb894'),.85);return n('ShaderNodeMixShader',{0:.22,1:d.outputs[0],2:t.outputs[0]})
    s=torno(suaviza([(.05,.13),(.09,.12),(.145,.085),(.195,.025),(.222,-.045)],8)+suaviza([(.2195,-.045),(.192,.024),(.143,.081),(.089,.115),(.05,.127)],8),material('cupula',f),(0,0,-L),pai=g,seg=64)
    for i in range(72):
        a=i*2*PI/72;tubo([(.2205*cos(a),.2205*sin(a),-.043),(.2205*cos(a),.2205*sin(a),-.062),(.2205*cos(a),.2205*sin(a),-.082)],.0019,liso('franja','#a8763a',.8),(0,0,-L),pai=g,seg=5)
    torno([(.03,.125),(.032,.06),(.02,.05),(0,.05)],liso('latao','#8a6a30',.35,1.),(0,0,-L),pai=g)
    b=torno([(0,-.035),(.018,-.031),(.03,-.012),(.028,.012),(.014,.04),(.012,.055)],emite('bulbo','#ffcf96',40),(0,0,-L),pai=g,seg=24);b.visible_shadow=False
    l=bpy.data.lights.new('lp','POINT');l.energy=forca;l.color=(1,.70,.43);l.shadow_soft_size=.035;o=bpy.data.objects.new('lp',l);bpy.context.scene.collection.objects.link(o);o.parent=g;o.location=(0,0,-L-.02);return g,l,b
def quadro(arq,loc,rot,l=.3,a=.38):
    g=vazio(loc,rot);m=MOVX();w=.032
    for x,z,ll,aa in((0,a/2,l+2*w,w),(0,-a/2,l+2*w,w),(-l/2-w/2,0,w,a),(l/2+w/2,0,w,a)):caixa(ll,.022,aa,m,(x,0,z),pai=g,b=.006)
    plano(l+.004,a+.004,imagem(arq,arq+'.png',.35),(0,-.002,0),(PI/2,0,0),g);return g
def sala(pai=None,porta=0.,noite=True,cortina=True):
    P={};pw=imagem('papel','papel.png',.82,(1,1,1),rel=.08);esc=.62
    # paredes: esquerda com janela, fundo com porta, direita
    def parede(l,a,loc,rot):
        o=plano(l,a,pw,loc,rot,uv=(l/esc,a/esc));o.modifiers.new('s','SOLIDIFY').thickness=.12;o.modifiers['s'].offset=-1;return o
    H=2.7;jx0,jx1,jz0,jz1=-.45,.85,.95,2.2;W=-2.45;F=2.15
    for y0,y1,z0,z1 in((-3,jx0,0,H),(jx1,F,0,H),(jx0,jx1,0,jz0),(jx0,jx1,jz1,H)):
        l,a=y1-y0,z1-z0;o=plano(l,a,pw,(W,(y0+y1)/2,(z0+z1)/2),(PI/2,0,PI/2),uv=(l/esc,a/esc));o.modifiers.new('s','SOLIDIFY').thickness=.14;o.modifiers['s'].offset=-1
    dx0,dx1,dz=.72,1.60,2.06
    for x0,x1,z0,z1 in((W,dx0,0,H),(dx1,2.6,0,H),(dx0,dx1,dz,H)):
        l,a=x1-x0,z1-z0;o=plano(l,a,pw,((x0+x1)/2,F,(z0+z1)/2),(PI/2,0,0),uv=(l/esc,a/esc));o.modifiers.new('s','SOLIDIFY').thickness=.14;o.modifiers['s'].offset=-1
    plano(5.2,H,pw,(2.6,-.4,H/2),(PI/2,0,-PI/2),uv=(5.2/esc,H/esc));plano(6,6,liso('teto','#b9b09a',.9,rel=.2,esc=6.),(0,-.4,H),(PI,0,0))
    # assoalho
    ch=madeira('chao','#24120a','#5a341c',.7,1,.34,.1,.9)
    for i in range(40):
        x=-2.5+i*.13;random.seed(i);y=-3-random.random()
        while y<F+1.2:c=.9+random.random()*.9;caixa(.1285,c-.002,.02,ch,(x,y+c/2,-.0105+random.random()*.0008),b=.0015);y+=c
    plano(2.75,1.95,imagem('tapete','tapete.png',.95,rel=.4),(0,0,.004),nx=2,ny=2)
    bra=liso('rodape','#4a3322',.5,rel=.1)
    caixa(dx0-W,.02,.14,bra,((W+dx0)/2,F-.01,.07));caixa(2.6-dx1,.02,.14,bra,((2.6+dx1)/2,F-.01,.07));caixa(.02,5.2,.14,bra,(W+.01,-.4,.07));caixa(.02,5.2,.14,bra,(2.59,-.4,.07))
    caixa(dx0-W,.025,.04,bra,((W+dx0)/2,F-.012,2.32));caixa(2.6-dx1,.025,.04,bra,((2.6+dx1)/2,F-.012,2.32));caixa(.025,5.2,.04,bra,(W+.012,-.4,2.32))
    # janela
    jm=liso('jan','#cfc6b0',.5,rel=.15,esc=14.);cy=(jx0+jx1)/2;cz=(jz0+jz1)/2
    for y in(jx0,jx1):caixa(.06,.09,jz1-jz0+.16,jm,(W+.02,y,cz))
    for z in(jz0,jz1):caixa(.06,jx1-jx0+.16,.09,jm,(W+.02,cy,z))
    caixa(.16,jx1-jx0+.24,.035,jm,(W+.06,cy,jz0-.055));caixa(.05,.05,jz1-jz0,jm,(W-.05,cy,cz))
    for z in(jz0+.42,jz0+.84):caixa(.035,jx1-jx0,.026,jm,(W-.05,cy,z))
    for k in(-1,1):
        for z in():pass
    if cortina:
        def f(n):
            im=n('ShaderNodeTexImage',{'Vector':n('ShaderNodeMapping',{'Vector':n('ShaderNodeTexCoord').outputs['UV'],'Scale':(1.6,2.,1)}).outputs[0]});im.image=bpy.data.images.load(TX+'renda.png',check_existing=True);tr=n('ShaderNodeBsdfTransparent');d=n('ShaderNodeBsdfDiffuse',{'Color':cor('#efe6d2')});t=n('ShaderNodeBsdfTranslucent',{'Color':cor('#f4ead6')});m=n('ShaderNodeMixShader',{0:.55,1:d.outputs[0],2:t.outputs[0]});r=n('ShaderNodeMapRange',{'Value':im.outputs[0],'From Min':.1,'From Max':.7,'To Min':.10,'To Max':.96});return n('ShaderNodeMixShader',{0:r.outputs[0],1:tr.outputs[0],2:m.outputs[0]})
        for k,(a,b) in enumerate(((jx0-.1,cy-.12),(cy+.12,jx1+.1)) if cortina is True else ((jx0-.22,jx0+.1),(jx1-.1,jx1+.22))):
            l=b-a;P['cort%d'%k]=plano(l,jz1-jz0+.42,material('cort',f),(W+.085,(a+b)/2,cz-.04),(PI/2,0,PI/2),nx=70,ny=30,f=lambda u,v,k=k:.022*sin(u*31+k)+.012*sin(u*67+2*k)+.012*sin(v*5+u*6))
        tubo([(W+.085,jx0-.2,jz1+.18),(W+.085,cy,jz1+.18),(W+.085,jx1+.2,jz1+.18)],.011,liso('latao','#8a6a30',.35,1.))
    # porta
    dm=liso('batente','#4a3220',.85,rel=.1,esc=12.,Specular_IOR_Level=.2);mm=madeira('porta','#3a2010','#7a4a28',.8,2,.42,.15)
    for x in(dx0-.045,dx1+.045):caixa(.09,.17,dz+.09,dm,(x,F+.05,dz/2+.04))
    caixa(dx1-dx0+.18,.17,.09,dm,((dx0+dx1)/2,F+.05,dz+.045))
    g=vazio((dx0+.004,F+.012,0),(0,0,porta));P['porta']=g;L=dx1-dx0-.008;hz=.016
    caixa(L,.036,dz-hz-.004,mm,(L/2,.018,(dz+hz)/2),pai=g)
    for z,h in((.48,.62),(1.42,.98)):
        for sx in(-1,1):
            for d,(ll,aa,ox,oz) in enumerate(((.33,.022,0,h/2),(.33,.022,0,-h/2),(.022,h,.155,0),(.022,h,-.155,0))):caixa(ll,.014,aa,mm,(L/2+sx*.2+ox,-.004,z+oz),pai=g,b=.005)
    lt=liso('latao2','#9a7434',.3,1.,rel=.1,esc=60.);torno([(0,0),(.0235,0),(.0235,.003),(.019,.007),(.0125,.009),(.0115,.011),(0,.011)],lt,(L-.07,-.004,1.0),(PI/2,0,0),g,40)
    al=vazio((L-.07,-.004,1.0),pai=g);P['maca']=al;torno([(0,0),(.0088,0),(.0088,.036),(.0105,.040),(.0105,.052),(.007,.056),(0,.057)],lt,(0,0,0),(PI/2,0,0),al,28)
    tubo(suaviza([(.004,-.046,0),(-.022,-.048,.002),(-.055,-.047,.0055),(-.088,-.046,.001),(-.110,-.045,-.005),(-.122,-.042,-.003)],8),lambda u:(.0088-.0022*sin(u*PI)+.0012*sm(.75,1.,u))*(1 if u<.97 else .8),lt,pai=al,seg=20);bpy.context.view_layer.update()
    caixa(.042,.005,.17,liso('chapa','#7a5a2a',.62,1.,rel=.15,esc=50.),(L-.07,-.002,.965),pai=g,b=.002);torno([(0,0),(.006,0),(.006,.002),(0,.002)],liso('preto','#050505',.9),(L-.07,-.0045,.915),(PI/2,0,0),g,20);caixa(.0045,.002,.016,liso('preto','#050505',.9),(L-.07,-.0055,.905),pai=g,b=0)
    # corredor atrás da porta
    pc=liso('corredor','#8a7a5c',.9,rel=.2,esc=5.);plano(2.6,2.7,pc,(1.16,F+1.75,1.35),(PI/2,0,0));plano(1.7,2.7,pc,(-.1,F+1,1.35),(PI/2,0,PI/2));plano(1.7,2.7,pc,(2.4,F+1,1.35),(PI/2,0,-PI/2));plano(2.6,1.7,pc,(1.16,F+1,2.69),(PI,0,0))
    # aparador, rádio, quadros
    ap=vazio((-1.15,F-.24,0));m,mx=MOV(),MOVX();caixa(1.35,.42,.04,mx,(0,0,.9),pai=ap,b=.008);caixa(1.28,.38,.74,mx,(0,0,.51),pai=ap)
    for x in(-.42,0,.42):caixa(.39,.02,.5,m,(x,-.19,.42),pai=ap,b=.008);caixa(.29,.012,.38,m,(x,-.203,.42),pai=ap,b=.008);caixa(.39,.02,.15,mx,(x,-.19,.775),pai=ap,b=.006);torno([(0,0),(.009,.004),(.007,.014),(.014,.022),(0,.028)],lt,(x,-.2,.775),(PI/2,0,0),ap,16);torno([(0,0),(.009,.004),(.007,.014),(.014,.022),(0,.028)],lt,(x+.16,-.2,.45),(PI/2,0,0),ap,16)
    for x in(-.6,.6):
        for y in(-.16,.16):torno([(0,0),(.02,0),(.03,.03),(.022,.06),(.034,.1),(.034,.15),(0,.15)],m,(x,y,0),pai=ap,seg=20)
    rd=vazio((-.28,0,.92),(0,0,.12),ap);bm=bmesh.new();C=[(-.15,0),(.15,0),(.15,.2)]+[(.15*cos(a*PI/16),.2+.17*sin(a*PI/16)) for a in range(1,16)]+[(-.15,.2)];A=[[bm.verts.new((x,y,z)) for x,z in C] for y in(-.11,.11)];bm.faces.new(A[0]);bm.faces.new(A[1][::-1])
    for i in range(len(C)):j=(i+1)%len(C);bm.faces.new((A[0][i],A[1][i],A[1][j],A[0][j]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>1],offset=.008,segments=3,affect='EDGES');me=bpy.data.meshes.new('rd');bm.to_mesh(me);bm.free();obj('rd',me,MOV(),pai=rd)
    torno([(0,0),(.092,0),(.092,.003),(0,.003)],liso('tecido','#6a5030',.95,rel=.9,esc=260.),(0,-.1105,.235),(PI/2,0,0),rd,40)
    for x in(-.055,0,.055):caixa(.014,.012,.2,MOV(),(x,-.116,.235),pai=rd,b=.004)
    torno([(.092,0),(.1,.004),(.1,.012),(.09,.012)],MOV(),(0,-.108,.235),(PI/2,0,0),rd,48);P['dial']=plano(.075,.075,imagem('radio','radio.png',.3,emi=1.6 if noite else 0.),(0,-.1125,.085),(PI/2,0,0),rd)
    for x in(-.095,.095):torno([(0,0),(.018,0),(.016,.018),(0,.02)],liso('baq','#1a0c06',.3),(x,-.11,.07),(PI/2,0,0),rd,20)
    quadro('r_familia',(-1.15,F-.012,1.62),(0,0,0),.38,.46);quadro('r_casal',(-.42,F-.012,1.72),(0,0,.0),.2,.26);quadro('r_filho',(-1.75,F-.012,1.7),(0,0,0),.2,.26)
    v=vazio((.35,0,.92),pai=ap);torno([(0,0),(.04,0),(.05,.02),(.06,.07),(.035,.14),(.028,.19),(.04,.215),(.036,.215),(.024,.19),(.03,.14),(0,.02)],liso('vaso','#2f5a58',.2,Coat_Weight=.5),pai=v)
    return P
CAD=[(-1.12,0,PI/2),(1.12,0,-PI/2),(-.42,.70,0),(.42,.70,0)]   # pai, mãe, filha, filho (a cadeira vazia)
PRA=[(-.66,0,PI/2),(.66,0,-PI/2),(-.42,.29,PI),(.42,.29,PI)]
def toalha(pai=None):
    from mathutils import noise as nz
    def fm(n):
        t=n('ShaderNodeTexCoord');w1=n('ShaderNodeTexWave',{'Vector':t.outputs['Object'],'Scale':420.});w2=n('ShaderNodeTexWave',{'Vector':t.outputs['Object'],'Scale':420.},bands_direction='Y');h=n('ShaderNodeMath',{0:w1.outputs[1],1:w2.outputs[1]},operation='ADD');g=n('ShaderNodeTexNoise',{'Vector':t.outputs['Object'],'Scale':5.,'Detail':4.});r=n('ShaderNodeValToRGB',{0:g.outputs[0]});e=r.color_ramp.elements;e[0].position=.3;e[0].color=cor('#b9ad95');e[1].position=.7;e[1].color=cor('#d6ccb6')
        sx=n('ShaderNodeSeparateXYZ',{0:t.outputs['UV']});return bsdf(n,r.outputs[0],.9,Sheen_Weight=.25,Normal=n('ShaderNodeBump',{'Height':h.outputs[0],'Strength':.25,'Distance':.0006}).outputs[0])
    m=material('linho',fm);LX,LY=1.98,1.21;NX,NY=260,160;bm=bmesh.new();G=[];ex,ey=.86,.475
    def pos(u,v):
        x,y=(u-.5)*LX,(v-.5)*LY;ox,oy=max(0,abs(x)-ex),max(0,abs(y)-ey);z=.7612;p=V((x,y,z))
        p.z+=.0016*max(0,nz.noise(V((x*3.1,y*3.1,1))))+.0035*math.exp(-(abs((x*.9+y*.25)%.62-.31)/.006)**2)*.35
        d=max(ox,oy)
        if d>0:
            q=math.hypot(ox,oy);sgx=1 if x>0 else -1;sgy=1 if y>0 else -1;s_=(x if oy>ox else y);on=.02*min(1,d/.06)*sin(s_*24+sgx*1.3+sgy)+.011*min(1,d/.06)*sin(s_*51+2)
            R=.012;hx=min(R,ox)+(on if ox>=oy else 0)*(ox>0);hy=min(R,oy)+(on if oy>ox else 0)*(oy>0);p.x=sgx*(min(abs(x),ex)+hx+(.012 if ox>0 else 0));p.y=sgy*(min(abs(y),ey)+hy+(.012 if oy>0 else 0));p.z-=max(0,q-.006)
        return p
    ul=bm.loops.layers.uv.new();G=[[bm.verts.new(pos(i/NX,j/NY)) for i in range(NX+1)] for j in range(NY+1)]
    for j in range(NY):
        for i in range(NX):
            f=bm.faces.new((G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]))
            for lp,(a,b) in zip(f.loops,((i,j),(i+1,j),(i+1,j+1),(i,j+1))):lp[ul].uv=(a/NX,b/NY)
    me=bpy.data.meshes.new('toa');bm.to_mesh(me);bm.free();return obj('toa',me,m,pai=pai,suave=180)
def guardanapo(loc,rz=0,pai=None):
    g=vazio(loc,(0,0,rz),pai);m=liso('guard','#cfc3a8',.95,rel=.3,esc=300.,Sheen_Weight=.2)
    for k in range(3):caixa(.085-.002*k,.15-.003*k,.0022,m,(.001*k,.001*k,.0012+.0024*k),(0,0,.012*k),g,b=.001)
    return g
def posta(sopa=(1,1,1,1),pai=None,cad=(1,1,1,1),filho=(0,0,0),pano=True,jar=(.2,-.02)):
    R={'cad':[],'sopa':[],'prato':[]};mesa(pai)
    if pano:toalha(pai)
    for i,(x,y,r) in enumerate(CAD):
        if cad[i]:R['cad'].append(cadeira((x+(filho[0] if i==3 else 0),y+(filho[1] if i==3 else 0),0),r+PI*0+(filho[2] if i==3 else 0),pai))
    for i,(x,y,r) in enumerate(PRA):
        p,s=prato((x,y,.7625),sopa[i],pai,rz=r+PI);R['sopa'].append(s);R['prato'].append(p)
        dx,dy=(.02,-.2) if i==0 else (-.02,.2) if i==1 else (.19,-.12);R.setdefault('copo',[]).append(copo((x+dx,y+dy,.7625),pai))
    
    for i,(x,y,r) in enumerate(PRA):
        c_,s_=cos(r+PI),sin(r+PI);guardanapo((x+c_*.19,y+s_*.19,.7625),r+PI+.04*(i-1),pai)
    R['pao']=pao((-.05,-.12,.7625),pai);R['jarra']=jarra((jar[0],jar[1],.7625),pai) if jar else None;return R
def luz(tipo,loc,rot=(0,0,0),e=10,c=(1,1,1),**k):
    l=bpy.data.lights.new('l',tipo);l.energy=e;l.color=c
    for a,b in k.items():setattr(l,a,b)
    o=bpy.data.objects.new('l',l);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;return o
def mira(o,p,a,rola=0):
    d=(V(a)-V(p));o.location=p;o.rotation_euler=(d.to_track_quat('-Z','Y').to_matrix()@Matrix.Rotation(rola,3,'Z')).to_euler()
def camera(lente=50,f=2.8):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s=bpy.context.scene;s.collection.objects.link(o);s.camera=o;c.lens=lente;c.sensor_width=36;c.dof.use_dof=True;c.dof.aperture_fstop=f;c.dof.aperture_blades=8;c.dof.aperture_ratio=1.35;c.clip_start=.01;return o
def ceu(c,f):
    n=bpy.context.scene.world.node_tree.nodes;b=n.get('Background') or n[0];b.inputs[0].default_value=cor(c);b.inputs[1].default_value=f
def neblina(dens,c='#ffffff',an=.55,caixa_=((0,-.4,1.35),(5.6,6.2,2.8))):
    m=bpy.data.materials.new('vol');m.use_nodes=True;m.node_tree.nodes.clear();n=N(m);t=n('ShaderNodeTexNoise',{'Vector':n('ShaderNodeTexCoord').outputs['Object'],'Scale':1.6,'Detail':3.});d=n('ShaderNodeMapRange',{'Value':t.outputs[0],'From Min':.3,'From Max':.7,'To Min':dens*.55,'To Max':dens*1.45});v=n('ShaderNodeVolumeScatter',{'Color':cor(c),'Density':d.outputs[0],'Anisotropy':an});o=n('ShaderNodeOutputMaterial');n.l.new(v.outputs[0],o.inputs['Volume']);b=caixa(*caixa_[1],m,caixa_[0],b=0);b.visible_shadow=False;return b
def poeira(n=260,zona=((-1.4,-1,.75),(1.4,1.3,2.1)),r=(.0005,.0014),c='#fff2dc',seed=3):
    random.seed(seed);bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1);me=bpy.data.meshes.new('po');bm.to_mesh(me);bm.free();me.materials.append(liso('po',c,.7,Emission_Color=cor(c),Emission_Strength=.0));L=[]
    for i in range(n):
        o=bpy.data.objects.new('po',me);bpy.context.scene.collection.objects.link(o);p=V([random.uniform(a,b) for a,b in zip(*zona)]);o.scale=[random.uniform(*r)]*3;L.append((o,p,[random.random()*6.28 for _ in range(3)],random.uniform(.5,1.5)))
    def f(t):
        for o,p,h,v in L:o.location=p+V((.05*sin(t*.35*v+h[0]),.05*sin(t*.28*v+h[1]),.04*sin(t*.31*v+h[2])-.006*t*v))
    f(0);return f
def vapor(loc,pai=None,forca=.35,seed=0,alt=.34):
    """vapor macio: três folhas com ruído que sobe. devolve f(t)"""
    m=bpy.data.materials.new('vap');m.use_nodes=True;m.node_tree.nodes.clear();n=N(m);tc=n('ShaderNodeTexCoord');mp=n('ShaderNodeMapping',{'Vector':tc.outputs['UV'],'Scale':(1.5,.75,1)});a=n('ShaderNodeTexNoise',{'Vector':mp.outputs[0],'Scale':1.9,'Detail':2.5,'Roughness':.4,'Distortion':1.1},noise_dimensions='4D');sp=n('ShaderNodeSeparateXYZ',{0:tc.outputs['UV']})
    bx=n('ShaderNodeMath',{0:n('ShaderNodeMath',{0:sp.outputs[0],1:PI},operation='MULTIPLY').outputs[0]},operation='SINE');b2=n('ShaderNodeMath',{0:bx.outputs[0],1:1.7},operation='POWER');by=n('ShaderNodeMapRange',{'Value':sp.outputs[1],'From Min':0.,'From Max':.16,'To Min':0.,'To Max':1.});bt=n('ShaderNodeMapRange',{'Value':sp.outputs[1],'From Min':.3,'From Max':1.,'To Min':1.,'To Max':0.});nn=n('ShaderNodeMapRange',{'Value':a.outputs[0],'From Min':.42,'From Max':.86,'To Min':0.,'To Max':1.})
    x=nn.outputs[0]
    for y in(b2,by,bt):x=n('ShaderNodeMath',{0:x,1:y.outputs[0]},operation='MULTIPLY').outputs[0]
    fa=n('ShaderNodeMath',{0:x,1:forca},operation='MULTIPLY');s=n('ShaderNodeMixShader',{0:fa.outputs[0],1:n('ShaderNodeBsdfTransparent').outputs[0],2:n('ShaderNodeMixShader',{0:.5,1:n('ShaderNodeBsdfDiffuse',{'Color':(1,1,1,1)}).outputs[0],2:n('ShaderNodeBsdfTranslucent',{'Color':(1,1,1,1)}).outputs[0]}).outputs[0]});o=n('ShaderNodeOutputMaterial');n.l.new(s.outputs[0],o.inputs['Surface'])
    for i in range(3):
        q=plano(.17,alt,m,(loc[0],loc[1],loc[2]+alt/2),(PI/2,0,i*PI/3+.2),pai,nx=8,ny=12,f=lambda u,v,i=i:.02*sin(v*5+i*2));q.visible_shadow=False
    def f(t):mp.inputs['Location'].default_value=(.13*seed,-t*.17,0);a.inputs['W'].default_value=seed*3.7+t*.16
    f(0);return f
def ondas(s,t,amp=.0006,cx=0,cy=0,k=300,w=26):
    for v in s.data.vertices:
        r=math.hypot(v.co.x-cx,v.co.y-cy);v.co.z=amp*(sin(k*r-w*t)*math.exp(-r*7)+.35*sin(k*.72*(.0835-r)-w*.9*t))
    s.data.update()
def chapeu(loc,rot=(0,0,0),pai=None):
    m=liso('feltro','#3a3028',.95,rel=.5,esc=180.,Sheen_Weight=.4);g=vazio(loc,rot,pai);o=torno([(.155,.012),(.158,.008),(.15,.003),(.095,.0),(.088,.012),(.086,.06),(.078,.098),(.05,.112),(.02,.104),(0,.1)],m,pai=g,seg=96,suave=85)
    for v in o.data.vertices:
        r=math.hypot(v.co.x,v.co.y);v.co.y*=.86
        if v.co.z>.07:v.co.z-=.028*math.exp(-(v.co.y/.022)**2)*sm(.07,.1,v.co.z)
        if r>.1:v.co.z+=.016*(v.co.y/.15)**2*3-.008*(v.co.x/.15)
    torno([(.0905,.012),(.0895,.036),(.0875,.036),(.088,.012)],liso('fita','#15110e',.5),pai=g,seg=64).scale=(1,.86,1);return g
def mala(loc,rz=0,pai=None):
    g=vazio(loc,(0,0,rz),pai);c=liso('couro2','#5a3218',.5,rel=.35,esc=70.);caixa(.56,.17,.36,c,(0,0,.18),pai=g,b=.022);k=liso('couro3','#2e180c',.5,rel=.3,esc=70.)
    for x in(-.17,.17):caixa(.035,.178,.368,k,(x,0,.18),pai=g,b=.022)
    for x in(-.265,.265):
        for z in(.02,.34):caixa(.05,.182,.05,k,(x,0,z),pai=g,b=.02)
    tubo(suaviza([(-.07,0,.36),(-.06,0,.395),(0,0,.405),(.06,0,.395),(.07,0,.36)],6),.009,k,pai=g)
    for x in(-.1,.1):caixa(.03,.012,.04,liso('latao','#8a6a30',.35,1.),(x,-.088,.3),pai=g)
    return g
def render(arq,w=1600,h=670,spp=64,claro=0.,look='AgX - Base Contrast'):
    s=bpy.context.scene;s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;c=s.cycles;c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.035;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=8;c.diffuse_bounces=4;c.glossy_bounces=4;c.transmission_bounces=8;c.transparent_max_bounces=16;c.volume_bounces=1;c.sample_clamp_indirect=6;c.caustics_reflective=False;c.caustics_refractive=False;c.use_light_tree=True
    v=s.view_settings;v.view_transform='AgX';v.look=look;v.exposure=claro;s.render.image_settings.file_format='PNG';s.render.image_settings.color_depth='8';s.render.filepath=arq;s.render.use_persistent_data=True;bpy.ops.render.render(write_still=True)
