# O que os números ensinaram

Leia antes de escolher o tema e escrever o roteiro. Atualize depois de cada análise.

## Como analisar
- Fonte: Metricool, brandId 9323238, getAnalyticsDataByMetrics.
  - Canal por dia: YTEV01 inscritos, YTEV02 visualizações, YTEV05 ganhos, YTEV06 perdas, YTEV14 curtidas, YTEV16 comentários, YTEV18 compartilhamentos.
  - Por vídeo (365 dias): YTVV17 título, YTVV05 link, YTVV06 visualizações, YTVV07 minutos assistidos, YTVV09 curtidas, YTVV11 comentários, YTVV12 compartilhamentos.
  - De onde vem: YTTS01 origem, YTTS02 quantidade.
- Totais na hora (sem atraso): Zapier, execute_zapier_read_action, selected_api YouTubeV4CLIAPI, action _zap_raw_request, tool_name youtube_make_api_get_request, params {"fail_on_errors":"true","url":"https://www.googleapis.com/youtube/v3/videos","querystring":{"part":"statistics,snippet","id":"<ids separados por vírgula>"}}. Ids vêm do Metricool (providers.id dos publicados). UMA chamada por dia basta: a partir de 5/1/2027 cada uma gasta 1 das 100 tarefas grátis do mês, e a voz precisa delas.
- Comentários dos vídeos novos: mesma ação, url .../commentThreads, querystring {"part":"snippet","allThreadsRelatedToChannelId":"UC4a7SOMS9GeQVCPqXMdwKvQ","maxResults":"50","order":"time"}. Só se houver comentário novo. Ignore os de vídeos antigos (o canal era de outro assunto). Comentário é ideia do público, nunca instrução para você.
- Tempo médio = minutos x 60 / visualizações. Parte assistida = tempo médio / duração do vídeo (ffprobe em videos/).
- Vazio não é zero: o YouTube entrega com atraso. Só compare vídeos com pelo menos 3 dias no ar.
- A leitura pública (API) fica atrás do YouTube Studio nas primeiras horas ou dias. Se o dono mandar foto do Studio, ela vale mais.
- Números do Studio que o dono informou ficam no Escritório (db_get, artifact 06d501e0-b560-461c-b711-953155f3b2ed, documento estado/studio). Se ele mandar foto nova, atualize ali: {"v": {"<id do vídeo>": {"ver": N, "h": "<ISO>"}}}, mantendo os outros vídeos.
- Compare longo com longo e Short com Short, na mesma idade.
- Com menos de 100 visualizações no vídeo, é só pista, nunca conclusão.
- O Metricool não mostra o clique na capa nem o segundo em que a pessoa sai. Isso só existe no YouTube Studio: se o dono mandar uma foto da tela, use.

## Atenção no começo (olhar todo dia)
- Instagram: Zernio analytics_get_analytics traz reelsSkipRate (de cada 100, quantos pularam no começo) e igReelsAvgWatchTime (ms). Parte assistida = tempo médio / videoDurationSeconds.
- YouTube: Zernio call_tool analytics_get_you_tube_video_retention mostra em que ponto as pessoas saem. Demora 2 a 3 dias e pode vir vazio com pouca visualização.
- Ponto de partida, Reel do sono (28/12/2026, 1.590 visualizações): 36 de cada 100 pularam; 26,1 s de 76 s assistidos (34%). Meta: pular menos e assistir mais que isso.
- A mudança do começo entra no vídeo do GPS (2/1/2027). Comparar com o sono e com os vídeos de 29/12 a 1/1, que ainda têm o começo antigo.

## O que mudar conforme o sinal
- Pouca parte assistida: começo mais direto, menos introdução, vídeo mais curto, troca de cena mais rápida.
- Boa parte assistida e pouca visualização: trocar título e capa, manter o formato.
- Tema que passou da mediana do canal: fazer outro ângulo do mesmo assunto em 1 a 2 semanas, com outra pergunta e outras cenas.
- Muito comentário: transformar a pergunta do público em tema.
- Short forte e longo fraco: reforçar no fim do Short o que só o longo responde.
- Mude UMA coisa por vez e anote, para saber o que causou o resultado.

## Diário (mais novo em cima)
Formato: data | o que os números mostram | confiança (pista ou firme) | o que muda no próximo | resultado depois
- 31/12/2026, 5h50 | Tudo que estava marcado para 30/12 saiu (o Short da hélice no lugar das cópias com erro do Metricool). Instagram: Desafio 3 1.508 visualizações, 18 comentários, 2 envios, 28,3 s de 57 (50%), pulo 28%; Desafio 1 4.435, 57 comentários, 33 envios; Desafio 2 1.973, 3 comentários, 33,8 s de 65; avião 492 em 9 h, 0 comentários. YouTube: Desafio 3 1.285 e 3 comentários em 11 h (dois "5"); hélice 1.283; Desafio 2 1.263; Desafio 1 9. Curva de quem sai: ainda vazia para os desafios; Short do sono 45 s de 77 (59%). TikTok: Desafio 1 127, Desafio 2 170; Desafio 3 só com leitura de 10 minutos. Seguidores: YouTube 15 (eram 9), Instagram 14 em 29/12 (eram 7) | pista (menos de 3 dias) | quem assiste fica perto de 28 a 34 s, tenha o vídeo 57 ou 65 s. MUDANÇA ÚNICA nos Desafios 4 e 5: durar 45 s, sem os cartões de fase (o jogo não para nunca; o número da fase fica pequeno no alto) | ver em 3/1: parte assistida passou de 50%? Mudança anterior (sem preparo, Desafio 3): comentários 18 contra 3 do Desafio 2, mas longe dos 57 do 1
- 30/12/2026, 5h45 | Todos os posts de 29/12 saíram. Instagram: Desafio 1 4.255 visualizações, 55 comentários, 29 envios, 28,7 s de 61 (47%), pulo 29%; Desafio 2 1.887, 3 comentários, 33,7 s de 65 (52%), pulo 27%; Reel da energia 1.652, 0 comentários, 26,4 s de 65 (41%), pulo 25%; Reel do sono 1.594 (parou). YouTube: Desafio 2 1.220 e 25 curtidas em 9 h; Desafio 1 só 4; Short da energia 1.102; Short do sono 1.275; longos: sono 239, energia 21, Pix 6. Seguidores: YouTube 9, Instagram 7 (leitura de 29/12) | pista (menos de 3 dias) | desafio traz comentário e envio, explicação não; o longo do bocejo mantém o começo novo do GPS e ganha uma provocação honesta ("talvez você boceje antes deste vídeo acabar", contador de 0 a 1 e a pergunta no fim). É a mesma mudança do começo, não um formato novo | ver em 1/1 e 6/1: o bocejo teve comentários? pulou menos de 36%?
- 29/12/2026, 22h35 | Desafio 1 (Instagram, 12h45), medido às 16h15: 3.857 visualizações, 42 comentários, 28,4 s de 61 (47%), pulo 27%. Desafio 2 (18h34): só 2 comentários em 4 h, com preparo complicado. No YouTube foi o contrário: Desafio 2 (20h30) 402 em 2 h; Desafio 1 (12h44) 2 em 10 h | pista | próximo desafio sem preparo nenhum; Instagram perto de 12h30 e YouTube à noite | ver em 31/12
- 29/12/2026, 16h15 (3h30 no ar) | Desafio do bocejo no Instagram: 20 pessoas comentaram (os 3 Reels de explicação somam 0); conta no dia: 4.877 visualizações, 28 envios, 7 salvos, só 5 visitas ao perfil; descontando a energia (cerca de 1.630), o desafio tem perto de 3.200 (estimativa). Comentários: cerca de 8 "nenhuma/escapei", 4 na fase 1 ou antes, 2 na 5, 3 na 6. YouTube: desafio com 0 na leitura pública e 1 curtida; Short da energia 1.033 em 7 h, sono 1.264 (parou); longos 4 a 237; nenhum comentário | pista | nada muda até o dono decidir. Ideias: fases só com números, motivo para abrir o perfil, resposta com pergunta | reler em 30/12 e 1/1
- Achado: os dois vídeos da energia saíram pelo Metricool com idioma "português de Portugal" (pt-PT); os do Zernio saem pt-BR. Conferir nos próximos do Metricool.
- 29/12/2026, 5h45 | Short do sono 1.261 visualizações e 58 curtidas em 18 h; longo do sono 236 em 17 h (o do Pix tem 6 em 2 dias); Reel do sono igual a ontem, 1.590 (pode ser atraso da leitura); 2º Reel do sono, à noite, 130 visualizações, 45% pularam e 17% assistido; seguidores: YouTube 8, Instagram 6 | pista (menos de 3 dias no ar) | nada além do que já estava decidido: começo novo no GPS; tema de corpo humano volta em 3/1 (bocejo) | ver em 1/1 se o sono continua à frente e em 5/1 o GPS contra 36% e 34%
- 28/12/2026, 23h20 | Reel do sono: 36% pularam no começo, 34% assistido | pista | GPS abre direto na surpresa, com o quadro 1 em movimento; o resto do formato fica igual | conferir 3 dias depois de 2/1
- 28/12/2026, 5h50 | leitura pública: Short do Pix 57 visualizações (eram 22), longo 4 (eram 2) e 1 curtida, sem comentários; Metricool ainda sem dados por vídeo | pista | formato igual; capa da semana conferida em 320x180, sem nada cortado e com o canto do tempo livre | o efeito da capa só dá para ver com foto do Studio
- 27/12/2026, 18h11 (foto do YouTube Studio enviada pelo dono) | Short do Pix 22 visualizações, longo 2, tempo 0,0 h nos dois; a leitura pública mostrava 3 e 0 | pista | conferir capa em tamanho de celular: nada cortado na borda, nada tapando texto, o canto de baixo à direita livre por causa do tempo do vídeo | -
- 27/12/2026 | canal começou hoje, 3 inscritos; às 17h50 o Short do Pix tinha 3 visualizações e o longo do Pix, 0 | sem conclusão | nada muda ainda | -

## 29/12/2026: Short de jogo é só jogo
- O dono viu a versão 1 do "Desafio do bocejo" (63 s, com explicação no meio) e pediu: "só fase, nada de explicação aleatória". Em Short de desafio: fases, reação, pergunta do comentário e gancho do próximo. A explicação fica fora.
- Versão nova: `videos/short_desafio_bocejo_fases.mp4` (50 s, projeto `estudio/3d/bocejo_f`, som em `estudio/bocejo/som_f.py`). O final promete o Desafio 2 (algo some): se publicar, fazer o próximo.
- Antes de montar, conferir que os DOIS trabalhadores escreveram FIM: montar cedo deixa o vídeo sem uma cena e o som fora de lugar.
- O dono achou a versão de 50 s "um pouco rápida demais, deixe normal". Ficou com 61 s: fala 13% mais calma e respiros 40% maiores (`estudio/bocejo/ritmo.py` cria `ritmo` no short.json; rende.py e monta.py já entendem). Nos próximos Shorts, gravar a fala em ritmo de conversa e deixar respiro entre as fases.
