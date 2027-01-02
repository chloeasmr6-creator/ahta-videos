# Estúdio 3D (estilo aprovado pelo dono em 27/12/2026: todos os vídeos novos são assim)
Rodar tudo de dentro desta pasta (estudio/3d).
- `kit3d.js`: personagem do canal (`pessoa`, sempre camisa verde-água e cabelo cacheado), `faisca`, casas, árvores, prédios, carros, nuvens, sala, luz (`amb`, `est`), câmera (`S.cam`), letreiros (`hud`, `placa`), tela final (`fim`). `mundo.js`: represa, torres, cidade e casa.
- `<projeto>/cenas.js`: `cena(inicio,fim,S=>{...;return t=>{...}})`, uma cena a cada 2 a 6 segundos, tempos iguais aos de palavras.json. Modelos de qualidade: energia, sono, aviao. Desenhos NOVOS para cada tema; reaproveitar as funções dos modelos copiando.
- `<projeto>/palavras.json`: lista [palavra, inicio, fim, pontuação, nº da frase] (sai do estudio/sinc.py). `<projeto>/short.json`: título e trechos do Short.
- `python3 foto.py <projeto> t1 t2 ...` (e `-v` para vertical): folha <projeto>/folha.jpg. OLHAR todas as cenas antes de renderizar: rosto tampado, texto cortado, cena escura.
- `python3 rende.py <projeto> 0` e `... 1` juntos, em segundo plano (`-v` para o Short; `--so 0-11` só algumas cenas): um mp4 por cena em <projeto>/seg ou segv. Cerca de 100 quadros por minuto por máquina: vídeo longo de 25 a 40 minutos.
- `python3 som.py <projeto> <video ou áudio com narração e música>`: acrescenta sons de ambiente (escrever os do tema novo dentro de som.py) e gera mix.wav. `python3 monta.py <projeto> saida.mp4 [-v]`: junta tudo, abaixo de 95 MB.
- `capa.py` e capa/cenas.js: capas em 3D.
- Nada de Math.random nem estado que dependa do quadro anterior: cada cena pode ser gerada por um trabalhador diferente.

# Trabalho em equipe (pedido do dono em 27/12/2026: todos no MESMO vídeo, para sair mais rápido)
- Depois da voz e do palavras.json, dividir as frases em 4 a 6 partes e criar um agente para cada parte. Cada um escreve só `<projeto>/partes/N.js` (as cenas do seu trecho, com as mesmas cores, personagem e tempos) e confere as fotos do seu trecho numa cópia própria do foto.py com outra porta. No fim, juntar as partes em ordem em `cenas.js` e olhar a folha inteira para o vídeo parecer um só.
- Ao mesmo tempo, outro agente faz capa, descrição e textos do Short, e outro faz os sons (som.py).
- Render: dois trabalhadores por máquina de 2 núcleos (`nproc`). Mais que isso não acelera. Enquanto a máquina renderiza, não rodar fotos.
- Letreiros na vertical já são puxados para dentro do quadro pelo kit3d.js. Conferir mesmo assim com `fotov.py <projeto> -v t1 t2 ...`.

# Gerar em 16 partes, em várias máquinas do GitHub (autorizado pelo dono em 27/12/2026; PREFERIR este caminho)
1. Conferir as fotos e o short.json; enviar cenas.js, palavras.json e short.json para a main.
2. Escrever o nome da pasta em `render/pedido.txt` e enviar para a main (commit novo). Se o conteúdo já for igual, acrescentar uma segunda linha com a data. Isso liga `.github/workflows/render.yml`: gera o vídeo longo E o Short.
3. Fazer `git ls-remote origin prontos` a cada 15 s até o commit do branch mudar (guardar o de antes). O primeiro teste levou 25 minutos para longo + Short, porque o GitHub liberou poucas máquinas por vez. Enquanto isso: som.py, capa1.py, textos.
4. `git fetch --depth 1 origin prontos` e `git archive FETCH_HEAD | tar x -C <pasta>`: trocar `<projeto>/seg` e `<projeto>/segv` pelos de lá. Conferir o número de cenas e rodar monta.py (longo e `-v`).
- Se passar de 45 minutos ou falhar, gerar aqui com rende.py. Se só o último passo falhar, escrever o número da geração em `render/juntar.txt` e enviar.
- `rende.py <projeto> <k> --fatia 3/16` gera só as cenas daquela parte.
- `capa1.py <projeto de 1 cena> saida.jpg "TEXTO;tamanho;cor;x;y"`: capa de um vídeo (modelo: capam/cenas.js).

# O que ajudou no vídeo da semana (28/12/2026)
- `confere.py <projeto> saida.jpg [-v] t1 t2 ...`: folha COM legenda, letreiros e título, como no vídeo pronto (o foto.py não mostra isso). Sem tempos, fotografa todas as cenas em dois momentos. Usar sempre antes de gerar.
- `sobe(S,h,v)` (em semana/partes/0.js): sobe a imagem quando algo fica atrás da legenda.
- Modelo de divisão da equipe: semana/equipe.md (regras + quadro de tempos + fala com o segundo de cada palavra) e semana/partes/0.js (peças comuns feitas antes de dividir). Quatro agentes fizeram 46 cenas em uns 13 minutos.
- `vz` MAIOR deixa a câmera mais aberta na vertical. Cada agente usa sua própria pasta temporária.

# O que ajudou no vídeo do GPS (29/12/2026)
- Peças comuns novas em gps/partes/0.js: satélite com rosto, celular, relógio (com asas), sinal, rua, mapa, alfinete. Divisão da equipe em gps/equipe.md: quatro agentes, uns 9 minutos.
- short.json: a legenda da frase anterior fica até 0,35 s depois da fala. Começar cada trecho depois disso, senão ela pisca na emenda. Depois de mudar um trecho, apagar só o segv/NN.mp4 dele e rodar rende.py -v --so NN-NN.
- Geração no GitHub: 30 minutos. Uma máquina ficou 25 minutos parada no "Preparar"; enquanto isso dá para gerar aqui a parte dela (--fatia N/16).
- O leitor de páginas só abre endereço que veio de uma busca: pesquisar antes de conferir as fontes.

# O que ajudou no vídeo do bocejo (30/12/2026)
- Peças novas em bocejar/partes/0.js: `cerebrim` (cérebro personagem com braços, boca que boceja e cor de calor), `marcador` (placa giratória BOCEJOS: n) e `letras3D`. Em 2.js: cabeça de vidro com vasos. Em 3.js: rato, leão, girafa, coruja, elefante e gato.
- Cinco agentes fizeram 60 cenas em uns 11 minutos. Cada agente deve usar a sua própria pasta temporária, com nome diferente: uma vez um rodou o arquivo do outro.
- Conferir se a cena não exagera o número do estudo (na rua eram 6 contra 1; o certo é cerca do dobro).
- Short: o fim de cada trecho tem de cair no corte da cena ou antes. Se passar 0,1 s, a cena seguinte "pisca" na emenda. Conferir quadro a quadro as emendas do vídeo pronto.
- O Gemini crítico ficou lotado nas duas tentativas de 30/12 (erro 503) e uma ficou sem resposta: seguimos sem ele.

# O que ajudou nos Desafios 4 e 5 (31/12/2026)
- Uma lista única (partes/ev.js) manda na animação, no som e no conferidor (`node <projeto>/partes/confere_gabarito.js`): o gabarito não tem como discordar do vídeo. Conferir também contando nos quadros do vídeo pronto.
- Jogo de seguir objeto: nunca cortar a cena entre esconder e perguntar. A câmera abre sem corte.
- `partes_voz.py <gravação>` mostra onde começa e acaba cada frase; `partes/corta.py` põe cada uma no tempo. Voz mais calma: atempo 0.88.
- Short com "nativo" no short.json não gera mais a versão deitada. Fotos de dois projetos ao mesmo tempo: usar PORTA=8340 e PORTA=8350.
- Geração: 8 minutos no 1º pedido. No 2º uma máquina demorou 25 minutos; as peças soltas não podem ser baixadas daqui. Se passar de 15 minutos, começar a gerar aqui também (0,8 s por quadro).
- `cartao` (cartão de fase) não é mais usado. Peças novas: copo, bolaJ, parque, magico (3d/copos); pinguim, iglu, aurora, flocos (3d/pinguins).

# O que ajudou no Desafio 6 (31/12/2026)
- Um Short "nativo" de 42 s dá para gerar aqui mesmo: cenas de saguão levam uns 1 s por quadro com 2 trabalhadores, uns 11 minutos no total. Bom quando as máquinas do GitHub estão ocupadas com outro canal.
- Peças novas em mala/partes/1.js: OBJ (16 objetos: pato, bola, câmera, cacto, urso, foguete, banana, telefone, relógio, bota, xícara, chapéu, balde, peixe, sorvete, coroa), mala que abre, papagaio, gato, macaco, avião, saguão com 5 horas do dia, esteira. `pinta(g, material)` deixa qualquer objeto branco, em silhueta ou em raio X. `zo(câmera, k)` aproxima a câmera inteira.
- Não rodar fotos nem comando longo com sleep junto com a geração.

# O que ajudou no Desafio 7 (1/1/2027)
- Peças novas em neon/partes/1.js: `luminoso` (placa de neon que gira e troca a palavra; só usa a tabela TOM de ev.js), `rua` (fachada, vitrine, toldo, chão molhado), `chuva`, `sombrinha`, `capa`, `contaB` (contagem branca), `barra` (barra de tempo), `camera7` (câmera por função). Em 2.js: `mega` (megafone).
- O reflexo no chão é uma cópia das placas num grupo com altura -0,42: o espelho de verdade ficaria fora do quadro.
- Legenda colorida: 6º item da palavra em palavras.json (a cor). Em jogo de cor, contagem, letreiro e frases que não são resposta ficam brancos.
- Na gravação da voz, NÃO escrever instrução de estilo no pedido: a voz leu a instrução em voz alta. Mandar só as frases, uma por linha.
- confere.py com 21 fotos leva poucos segundos: dá para acertar tudo antes de gerar.

# O que ajudou no Desafio 8 (1/1/2027)
- Peças novas em sombra/partes/1.js: `cactoG`, `violaoG`, `buleG` (bico, alça e tampa mudam), `dinoG`, `fogo` (fogueira), `mato` (5 cores de noite), `lencol` (ondula e cai: f(cai, t, força)), `sombraDe` (qualquer objeto vira sombra no lençol), `toco`, `campista` (ele de gorro), `monstro`. Em som.py: `corda` (violão), `ronco`, `lencolcai`.
- A sombra fica 0,2 na frente do lençol: mais perto que isso ela some em alguns pontos. O objeto de verdade fica escondido (visible) até o lençol cair, senão atravessa o pano.
- Quem usa worldToLocal para prender uma coisa na mão dele precisa de updateWorldMatrix(true,true) antes, senão o 1º quadro da cena sai errado. Conferir sempre o 1º quadro de cada cena.
- Comando com sleep acima de 2 minutos é cortado: esperar em pedaços curtos.

# O que ajudou no Desafio 9 (2/1/2027)
- Peças novas em tobogas/partes/1.js: `traj` (caminho tirado da lista `rows` de ev.js), `cano` (tubo com contorno escuro e anéis: dá para ver quem passa na frente), `aceso` (caminho que acende aos poucos), `perto` (põe uma peça na frente de tudo sem mudar o lugar dela na tela), `parque`, `palmeira`, `guardaSol`, `piscina`, `respingo`, `patoG`, `boiaG`, `banhista` (óculos e boia), `baldeG` (enche; pode ter furo), `pipaG`. Em som.py: `splash`, `desliza`, `quac`, `borbulha`, `marimba`.
- `node tobogas/partes/busca.js N andares entrada saída` acha um emaranhado sem três canos no mesmo ponto; o conferidor segue cada caminho.
- Caminho justo: o cano sai e chega reto, e nada (pato, cabeça, legenda) tapa o começo nem o fim dele.
- Folha grande (quatro quadros de 486 de largura) mostra o que a folha pequena esconde.
