# Equipe do vídeo "Como o GPS sabe onde você está?" (3D)
Trabalhar em /home/claude/ahta-videos/estudio/3d. Cada agente escreve SÓ `gps/partes/N.js` (sua parte). Ninguém altera kit3d.js, 0.js nem as partes dos outros, nem faz commit.

## Leitura
- `kit3d.js` inteiro (peças, personagem, câmera) e `gps/partes/0.js` inteiro (peças deste vídeo: gente, sat, satM, celular, relogio, sinal, pino, ponto, ruasT, rua, terra, estrelas, visto, emis, pop, rosto, sobe, SC).
- Trechos de `semana/partes/4.js`, `microondas/cenas.js`, `energia/cenas.js`: nível de qualidade esperado e jeito de escrever. Pode copiar funções auxiliares deles; as cenas devem ser novas.

## Regras de cena
- `cena(a,b,S=>{semente(N*100+k); ...; return t=>{...}})`. Tempos a e b EXATAMENTE os do quadro abaixo (pode dividir uma cena em duas, sem buraco entre elas). Dentro, `t` é relativo ao começo da cena (tempo do vídeo menos a). hud(a,b,texto,o) usa tempo do vídeo.
- Começar cada cena com `semente(número fixo)`. Nada de Math.random nem de estado que dependa do quadro anterior: cada quadro é calculado só a partir de t.
- Envolver a sua parte inteira em um bloco `{ ... }` para seus nomes não baterem com os dos outros.
- Câmera sempre em movimento (S.cam com 2 ou mais pontos), objetos com vida (piscar, balançar), movimento preso à palavra certa (tempos entre @).
- Cada cena com cor de fundo e composição próprias: alternar espaço azul-escuro, rua de dia e estúdio colorido; não deixar 3 cenas seguidas com o mesmo fundo escuro. Mostrar a ideia em ação, nunca só texto. Encher bem o quadro; nada pequeno no meio do vazio. Cenas de mais de 4 s mudam de quadro ou de ação no meio.
- Protagonista: gente() (camisa verde-água, cachos). Aparece em boa parte das cenas, com expressão mudando.
- Cores dos satélites: SC na ordem 1 vermelho, 2 amarelo, 3 verde, 4 azul, sempre. Satélite sozinho: amarelo (SC[1]).
- Legenda fica em y 890-985 de 1080 (faixa de baixo): nada importante ali. hud fica em y≈140 (não pôr rosto nem letreiro de cena nessa faixa quando houver hud). Letreiros curtos, em português certo, legíveis no celular (placa altura ≥ .42 com a câmera a ~8). Não repetir o mesmo texto em hud e placa.
- O mesmo vídeo vira Short vertical: o assunto principal perto do centro (x entre -2.6 e 2.6 quando a câmera está a ~8); S.cam aceita {vz:.5 a 1} (maior = mais aberto na vertical) e S.kv(k) para câmera própria na vertical (chamar depois do S.cam). Conferir na vertical os trechos do Short: 0-8.85, 13.25-19.7, 28.55-38.3, 46.05-51.2, 55.2-61.1, 64.3-83.05, 142.7-155.7.
- Na vertical o alto do quadro (até 15%) tem o título e o hud cai em y≈520 de 1920; legenda em y≈1430.
- Rosto nunca tampado, letreiro nunca cortado, cena nunca escura demais, nada atravessando nada. Sem piscar a tela.
- Desempenho: máquina sem placa de vídeo. Usar InstancedMesh para muitas cópias; no máximo 2 PointLight e uns 250 objetos por cena.
- Verdade: celular, mapa e satélites genéricos, sem logotipo. O satélite nunca "olha" para a pessoa nem recebe nada do celular. Nada de bandeira ou nome de agência.

## Conferir
`mkdir -p gps_pN; cat gps/partes/0.js gps/partes/N.js > gps_pN/cenas.js && PORTA=833N timeout 300 python3 foto.py gps_pN t1 t2 ...` gera gps_pN/folha.jpg (tempos do vídeo; até 12 por vez). Vertical: `foto.py gps_pN -v t1 ...` (mesmo arquivo de saída). OLHAR com Read cada cena em 2 ou 3 momentos (começo, meio, fim) e corrigir até ficar bonito. No foto.py com só a sua parte, os tempos continuam sendo os do vídeo inteiro. A máquina tem 2 núcleos divididos entre todos: poucas fotos por vez. Aviso de accounts.google.com é normal.
- hud e legenda NÃO aparecem no foto.py; para vê-los: copiar gps/palavras.json e gps/short.json para gps_pN/ e usar `PORTA=833N python3 confere.py gps_pN gps_pN/c.jpg [-v] t1 t2 ...` (gera c_0.jpg). Fazer isso uma vez no fim.

## Quadro (início|fim|ideia; a ideia é ponto de partida, melhore se quiser, sem mudar o sentido)

### PARTE 1 (0 a 28.55)
- 0|2.2|ESPAÇO, já em movimento no 1º quadro. Satélite amarelo de olhos VENDADOS vem grande na direção da câmera, tateando com os bracinhos, Terra atrás. hud desde o quadro 0: 'NÃO SABE ONDE VOCÊ ESTÁ' (a:0,b:3.9,s:92,cor:AM na palavra-chave se quiser). O 1º quadro tem de ser bonito, cheio e legível sem som
  fala: Nenhum@0.7 satélite@1.2 do@1.8 GPS@2.0
- 2.2|3.9|a câmera DESPENCA do céu (nuvens passando) até a rua e para no personagem, que acena para cima com os dois braços; satM bem alto passa reto. Continua o mesmo hud
  fala: sabe@2.3 onde@2.7 você@3.0 está@3.4
- 3.9|5.85|close do satélite distraído lixando a unha/antena ou assobiando; em existe@5.3 dá de ombros. hud 'NEM SABE QUE VOCÊ EXISTE'
  fala: Eles@4.1 nem@4.3 sabem@4.5 que@4.8 você@5.0 existe!@5.3
- 5.85|7.05|personagem na rua, de lado, tira o celular e olha desconfiado (sobrancelha), corte rápido
  fala: E@6.1 mesmo@6.2 assim@6.6
- 7.05|8.85|tela do celular ENORME; o ponto azul/pino despenca, quica e acerta a rua em acerta@7.5; o personagem espia por trás assustado e feliz. hud 'E ACERTA!' a partir de 7.5
  fala: o@7.1 mapa@7.2 acerta@7.5 a@8.0 sua@8.1 rua@8.4
- 8.85|10.9|um relógio dourado misterioso surge de dentro de um satélite que se abre / holofote; personagem curioso
  fala: O@9.1 segredo@9.2 é@9.8 um@9.9 relógio@10.1
- 10.9|13.25|dois relógios: um no chão (rua) e outro no espaço ao lado do satélite; tela dividida por altura; o ponteiro de cima passa na frente visivelmente. hud 'LÁ O TEMPO CORRE MAIS'
  fala: num@11.0 lugar@11.2 onde@11.5 o@11.7 tempo@11.8 corre@12.1 mais@12.3 rápido@12.6
- 13.25|15.1|zoom rápido da rua até o espaço com a Terra inteira, personagem coçando a cabeça sobre a Terra ou faísca do canal. hud 'COMO FUNCIONA ISSO?' (y:150,s:110,cor:AM)
  fala: Como@13.5 funciona@13.8 isso?@14.2
- 15.1|19.7|Terra girando e enxame de 30 satélites surgindo um a um (17.1) e correndo em órbitas inclinadas. hud 'CERCA DE 30' em 17.1
  fala: Lá@15.5 no@15.7 alto@15.9 cerca@16.3 de@16.9 30@17.1 satélites@17.3 do@17.9 GPS@18.1 dão@18.3 voltas@18.6 na@19.0 Terra@19.2
- 19.7|24.55|régua luminosa cresce da Terra até o satélite, hud '20 MIL KM' (20.7-22.3); depois (22.4) o satélite dá 2 voltas completas em volta da Terra, letreiro '2 VOLTAS POR DIA' em 23.1, dia/noite na Terra
  fala: Eles@19.9 ficam@20.2 a@20.5 20@20.7 mil@20.8 quilômetros@21.1 daqui@21.9 e@22.4 cada@22.5 um@22.8 dá@23.0 2@23.1 voltas@23.2 por@23.8 dia@24.0
- 24.55|28.55|personagem no topo de um morro ao entardecer/noite, quatro satélites coloridos no céu (SC em ordem) acendem em sequência (26.9-28.2), feixes descem até ele. hud 'PELO MENOS 4' em 27.5
  fala: De@24.9 quase@25.0 qualquer@25.3 lugar@25.8 do@26.1 planeta@26.2 dá@26.9 para@27.0 captar@27.2 pelo@27.5 menos@27.8 4@28.2

### PARTE 2 (28.55 a 64.3)
- 28.55|34.5|close do satélite falando, anéis de sinal (sinal()) saindo no ritmo; em aqui@31.9 balão com pino de mapa; em horas@33.6 balão com relógio; no fundo os outros 3 satélites repetem igual. letreiros 'ESTOU AQUI' e 'SÃO TANTAS HORAS'. Mude o quadro no meio (31.15)
  fala: E@28.9 todos@29.0 repetem@29.4 a@29.9 mesma@30.0 mensagem@30.4 eu@31.3 estou@31.5 aqui@31.9 e@32.5 agora@32.6 são@33.0 tantas@33.2 horas@33.6
- 34.5|38.3|o celular vira um radinho simpático: antena estica (36.6), orelhas crescem e mexem com cada anel; em radinho@37.7 vira rádio antigo com alto-falante e botão. hud 'SÓ ESCUTA' em 36.4
  fala: O@35.0 GPS@35.2 do@35.5 seu@35.7 celular@35.9 só@36.4 escuta@36.6 como@37.3 um@37.6 radinho@37.7
- 38.3|40.9|coluna de sinal descendo do satélite ao celular (39.0); uma seta tenta subir (39.5) e se apaga/cai com X. letreiro 'SÓ DESCE'
  fala: O@38.5 sinal@38.7 desce@39.0 e@39.4 nada@39.5 sobe@39.8 de@40.1 volta@40.3
- 40.9|43.8|mão/personagem segurando o celular aberto em corte: engrenagens girando e números lá dentro viram um visto verde (43.1). letreiro 'ELE FAZ A CONTA'
  fala: Quem@41.1 faz@41.4 a@41.6 conta@41.7 é@42.0 o@42.1 aparelho@42.2 na@42.7 sua@42.9 mão@43.1
- 43.8|46.05|cronômetro gigante; o personagem pula e aperta o botão em começa@44.9; o ponteiro dispara em 45.6
  fala: E@44.3 a@44.4 conta@44.6 começa@44.9 com@45.3 o@45.5 tempo@45.6
- 46.05|51.2|pulso de luz sai do satélite; a câmera viaja junto com ele (47.2) e as estrelas viram riscos; depois a Terra chegando. hud '300 MIL KM POR SEGUNDO' em 48.5
  fala: O@46.2 sinal@46.3 viaja@46.7 na@47.0 velocidade@47.2 da@47.8 luz@48.0 300@48.5 mil@48.8 quilômetros@49.0 por@50.1 segundo@50.3
- 51.2|55.2|o pulso chega ao celular/personagem; cronômetro ao lado anda só um tracinho (53.5-54.6) e para. letreiro 'MENOS DE 0,1 s'
  fala: Mesmo@51.5 assim@51.8 ele@52.1 demora@52.3 um@52.7 pouquinho@52.8 menos@53.5 de@53.8 um@53.9 décimo@54.1 de@54.4 segundo@54.6
- 55.2|59.1|dois relógios lado a lado com placas 'SAÍDA' (56.9) e 'CHEGADA' (58.4); a diferença entre os ponteiros acende em arco colorido; o celular no meio compara
  fala: O@55.5 celular@55.6 compara@56.0 a@56.4 hora@56.5 da@56.8 saída@56.9 do@57.2 sinal@57.4 com@57.7 a@57.9 hora@58.0 da@58.3 chegada@58.4
- 59.1|61.1|o arco da diferença vira uma trena/fita métrica que estica do celular até o satélite (60.1). letreiro 'ATRASO = DISTÂNCIA'
  fala: Esse@59.4 atraso@59.7 vira@60.1 distância@60.4
- 61.1|64.3|personagem na janela de casa à noite, tempestade ao longe: relâmpago em 62.8 (clarão SUAVE e local, sem piscar a tela), onda do trovão chega em 63.4 e ele se encolhe; conta nos dedos
  fala: É@61.3 como@61.4 contar@61.6 os@61.9 segundos@62.1 entre@62.5 o@62.7 relâmpago@62.8 e@63.3 o@63.4 trovão@63.4

### PARTE 3 (64.3 a 111.2)
- 64.3|69.85|satélite vermelho no centro de uma bola transparente vermelha que infla (68.1) até encostar na Terra; pontinhos 'VOCÊ?' correm pela superfície. letreiro '1 SATÉLITE: UMA BOLA'. A Terra não pode sumir atrás das bolas
  fala: Sabendo@64.8 a@65.2 distância@65.3 de@65.7 um@65.9 satélite@66.0 você@66.7 está@67.0 em@67.2 algum@67.3 ponto@67.6 de@67.9 uma@68.1 bola@68.2 gigante@68.5 em@68.9 volta@69.0 dele@69.3
- 69.85|74.15|entra a bola amarela (70.9), as duas se cruzam (72.5) e o CÍRCULO do encontro acende forte (73.4). letreiro '2: UM CÍRCULO'
  fala: Com@70.2 o@70.4 segundo@70.5 satélite@70.9 as@71.5 duas@71.7 bolas@72.0 se@72.3 cruzam@72.5 e@72.8 sobra@73.0 um@73.3 círculo@73.4
- 74.15|76.8|bola verde entra (74.8) e o círculo vira dois pontos brilhantes (75.9). letreiro '3: DOIS PONTOS'
  fala: Com@74.4 o@74.7 terceiro@74.8 sobram@75.4 só@75.8 dois@75.9 pontos@76.2
- 76.8|79.5|um ponto no espaço apaga (77.6), o outro está na Terra; mergulho da câmera até o personagem na rua, que aponta para si em você@78.7. hud 'É VOCÊ!' em 78.6. Use 2 cenas se ajudar: 76.8-78.4 e 78.4-79.5
  fala: Só@77.0 um@77.1 deles@77.3 fica@77.6 na@77.8 Terra@77.9 é@78.6 você@78.7
- 79.5|83.05|mapa grande deitado com mancha borrada em volta do personagem em miniatura; chega o satélite azul (80.4) e a mancha encolhe até um ponto nítido (81.2-82.2). letreiro '4: CORRIGE'
  fala: O@79.9 quarto@80.0 satélite@80.4 ajuda@80.8 a@81.1 corrigir@81.2 os@81.6 erros@81.8 da@82.1 conta@82.2
- 83.05|85.8|personagem encara um relógio de parede enorme que se inclina para ele, tique a tique; interrogação
  fala: E@83.6 por@83.7 que@83.9 tanto@84.1 cuidado@84.4 com@84.8 a@85.1 hora?@85.2
- 85.8|90.55|relógio pula um tracinho (87.3) e, num mapa em relevo, o pino voa para muito longe (88.4-89.8) deixando rastro com régua. hud '0,001 s = 300 KM' em 88.6. Personagem espantado
  fala: Porque@86.2 um@86.6 erro@86.7 de@87.0 um@87.2 milésimo@87.3 de@87.8 segundo@88.0 vira@88.4 300@88.6 quilômetros@88.9 no@89.8 mapa@89.9
- 90.55|96.5|satélite aberto em corte (91.7), relógios atômicos brilhando dentro (átomo com elétrons girando) (92.6-93.1), pulsando juntos; depois close num deles com muitos zeros '0,000 000 001 s' (94.6). letreiro 'RELÓGIO ATÔMICO'
  fala: Por@90.9 isso@91.2 cada@91.5 satélite@91.7 leva@92.3 relógios@92.6 atômicos@93.1 precisos@93.7 até@94.2 os@94.5 bilionésimos@94.6 de@95.4 segundo@95.5
- 96.5|101.1|surpresa: confete/caixa se abre (97.7); depois dois relógios iguais, um na Terra e outro no espaço, o de cima sai do compasso (100.0). hud 'O TEMPO MUDA!' em 100.0
  fala: Agora@97.0 uma@97.4 surpresa@97.7 lá@98.8 em@99.0 cima@99.2 o@99.5 tempo@99.6 passa@100.0 diferente@100.3
- 101.1|106.15|satélite disparado em alta velocidade com rastro, cabelo ao vento, relógio na frente; o ponteiro fica lento em atrasa@105.0. hud '14 MIL KM/H' (102.5-104.3) e depois letreiro 'ATRASA' 
  fala: Os@101.3 satélites@101.5 correm@102.0 a@102.4 14@102.5 mil@102.7 quilômetros@102.9 por@103.8 hora@104.1 e@104.6 isso@104.7 atrasa@105.0 o@105.3 relógio@105.4
- 106.15|111.2|malha da gravidade afundada pela Terra (grade 3D), relógio perto da borda, longe, na parte plana; ponteiro acelera em adianta@109.5. letreiros 'GRAVIDADE MAIS FRACA' (107.8) e 'ADIANTA MAIS' (109.5)
  fala: Só@106.5 que@106.6 longe@106.9 da@107.2 Terra@107.3 a@107.6 gravidade@107.8 é@108.3 mais@108.4 fraca@108.6 e@109.2 isso@109.3 adianta@109.5 o@109.9 relógio@110.0 ainda@110.4 mais@110.7

### PARTE 4 (111.2 a 155.7)
- 111.2|115.5|dois relógios de volta (Terra e espaço) e um calendário de folha: a folha vira (111.9) e a diferencinha acende (113.0). hud '+38 MILIONÉSIMOS DE SEGUNDO' (s:80)
  fala: Em@111.4 um@111.7 dia@111.9 ele@112.4 adianta@112.6 38@113.0 milionésimos@113.2 de@114.5 segundo@114.7
- 115.5|116.85|personagem com lupa enorme encostada na diferença, olho gigante na lente, dá de ombros
  fala: Parece@115.8 nada@116.2 né?@116.4
- 116.85|121.0|mapa: o pino escorrega para fora da rua, atravessa o rio e cai na água/mata; contador de km sobe até 10 (119.4) com hud {n} (de:0,ate:10,dur:1.2) 'ERRO: {n} KM POR DIA'; personagem corre atrás
  fala: Mas@117.1 sem@117.3 correção@117.5 o@118.3 erro@118.5 cresceria@118.7 uns@119.2 10@119.4 quilômetros@119.6 por@120.3 dia@120.5
- 121.0|126.2|oficina: relógio do satélite na bancada, personagem de avental gira o parafuso com chave (123.5), o tique fica mais lento; pela janela ou depois da troca de quadro (124.5) o foguete parte. letreiro 'AJUSTADO ANTES'
  fala: Por@121.4 isso@121.6 o@122.0 relógio@122.1 já@122.6 sai@122.8 da@123.0 Terra@123.1 ajustado@123.5 para@124.0 bater@124.2 um@124.6 tiquinho@124.7 mais@125.2 devagar@125.5
- 126.2|129.9|bolso da camisa/calça do personagem com o celular dentro; a malha da gravidade e estrelas saem do bolso e ondulam em bolso@129.1; ele orgulhoso. letreiro 'RELATIVIDADE NO BOLSO'
  fala: É@126.5 a@126.6 teoria@126.7 da@127.1 relatividade@127.3 trabalhando@128.1 no@128.7 seu@128.9 bolso@129.1
- 129.9|132.42|o anel de sinal desce até a Terra ficando fino e quase apagado, com carinha cansada; o personagem põe a mão na orelha. letreiro 'FRAQUÍSSIMO' em 131.5
  fala: E@130.4 o@130.6 sinal@130.7 chega@131.1 fraquíssimo@131.5
- 132.42|138.05|satélite transmitindo com medidor '50 W' (134.9); depois (136.2) uma lâmpada antiga de filamento enorme acende ao lado e brilha mais; o satélite olha impressionado. letreiros 'ATÉ 50 WATTS'
  fala: O@132.5 satélite@132.7 transmite@133.3 com@134.0 no@134.2 máximo@134.4 50@134.9 watts@135.2 menos@136.2 que@136.5 muita@136.7 lâmpada@137.1 antiga@137.5
- 138.05|142.7|vista de cima da rua, círculo em volta do personagem fecha (140.1) até uns 5 m, do tamanho de um carro comprido, com régua '5 METROS' (140.9)
  fala: Mesmo@138.2 assim@138.5 o@139.0 GPS@139.2 consegue@139.4 te@139.9 achar@140.1 com@140.5 uns@140.7 5@140.9 metros@141.1 de@141.7 erro@141.9
- 142.7|145.85|satélite distraído no espaço boceja e passa reto; personagem lá embaixo relaxa aliviado. hud 'NINGUÉM TE VENDO' em 145.1
  fala: Então@143.2 ninguém@143.6 lá@144.1 em@144.3 cima@144.5 está@144.8 te@145.1 vendo@145.3
- 145.85|149.5|quatro satélites coloridos em cima, cada um solta um relógio (147.3) que cai na tela do celular grande e vira o ponto azul (149.0). letreiros 'ELES: A HORA' e 'CELULAR: A CONTA'
  fala: Os@146.0 satélites@146.2 dizem@146.8 a@147.2 hora@147.3 e@147.6 o@147.7 seu@147.9 celular@148.1 faz@148.6 a@148.8 conta@149.0
- 149.5|153.6|os satélites viram relógios com asas (relogio com asas:1, rosto:1) voando em volta da Terra (151.4-152.7), alegres; dezenas. letreiro 'RELÓGIOS VOANDO'
  fala: No@149.7 fundo@149.9 o@150.6 GPS@150.8 é@151.1 um@151.2 monte@151.4 de@151.9 relógio@152.1 voando@152.7
- 153.6|155.7|'Ah, tá!' (154.1): personagem chega na porta do destino com o celular na mão, entende, boca aberta sorrindo, perto da câmera, um relógio de asas passa voando
  fala: Ah@154.1 tá!@154.8
- FIM|a última linha do arquivo final (só a parte 4 põe): fim(155.7,162.05,'#1f7f86','Por que a gente|boceja?');
