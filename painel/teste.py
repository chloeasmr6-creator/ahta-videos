import json,subprocess,time,sys
from playwright.sync_api import sync_playwright
src=open('/home/claude/painel_teste.py').read(); exec(src[:src.index("srv=")]); exec(src[src.index("def init"):src.index("try:")])
srv=subprocess.Popen(['python3','-m','http.server','8793','-d','/home/claude/painel'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
O='/home/claude/w_'
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch()
    def nova(esq,w=390,h=844,fa=0,pr=0,red='no-preference'):
      c=b.new_context(viewport={'width':w,'height':h},color_scheme=esq,device_scale_factor=1.5,timezone_id='America/Sao_Paulo',locale='pt-BR',has_touch=True,reduced_motion=red);g=c.new_page();g.on('pageerror',lambda e:print('ERRO',str(e)[:500]));g.on('console',lambda m:m.type=='error' and print('log',m.text[:200]));g.add_init_script(init(M,fa,pr));g.goto('http://127.0.0.1:8793/');return g
    def longa(g,n):
      H=g.evaluate('document.documentElement.scrollHeight')
      for y in range(0,H,350): g.evaluate(f'scrollTo(0,{y})');g.wait_for_timeout(130)
      g.wait_for_timeout(1300);g.evaluate('scrollTo(0,0)');g.wait_for_timeout(500);g.screenshot(path=O+n+'.png',full_page=True);print(n,g.evaluate('document.documentElement.scrollWidth'))
    g=nova('light');g.wait_for_timeout(900);g.screenshot(path=O+'a.png');g.wait_for_timeout(3600);g.screenshot(path=O+'b.png');g.wait_for_timeout(10000);g.screenshot(path=O+'c.png')
    g.click('#resumo');k=0
    for i in range(6):
      g.wait_for_timeout(1700);g.screenshot(path=O+f's{i}.png');print('hist',g.inner_text('.st .cx').replace('\n',' / ')[:160]);g.locator('.st .lado').nth(1).click()
    g.wait_for_timeout(700);print('aberto',g.locator('.st').count())
    g.click('#s-a');longa(g,'claro')
    g.click('nav a[href="#instagram"]');g.wait_for_timeout(3500);g.screenshot(path=O+'ig.png');g.click('nav a[href="#youtube"]');g.wait_for_timeout(3500);g.screenshot(path=O+'yt.png')
    g.locator('.bola').first.click();g.wait_for_timeout(2300);g.screenshot(path=O+'ficha.png');g.click('.ficha .x')
    z=nova('light');cd=z.context.new_cdp_session(z);cd.send('Emulation.setCPUThrottlingRate',{'rate':6});z.wait_for_timeout(5000)
    print('quadros',z.evaluate("new Promise(r=>{document.getElementById('palco').click();let l=performance.now(),d=[];const f=t=>{d.push(t-l);l=t;d.length<120?requestAnimationFrame(f):r([d.sort((a,b)=>a-b)[60].toFixed(1),d[113].toFixed(1)].join(' / '))};requestAnimationFrame(f)})"));z.close()
    e=nova('dark',360,740,0,1);e.wait_for_timeout(5000);e.screenshot(path=O+'esc1.png');longa(e,'escuro')
    f=nova('light',390,844,1);f.wait_for_timeout(5000);f.screenshot(path=O+'falha.png')
    q=nova('light',1100,900);q.wait_for_timeout(5000);q.screenshot(path=O+'pc.png')
    y=nova('light');y.wait_for_timeout(1500);y.evaluate("localStorage.setItem('conq1',JSON.stringify({trofeu:1,foguete:2,coracao:2,medalha:1,claquete:2,balao:0}))");y.reload();y.wait_for_timeout(3000);y.screenshot(path=O+'festa.png')  # FESTA
    h=nova('light',390,844,0,0,'reduce');h.wait_for_timeout(2500);h.screenshot(path=O+'calmo.png')
finally: srv.terminate()
