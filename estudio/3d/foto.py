# foto.py <projeto> [-v] t1 t2 ...  -> folha <projeto>/folha.jpg
import sys,time,base64,http.server,threading
from playwright.sync_api import sync_playwright
import cv2,numpy as np
def abre(p,proj,w,v=0,porta=int(__import__('os').environ.get('PORTA',8301))):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']); g=b.new_page()
    g.on('pageerror',lambda e:print('ERRO',e,flush=True)); g.on('console',lambda m:print(m.type,m.text[:300],flush=True) if m.type=='error' and '404' not in m.text else None)
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',porta),Q); threading.Thread(target=s.serve_forever,daemon=True).start()
    g.goto(f'http://127.0.0.1:{porta}/cena.html?p={proj}&w={w}&v={v}'); g.wait_for_function("document.title=='ok'",timeout=90000); return g
quad=lambda g,t:cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate('t=>quadro(t)',t)),np.uint8),1)
if __name__=='__main__':
    a=sys.argv[1:]; pj=a.pop(0); v=0
    if a[0]=='-v': v=1;a.pop(0)
    with sync_playwright() as p:
        g=abre(p,pj,540 if v else 640,v); L=[]
        for t in map(float,a):
            try:
                z=time.time(); x=quad(g,t); z=time.time()-z
            except Exception as e: print(t,'FALHOU',str(e)[:300]); x=np.zeros((960,540,3) if v else (360,640,3),np.uint8); z=0
            x=cv2.resize(x,(270,480) if v else (480,270)); cv2.putText(x,f'{t:g}',(6,20),0,.55,(255,255,255),3);cv2.putText(x,f'{t:g}',(6,20),0,.55,(0,0,0),1); L.append(x)
        n=7 if v else 4; L+=[L[0]*0]*(-len(L)%n); cv2.imwrite(f'{pj}/folha.jpg',np.vstack([np.hstack(L[i:i+n]) for i in range(0,len(L),n)]))
