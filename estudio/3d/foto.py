import sys,time,base64,http.server,threading,functools
from playwright.sync_api import sync_playwright
def abre(p,w,porta=8200):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']); g=b.new_page()
    g.on('pageerror',lambda e:print('ERRO',e)); g.on('console',lambda m:print(m.type,m.text[:300]) if m.type=='error' else None)
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',porta),Q); threading.Thread(target=s.serve_forever,daemon=True).start()
    g.goto(f'http://127.0.0.1:{porta}/cena.html?w={w}'); g.wait_for_function("document.title=='ok'",timeout=90000); return g
if __name__=='__main__':
    import cv2,numpy as np
    with sync_playwright() as p:
        g=abre(p,960); L=[]
        for t in map(float,sys.argv[1:]):
            a=time.time(); d=g.evaluate('t=>quadro(t)',t); print(t,'%.1fs'%(time.time()-a)); L.append(cv2.imdecode(np.frombuffer(base64.b64decode(d),np.uint8),1))
        n=3; L+=[L[0]*0]*(-len(L)%n); cv2.imwrite('folha.jpg',np.vstack([np.hstack([cv2.resize(x,(640,360)) for x in L[i:i+n]]) for i in range(0,len(L),n)]))
