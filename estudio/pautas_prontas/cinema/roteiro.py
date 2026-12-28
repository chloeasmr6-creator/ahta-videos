R=[l.split('|') for l in """inicio|Duas horas de filme, pipoca na mão, e nada naquela tela se mexeu.
inicio|Nem o carro, nem o beijo, nem a explosão.
inicio|Era só uma foto parada, depois outra, depois outra.
inicio|Como funciona isso?
fotos|O cinema mostra vinte e quatro fotos por segundo.
fotos|Cada uma é quase igual à anterior, com uma mudança pequenininha.
fotos|Em duas horas, passam mais de cento e setenta mil fotos.
fotos|No filme de rolo, isso dá mais de três quilômetros de fita.
escuro|Agora, olhe dentro de um projetor de rolo.
escuro|A fita não corre direto: ela anda, para, anda, para.
escuro|Com a foto parada, a luz passa, e a imagem aparece na tela.
escuro|Na hora da troca, uma pá giratória tampa a luz.
escuro|A tela fica preta, a próxima foto entra, e a luz volta.
escuro|E aqui vem o susto: no projetor clássico, a tela fica apagada metade do tempo.
escuro|Num filme de duas horas, é cerca de uma hora no escuro.
pisca|Mas por que a gente não vê piscar?
pisca|Porque o olho segura a luz por um instante, depois que ela apaga.
pisca|Só que vinte e quatro piscadas por segundo ainda dá para notar.
pisca|Os filmes antigos piscavam tanto que, em inglês, o cinema ganhou apelido de pisca-pisca.
pisca|O truque foi piscar mais de uma vez em cada foto.
pisca|Com três piscadas por foto, são setenta e duas por segundo.
pisca|Aí, parece que a luz nunca apaga.
cerebro|Só que luz sem piscar ainda não é movimento.
cerebro|Muita gente acha que uma foto gruda na outra dentro do olho.
cerebro|Mas isso, sozinho, não explica o movimento.
cerebro|Quem cria o movimento é o cérebro.
cerebro|Ele tem detectores, que avisam quando algo muda de lugar.
cerebro|Se as fotos são parecidas e passam bem rápido, eles reagem quase como se fosse de verdade.
cerebro|Os detalhes, a ciência ainda estuda.
roda|E dá para pegar o truque no flagra.
roda|No filme, a roda do carro às vezes parece girar para trás.
roda|Entre uma foto e outra, ela deu quase uma volta inteira.
roda|Só que a volta ninguém viu.
roda|Na foto seguinte, a roda está um pouquinho antes, e parece que voltou.
historia|E por que vinte e quatro?
historia|No cinema mudo, muita câmera era tocada na manivela, e a velocidade variava.
historia|Várias cenas eram filmadas devagar e exibidas depressa: por isso aquela gente correndo.
historia|Com o som, não dava mais: fala apressada todo mundo percebe.
historia|E o número? Segundo um engenheiro da época, era só a média dos cinemas.
fim|Então, quem faz o filme se mexer?
fim|O projetor entrega fotos e escuridão.
fim|O movimento, quem coloca é você.
fim|Ah, tá!""".split('\n')]
SUB=[('Duas horas','2 horas'),('duas horas','2 horas'),('vinte e quatro','24'),('cento e setenta mil','170 mil'),('três quilômetros','3 quilômetros'),('três piscadas','3 piscadas'),('setenta e duas','72'),('uma hora no escuro','1 hora no escuro')]
