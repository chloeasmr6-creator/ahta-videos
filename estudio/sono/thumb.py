from kit import *;from cenas import *
s,c=surf(1920,1080);vgrad(c,hexc('#FFC94A'),hexc('#F27A1F'),0,1080);raios(c,1330,560,1800,hexc('#FFB02E'),24,.06);glow(c,1330,520,700,WHITE,.35)
rect(c,1130,840,740,400,TEAL,1,190);cara(c,1500,545,345,.34,2,rot=.09,olheira=.9)
for x,y,z in((1740,190,130),(1840,90,90)):forte(c,'Z',x,y,z,WHITE,30)
c.save();c.translate(1270,985);c.scale(1,.5);prato(c,0,0,1.75,1.1);c.restore()
forte(c,'SONO',60,330,270,WHITE,48);forte(c,'DEPOIS DO',66,500,128,OUT);forte(c,'ALMOÇO?',56,735,190,hexc('#E8321A'),46)
s.write_to_png(PROJ+'/thumb.png')
