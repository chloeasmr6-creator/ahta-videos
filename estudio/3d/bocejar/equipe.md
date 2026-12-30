# Equipe do vídeo "Por que a gente boceja?" (3D, longo deitado + Short em pé)
Trabalhar em /home/claude/ahta-videos/estudio/3d. Cada agente escreve SÓ `bocejar/partes/N.js`. Ninguém altera kit3d.js, 0.js nem as partes dos outros, nem faz commit. Se precisar de peça nova, crie na sua parte.

## Leitura
- `kit3d.js` e `bocejar/partes/0.js` inteiros (herói com bocejo de verdade, tipo(), bebe, ventre, mae, cao, caoM, cerebro, sopro, raios, relogio, marcador, letras3D, cerebrim = cérebro personagem...).
- Uso dos atores e alturas de câmera: `bocejo_s/equipe.md`, seção "O herói". Jeito de escrever e nível: `gps/partes/4.js`, `bocejo_f/partes/D.js`. Pode copiar funções auxiliares (mão, superb, cortina); as CENAS têm de ser novas, não repita cenas do Desafio do bocejo.

## Regras de cena
- `cena(a,b,S=>{semente(N*100+k); ...; S.cam(...); return t=>{...}})`. Tempos a e b EXATAMENTE os do quadro (pode dividir em duas, sem buraco). Dentro, `t` = tempo do vídeo menos a. hud(a,b,texto,o) usa tempo do vídeo.
- Nada de Math.random nem estado entre quadros. Sua parte inteira em um bloco `{ ... }`.
- Herói: `const q=bocejador(gente(S.s,{...}))`, camisa verde-água e cachos. A cada quadro: q.vive(t); boca/olha/cenho; segura; malandro; susto; ri; boc(k,t); depois braços e cabeça (+=).
- Câmera sempre em movimento (S.cam com 2+ pontos), objetos vivos, ação presa à palavra (tempos entre @). Cenas de mais de 3,5 s mudam de quadro ou de ação no meio.
- Cada cena com cor e composição próprias; vizinhas com fundos bem diferentes. Mostrar a ideia em ação. Encher o quadro: nada pequeno no meio do vazio.
- Deitado: legenda em y 890-985 de 1080; hud em y≈140: nada importante nessas faixas. Letreiros curtos, português certo com acento, placa altura ≥ .42 a ~8 de distância. Não repetir o mesmo texto em hud e placa ao mesmo tempo.
- Em pé (Short): assunto principal perto do centro; S.cam aceita {vz:.5 a 1} (maior = mais aberto) e S.kv(k) depois do S.cam para câmera própria. Título ocupa até 17% do alto, hud cai em y≈520 de 1920, legenda em y≈1430. Trechos do Short: 0.35-25.5, 30.22-32.55, 33.0-37.8, 43.75-66.0, 131.75-151.9. Conferir esses trechos também em pé.
- Cores que contam a história: laranja = sangue quente; azul = ar fresco; verde-água = bocejo pegando.
- Rosto nunca tampado, letreiro nunca cortado, cena nunca escura demais, nada atravessando nada, sem piscar a tela, nada assustador, sem marcas.
- Desempenho: sem placa de vídeo. Máx. 2 PointLight, uns 250 objetos por cena, no máximo 10 tipo().

## Conferir
`mkdir -p bj_pN; cat bocejar/partes/0.js bocejar/partes/N.js > bj_pN/cenas.js; cp bocejar/palavras.json bocejar/short.json bj_pN/; PORTA=835N timeout 300 python3 confere.py bj_pN bj_pN/c.jpg [-v] t1 t2 ...` gera bj_pN/c_0.jpg com legenda e hud (tempos do vídeo inteiro; até 12 por vez). OLHAR com Read cada cena em 2 ou 3 momentos, corrigir até ficar bonito, e no fim olhar em pé o que vai no Short. A máquina tem 2 núcleos divididos por todos: poucas fotos por vez. Aviso de accounts.google.com é normal. Apagar bj_pN no fim. Alvo: terminar em cerca de 15 minutos.

## Quadro (início|fim|ideia; pode melhorar a ideia sem mudar o sentido)

### PARTE 1 (0 a 33.0): começo e o teste do oxigênio
- 0|1.8|DENTRO DA BARRIGA (ventre+bebe). Quadro 0 = capa do Short: bebê enorme já no meio de um bocejo, bolhinhas, luz quente. Câmera viva desde o quadro 0. hud 'BEBÊ JÁ BOCEJA' (a:-.5,b:3.1,s:110,cor:AM)
  fala: O@0.7 bebê@0.9 já@1.2 boceja@1.4
- 1.8|3.15|troca seca com impacto: a câmera sai para fora, mãe grávida (mae) com a barriga acesa por dentro, ela olha para a barriga surpresa
  fala: dentro@1.8 da@2.3 barriga!@2.5
- 3.15|4.85|de novo dentro, outro ângulo e outra luz: fitas azuis de ar batem na bolha/parede do lado de fora e desviam; o bebê fecha a boca. hud 'E NEM TEM AR' em 3.6
  fala: E@3.3 lá@3.5 dentro@3.6 nem@4.0 tem@4.2 ar@4.5
- 4.85|7.25|o herói (bocejador) de costas para uma boca gigante de desenho, porta de caverna com língua de tapete, que se abre atrás dele; ele se vira e olha para dentro. hud 'PARA QUÊ?' em 6.2
  fala: Então@5.0 para@5.7 que@6.0 serve@6.2 o@6.6 bocejo?@6.7
- 7.25|11.65|CUIDADO: rosto do herói vem até a lente, dedo levantado (7.7); em boceje@9.3 ele segura(v) o bocejo com as bochechas cheias; em 10.2 mostrador de painel giratório BOCEJOS: 0 cai ao lado. Dividir em 2 planos (corte em 9.2). O mostrador volta na Parte 5: função marcador() já em 0.js
  fala: E@7.5 cuidado@7.7 talvez@8.5 você@9.0 boceje@9.3 antes@9.8 deste@10.2 vídeo@10.6 acabar@11.0
- 11.65|13.3|herói e faisca() girando em volta da cabeça dele. hud 'COMO FUNCIONA ISSO?' (y:150,s:110,cor:AM)
  fala: Como@11.9 funciona@12.2 isso?@12.6
- 13.3|17.2|parque de dia: dois amigos (tipo) num banco, balão de pensamento 3D com bolinhas azuis; em puxar@16.2 as bolinhas são sugadas para a boca de um que boceja. hud 'PUXAR OXIGÊNIO?' em 16.0
  fala: Muita@13.9 gente@14.2 aprendeu@14.5 que@15.0 o@15.2 bocejo@15.3 serve@15.7 para@16.0 puxar@16.2 oxigênio@16.6
- 17.2|20.2|laboratório de brinquedo colorido, calendário de parede com folhas que voam para trás, luzes acendem em sequência, cientista (tipo de jaleco branco). hud 'HÁ MAIS DE 30 ANOS' em 18.8
  fala: Cientistas@17.4 testaram@18.0 isso@18.5 há@18.8 mais@18.9 de@19.2 30@19.4 anos@19.6
- 20.2|23.15|três voluntários com máscara transparente ligada a cilindros azuis; bolinhas correm pela mangueira e entram; ponteiro sobe. hud '+ OXIGÊNIO' em 22.0
  fala: Eles@20.4 deram@20.6 para@20.9 as@21.2 pessoas@21.3 um@21.7 ar@21.8 com@22.0 oxigênio@22.1 extra@22.6
- 23.15|25.4|os mesmos três bocejam em onda com a máscara; duas colunas/placares sobem e param na MESMA altura; letreiro 'IGUAL' em 24.5
  fala: E@23.4 elas@23.5 bocejaram@23.8 a@24.4 mesma@24.5 coisa@24.8
- 25.4|30.1|voluntário na bicicleta parada pedalando; em dobrou@28.2 mostrador da respiração dobra (letreiro 'RESPIRAÇÃO 2x'); em mudou@29.6 o mostrador do bocejo fica parado. Dois planos
  fala: Depois@25.6 veio@26.0 o@26.3 exercício@26.4 a@27.4 respiração@27.6 dobrou@28.2 e@28.8 o@28.9 bocejo@29.0 não@29.4 mudou@29.6
- 30.1|33.0|letras 3D OXIGÊNIO em pé, gigantes; herói empurra com um dedo; em caiu@31.8 tombam com poeira e a câmera treme. (as letras caídas voltam na Parte 5; use letras3D() de 0.js)
  fala: Ou@30.3 seja@30.5 essa@30.9 explicação@31.2 caiu@31.8

### PARTE 2 (33.0 a 66.3): o cérebro esquenta e os três passos. É o CORAÇÃO do vídeo e do Short
- 33.0|35.2|palco: cortina ou caixa se abre e aparece o CÉREBRO personagem (cerebro()+rosto(), bracinhos), corado de calor, se abanando
  fala: Hoje@33.2 a@33.4 ideia@33.6 mais@33.9 forte@34.2 é@34.5 outra@34.6
- 35.2|37.75|o cérebro abana com leque, gotas de suor pulam, brisa azul chega e a cor vai de vermelho a rosa. hud 'ESFRIAR O CÉREBRO' em 36.4
  fala: o@35.4 bocejo@35.5 ajuda@35.9 a@36.3 esfriar@36.4 o@36.8 cérebro@37.0
- 37.75|40.9|dentro do cérebro: oficina com engrenagens, luzinhas e esteira, termômetro sobe em calor@40.3
  fala: O@37.9 cérebro@38.0 trabalha@38.4 sem@38.9 parar@39.1 e@39.6 isso@39.7 gera@40.0 calor@40.3
- 40.9|43.75|cérebro com vasos em tubos transparentes; bolinhas vermelhas chegam, ficam laranja e brilhantes, e saem levando calor
  fala: Quem@41.1 leva@41.4 esse@41.6 calor@41.8 embora@42.1 é@42.4 o@42.5 sangue@42.6
- 43.75|46.3|cabeça transparente do herói (vidro) que gira de frente para o perfil, cérebro e vasos dentro; em 3@45.4 três luzes 1,2,3 acendem. hud '3 PASSOS'
  fala: Aí@44.0 vem@44.2 o@44.5 bocejo@44.6 em@45.2 3@45.4 passos@45.5
- 46.3|49.5|mesma cabeça em perfil: boca abre em 47.5 e mandíbula (verde-água) desce em 48.9, bem exagerado. letreiro '1. ABRE'
  fala: Primeiro@46.5 a@47.1 boca@47.2 abre@47.5 bem@47.8 e@48.0 a@48.1 mandíbula@48.3 estica@48.9
- 49.5|52.75|vasos de perto: onda de aperto percorre os tubos e empurra as bolinhas laranja para baixo, pelo pescoço. letreiro 'SANGUE QUENTE SAI'
  fala: Esse@49.7 movimento@50.0 empurra@50.4 o@50.8 sangue@50.9 quente@51.2 para@51.5 fora@51.7 da@52.0 cabeça@52.1
- 52.75|55.6|de frente: herói (bocejador) em bocejo enorme, fitas azuis e floquinhos entram em espiral pela boca, peito infla. letreiro '2. AR FRESCO' em 53.6
  fala: Segundo@53.0 entra@53.6 um@54.0 monte@54.1 de@54.4 ar@54.6 mais@54.7 fresco@55.0
- 55.6|58.2|vaso em corte passando ao lado do túnel de ar azul: bolinhas laranja trocam calor e saem azuladas/avermelhadas frescas, subindo
  fala: Esse@55.8 ar@56.0 esfria@56.1 o@56.4 sangue@56.5 que@56.9 vai@57.0 para@57.2 o@57.4 cérebro@57.5
- 58.2|62.5|perfil inteiro: boca fecha em 59.7, sopro sai; em 60.7 as bolinhas frescas banham o cérebro, que sorri. letreiro '3. FECHA'. Dois planos (corte em 60.3)
  fala: Terceiro@58.4 a@59.1 boca@59.3 fecha@59.7 e@60.3 chega@60.4 sangue@60.7 mais@61.1 fresco@61.3 lá@61.7 em@61.8 cima@62.0
- 62.5|66.3|computador aberto em cima da mesa com o cérebro no lugar do processador; termômetro sobe; em liga@64.6 a ventoinha dispara e o vapor some. letreiro 'VENTOINHA'
  fala: É@62.7 tipo@62.8 a@63.1 ventoinha@63.2 do@63.7 computador@63.8 que@64.5 liga@64.6 quando@64.8 ele@65.1 esquenta@65.2

### PARTE 3 (66.3 a 98.95): as provas e os bichos
- 66.3|68.75|ratinho de desenho fofo numa almofada, óculos de cientista ou plaquinha; SEM fios, agulhas ou aparelhos no animal; cientista (tipo) anota ao lado
  fala: Em@66.6 ratos@66.8 os@67.2 cientistas@67.4 mediram@68.0
- 68.75|72.95|trilho 3D como gráfico: bolinha sobe em subia@70.0, o ratinho boceja no topo em 71.6, a bolinha desce em caía@72.5. hud 'SOBE, BOCEJA, CAI' em 70.0
  fala: a@68.8 temperatura@68.9 do@69.5 cérebro@69.6 subia@70.0 um@70.3 pouquinho@70.4 vinha@71.2 o@71.5 bocejo@71.6 e@72.2 ela@72.3 caía@72.5
- 72.95|74.8|calçada ensolarada com cactos; herói salta com lupa gigante. hud 'UMA PISTA'
  fala: E@73.3 tem@73.4 uma@73.7 pista@73.9 na@74.2 rua@74.4
- 74.8|77.05|cidade quente de deserto vista de cima descendo até a calçada, morros, cactos, prédios baixos, pedestres; nenhum nome de cidade
  fala: Numa@75.0 cidade@75.3 quente@75.6 dos@76.0 Estados@76.2 Unidos@76.6
- 77.05|79.2|a rua no inverno ameno: vários pedestres (tipo) bocejam em onda; termômetro grande '22 °C'
  fala: mais@77.2 gente@77.4 bocejou@77.7 com@78.1 22@78.3 graus@78.6
- 79.2|80.75|a mesma rua no verão, sol enorme, ar tremendo, cor laranja: só UM boceja; termômetro '37 °C'
  fala: do@79.3 que@79.4 com@79.7 37@79.9
- 80.75|84.3|herói diante de um secador de cabelo gigante soprando ar laranja: cabelo e bochechas vão para trás, o sorvete na mão derrete. Mudar de ângulo em 82.7
  fala: Faz@81.0 sentido@81.2 ar@81.9 muito@82.1 quente@82.4 não@82.7 refresca@82.8 ninguém@83.2
- 84.3|88.3|três cérebros personagens, pequeno, médio e grande, surgem em degraus; o maior chega em cérebro@86.9 e faz o chão tremer. hud 'TAMANHO CONTA' em 87.3
  fala: Agora@84.6 uma@85.0 surpresa@85.3 o@86.1 tamanho@86.2 do@86.7 cérebro@86.9 também@87.3 conta@87.7
- 88.3|91.4|leão (ou elefante), girafa e coruja de desenho num cenário de zoológico alegre bocejam um depois do outro, câmera num tripé; contador com hud {n} de 0 a 1200 '+ DE {n} BOCEJOS' em 89.8
  fala: Pesquisadores@88.6 juntaram@89.3 mais@89.8 de@90.1 1.200@90.2 bocejos@91.0
- 91.4|93.95|parede de telinhas de celular/monitor com bichos bocejando (cao, gato, ratinho...), herói assistindo boquiaberto
  fala: de@91.5 bichos@91.6 em@92.1 zoológicos@92.3 e@92.9 na@93.0 internet@93.2
- 93.95|98.95|corrida: rato, cachorro e elefante (ou girafa) bocejam ao mesmo tempo e cada um estica uma faixa colorida para a frente; a do cérebro maior vai mais longe (97.2). hud 'CÉREBRO MAIOR, BOCEJO MAIOR' (s:80) em 96.9. Mudar de quadro em 96.6
  fala: Em@94.2 geral@94.3 quanto@94.8 maior@95.2 o@95.5 cérebro@95.7 da@96.1 espécie@96.3 mais@96.9 comprido@97.2 o@97.7 bocejo@97.8

### PARTE 4 (98.95 a 131.7): sono e contágio
- 98.95|101.25|quarto de noite, herói de pijama na cama, bocejo escapa, lua na janela. hud 'E O SONO?'
  fala: E@99.2 por@99.3 que@99.5 ele@99.7 aparece@99.8 junto@100.2 com@100.5 o@100.7 sono?@100.8
- 101.25|105.0|o quarto gira como disco: metade noite (103.1), metade manhã dourada (104.4); ele boceja nos dois lados. hud 'ANTES E DEPOIS' em 103.6
  fala: A@101.5 gente@101.6 boceja@101.9 mais@102.3 antes@102.6 de@102.9 dormir@103.1 e@103.6 logo@103.7 depois@103.9 de@104.2 acordar@104.4
- 105.0|109.0|cérebro personagem sonolento numa cadeira de comando de nave: cabeceia, boceja (106.3), olhos abrem e o painel acende em alerta@107.8. letreiro 'ALERTA'
  fala: O@105.2 bocejo@105.4 seria@105.7 uma@106.0 tentativa@106.3 de@106.8 manter@106.9 o@107.3 cérebro@107.4 alerta@107.8
- 109.0|112.65|fileira de gente variada (tipo) como dominós vinda do fundo: o bocejo corre a fila e chega na câmera em pega@111.9 (sopro verde-água). hud 'POR QUE ELE PEGA?' em 111.1
  fala: Só@109.3 falta@109.4 o@109.8 mais@109.9 estranho@110.2 por@111.1 que@111.3 ele@111.6 pega?@111.9
- 112.65|117.2|cinema: plateia de dez olhando a tela com um bocejo gigante; metade boceja (114.3 em diante) e fica iluminada de verde-água; os outros olham assustados. hud 'METADE' em 114.3
  fala: Em@112.9 testes@113.1 mais@113.5 ou@113.7 menos@113.9 metade@114.3 das@114.7 pessoas@114.9 bocejou@115.3 ao@115.8 ver@116.0 outra@116.2 bocejar@116.5
- 117.2|120.05|herói apertando a boca com as mãos SEM tampar o rosto todo, bochechas incham, medidor de vontade em pé sobe até tremer; em aumenta@119.3 escapa. letreiro 'VONTADE'
  fala: E@117.5 segurar@117.6 não@118.0 ajuda@118.3 a@118.6 vontade@118.7 até@119.1 aumenta@119.3
- 120.05|122.0|cachorro caramelo (cao) em close, inclina a cabeça e boceja em pega@121.1
  fala: Até@120.3 cachorro@120.5 pega@121.1 num@121.4 estudo@121.6
- 122.0|126.1|arquibancada com 29 cachorros (caoM); 21 bocejam em onda (contar certo!) enquanto a câmera passa; no centro uma pessoa boceja de costas para nós. hud '21 DE 29' em 122.0
  fala: 21@122.0 de@122.6 29@123.1 bocejaram@123.7 depois@124.2 de@124.7 ver@124.8 uma@125.1 pessoa@125.3
- 126.1|128.5|bando de pássaros num fio ao amanhecer: um boceja, os outros também e levantam voo juntos em 127.7. letreiro 'TALVEZ'
  fala: Talvez@126.3 isso@126.7 ajude@126.9 o@127.2 grupo@127.3 a@127.6 agir@127.7 junto@127.9
- 128.5|131.7|dois amigos frente a frente com um fio de luz entre os peitos; os rostos se imitam (um boceja, o outro também). Cor de fundo bem diferente
  fala: Talvez@128.8 tenha@129.1 a@129.3 ver@129.4 com@129.6 sentir@129.8 o@130.1 que@130.1 o@130.3 outro@130.4 sente@130.7

### PARTE 5 (131.7 ao fim): o bebê e a conclusão. Vai no Short
- 131.7|133.75|volta para dentro da barriga em ângulo NOVO (perfil ou de cima), luz mais azulada/rosa que a Parte 1; o bebê acena ou chupa o dedo e boceja. hud 'E O BEBÊ?' em 132.5
  fala: E@132.0 aquele@132.1 bebê@132.5 do@132.9 começo?@133.0
- 133.75|136.95|do lado de fora da bolha, ventoinha com cata-vento sopra fitas azuis que NÃO entram; o cérebro personagem (cerebro+rosto) coça a cabeça sem entender. letreiro 'SEM AR FRESCO'
  fala: Sem@134.0 ar@134.2 fresco@134.3 ele@134.6 não@134.8 teria@135.0 como@135.3 refrescar@135.5 a@136.0 cabeça@136.1 assim@136.4
- 136.95|140.65|cérebro se formando: peças arredondadas e luzinhas (neurônios) se encaixam a cada bocejinho do bebê, que aparece ao fundo ou ao lado. letreiro 'UMA IDEIA' em 137.4
  fala: Uma@137.2 ideia@137.4 é@137.8 que@137.9 o@138.1 bocejo@138.2 faça@138.6 parte@138.9 do@139.2 cérebro@139.4 se@139.8 formando@140.0
- 140.65|143.55|martelo de brinquedo enorme desce e FREIA no ar antes de encostar na mesa (142.0-142.4), ponto de interrogação pula. hud 'AINDA É MISTÉRIO' em 141.6
  fala: Mas@140.9 a@141.1 ciência@141.2 ainda@141.6 não@141.8 bateu@142.0 o@142.3 martelo@142.4
- 143.55|145.5|as letras OXIGÊNIO caídas no chão (letras3D); herói passa andando por cima e uma bexiga azul murcha
  fala: Então@143.8 bocejar@144.1 não@144.5 é@144.7 falta@144.8 de@145.1 ar@145.3
- 145.5|148.3|cabeça do herói abre como tampa com dobradiça (cabelo junto), dentro cérebro com ventoinha; em ligando@147.0 gira, cachos balançam, suspiro de alívio. letreiro 'LIGOU!'. Bonito e fofo, nada assustador
  fala: Pode@145.6 ser@145.9 só@146.1 o@146.3 seu@146.4 cérebro@146.6 ligando@147.0 a@147.4 ventoinha@147.5
- 148.3|150.1|rosto do herói colado na lente; marcador BOCEJOS vira de 0 para 1 em bocejou@149.2 e ele não aguenta e boceja. (o mostrador inteiro no quadro, também na vertical)
  fala: E@148.5 aí@148.7 já@149.0 bocejou?@149.2
- 150.1|151.9|Ah, tá!: herói entende, boca aberta sorrindo, bebê/cachorro ao lado, energia de final
  fala: Ah@150.3 tá!@151.3
- FIM|a última linha da parte 5: fim(151.9,158.4,'#1f7f86','Como funciona o|código de barras?');
