# Canal "Ah, tá!" — guia de produção

Desde 30/12/2026 só se produzem DESAFIOS, sem esperar aprovação: ver o começo do PAUTAS.md. O que está aqui sobre vídeo longo fica guardado.

Canal de YouTube em português do Brasil, conteúdo geral (tecnologia, corpo humano, dinheiro, história, espaço...). Slogan: "Como funciona isso?". Tom: conversa simples, frases curtas, uma ideia por frase, sem enrolação.

## Passo a passo de um vídeo longo (2min30 a 4min)
1. **Tema**: ver `PAUTAS.md`. Não repetir tema nem assunto da semana anterior.
2. **Pesquisa**: fontes oficiais ou científicas. Todo número e fato do roteiro precisa de fonte conferida. Na dúvida, tirar.
   Sem política, sem religião, sem conselho médico ou financeiro, sem pessoas reais.
3. **Roteiro**: `pix/roteiro.py` é o modelo (`cena|frase`, números por extenso, `SUB` para mostrar algarismos na legenda).
   Abrir seguindo "Prender desde o primeiro segundo", abaixo. Fechar com "Ah, tá!".
4. **Voz**: Zapier, app Google AI Studio (Gemini), ação generate_audio, modelo `gemini-3.8-flash-tts`, voz **Charon**, texto inteiro de uma vez (parágrafo por cena). Baixar com curl para `<projeto>/narracao.wav`.
5. **Sincronizar**: `python3 sinc.py /home/claude/estudio/<projeto>` (gera voz.wav, tempos.json, palavras.json). Conferir a transcrição: se alguma palavra saiu errada, refazer a voz. Conferir também o fim do áudio: às vezes o último "Ah, tá!" vem cortado (dá para emendar o de outra gravação da mesma voz).
6. **Cenas**: criar `<projeto>/cenas.py` com `from kit import *`. Usar `pix/cenas.py` como referência de qualidade: cada cena com cor e composição próprias, objetos desenhados, movimento preso às palavras com `Q(n,'palavra')`, `S[n]`, `E_[n]`. Desenhos NOVOS para cada tema, nunca só trocar textos. Deixar y 890-985 livre para a legenda. Final: marca + "no próximo vídeo". Definir `F`, `extra` (opcional) e `SONS`.
   Para trocar de quadro dentro da mesma cena, usar `troca(c,t,[(inicio,funcao,'iris'),...])` do kit. `sono/cenas.py` e `aviao/cenas.py` também servem de referência.
7. **Amostras**: `python3 folha.py <projeto> a.jpg "S[0]+1" ...` e OLHAR antes de renderizar (texto cortado, sobreposição, legenda ilegível).
8. **Montar**: `bash montar.sh <projeto> <nome>.mp4`. Olhar quadros do resultado.
9. **Thumbnail** 1920x1080 jpg menor que 2 MB: modelo `pix/thumb.py`. No máximo 4 palavras enormes, um objeto central, cor de fundo diferente do vídeo anterior, canto inferior direito livre.

## Prender desde o primeiro segundo (foco pedido pelo dono em 28/12/2026)
Vale para o longo e, mais ainda, para o Short e o Reel.
- 1ª frase = a surpresa, em até 9 palavras (uns 3 s). Verdadeira, com fonte e sem contexto antes. Nada de "você faz tal coisa, e então...".
- 2ª e 3ª frases aumentam a contradição. "Como funciona isso?" até os 10 s no longo e até os 8 s no Short.
- No longo, prometer cedo UMA coisa que só aparece depois da metade, e entregar.
- 1º quadro já em movimento e já com o assunto na tela: nada de tela parada, marca, vinheta ou personagem só esperando. Letreiro com a surpresa desde o quadro 1, legível sem som.
- Troca de plano a cada 1 a 2 s nos primeiros 8 s; depois, a cada 2 a 5 s. Som de impacto na 1ª troca.
- A cada 15 a 20 s, uma pergunta, uma virada ou um "só que". Número ou termo difícil sempre com um objeto do dia a dia. No Short, no máximo um número grande por vez.
- Últimas palavras do Short ligam com a primeira frase, para emendar se a pessoa assistir de novo.
- Os roteiros de pautas_prontas foram escritos antes desta regra: reescrever as frases do "inicio" antes de gravar (mesmo número de frases, para não mudar a numeração das cenas). O do GPS já está feito e serve de modelo. Não prometer no Short o que só o longo explica.

## Segundo editor: Gemini (combinado com o dono em 28/12/2026)
Ele critica, nós decidimos. Nunca atrasar a produção por causa disso: no máximo 4 tentativas no total.
1. Antes de gravar a voz: gemini_send_prompt com 3 aberturas diferentes e o pedido de escolher a que mais prende e apontar o ponto fraco. Conferir o fato antes de aceitar qualquer sugestão: ele às vezes distorce.
2. Depois de montar o Short e antes de mostrar ao dono: cópia leve (ffmpeg scale=480:854, crf 28, menos de 20 MB) num ramo órfão "critica", sobrescrito a cada dia, e gemini_understand_video com apiVersion v1beta e fileUrl https://cdn.jsdelivr.net/gh/chloeasmr6-creator/ahta-videos@<commit>/critica.mp4 (raw.githubusercontent não serve: o tipo do arquivo é recusado).
3. Modelos, nesta ordem: gemini-3.8-flash, gemini-3.7-flash, gemini-3.5-flash-lite. Erro 503 é lotação: passar para o próximo.
4. Pedir: o que aparece e é dito em cada segundo de 0 a 5; nota do gancho; os 3 pontos em que mais gente sairia (proibido responder "nenhum"); erros só com minuto:segundo; uma 1ª frase melhor. O modelo leve elogia demais: "está perfeito" não vale como aprovação.
5. Conferir cada apontamento no quadro ou no áudio. Corrigir o que for real e importante, uma rodada só. Contar ao dono em uma frase o que mudou.
6. Só modelos de texto e de voz: gerar imagem ou vídeo no Gemini é pago. Nada de dado pessoal no pedido.
7. A partir de 5/1/2027 cada chamada do Zapier gasta 2 das 100 tarefas grátis do mês, e a voz vem primeiro: fazer só a crítica do passo 2, no máximo 2 vezes por semana, até haver outro caminho grátis.

## Shorts (até 60 s)
`python3 short.py <projeto> <longo.mp4> <frase_ini> <frase_fim> <saida.mp4> "TITULO|LINHA 2" "#cor"`
De um vídeo pronto, sem as cenas em código: `python3 short_video.py <config.json> <saida.mp4>` (modelo em `energia/short.json`).
Escolher trechos que se entendem sozinhos. Títulos diferentes entre si.
O Short de cada dia sai sempre do vídeo longo publicado no mesmo dia, e cada dia tem um tema diferente.

## Publicação
- Vídeos em `videos/`, thumbnails em `thumbs/` deste repositório (público). Link: https://raw.githubusercontent.com/chloeasmr6-creator/ahta-videos/main/...
- Arquivo acima de 95 MB não entra no GitHub: baixar a qualidade.
- Metricool, rede youtube, categoria EDUCATION, madeForKids false, fuso America/Sao_Paulo.
- Descrição sempre com a fonte e a frase "Narração feita com voz de IA." Hashtags: #AhTá #Curiosidades #ComoFunciona
