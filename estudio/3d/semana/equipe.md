# Equipe do vídeo "Quem decidiu que a semana tem 7 dias?" (3D)
Trabalhar em /home/claude/ahta-videos/estudio/3d. Cada agente escreve SÓ `semana/partes/N.js` (sua parte). Ninguém altera kit3d.js, 0.js nem as partes dos outros, nem faz commit.

## Leitura
- `kit3d.js` inteiro (peças, personagem, câmera) e `semana/partes/0.js` inteiro (peças deste vídeo: gente, antigo, luaF, astro, terra, bloco, rosto, folhinha, estrelas, emis, pop, DIAS, CD, ASTRO).
- Trechos de `microondas/cenas.js`, `energia/cenas.js`, `aviao/cenas.js`: nível de qualidade esperado e jeito de escrever. Pode copiar funções auxiliares deles; as cenas devem ser novas.

## Regras de cena
- `cena(a,b,S=>{semente(N*100+k); ...; return t=>{...}})`. Tempos a e b EXATAMENTE os do quadro abaixo. Dentro, `t` é relativo ao começo da cena (tempo do vídeo menos a). hud(a,b,texto,o) usa tempo do vídeo.
- Começar cada cena com `semente(número fixo)` (o arranjo não pode depender da ordem das cenas). Nada de Math.random nem de estado que dependa do quadro anterior.
- Envolver a sua parte inteira em um bloco `{ ... }` para seus nomes não baterem com os dos outros.
- Câmera sempre em movimento (S.cam com 2 ou mais pontos), objetos com vida (piscar, balançar, vento), movimento preso à palavra certa (tempos entre @).
- Cada cena com cor de fundo e composição próprias. Misturar cenários (amb dia/manha/tarde/noite) e estúdio (est). Mostrar a ideia em ação, nunca só texto. Encher bem o quadro; nada pequeno no meio do vazio.
- Protagonista: gente() (camisa verde-água, cachos). Aparece em boa parte das cenas, com expressão mudando.
- Legenda fica em y 890-985 de 1080 (faixa de baixo): nada importante ali. hud fica em y≈140. Letreiros curtos, poucos, em português certo, legíveis no celular (placa altura ≥ .42 com a câmera a ~8).
- O mesmo vídeo vira Short vertical: o assunto principal perto do centro (x entre -2.6 e 2.6 quando a câmera está a ~8); S.cam aceita {vz:.5 a 1} (menor = mais aberto na vertical) e S.kv(k) para câmera própria na vertical. Conferir na vertical os trechos do Short: 0-5.5, 10.7-14.85, 18.25-29.1, 45.2-57.9, 77.7-85.1, 88.35-113.05, 146.4-158.2.
- Rosto nunca tampado, letreiro nunca cortado, cena nunca escura demais, nada atravessando nada. Sem piscar a tela.
- Desempenho: máquina sem placa de vídeo. Usar InstancedMesh para muitas cópias; no máximo 2 PointLight e uns 250 objetos por cena.
- Religião e história com respeito e neutralidade. Nenhum símbolo político. Nenhuma pessoa real retratada.

## Conferir
`cat semana/partes/0.js semana/partes/N.js > semana_pN/cenas.js && PORTA=831N timeout 300 python3 foto.py semana_pN t1 t2 ...` gera semana_pN/folha.jpg (tempos do vídeo; até 12 por vez). Vertical: `foto.py semana_pN -v t1 ...` (mesmo arquivo de saída). OLHAR com Read cada cena em 2 ou 3 momentos (começo, meio, fim) e corrigir até ficar bonito. A máquina tem 2 núcleos divididos entre todos: poucas fotos por vez. Aviso de accounts.google.com é normal.

## Quadro (início|fim|ideia; a ideia é ponto de partida, melhore se quiser, sem mudar o sentido)

### PARTE 1
- 0|2.95|sala à noite, janela com Lua, personagem no sofá relaxado; a alegria vai embora
  fala: É@0.7 domingo@0.8 de@1.3 noite@1.5 e@2.0 já@2.2 bate@2.3 aquela@2.6
- 2.95|5.5|"amanhã é segunda" (3.9): folhinha gigante vira de DOM para SEG (vira em 4.3), um bloco SEG enorme cai e o chão treme, ele se assusta/desanima
  fala: tristeza@3.0 amanhã@3.9 é@4.3 segunda@4.4
- 5.5|7.85|espaço: Terra girando, dia de um lado e noite do outro (sombra), letreiro "1 DIA"
  fala: O@5.9 dia@6.0 existe@6.2 porque@6.6 a@6.9 Terra@7.1 gira@7.4
- 7.85|10.7|Terra dando a volta no Sol, com rastro da órbita, letreiro "1 ANO"
  fala: O@8.1 ano@8.2 existe@8.4 porque@8.8 a@9.1 Terra@9.2 dá@9.5 uma@9.6 volta@9.8 no@10.1 Sol@10.2
- 10.7|14.85|personagem procura o 7 no céu: Sol, Lua e Terra com placas "1 dia" "29,5 dias" "365 dias" e nenhuma encaixa numa caixa/molde "7 DIAS" (X vermelho). Fala: nenhum ciclo do céu dura exatamente 7 dias
  fala: Só@10.9 que@11.1 nenhum@11.4 ciclo@11.9 do@12.3 céu@12.5 dura@12.7 exatamente@13.1 7@14.0 dias@14.1
- 14.85|18.25|mundo inteiro obedece à semana: globo com pessoas de vários países em volta, andando no mesmo passo dentro de um anel dos 7 blocos de dias girando
  fala: Mesmo@15.2 assim@15.5 o@15.9 mundo@16.0 inteiro@16.4 obedece@16.9 à@17.4 semana@17.5
- 18.25|20.1|personagem coça a cabeça, interrogações; hud 'COMO FUNCIONA ISSO?' (y:150,s:110,cor:AM)
  fala: Como@18.5 funciona@18.7 isso?@19.1
- 20.1|22.0|primeira pista: ele aponta uma lupa ou lanterna para a Lua; aparece "PISTA 1"
  fala: A@20.4 primeira@20.5 pista@20.9 está@21.2 na@21.4 Lua@21.5
- 22.0|26.6|fase da Lua indo de escura (22.4) até meia Lua (23.9) usando luaF.fase 0 -> .25; 7 bloquinhos/bolinhas de dia se enchem um a um até 25.9; letreiro "1 semana"
  fala: Da@22.2 Lua@22.4 escura@22.7 até@23.2 a@23.4 meia@23.6 Lua@23.9 passa@24.4 mais@24.8 ou@25.1 menos@25.3 uma@25.6 semana@25.9
- 26.6|29.1|outra composição: fase .25 -> .5, Lua cheia iluminando um lugar bonito (mar, morro ou telhados), letreiro "+1 semana"
  fala: Até@26.9 a@27.1 Lua@27.2 cheia@27.4 mais@27.9 uma@28.2
- 29.1|32.35|Babilônia: zigurate de tijolos, palmeiras, rio, gente de túnica (antigo()), noite azul com Lua; letreiro "BABILÔNIA"; "onde hoje é o Iraque" (31.2): mapa/placa discreta "hoje: Iraque"
  fala: Há@29.4 milhares@29.5 de@30.0 anos@30.2 os@30.4 babilônios@30.6 onde@31.2 hoje@31.4 é@31.7 o@31.8 Iraque@31.9
- 32.35|36.3|placa de barro gigante com 28 ou 29 marcas de dias; as marcas 7, 14, 21 e 28 acendem uma a uma (33.1 a 35.3); escriba antigo com estilete
  fala: já@32.5 marcavam@32.7 dias@33.1 especiais@33.4 de@33.9 7@34.2 em@34.4 7@34.7 no@34.8 mês@35.0 da@35.2 Lua@35.3

### PARTE 2
- 36.3|38.1|quatro blocos de 7 tentam cobrir a barra do mês da Lua e não fecham; cara de confusão
  fala: Só@36.7 que@36.8 a@37.0 conta@37.1 não@37.4 fecha@37.5
- 38.1|42.8|barra ou trilha de 29 dias e meio (número "29 DIAS E MEIO" em 39.4): 4 grupos de 7 coloridos encaixam e sobra um pedacinho (41.3-42), que pula com carinha própria
  fala: O@38.3 ciclo@38.4 da@38.7 Lua@38.9 leva@39.1 29@39.4 dias@39.7 e@40.3 meio@40.4 e@40.9 sempre@41.0 sobra@41.3 um@41.6 pedaço@41.8
- 42.8|45.2|segunda pista: ele vira o rosto para o céu estrelado; "PISTA 2"
  fala: A@43.1 segunda@43.2 pista@43.6 também@43.9 está@44.2 no@44.4 céu@44.5
- 45.2|49.7|antigos (antigo()) no alto de um morro à noite, sem telescópio (45.8: um telescópio com X, some), vendo 7 pontos coloridos que se movem entre as estrelas paradas
  fala: Olhando@45.4 sem@45.8 telescópio@46.0 os@46.7 antigos@46.9 viam@47.3 7@47.5 astros@47.6 passeando@48.1 entre@48.6 as@48.9 estrelas@49.1
- 49.7|52.05|Sol (50.0), Lua (50.9), Marte (51.5) surgem no céu, grandes, com rosto e nome, cada um entrando de um jeito
  fala: O@49.9 Sol@50.0 a@50.7 Lua@50.9 Marte@51.5
- 52.05|55.4|Mercúrio (52.2), Júpiter (53.1), Vênus (53.9), Saturno (54.7) passam em carrossel/desfile com os nomes; câmera viaja
  fala: Mercúrio@52.2 Júpiter@53.1 Vênus@53.9 e@54.6 Saturno@54.7
- 55.4|57.9|os sete astros descem e cada um pousa em cima do seu bloco DOM a SÁB (55.8), "7 ASTROS, 7 DIAS"
  fala: 7@55.7 astros@55.8 7@56.6 dias@56.8
- 57.9|62.55|Roma: rua com colunas, barracas de feira/mercado com frutas, gente de túnica; placar romano de 8 plaquinhas (I a VIII) que se acendem de um mercado ao outro; "8 DIAS" em 60
  fala: Em@58.3 Roma@58.5 a@58.8 semana@58.9 antiga@59.3 tinha@59.7 8@60.0 dias@60.1 de@60.7 um@60.8 dia@61.0 de@61.2 mercado@61.3 até@61.7 o@61.9 outro@62.0
- 62.55|65.4|gangorra/balança ou pódio: a semana de 8 encolhe e murcha, a de 7 cresce (64.9)
  fala: Aos@62.8 poucos@63.0 ela@63.4 perdeu@63.6 espaço@63.9 para@64.3 a@64.5 de@64.6 7@64.9
- 65.4|70.25|duas trilhas lado a lado (65.9-66.8 "2 tradições"); depois foco respeitoso na semana dos judeus: mesa em casa com toalha, duas velas acesas e pão trançado, família em paz, bloco SÁB com brilho (69.8)
  fala: Ali@65.7 conviviam@65.9 duas@66.5 tradições@66.8 a@67.7 semana@67.9 dos@68.3 judeus@68.5 com@69.0 descanso@69.2 no@69.6 sábado@69.8
- 70.25|71.95|a outra trilha: sete astros girando num relógio/roda dos astros
  fala: e@70.4 a@70.5 semana@70.6 dos@71.0 astros@71.2
- 71.95|77.7|ano 321 (hud "ANO 321" em 72.5): praça romana com arco, estátua genérica de um imperador com coroa de louros (não retratar pessoa real de perto); arauto com pergaminho; em 75.2 o Sol sobe atrás do bloco DOM e as pessoas largam ferramentas e descansam
  fala: No@72.2 ano@72.3 321@72.5 o@73.6 imperador@73.7 Constantino@74.2 fez@74.8 do@75.0 domingo@75.2 um@75.6 dia@75.7 oficial@75.9 de@76.3 descanso@76.5

### PARTE 3
- 77.7|80.35|o personagem puxa a folha de um calendário grande e astros espiam por trás dos quadradinhos
  fala: E@78.0 os@78.1 astros@78.2 continuam@78.5 escondidos@79.0 no@79.5 calendário@79.6
- 80.35|85.1|"lunes" (81.4): bloco LUNES se abre/vira e mostra a Lua (82.5); a câmera corre para o lado; "martes" (83.3): bloco MARTES e Marte (84.5). Pequena placa "espanhol"
  fala: Em@80.6 espanhol@80.8 lunes@81.4 é@81.8 o@81.9 dia@82.1 da@82.3 Lua@82.5 e@83.1 martes@83.3 é@83.9 o@84.0 dia@84.1 de@84.3 Marte@84.5
- 85.1|88.35|inglês: bloco SATURDAY, Saturno entra rodando e encaixa o anel no bloco (87.3)
  fala: Em@85.4 inglês@85.6 sábado@86.2 é@86.6 o@86.7 dia@86.9 de@87.1 Saturno@87.3
- 88.35|91.45|personagem com um bloco gigante SEGUNDA-FEIRA; cabeça inclinada; barraca de feira aparece como ideia errada? com interrogação
  fala: E@88.7 por@88.8 que@89.1 em@89.3 português@89.5 é@90.1 segunda-feira?@90.3
- 91.45|98.0|Braga, século 6 (hud "SÉCULO 6" em 92.5): igreja/pátio de pedra simples, morros verdes, um bispo genérico de túnica clara e chapéu simples, com pergaminho, tom respeitoso; "criticava" (95.1): ele balança a cabeça para blocos com nomes MARTE, MERCÚRIO, VÊNUS (96.3)
  fala: No@91.8 século@91.9 6@92.5 um@92.7 bispo@92.9 de@93.2 Braga@93.4 onde@93.7 hoje@94.0 é@94.3 Portugal@94.4 criticava@95.1 os@95.6 dias@95.8 com@96.1 nomes@96.3 de@96.6 deuses@96.8 antigos@97.2
- 98.0|101.05|os nomes são trocados por números: blocos viram um a um para 2ª 3ª 4ª 5ª 6ª (99-100.4)
  fala: Ficaram@98.3 os@98.7 nomes@98.8 que@99.1 a@99.2 igreja@99.3 já@99.7 usava@99.8 com@100.1 números@100.4
- 101.05|106.0|palavra FERIA em pedra latina se transforma em FEIRA (101.3-102.8); 104.4 festa: bandeirinhas, música, gente dançando; 105 descanso: rede entre árvores com ele dormindo
  fala: Feira@101.3 vem@102.0 do@102.3 latim@102.4 féria@102.8 que@103.3 quer@103.5 dizer@103.8 dia@104.0 de@104.3 festa@104.4 ou@104.7 de@104.9 descanso@105.0
- 106.0|109.75|a conta começa no domingo: escada ou fila de blocos, DOM recebe o 1 (107.2), SEG recebe o 2; "primeira-feira" (108.8) aparece num bloco que faz puf/ganha X
  fala: E@106.2 a@106.3 conta@106.4 começa@106.7 no@107.0 domingo@107.2 Por@107.9 isso@108.1 não@108.3 existe@108.5 primeira-feira@108.8
- 109.75|113.05|a segunda, coitada: bloco SEG com carinha triste e gente correndo para o trabalho; em 111.5 cai chapéu de festa e confete nele e ele sorri surpreso
  fala: E@110.0 a@110.1 segunda@110.2 coitada@110.7 tem@111.4 festa@111.5 até@111.8 no@112.0 nome@112.1

### PARTE 4
- 113.05|115.5|personagem de capacete tenta girar uma engrenagem enorme com os 7 dias
  fala: E@113.4 já@113.5 tentaram@113.7 mudar@114.3 a@114.6 semana?@114.8
- 115.5|120.15|França 1793 (hud "FRANÇA, 1793" 115.9): praça de Paris de época (prédios claros, sem torre Eiffel, que não existia), bandeirolas azul, branca e vermelha; calendário novo com 10 blocos numerados 1 a 10 aparecendo (118.8-119.6) "10 DIAS"
  fala: Em@115.8 1793@115.9 a@117.7 França@117.8 criou@118.2 uma@118.6 semana@118.8 de@119.2 10@119.4 dias@119.6
- 120.15|124.5|o calendário novo envelhece: folhas dos anos passam 1 a 12 (até 122.3), depois ele fica num canto com teia e poeira (123.4) enquanto as pessoas vão embora
  fala: O@120.4 calendário@120.5 novo@121.2 durou@121.5 uns@121.9 12@122.1 anos@122.3 e@122.9 acabou@123.0 abandonado@123.4
- 124.5|129.4|1929 (hud "UNIÃO SOVIÉTICA, 1929"): fábrica com chaminés e engrenagens, neve leve; painel com 5 dias (128.6) "5 DIAS". Nada de símbolos políticos
  fala: Em@124.9 1929@125.0 a@126.6 União@126.7 Soviética@127.0 testou@127.5 uma@127.9 semana@128.1 de@128.4 5@128.6 dias@128.7
- 129.4|134.4|trabalhadores em fila recebem crachá/camisa de cores diferentes (131.2); depois uma roda de 5 dias: em cada dia só uma cor descansa em cadeira de praia e os outros trabalham (132.1-133.6)
  fala: Cada@129.7 trabalhador@129.9 ganhou@130.6 uma@130.9 cor@131.2 e@131.6 cada@131.7 cor@132.1 folgava@132.7 em@133.0 um@133.2 dia@133.3 diferente@133.5
- 134.4|137.8|marido (vermelho) e mulher (amarelo) em metades separadas da mesma casa: um descansa enquanto o outro sai, trocam, só se cruzam na porta, tchau triste
  fala: Só@134.7 que@134.9 marido@135.1 e@135.5 mulher@135.6 podiam@135.9 folgar@136.3 em@136.6 dias@136.8 separados@137.0
- 137.8|140.1|tentativa com seis blocos "6 DIAS" que balança e fica torta
  fala: Depois@138.0 ainda@138.4 testaram@138.8 6@139.3 dias@139.4
- 140.1|143.8|1940 (hud "1940"): os 7 blocos voltam marchando/caindo no lugar, todos comemoram (142.7)
  fala: E@140.3 em@140.4 1940@140.6 os@141.9 7@142.2 dias@142.3 voltaram@142.7
- 143.8|146.4|"quem decidiu?": personagem com lupa de detetive, holofote numa cadeira de rei
  fala: Então@144.3 quem@145.3 decidiu?@145.5
- 146.4|148.5|a cadeira está vazia / todo mundo aponta para o outro: ninguém sozinho
  fala: Ninguém@146.7 decidiu@147.2 sozinho@147.7
- 148.5|153.75|montagem em 3 partes: a Lua entrega uma peça (149.5), os astros trazem as placas dos nomes (151.3), uma multidão passando pelo mesmo caminho abre a trilha (152.3-153.2) e fecha a roda dos 7 dias
  fala: A@148.7 Lua@148.9 deu@149.1 uma@149.3 pista@149.5 os@150.0 astros@150.2 deram@150.7 os@151.1 nomes@151.3 e@152.1 o@152.2 costume@152.3 fez@153.0 o@153.1 resto@153.2
- 153.75|156.4|pessoas de vários lugares dão as mãos em volta da roda dos 7 blocos, vista de cima; "um combinado"
  fala: A@154.0 semana@154.1 é@154.4 um@154.5 combinado@154.7 entre@155.1 as@155.4 pessoas@155.6
- 156.4|158.2|"Ah, tá!" (156.6): personagem entende, lâmpada ou brilho, perto da câmera, boca aberta sorrindo
  fala: Ah@156.6 tá!@156.9
- FIM|já pronta: a última linha do arquivo deve ser  fim(158.2,163.95,'#1f7f86','Como o micro-ondas esquenta|a comida sem fogo?');
