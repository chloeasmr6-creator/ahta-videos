exec(open('t7.py').read())
with sync_playwright() as p:
    b=nav(p)
    for (w,h) in ((390,844),(360,640)):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,is_mobile=True,has_touch=True); g=c.new_page()
        g.on('pageerror',lambda e:print('FALHA',e)); g.on('request',lambda q:print('PEDIU 3D') if 'three' in q.url else None)
        g.route('**/fonts.g*',lambda r:r.abort()); g.add_init_script(mk(real,True))
        g.goto('http://127.0.0.1:8123/index.html'); g.wait_for_timeout(3000); g.screenshot(path=f'c{w}_0.png')
        print(g.evaluate("[...document.querySelectorAll('#cena video')].map(v=>[v.dataset.n,v.paused,v.currentTime,v.error?.message,v.readyState])"))
        # toca em cada sala e confere quem abriu
        n=g.evaluate("document.querySelectorAll('.tag').length"); ruim=[]
        for i in range(n):
            r=g.evaluate("i=>{const P=document.getElementById('plano').getBoundingClientRect(),t=document.querySelectorAll('.tag')[i];return [P.left,P.top,P.width,P.height,t.textContent]}",i)
            L=json.load(open('f/lugares.json'))[i]; g.touchscreen.tap(r[0]+L[0]*r[2],r[1]+L[1]*r[3]); g.wait_for_timeout(250)
            q=g.evaluate("document.querySelector('.quem h2')?.textContent"); 
            if not q or not r[4].startswith(q): ruim.append((r[4],q))
            if i in(5,20): g.wait_for_timeout(1200); g.screenshot(path=f'c{w}_{i}.png')
            g.evaluate("irMesa(-1)"); g.wait_for_timeout(120)
        print('toques errados',ruim)
        def dedo(dx,passos=14,solta=True):
            cc=c.new_cdp_session(g); q=g.evaluate("(()=>{const r=document.getElementById('plano').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()"); x=q[0]-dx/2
            cc.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':q[1]}]})
            for k in range(1,passos+1): cc.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx*k/passos,'y':q[1]}]}); g.wait_for_timeout(25)
            if k and w==390 and not solta: g.wait_for_timeout(300); g.screenshot(path='gira_meio.png')
            cc.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        E="[document.getElementById('giro').hidden,document.querySelector('#plano video').dataset.n,document.querySelector('#plano video').paused]"
        for a in range(4): dedo(-150,solta=a!=1); g.wait_for_timeout(2500); print('giro',g.evaluate(E)); g.screenshot(path=f'gira_{a}.png') if w==390 else 0
        r=g.evaluate("[...document.querySelectorAll('.tag')].map(t=>{const b=t.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})[10]"); g.touchscreen.tap(*r); g.wait_for_timeout(400); print('toque girado',g.evaluate("[document.querySelector('.quem h2')?.textContent,document.querySelectorAll('.tag')[10].textContent]")); g.evaluate('irMesa(-1)'); g.wait_for_timeout(500); print('volta girado',g.evaluate(E))
        g.reload(); g.wait_for_timeout(2500)
        cd=c.new_cdp_session(g); R=g.evaluate("(()=>{const r=document.getElementById('plano').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
        def T(t,d): cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if d is None else [{'x':R[0]-d,'y':R[1],'id':0},{'x':R[0]+d,'y':R[1],'id':1}]})
        T('touchStart',30)
        for d in range(35,85,5): T('touchMove',d)
        T('touchEnd',None); g.wait_for_timeout(300); print('zoom',g.evaluate("document.getElementById('plano').style.transform")); g.screenshot(path=f'c{w}_z.png'); g.evaluate('irMesa(-1)')
        g.click('#hora'); g.wait_for_timeout(1500); g.screenshot(path=f'c{w}_dia.png')
        g.click('#abas button:nth-child(2)'); g.wait_for_timeout(500); print('folha',g.evaluate("[...document.querySelectorAll('#cena video')].map(v=>v.paused)"))
        g.click('#abas button:nth-child(1)'); g.wait_for_timeout(600); print('volta',g.evaluate("[...document.querySelectorAll('#cena video')].map(v=>v.paused)"))
        c.close()
    g=abre(b,1280,800); g.wait_for_timeout(9000); print('computador',g.evaluate("!!window.THREE&&!document.getElementById('aviso')"))
