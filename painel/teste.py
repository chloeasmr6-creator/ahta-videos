import json,subprocess,time,sys
from playwright.sync_api import sync_playwright
src=open('/home/claude/painel_teste.py').read(); exec(src[:src.index("srv=")]); exec(src[src.index("def init"):src.index("try:")])
srv=subprocess.Popen(['python3','-m','http.server','8792','-d','/home/claude/painel'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
O='/home/claude/v_'
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch()
    def nova(esq,w=390,h=844,fa=0,pr=0):
      c=b.new_context(viewport={'width':w,'height':h},color_scheme=esq,device_scale_factor=1.5,timezone_id='America/Sao_Paulo',locale='pt-BR',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERRO',str(e)[:400]));g.on('console',lambda m:m.type=='error' and print('log',m.text[:200]));g.add_init_script(init(M,fa,pr));g.goto('http://127.0.0.1:8792/');return g
    def rola(g):
      H=g.evaluate('document.documentElement.scrollHeight')
      for y in range(0,H,350): g.evaluate(f'scrollTo(0,{y})');g.wait_for_timeout(120)
      g.wait_for_timeout(1300)
    g=nova('light');g.wait_for_timeout(700);g.screenshot(path=O+'cai.png');g.wait_for_timeout(3500);g.screenshot(path=O+'1.png')
    print(g.evaluate("[document.documentElement.scrollWidth,document.getElementById('num').getAttribute('aria-label'),document.getElementById('med').innerText,document.getElementById('dito').textContent,document.getElementById('ganho').textContent,P.raf].join(' | ')") if False else g.evaluate("[document.documentElement.scrollWidth,document.getElementById('num').getAttribute('aria-label'),document.getElementById('med').innerText,document.getElementById('dito').textContent,document.getElementById('ganho').textContent].join(' | ')"))
    rola(g);g.click('#s-a');g.wait_for_timeout(900);g.evaluate('scrollTo(0,0)');g.wait_for_timeout(300);g.screenshot(path=O+'claro.png',full_page=True)
    g.evaluate('scrollTo(0,0)');g.click('.bola >> nth=0');g.wait_for_timeout(170);g.screenshot(path=O+'abre.png');g.wait_for_timeout(1700);g.screenshot(path=O+'ficha.png');print(g.inner_text('.ficha').replace('\n',' ')[:300]);g.click('.ficha .x');g.wait_for_timeout(600);print('fichas',g.locator('.ficha').count())
    g.click('#m-l');g.wait_for_timeout(2500);g.screenshot(path=O+'curt.png')
    g.click('nav a[href="#instagram"]');g.wait_for_timeout(260);g.screenshot(path=O+'onda.png');g.wait_for_timeout(2500);g.screenshot(path=O+'ig.png')
    for _ in range(6): g.click('#eu',force=True);g.wait_for_timeout(120)
    g.click('nav a[href="#geral"]');g.wait_for_timeout(1500)
    for _ in range(7): g.evaluate("document.getElementById('eu').click()");g.wait_for_timeout(2600);print('fala:',g.inner_text('#dito'))
    z=nova('light');cd=z.context.new_cdp_session(z);cd.send('Emulation.setCPUThrottlingRate',{'rate':6});z.wait_for_timeout(3000)  # THR
    print('quadros',z.evaluate("new Promise(r=>{document.getElementById('palco').click();let l=performance.now(),d=[];const f=t=>{d.push(t-l);l=t;d.length<120?requestAnimationFrame(f):r([d.sort((a,b)=>a-b)[60].toFixed(1),d[113].toFixed(1)].join(' / '))};requestAnimationFrame(f)})"));z.wait_for_timeout(9500);print('parado',z.evaluate("new Promise(r=>{const o=window.requestAnimationFrame;let n=0;window.requestAnimationFrame=f=>{n++;return o(f)};setTimeout(()=>r(n),1000)})"));z.close()
    e=nova('dark',360,740,0,1);e.wait_for_timeout(3500);rola(e);print('larg',e.evaluate('document.documentElement.scrollWidth'));e.evaluate('scrollTo(0,0)');e.wait_for_timeout(400);e.screenshot(path=O+'escuro.png',full_page=True)
    f=nova('light',390,844,1);f.wait_for_timeout(2500);f.screenshot(path=O+'falha.png')
    q=nova('light',1100,900);q.wait_for_timeout(4000);q.screenshot(path=O+'pc.png')
finally: srv.terminate()
