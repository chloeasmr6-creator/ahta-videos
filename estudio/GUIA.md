# Canal "Ah, tá!" — guia de produção

Canal de YouTube em português do Brasil, conteúdo geral (tecnologia, corpo humano, dinheiro, história, espaço...). Slogan: "Como funciona isso?". Tom: conversa simples, frases curtas, uma ideia por frase, sem enrolação.

## Passo a passo de um vídeo longo (2min30 a 4min)
1. **Tema**: ver `PAUTAS.md`. Não repetir tema nem assunto da semana anterior.
2. **Pesquisa**: fontes oficiais ou científicas. Todo número e fato do roteiro precisa de fonte conferida. Na dúvida, tirar.
   Sem política, sem religião, sem conselho médico ou financeiro, sem pessoas reais.
3. **Roteiro**: `pix/roteiro.py` é o modelo (`cena|frase`, números por extenso, `SUB` para mostrar algarismos na legenda).
   Abrir com uma situação comum + quebra de expectativa + "Como funciona isso?". Fechar com "Ah, tá!".
4. **Voz**: Zapier, app Google AI Studio (Gemini), ação generate_audio, modelo `gemini-3.8-flash-tts`, voz **Charon**, texto inteiro de uma vez (parágrafo por cena). Baixar com curl para `<projeto>/narracao.wav`.
5. **Sincronizar**: `python3 sinc.py /home/claude/estudio/<projeto>` (gera voz.wav, tempos.json, palavras.json). Conferir a transcrição: se alguma palavra saiu errada, refazer a voz. Conferir também o fim do áudio: às vezes o último "Ah, tá!" vem cortado (dá para emendar o de outra gravação da mesma voz).
6. **Cenas**: criar `<projeto>/cenas.py` com `from kit import *`. Usar `pix/cenas.py` como referência de qualidade: cada cena com cor e composição próprias, objetos desenhados, movimento preso às palavras com `Q(n,'palavra')`, `S[n]`, `E_[n]`. Desenhos NOVOS para cada tema, nunca só trocar textos. Deixar y 890-985 livre para a legenda. Final: marca + "no próximo vídeo". Definir `F`, `extra` (opcional) e `SONS`.
   Para trocar de quadro dentro da mesma cena, usar `troca(c,t,[(inicio,funcao,'iris'),...])` do kit. `sono/cenas.py` e `aviao/cenas.py` também servem de referência.
7. **Amostras**: `python3 folha.py <projeto> a.jpg "S[0]+1" ...` e OLHAR antes de renderizar (texto cortado, sobreposição, legenda ilegível).
8. **Montar**: `bash montar.sh <projeto> <nome>.mp4`. Olhar quadros do resultado.
9. **Thumbnail** 1920x1080 jpg menor que 2 MB: modelo `pix/thumb.py`. No máximo 4 palavras enormes, um objeto central, cor de fundo diferente do vídeo anterior, canto inferior direito livre.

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
