R=[l.split('|') for l in """inicio|Você se perde num bairro novo, abre o mapa, e lá está você, na rua certa.
inicio|Parece que alguém lá em cima está te vendo.
inicio|Só que os satélites do GPS nem sabem que você existe.
inicio|Então, quem descobriu onde você está?
inicio|Como funciona isso?
ceu|Lá no alto, cerca de trinta satélites do GPS dão voltas na Terra.
ceu|Eles ficam a vinte mil quilômetros daqui, e cada um dá duas voltas por dia.
ceu|De quase qualquer lugar do planeta, dá para captar pelo menos quatro.
ceu|E todos repetem a mesma mensagem: eu estou aqui, e agora são tantas horas.
radio|O GPS do seu celular só escuta, como um radinho.
radio|O sinal desce, e nada sobe de volta.
radio|Quem faz a conta é o aparelho na sua mão.
tempo|E a conta começa com o tempo.
tempo|O sinal viaja na velocidade da luz: trezentos mil quilômetros por segundo.
tempo|Mesmo assim, ele demora um pouquinho: menos de um décimo de segundo.
tempo|O celular compara a hora da saída do sinal com a hora da chegada.
tempo|Esse atraso vira distância.
tempo|É como contar os segundos entre o relâmpago e o trovão.
bolas|Sabendo a distância de um satélite, você está em algum ponto de uma bola gigante em volta dele.
bolas|Com o segundo satélite, as duas bolas se cruzam, e sobra um círculo.
bolas|Com o terceiro, sobram só dois pontos.
bolas|Só um deles fica na Terra: é você.
bolas|O quarto satélite ajuda a corrigir os erros da conta.
relogio|E por que tanto cuidado com a hora?
relogio|Porque um erro de um milésimo de segundo vira trezentos quilômetros no mapa.
relogio|Por isso, cada satélite leva relógios atômicos, precisos até os bilionésimos de segundo.
relativo|Agora, uma surpresa: lá em cima, o tempo passa diferente.
relativo|Os satélites correm a catorze mil quilômetros por hora, e isso atrasa o relógio.
relativo|Só que, longe da Terra, a gravidade é mais fraca, e isso adianta o relógio ainda mais.
relativo|Em um dia, ele adianta trinta e oito milionésimos de segundo.
relativo|Parece nada, né?
relativo|Mas, sem correção, o erro cresceria uns dez quilômetros por dia.
relativo|Por isso, o relógio já sai da Terra ajustado para bater um tiquinho mais devagar.
relativo|É a teoria da relatividade, trabalhando no seu bolso.
sinal|E o sinal chega fraquíssimo.
sinal|O satélite transmite com no máximo cinquenta watts, menos que muita lâmpada antiga.
sinal|Mesmo assim, o GPS consegue te achar com uns cinco metros de erro.
fim|Então, ninguém lá em cima está te vendo.
fim|Os satélites dizem a hora, e o seu celular faz a conta.
fim|No fundo, o GPS é um monte de relógio voando.
fim|Ah, tá!""".split('\n')]
SUB=[('cerca de trinta','cerca de 30'),('vinte mil quilômetros','20 mil quilômetros'),('duas voltas','2 voltas'),('pelo menos quatro','pelo menos 4'),('trezentos mil quilômetros','300 mil quilômetros'),('trezentos quilômetros','300 quilômetros'),('catorze mil quilômetros','14 mil quilômetros'),('trinta e oito milionésimos','38 milionésimos'),('dez quilômetros','10 quilômetros'),('cinquenta watts','50 watts'),('cinco metros','5 metros')]
