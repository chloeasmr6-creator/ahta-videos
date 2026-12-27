import json,os,subprocess,sys,time
from playwright.sync_api import sync_playwright
os.environ.setdefault("NO_PROXY","127.0.0.1,localhost")
D="/opt/frame-emulator/sets/d47d62d241862acf081c6769fcce8eb6795322cb36d3fe5f43b36b043192f429/"
src=sys.argv[1]; lento=len(sys.argv)>2
s=subprocess.Popen(["/usr/local/bin/frame-emulator","serve",src,"--shell-dir",D+"shell","--runtime-dir",D+"runtime"],stdout=subprocess.PIPE,text=True)
try:
    r=json.loads(s.stdout.readline())
    with sync_playwright() as pw:
        b=pw.chromium.connect_over_cdp(r["cdp"]); c=b.contexts[0]
        for vez in (1,2):
            g=c.new_page(); g.set_viewport_size({'width':390,'height':760}); t0=time.time(); T=lambda:round(time.time()-t0,2); P={}
            g.on('console',lambda m:print('   log',T(),m.type,m.text[:260]) if 'Unrecognized' not in m.text else None); g.on('pageerror',lambda e:print('   ERRO',T(),str(e)[:300]))
            g.on('request',lambda q:P.setdefault(q.url,[T(),None]))
            def fim(q,st):
                if q.url in P: P[q.url][1]=(T(),st)
            g.on('requestfinished',lambda q:fim(q,'ok')); g.on('requestfailed',lambda q:fim(q,q.failure))
            if lento:
                cd=c.new_cdp_session(g); cd.send('Network.enable'); cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':4e5,'uploadThroughput':1e5})
            g.goto(r['shellUrl'],wait_until='commit'); vis=None
            for k in range(60):
                g.wait_for_timeout(200)
                a=next((f for f in g.frames if f.url.startswith(r['contentOrigin']+'/_f/')),None)
                try:
                    e=a.evaluate("(()=>{const v=document.querySelector('#plano video');return [document.readyState,!!document.getElementById('plano'),v&&v.readyState,v&&v.paused,v&&v.error&&v.error.message,document.getElementById('chip')?.textContent]})()") if a else None
                except Exception as x: e=str(x)[:80]
                l=g.evaluate("!!document.getElementById('loading')"); n=json.dumps([l,e],ensure_ascii=False)
                if n!=vis: print('  ',T(),n); vis=n
            print('MARCAS',g.evaluate("JSON.stringify((window.__frameEmulator?.diag()?.marks??[]).map(m=>[m.ev,Math.round(m.t??m.ts??m.at??0)]))")[:900])
            for u,(i,f) in P.items(): print('  ',i,f,u.split('?')[0][-70:])
            if vez==1:
                def info(): return a.evaluate("JSON.stringify([ang,MED,ERR,document.querySelector('#plano video').dataset.n,document.getElementById('giro').hidden,Math.round(presa)])")
                print('ANTES',info()); g.screenshot(path='/home/claude/escritorio/ra.png')
                for q in range(3):
                    g.mouse.move(300,420); g.mouse.down()
                    for k in range(12): g.mouse.move(300-k*14,420); g.wait_for_timeout(25)
                    g.mouse.up(); g.wait_for_timeout(2500); print('GIROU',info()); g.screenshot(path=f'/home/claude/escritorio/rg{q}.png')
                a.evaluate('irMesa(9)'); g.wait_for_timeout(120); g.screenshot(path='/home/claude/escritorio/rs0.png'); g.wait_for_timeout(2500); g.screenshot(path='/home/claude/escritorio/rs1.png'); print('SALA',info())
            g.screenshot(path=f'/home/claude/escritorio/real{vez}.png'); g.close()
finally: s.terminate()
