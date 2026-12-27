import base64,subprocess,numpy as np
from PIL import Image
src=open('teste.py').read().split("with sync_playwright()")[0]; exec(src)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    g=b.new_page(viewport={'width':300,'height':500},reduced_motion='reduce'); g.on('pageerror',lambda e:print('FALHA',e)); g.on('console',lambda m:print('CONSOLE',m.text[:400]) if m.type=='error' and 'ERR_' not in m.text and '404' not in m.text else None)
    g.route('**/three.min.js',lambda r:r.fulfill(body=lib,content_type='text/javascript')); g.route('**/fonts.g*',lambda r:r.abort()); g.route('**/ao*',lambda r:r.abort())
    g.goto('http://127.0.0.1:8123/index.html'); g.wait_for_timeout(5000); t,q=g.evaluate('assar()')
t=np.frombuffer(base64.b64decode(t),'f4'); q=np.frombuffer(base64.b64decode(q),'f4').reshape(-1,6)
X,Z0,Z1,A=9.9,-10.8,19.6,5.2
W,H=594,912; x=(np.arange(W)+.5)/W*2*X-X; z=(np.arange(H)+.5)/H*(Z1-Z0)+Z0; xx,zz=np.meshgrid(x,z)
piso=np.stack([xx,np.full_like(xx,.012),zz,0*xx,0*xx+1,0*xx],-1).reshape(-1,6)
W2,H2=495,130; x=(np.arange(W2)+.5)/W2*2*X-X; y=A-(np.arange(H2)+.5)/H2*A; xx,yy=np.meshgrid(x,y)
par=np.stack([xx,yy,0*xx+Z0+.004,0*xx,0*xx,0*xx+1],-1).reshape(-1,6)
t.astype('f4').tofile('/tmp/t.bin'); np.concatenate([q,piso,par]).astype('f4').tofile('/tmp/p.bin')
print(subprocess.run(['./ao','/tmp/t.bin','/tmp/p.bin','/tmp/o.bin','80'],capture_output=True,text=True).stdout)
o=np.fromfile('/tmp/o.bin','u1'); n=len(q); o[:n].tofile('ao.bin')
f=lambda a,w,h,nome:Image.fromarray(np.stack([(255*(.16+.84*np.clip(a/255.,0,1)**k)).astype('u1') for k in (1.05,1.2,1.32)],-1).reshape(h,w,3)).save(nome,quality=88)
f(o[n:n+W*H],W,H,'ao_piso.jpg'); f(o[n+W*H:],W2,H2,'ao_tijolo.jpg')
