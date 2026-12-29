# Equipe do Short do BOCEJO, VERSÃO SÓ FASES (só vertical, 50 s): tem de ser o melhor vídeo que este canal já fez
Trabalhar em /home/claude/ahta-videos/estudio/3d. Cada agente escreve SÓ `bocejo_f/partes/X.js` (X = A, B, C, D ou E). Ninguém altera kit3d.js, 0.js, cao.js, bebe.js nem as partes dos outros, nem faz commit.

## Leitura
- `kit3d.js` inteiro; `bocejo_f/partes/0.js`, `cao.js` e `bebe.js` inteiros (herói novo, expressões, cachorro, bebê, mãe, luzes, sopro, raios, tipo, cerebro, relogio, celular). Esse é o nível de acabamento: seus objetos novos têm de parecer do mesmo filme (formas arredondadas, rosto expressivo, cor viva, brilho, sombra).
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

## O que é
O dono viu a versão 1 (projeto bocejo_s) e pediu: SÓ AS FASES DO JOGO, nenhuma explicação. Reaproveite à vontade o código das cenas da versão 1 (`bocejo_s/partes/1.js` a `5.js`; as partes 2 e 3 já têm melhorias), copiando para a sua parte só o que usar, com os tempos novos. Melhore, não só copie.
- Todo começo de fase usa placar() do 0.js (barra de 6 lâmpadas, a última é estrela), caindo com baque: é a identidade do jogo. Uma cor de fundo por fase (FC6).

## Erros da versão 1 que não podem voltar
- Cabeça de ponta-cabeça: `+=` em rotação, posição ou escala que não é regravada no mesmo quadro acumula no vídeo e não aparece em foto solta. q.vive(t) agora zera hd.rotation.z. Teste obrigatório: quadros EM SEQUÊNCIA (t, t+.033, t+.066...) de cada cena na mesma chamada; o fim tem de ser igual ao da foto solta.
- Boca de quem boceja e objeto principal acima de 66% da altura (legenda em 67 a 76%); hud nunca sobre olhos nem na cena seguinte; hud visível por pelo menos 0,6 s.
- Clarão que estoura a tela; rosto vermelho demais; número ou cabeça cortados no topo; vulto que não se lê.

## Conferir
`mkdir -p bf_X; cat bocejo_f/partes/0.js bocejo_f/partes/cao.js bocejo_f/partes/bebe.js bocejo_f/partes/X.js > bf_X/cenas.js; cp bocejo_f/palavras.json bocejo_f/short.json bf_X/; PORTA=83NN timeout 300 python3 confere.py bf_X bf_X/c.jpg -v t1 t2 ...` gera bf_X/c_0.jpg (7 por linha, com legenda e hud). OLHE com Read cada cena em 3 ou mais momentos e as ações importantes em 5 a 6 quadros seguidos. Critique como diretor exigente e refaça até ficar excelente. Máquina de 2 núcleos dividida por todos: até 14 fotos por vez. Apague bf_X no fim.

- placar(): com a câmera a ~3.6 de distância use s ≤ .6 (a barra inteira, com a estrela, tem de caber no quadro com folga dos lados).

## Quadro

### PARTE A
- 0|0.85|igual à cena 1 de 1.js (gancho). Consertar: a boca aberta termina acima de 66% da altura, título não encosta nos olhos (não há legenda aqui). hud 'VOCÊ VAI|BOCEJAR?' desde -0.6 até 1.65
  fala: 
- 0.85|1.65|igual à cena 2 de 1.js (tampa a boca e aponta), rosto acima da legenda
  fala: 
- 1.65|2.9|igual à cena 3 de 1.js, mas com placar() (6 lâmpadas) no lugar de luzes(): cai com baque e a lâmpada 1 acende em 1.85. hud 'FASE 1'
  fala: Fase@1.8 1@2.0 olha@2.3 pra@2.5 mim@2.6
- 2.9|5.9|igual à cena 4 de 1.js: O BOCEJO sem corte (respira 3.0-3.9, auge 3.9-5.3, fecha 5.3-5.8). A mais importante. Boca acima de 66%
  fala: 
- 5.9|6.45|'Passou?': rosto colado, malandro
  fala: Passou?@6.0
- 6.45|7.55|placar gigante enchendo a largura, as 6 lâmpadas pipocam uma a uma apagadas/acesas em onda; herói espia por cima dele, empolgado. hud '6 FASES'
  fala: São@6.5 6@6.8 fases@7.1
- 7.55|9.4|'a última é covardia': mistério (cena 7 de 1.js refeita): cortina, contra luz quente e um VULTO pequeno, inteiro, central, encolhido, se mexendo (bebe com sil(1), nada na frente dele); o herói num canto, menor, com cara de culpado, puxa a corda e fecha em 9.0. hud 'A ÚLTIMA É|COVARDIA'
  fala: E@7.7 a@7.8 última@7.9 é@8.4 covardia@8.6

### PARTE B
- 9.4|11.3|FASE 2: placar cai, lâmpada 2 acende (9.7); atrás, 10 pessoas (cena 6 de 1.js) entram pulando no lugar. hud 'FASE 2'
  fala: Fase@9.6 2@9.8 a@10.3 turma@10.4 toda!@10.8
- 11.3|13.9|a turma inteira boceja: começa com uma pessoa (11.35), vira onda, câmera passeia bem perto dos rostos (cada um ocupa muito da tela), em 13.0 TODOS bocejam juntos olhando para nós. Sem fala, sem hud: é o ataque. Bonito e contagioso
  fala: 
- 13.9|15.1|'Ainda aí?': herói se enfia no meio da turma, rosto gigante, rindo e desconfiado
  fala: Ainda@14.2 aí?@14.7
- 15.1|16.3|FASE 3: placar, lâmpada 3 (15.45); fundo roxo, herói com o dedo na têmpora. hud 'FASE 3'
  fala: Fase@15.4 3@15.7
- 16.3|18.9|'não pensa em bocejo' [silêncio de 17.6 a 18.9]: baseada na cena 5 de 2.js: herói tenta não pensar, olhos para cima, assobia; balão de pensamento estoura (17.7) com BOCEJO em 3D e o último O vira uma boca bocejando enorme que cresce até quase encher a tela. hud 'NÃO PENSA!' só de 16.4 a 17.5
  fala: não@16.4 pensa@16.6 em@17.0 bocejo@17.2
- 18.9|19.75|'Pensou, né?': ele gargalha da nossa cara, aponta para a lente (cena 6 de 2.js sem clarão). hud 'PENSOU!'
  fala: Pensou@18.9 né?@19.3

### PARTE C
- 19.75|21.85|FASE 4: placar em luz vermelha com giroflex, lâmpada 4 (20.05); em segura@21.0 o rosto trava, bochechas infladas. hud 'FASE 4:|SEGURA!' (some antes de 21.85)
  fala: Fase@20.0 4@20.3 segura!@21.0
- 21.85|23.3|rosto inteiro (olhos aparecendo) tremendo com a boca colada, engraçado; câmera chega
  fala: Boca@21.9 fechada@22.4
- 23.3|24.2|número 3 gordo cai na cabeça dele (cena 4 de 3.js), número inteiro no quadro
  fala: 3@23.5
- 24.2|25.05|número 2 em outra pessoa, mais perto
  fala: 2@24.4
- 25.05|25.95|número 1, herói, tudo tremendo, vapor nas orelhas, boca perdendo
  fala: 1@25.2
- 25.95|28.65|EXPLODE em 26.0 (cena 7 de 3.js): bocejo gigante, cabelo voa, confete, 1 cuspido; risada do narrador de 26.2 a 27.3; em escapou@27.5 cara de derrota rindo. hud 'ESCAPOU, NÉ?' ou 'ESCAPOU!' 27.5-28.6
  fala: Escapou@27.5 né?@28.1

### PARTE D
- 28.65|29.85|FASE 5: placar, lâmpada 5 (28.95); as orelhas do cachorro aparecem por baixo e ele sobe devagar com olhos enormes. hud 'FASE 5'
  fala: Fase@28.9 5@29.2
- 29.85|31.4|close do cachorro fazendo a carinha mais irresistível do mundo (cabeça tombando, olho brilhando, orelha mexendo). hud 'RESISTE!'
  fala: resiste@29.9 a@30.4 essa@30.5 carinha!@30.8
- 31.4|33.45|ele boceja enorme (31.55-32.5, com gemidinho), e corta em 32.5 para a arquibancada cheia de cachorros (cena 2 de 4.js, mais perto, sem números) todos bocejando em onda. Sem hud
  fala: 
- 33.45|37.5|FASE FINAL: escuro, só um foco de luz na cortina vermelha, estrela do placar acende (33.8), coração batendo em luz; herói cochicha (34.5) e sai pela lateral antes de 35.9; cortina abre devagar 35.9-36.6; vulto pequeno contra a luz (sil 1), a câmera entra e ele começa a clarear e a abrir a boquinha até 37.5. hud 'FASE FINAL' 33.6-35.7 (reaproveite a cena 1 de 5.js)
  fala: Fase@33.6 final@33.9 alguém@34.5 que@34.8 ainda@35.0 nem@35.3 nasceu@35.5
- 37.5|39.1|O BEBÊ bocejando em close, luz quente, brilhos (cena 2 de 5.js), segurar o auge 37.7-38.7. hud 'O BEBÊ!' sem tapar o cachinho
  fala: O@37.7 bebê@37.8 na@38.4 barriga@38.6 da@39.0
- 39.1|40.0|a mãe grávida emocionada SORRINDO (sem bocejar), barriga brilhando, herói e cachorro encantados (cena 3 de 5.js)
  fala: mãe!@39.2

### PARTE E
- 40.0|41.95|escolha: botões gigantes 1, 2, 3, 4, 5, a estrela FINAL e uma barra ESCAPEI, nas cores FC6, enchendo a largura entre 28% e 78% da altura; o herói cai sentado no 3 e boceja; dedos de várias mãos apertam. Sem legenda aqui. hud 'QUAL FASE?|COMENTA!'
  fala: Caiu@40.2 em@40.4 qual@40.6 fase?@40.8 Comenta@41.2 aí!@41.6
- 41.95|43.95|celular voa para a reunião (cena 5 de 5.js); colega boceja no auge em 43.5. hud 'MANDA PRA QUEM|DORME EM REUNIÃO'
  fala: Agora@42.0 manda@42.3 pra@42.6 quem@42.8 dorme@43.0 em@43.3 reunião@43.5
- 43.95|44.8|dedo nos lábios, malandro (cena 6 de 5.js)
  fala: Sem@44.0 avisar@44.3
- 44.8|48.35|próximo desafio (cena 7 de 5.js melhorada): bola vermelha brilhando acima da legenda, gira, ele aproxima da lente em 45.6; some em sumir@46.95 com impacto e estrelinhas; ele procura dos lados, assustado, olha para nós. hud 'DESAFIO 2:' 45.0-46.3 e 'ISSO VAI SUMIR' 46.3-48.2
  fala: E@44.9 me@45.0 segue@45.1 no@45.6 próximo@45.7 uma@46.4 coisa@46.5 vai@46.8 sumir@47.0 bem@47.3 na@47.5 sua@47.7 frente@47.9
- 48.35|50.35|'Não bocejou? Ah, tá!' (cena 8 de 5.js); último quadro IGUAL ao quadro 0 da parte A. hud 'AH, TÁ!' 49.5-50.25
  fala: Não@48.5 bocejou?@48.8 Ah@49.6 tá!@50.0
