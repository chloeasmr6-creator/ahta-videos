from kit import *;from cenas import *
s,c=surf(1920,1080);vgrad(c,hexc('#0E6FC2'),hexc('#8FE0FF'),0,1080)
for x,y,z in((250,930,1.5),(1700,190,1.0),(900,1010,1.3),(1500,980,1.1)):nuvem(c,x,y,z)
jato(c,1230,690,1.25,.1,0,VER,0);xis(c,1300,838,112,1,hexc('#FF2A12'),44)
forte(c,'SEM MOTOR',60,240,210,WHITE,46);forte(c,'NÃO CAI!',60,455,210,YEL,44)
s.write_to_png(PROJ+'/thumb.png')
