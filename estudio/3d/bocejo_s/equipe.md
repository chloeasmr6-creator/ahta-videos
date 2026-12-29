# Equipe do Short do BOCEJO (só vertical, 63 s): tem de ser o melhor vídeo que este canal já fez
Trabalhar em /home/claude/ahta-videos/estudio/3d. Cada agente escreve SÓ `bocejo_s/partes/N.js`. Ninguém altera kit3d.js, 0.js, cao.js, bebe.js nem as partes dos outros, nem faz commit.

## Leitura
- `kit3d.js` inteiro; `bocejo_s/partes/0.js`, `cao.js` e `bebe.js` inteiros (herói novo, expressões, cachorro, bebê, mãe, luzes, sopro, raios, tipo, cerebro, relogio, celular). Esse é o nível de acabamento: seus objetos novos têm de parecer do mesmo filme (formas arredondadas, rosto expressivo, cor viva, brilho, sombra).
- `gps/partes/4.js` e `semana/partes/4.js`: jeito de escrever cenas.

## O herói
`const q=bocejador(gente(S.s,{...}))`. Por quadro, nesta ordem: q.vive(t); q.boca/olha/cenho; q.segura(v,t); q.malandro(v); q.susto(v); q.ri(v); q.boc(k,t); depois ajustes de braço e q.hd.rotation (+= no x). Expressão usada numa cena: chamar em TODO quadro, mesmo com 0. Alturas: olhos 2.51, boca 2.19, queixo 1.92. Close: pos [.05,2.42,1.9] alvo [0,2.38,0]; gigante: [.05,2.36,1.55]->[0,2.33,0]; três quartos: [.75,2.25,1.75]->[0,2.33,0]; tudo fov 38, vz .64.
cao: olhos 1.22; close fov 22 [.1,1.25,3.2]->[0,1.2,0]. bebe: vive, boc, sil nesta ordem; close [0,.45,2.3]->[0,.4,0]; ventre() já cria fundo e luz (não chamar est). mae: vive, boc, luz(v,t); [0,1.9,3]->[0,1.85,0].

## Regras de cena
- `cena(a,b,S=>{semente(N*100+k); ...; S.cam(...); return t=>{...}})`. Tempos EXATOS do quadro (pode dividir uma cena em duas, sem buraco). Dentro, `t` conta do começo da cena. Tudo num bloco `{ ... }`.
- Nada de Math.random nem estado entre quadros.
- VÍDEO SÓ EM PÉ (1080x1920). Quem assiste está rolando a tela: cada plano tem UM assunto enorme, entendido em meio segundo e sem som. Rostos ocupam 60 a 90% da largura. Nada pequeno no meio do vazio.
- Movimento de desenho animado de cinema: antecipação, exagero, esticar e achatar, acomodação (mola), olhar que chega antes do corpo. Nada parado nunca, câmera sempre viva; entrada de cada cena já em movimento (sem esperar). Tremida de câmera curta nos impactos (somar seno que decai).
- Cor forte e diferente a cada plano; luz bonita; use raios() com moderação.
- Texto de tela só por hud, no alto: `hud(a,b,'TEXTO',{y:-90,s:190,cor:AM})`; duas linhas = dois hud, y:-90 e y:75 (o tamanho se ajusta à largura; textos de até 11 letras ficam gigantes). A área do hud (até uns 28% da altura) não pode ter rosto. Tempo do hud = tempo do vídeo. Pode usar placa() dentro da cena para rótulos de objetos.
- Legenda da fala entra sozinha em torno de 72% da altura (y 1330 a 1450 de 1920). Nada importante nessa faixa nem abaixo de 80% da altura (botões do aplicativo), nem colado na borda direita entre 45% e 80% da altura.
- Então o rosto/objeto principal fica entre 28% e 70% da altura.
- Nunca: rosto tampado, texto cortado, coisa atravessando coisa, tela piscando, cena escura demais, nada assustador.
- Desempenho: sem placa de vídeo. No máximo 2 PointLight; pessoas em multidão: até 10 tipo(); cachorros caoM até 29.

## Conferir
`mkdir -p bs_pN; cat bocejo_s/partes/0.js bocejo_s/partes/cao.js bocejo_s/partes/bebe.js bocejo_s/partes/N.js > bs_pN/cenas.js; cp bocejo_s/palavras.json bocejo_s/short.json bs_pN/; PORTA=835N timeout 300 python3 confere.py bs_pN bs_pN/c.jpg -v t1 t2 ...` gera bs_pN/c_0.jpg (7 por linha, com legenda e hud como no vídeo final). OLHE com Read cada cena em pelo menos 3 momentos (começo, meio, fim) e o movimento de perto em 5 a 6 quadros seguidos nas ações importantes. Critique como diretor exigente e refaça até ficar excelente. A máquina tem 2 núcleos divididos por todos: até 14 fotos por vez. Aviso de accounts.google.com é normal. Apague bs_pN no fim.

## Quadro

### PARTE 1
- 0|0.85|QUADRO 0 = CAPA: rosto do herói GIGANTE, já em movimento, boca abrindo sozinha (boc .15->.5 tremendo) e ele percebendo com susto; raios girando em laranja forte. hud 'VOCÊ VAI|BOCEJAR?' em duas linhas gigantes desde -0.5 até 1.65
  fala: Aposto@0.0 que@0.3 você@0.5 boceja@0.7
- 0.85|1.65|troca seca de ângulo: ele tampa a boca com a mão e aponta o dedão para a lente (mão enorme em primeiro plano), cara de malandro
  fala: antes@1.0 do@1.2 fim!@1.3
- 1.65|2.9|luzes() de fase caem de cima com baque, a luz 1 acende verde (1.75); rosto se aproxima olho no olho (2.3). hud 'FASE 1: OLHA!' 1.75-2.9
  fala: Fase@1.8 1@2.0 olha@2.3 pra@2.5 mim@2.6
- 2.9|5.95|O BOCEJO, a cena mais importante: close gigante SEM CORTE. 3.0-3.9 puxa o ar (narina, peito sobe, boca começa); 3.9-5.3 bocejo no auge (boc 1), 5.3-5.9 fecha satisfeito, olho lacrimejando. A câmera chega bem devagar quase entrando na boca. Sem hud. Onda verde-água (sopro) sai da boca em direção à lente. Lento, bonito, contagioso
  fala: 
- 5.95|6.65|rosto colado de lado, sobrancelha levantada, malandro: 'Sentiu?'
  fala: Sentiu?@6.0
- 6.65|9.85|parede de 10 pessoas (tipo()) em 2 colunas x 5 ou 3 fileiras, rostos grandes enchendo a tela; a partir de 7.7 cinco bocejam em onda, um depois do outro, as outras olham assustadas para os lados. hud 'CERCA DE|METADE' 7.6-9.85
  fala: Em@6.7 testes@6.9 cerca@7.6 de@7.9 metade@8.0 das@8.4 pessoas@8.6 bocejou@9.0 junto@9.4
- 9.85|13.15|mistério: palco escuro com cortina vermelha de veludo; luz quente por trás e um VULTO (bebe com sil(1), só parte dele, girado, para não dar para reconhecer) se mexendo; o herói na frente, embaixo, faz 'shhh' com o dedo e olha para nós; em nasceu@12.5 ele fecha a cortina rápido. hud 'QUEM É?' 11.0-13.1
  fala: E@10.0 no@10.2 final@10.4 boceja@11.0 alguém@11.4 que@11.8 ainda@12.0 nem@12.4 nasceu!@12.6

### PARTE 2
- 13.15|15.15|'Escapou?': herói esparramado numa poltrona, relaxado, óculos escuros na testa ou refrigerante na mão, fundo de praia ou sala azul-claro; em responde ele se inclina para a lente
  fala: Escapou?@13.4 Então@14.1 responde@14.3 rápido@14.7
- 15.15|16.95|dois botões gigantes de programa de perguntas, SIM (verde) e NÃO (vermelho), a mão enorme do herói balança entre os dois. hud 'FALTA DE|OXIGÊNIO?'
  fala: bocejo@15.3 é@15.7 falta@15.8 de@16.1 oxigênio?@16.2
- 16.95|17.55|a mão esmaga o NÃO (17.1), explosão de confete, câmera treme
  fala: Não!@17.1
- 17.55|20.05|herói em close com máscara de oxigênio transparente e cilindro azul ao lado, bolhas de ar entrando; polegar para cima; em mudou@19.5 boceja DENTRO da máscara e ela embaça. hud '+ OXIGÊNIO' 17.7-19.0 e 'BOCEJOU IGUAL' 19.1-20
  fala: Deram@17.7 oxigênio@18.0 extra@18.4 e@18.7 o@18.8 bocejo@18.9 não@19.3 mudou@19.5
- 20.05|23.1|virada: tudo para, luz abaixa; o herói de costas ou de perfil vira DEVAGAR para a câmera com sorriso malandro; balão de pensamento cresce ao lado com uma boca bocejando dentro; a palavra BOCEJO em placa 3D em que o segundo O abre como boca
  fala: Só@20.2 que@20.4 pensar@20.6 em@21.0 bocejo@21.2 já@21.6 pode@21.8 dar@22.1 vontade@22.3
- 23.1|24.3|luz 2 acende amarela com baque (23.4); close: ele ri da nossa cara (q.ri). hud 'ERA A|FASE 2!'
  fala: Era@23.2 a@23.4 fase@23.5 2!@23.7

### PARTE 3
- 24.3|26.55|tela avermelha, sirene girando, luz 3 acende (24.45); rosto do herói trava: segura(v) crescendo em segura@25.9. hud 'FASE 3:|SEGURA!'
  fala: Fase@24.4 3@24.7 agora@25.3 segura!@25.9
- 26.55|27.7|macro só da boca fechada tremendo, bochechas inflando, enche a tela
  fala: Boca@26.7 fechada@26.9
- 27.7|28.65|número 3 gigante bate atrás; rosto do herói segura(1), suando
  fala: 3@27.8
- 28.65|29.5|2: corta para outra pessoa (tipo) segurando igual, mais perto ainda
  fala: 2@28.8
- 29.5|30.5|1: volta ao herói, mais perto que nunca, tudo tremendo, rosto vermelho; em 30.2 a boca começa a vencer. Os números 3, 2, 1 são objetos 3D ou hud enormes
  fala: 1@29.6
- 30.5|32.0|EXPLODE: bocejo gigante que empurra o cabelo e a câmera para trás (30.6), depois cara de derrota rindo em né@31.4. hud 'PIOROU, NÉ?'
  fala: Piorou@30.6 né?@31.5
- 32.0|34.6|panela de pressão enorme e engraçada, com carinha; o herói sentado na tampa tentando segurar; vapor escapa, mostrador VONTADE sobe do verde ao vermelho (aumentou@33.4), a tampa pula com ele. hud 'SEGURAR DÁ|MAIS VONTADE' 32.8-34.5
  fala: Num@32.1 estudo@32.3 tentar@32.7 segurar@33.0 aumentou@33.4 a@33.9 vontade@34.0

### PARTE 4
- 34.6|36.75|close do cachorro caramelo (cao) sério, encarando a lente; ao fundo o herói boceja desfocado (35.0); o cachorro olha para o lado, resiste, e em 35.95-36.7 boceja enorme
  fala: Até@34.8 cachorro@35.1 cai!@35.6
- 36.75|39.55|29 cachorros (caoM) numa arquibancada enchendo a tela em pé; bocejam em onda até 21; hud contador '{n} DE 29' (de:0, ate:21, dur:1.3, a:36.9) grande
  fala: 21@36.8 de@37.2 29@37.4 bocejaram@37.9 vendo@38.4 gente@38.7 bocejar@38.9
- 39.55|40.95|herói e cachorro lado a lado em close, os dois inclinam a cabeça para o mesmo lado, confusos. hud 'PRA QUÊ?'
  fala: E@39.7 pra@39.8 que@40.0 serve@40.2 bocejar?@40.4
- 40.95|43.95|cérebro personagem (use cerebro() e ponha olhos e boca de qualidade igual à do cachorro) vermelho, suando, se abanando com leque; termômetro; em esfriar@43.0 liga um ventilador e faz cara de alívio. Selo carimbado 'TALVEZ!' na tela a partir de 41.4 e placa pequena 'ainda sem prova'
  fala: A@41.0 ideia@41.1 mais@41.4 forte@41.7 ainda@42.1 sem@42.4 prova@42.5 esfriar@43.0 o@43.4 cérebro@43.5
- 43.95|45.48|cabeça do herói em corte de perfil (metade transparente, cérebro dentro): boca abre (44.2) e fluxo laranja desce saindo da cabeça (44.7). Selo pequeno 'TALVEZ' continua no canto. hud 'SAI QUENTE'
  fala: A@44.1 boca@44.2 abre@44.4 sai@44.6 sangue@44.8 quente@45.2
- 45.48|46.45|mesma cabeça, vento azul com floquinhos entra pela boca, cérebro suspira feliz. hud 'ENTRA FRESCO'
  fala: entra@45.5 ar@45.8 fresco@45.9
- 46.45|48.35|Opa! tudo congela; o herói se inclina para fora da tela, rosto gigante de lado, espiando a boca de quem assiste, com lupa. hud 'A SUA ABRIU?' 47.1
  fala: Opa!@47.1 Sua@47.3 boca@47.5 abriu@47.7 aí?@48.0

### PARTE 5
- 48.35|51.25|volta a cortina do mistério (mesmo palco da parte 1: peça as cores: palco #1a1030, cortina vermelha #a8202c, luz por trás #ffb060); coração batendo na luz; o herói sussurra; em 50.3 a cortina começa a abrir, o vulto abre a boquinha (sil 1->0.3 até 51.2)
  fala: E@48.7 quem@48.8 ainda@49.1 nem@49.5 nasceu?@49.7
- 51.25|52.3|REVELAÇÃO: bebê em close bocejando dentro da barriga (ventre + bebe, sil 0, boc no auge em 51.7), luz quente enche a tela. hud 'O BEBÊ!'
  fala: O@51.4 bebê@51.5 na@51.8 barriga@51.9
- 52.3|53.1|a mãe grávida com a barriga brilhando, o herói e o cachorro ao lado encantados; a mãe começa a bocejar também
  fala: da@52.4 mãe!@52.6
- 53.1|54.85|três botões gigantes 1, 2, 3 (cores FC) e um quarto 'ESCAPEI'; o herói cai sentado no 2 e boceja. hud 'QUAL FASE?|COMENTA!'
  fala: Caiu@53.3 em@53.5 qual@53.6 fase?@53.8 Comenta@54.2 aí@54.5
- 54.85|56.7|celular voa da mão do herói para uma sala de reunião: colega de gravata lutando contra o sono na mesa, olha o celular e a boca abre; o chefe aponta um gráfico chato atrás. hud 'MANDA PRA QUEM|DORME EM REUNIÃO'
  fala: Agora@55.0 manda@55.2 pra@55.5 quem@55.6 dorme@55.8 em@56.1 reunião@56.2
- 56.7|57.5|close: herói com o dedo nos lábios, malandro, escuro em volta
  fala: Sem@56.8 avisar@57.0
- 57.5|61.2|próximo episódio: o herói mostra na palma da mão uma bola vermelha brilhante bem na frente da lente; em sumir@59.9 ela some num puf de estrelinhas e ele se assusta, olha a mão vazia. hud 'DESAFIO 2:' 58.3 e 'ISSO VAI SUMIR' 59.1-61.1
  fala: E@57.7 me@57.8 segue@57.9 no@58.3 próximo@58.5 uma@59.1 coisa@59.3 vai@59.6 sumir@59.8 bem@60.1 na@60.3 sua@60.4 frente@60.6
- 61.2|63.3|rosto gigante, sobrancelha levantada, não acredita (malandro); em tá!@63.0 a boca começa a abrir sozinha: o ÚLTIMO QUADRO tem de ser igual ao QUADRO 0 da parte 1 (mesma câmera [.05,2.42,1.9]->[0,2.38,0] fov 38 vz .64, mesmo fundo est('#ff7a3c') com raios, boc .15) para emendar. hud 'AH, TÁ!' 62.5-63.2
  fala: Não@61.4 bocejou?@61.6 Ah@62.5 tá!@62.9

# RODADA 2 (depois da crítica do vídeo pronto)
- 0.js mudou: q.vive(t) agora zera hd.rotation.z a cada quadro (antes `+=` acumulava e virou cabeça de ponta-cabeça no vídeo) e o rosto fica bem menos vermelho em segura(). NUNCA usar += em algo que não é regravado no mesmo quadro. Teste obrigatório: gerar quadros EM SEQUÊNCIA (30 por segundo) na mesma página, não só fotos soltas: tempos t, t+.033, t+.066... de uma cena inteira na mesma chamada do confere.py e ver que o fim da cena é igual ao da foto solta.
- Saíram do vídeo: 13.95 a 15.15 ("Então responde rápido") e 43.95 a 46.45 (cabeça em corte). Os tempos do quadro continuam os mesmos; só não serão gerados.
- Saíram as legendas de: "Aposto que você boceja antes do fim", "Não!", "Caiu em qual fase?" e "Comenta aí" (o texto grande já diz).
- Faixa da legenda: y 1290 a 1450 de 1920 (67 a 76% da altura). Boca de quem boceja e objeto principal têm de terminar acima de 66%.
- hud de uma fase não pode aparecer na cena seguinte.
