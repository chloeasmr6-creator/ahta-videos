import asyncio
from playwright.async_api import async_playwright
def planeta(i,cx,cy,r,mar,terra,extra='',racha=False):
    t=f'''<g fill="{terra}"><path d="M-62-70C-30-96 6-84 2-58S-30-40-34-18-70 4-86-14-88-52-62-70Z"/><path d="M-22 8C6-4 30 14 22 40S2 84-12 92-30 60-34 40-44 18-22 8Z"/><path d="M40-52C62-66 92-40 98-14S84 34 66 30 52 2 40-8 24-42 40-52Z"/></g>'''
    corpo=lambda: f'<circle r="100" fill="{mar}"/><g clip-path="url(#c{i})">{t}{extra}<path d="M100 0A100 100 0 0 1-60 80 115 115 0 0 0 70-72 100 100 0 0 1 100 0Z" fill="#14123a" opacity=".22"/></g>'
    d=f'<defs><clipPath id="c{i}"><circle r="100"/></clipPath><clipPath id="e{i}"><path d="M-130-130H14L-10-52 18-12-14 34 10 130H-130Z"/></clipPath><clipPath id="d{i}"><path d="M14-130H130V130H10L-14 34 18-12-10-52Z"/></clipPath></defs>'
    if racha:
        b=corpo().replace(mar,'#ffc53d').replace(terra,'#14123a')
        return f'<g transform="translate({cx} {cy}) scale({r/100})">{d}<g clip-path="url(#e{i})" transform="translate(-7 5) rotate(-4)">{corpo()}</g><g clip-path="url(#d{i})" transform="translate(9 -5) rotate(5)">{b}</g></g>'
    return f'<g transform="translate({cx} {cy}) scale({r/100})">{d}{corpo()}</g>'
MAR,TER='#2fc6b4','#fff3dc'
def interroga(cx,top,s): # gancho; ponto = planeta
    return f'<path transform="translate({cx} {top}) scale({s})" d="M-108 92C-108 20-58-14 2-14 66-14 112 28 112 88 112 146 70 168 36 190 10 207 2 222 2 252" fill="none" stroke="#fff3dc" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/>'
avatar=f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#ff5233"/>{interroga(398,112,1.12)}{planeta(1,400,622,128,MAR,TER,racha=True)}</svg>'
gelo='<path d="M-110-110H110V-30Q60-52 20-30T-60-34-110-20Z" fill="#fff"/><path d="M-110 110H110V50Q50 34 0 56T-110 44Z" fill="#fff"/>'
noite=''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#ffc53d"/>' for x,y in[(-60,-50),(-48,-30),(-30,-56),(-10,30),(0,50),(-18,62),(60,-30),(74,-10),(66,10),(-70,-28)])
W,H=2560,1440
import random;random.seed(4)
est=''.join(f'<circle cx="{random.randint(0,W)}" cy="{random.randint(0,H)}" r="{random.choice([2,3,4])}" fill="#fff3dc" opacity="{random.choice([.3,.5,.8])}"/>' for _ in range(170))
banner=f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#14123a"/>{est}
{planeta(2,250,470,170,'#bfe9ff','#7fb6d9',gelo)}{planeta(3,2330,1010,210,'#1d1a55','#3a3590',noite)}{planeta(4,2270,330,120,'#e9a04b','#b9622d')}{planeta(5,330,1130,130,'#2f7de0','#2f7de0')}
{planeta(6,1790,725,160,MAR,TER,racha=True)}
<text x="620" y="730" font-family="F" font-size="128" fill="#fff3dc" textLength="820" lengthAdjust="spacingAndGlyphs">MUNDO <tspan fill="#ff5233">E SE</tspan></text>
<text x="620" y="815" font-family="F" font-size="50" fill="#ffc53d">Uma coisa muda. E o resto?</text></svg>'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for n,s,w,h in(('foto_do_canal',avatar,800,800),('capa_do_canal',banner,W,H)):
            pg=await b.new_page(viewport={'width':w,'height':h})
            open(n+'.html','w').write(f'<style>@font-face{{font-family:F;src:url(fonte.ttf)}}body{{margin:0}}svg{{display:block}}</style>{s}')
            await pg.goto(f'file:///home/claude/ese/{n}.html');await pg.evaluate('document.fonts.load("50px F")');await pg.wait_for_timeout(300);await pg.screenshot(path=n+'.png')
        await b.close()
asyncio.run(main())
