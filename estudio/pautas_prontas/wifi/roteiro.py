R=[l.split('|') for l in """inicio|O roteador está na sala, e você está no quarto, com a porta fechada.
inicio|A luz da sala não chega até aí, mas o vídeo no celular continua rodando.
inicio|A mesma parede que segura a luz deixa passar o Wi-Fi.
inicio|Como funciona isso?
onda|Primeira surpresa: o Wi-Fi e a luz são parentes.
onda|Os dois são ondas do mesmo tipo, só que de tamanhos diferentes.
onda|Uma onda de Wi-Fi pode ter uns doze centímetros, quase uma caneta.
onda|A da luz não chega a um milésimo de milímetro.
parede|Só que o tamanho não explica tudo.
parede|O que manda é o encontro da onda com o material.
parede|A parede é feita de átomos, e neles existem elétrons.
parede|A luz chega em pacotinhos de energia.
parede|E eles têm força para fazer os elétrons da parede pularem de nível.
parede|Nesse pulo, a luz é engolida, e não chega do outro lado.
passa|Já o pacotinho do Wi-Fi é mais de cinquenta mil vezes mais fraco.
passa|Ele não consegue fazer esses elétrons pularem.
passa|Então, boa parte da onda segue viagem.
preco|Mas atravessar tem um preço.
preco|A cada parede, o sinal sai mais fraco.
preco|Num teste com ondas parecidas, uma tábua de um centímetro deixou passar cerca de metade.
preco|Já uma placa de concreto de quatro centímetros deixou passar menos de cinco por cento.
preco|Por isso o vídeo trava lá no quarto do fundo.
vilao|E tem coisa pior que concreto.
vilao|No metal, a onda empurra os elétrons soltos, e quase nada passa.
vilao|A água também atrapalha.
vilao|Sim, até o aquário pode roubar o seu sinal.
eco|Agora, outra surpresa: a onda também bate nas coisas e volta, como um eco.
eco|Esse eco era um problemão para criar redes rápidas sem fio.
eco|Na Austrália, cientistas usaram o que sabiam de ondas de rádio do espaço, e muita matemática, para limpar o sinal.
eco|E tem quem use o eco a favor.
eco|Nos Estados Unidos, pesquisadores usaram ondas de Wi-Fi para perceber pessoas andando atrás de uma parede.
eco|Não sai uma foto, só o movimento.
redes|E por que o roteador pode ter duas redes?
redes|A de dois ponto quatro costuma chegar mais longe.
redes|A de cinco costuma ser mais rápida, só que cobre menos.
dica|Quer dar uma força para o sinal?
dica|Deixe o roteador no meio da casa, fora do chão, longe de metal e de aquário.
fim|Então, o Wi-Fi não fura a parede.
fim|Para a luz, a parede é um muro.
fim|Para o Wi-Fi, é uma janela meio embaçada.
fim|Ah, tá!""".split('\n')]
SUB=[('doze centímetros','12 centímetros'),('cinquenta mil','50 mil'),('um centímetro','1 centímetro'),('quatro centímetros','4 centímetros'),('cinco por cento','5%'),('dois ponto quatro','2,4'),('A de cinco','A de 5')]
