# VALE AGORA (dono, 30/12/2026): ler primeiro. Onde o resto deste arquivo discordar, vale isto
- Tudo automático: não esperar "ok" antes de publicar. Não vale para gastar dinheiro, conectar ou desconectar contas, apagar posts ou responder pessoas.
- Só DESAFIOS novos. Explicação parada: a fila de explicações abaixo está SUSPENSA até a comparação de 6/1/2027.
- 2 verticais por dia em cada rede (o dono diminuiu de 3 para 2 em 31/12/2026), contando as explicações já agendadas. Horários: Instagram 12h30 e 18h30; YouTube 12h30 e 20h30; TikTok 12h e 19h. No máximo 3 gravações de voz por dia neste canal.
- As pastas e branches "ese" (canal E se) e "bento" (Obra-Prima) são de outros projetos: não mexer.
- YouTube pelo Zernio (conta 6b3304da2af6b81e37f182a4); Instagram e TikTok pelo Buffer. O Instagram que hoje existe no Zernio é de OUTRO projeto: não usar.
- YouTube dos desafios: categoria 24, containsSyntheticMedia true, madeForKids false. Instagram e TikTok: isAiGenerated true.

# Feitos
- O que acontece depois que você faz um Pix? (27/12/2026, no ar)
- Por que dá sono depois do almoço? (28/12/2026, refeito em 3D)
- De onde vem a energia da sua tomada? (29/12/2026, refeito em 3D)
- Por que o avião não cai quando o motor para? (30/12/2026, refeito em 3D)
- Quem decidiu que a semana tem 7 dias? (31/12/2026, em 3D)
- Como o micro-ondas esquenta a comida sem fogo? (1/1/2027, em 3D)
- Como o GPS sabe onde você está? (2/1/2027, em 3D; agendado para 3/1 no Zernio e no Buffer)
- Por que a gente boceja? (3/1/2027, em 3D; projeto bocejar; agendado para 4/1 no Zernio e no Buffer)

# Fila de explicações: SUSPENSA até 6/1/2027
O material de cada um já está em estudio/pautas_prontas/<pasta>/: roteiro.py, texto_voz.txt, fontes.md, e quase todos com cenas.md (storyboard) e short.md. Conferir o roteiro antes de gravar a voz.
1. Como o código de barras funciona? (4/1) - pasta codigobarras (reescrever o "inicio" pela regra do GUIA)
2. Por que o céu é azul e o pôr do sol é laranja? - pasta ceu
3. Como a geladeira faz frio? - pasta geladeira
4. Por que o mar é salgado e o rio não? - pasta mar
5. Por que o dedo enruga na água? - pasta dedo
6. Como o cinema engana o olho com fotos paradas? - pasta cinema (nunca piscar a tela inteira)
7. Como o Wi-Fi atravessa a parede? - pasta wifi
8. Por que a gente arrepia? - pasta arrepio
9. Por que o gelo boia na água? - sem material pronto
10. Como a impressão digital destrava o celular? - sem material pronto
11. Por que o avião deixa um risco branco no céu? - sem material pronto
12. Por que a gente soluça? - sem material pronto

# Short (pedido do dono em 27/12/2026)
Todo Short é COMPLETO: 60 a 80 segundos, com começo, explicação inteira e conclusão, para funcionar sozinho também no Instagram. Nada de "veja no canal" dentro do vídeo. Vários trechos do vídeo longo em short.json. Entregar ao dono o arquivo em 1080x1920.

# Instagram (pedido do dono em 28/12/2026)
O mesmo Short completo do dia sai também como Reel no @ahtacanal, às 6h da manhã, no mesmo dia do vídeo.
- O Reel do micro-ondas (01/01/2027, 6h) está agendado no BUFFER (post 6b33008cb998d6803b0edd52), como teste. Não repetir em outro lugar.
- Os Reels a partir de 02/01/2027 saem pelo Zernio (seção Publicação). Capa: thumbOffset em ms (quadro bonito).
- Legenda própria: gancho com 1 emoji, 1 ou 2 frases que explicam, uma pergunta para comentar, "Narração feita com voz de IA." e 5 hashtags. Tema de corpo ou saúde: acrescentar "Vídeo informativo, não substitui orientação médica."

# Publicação a partir de 02/01/2027: ZERNIO (decidido com o dono em 28/12/2026; nada pago)
Grátis para 2 contas, sem limite de posts. As 2 já estão em uso: NUNCA conectar uma terceira conta (cobra) nem usar recurso pago (support_ask, anúncios, SMS etc.). Usar só para postar vídeos aprovados e conferir se saíram: não apagar posts, não responder mensagens nem comentários.
- YouTube accountId 6b3304da2af6b81e37f182a4; Instagram accountId 6b33043aba5d8e67068b74c9.
- Testado em 28/12/2026 com longo e Short privados: título, descrição, capa, categoria e idioma pt-BR entraram certos.
1. ANTES do ok do dono: criar os 3 rascunhos no METRICOOL (longo 12h, Short 18h, Reel 6h; draft true). Rascunho não gasta limite e aparece no Escritório. No Zernio, nada ainda.
2. DEPOIS do ok nesta conversa: conferir que os rascunhos do Metricool continuam draft true. Se algum já foi liberado (botão Aprovar do Escritório), ele sai pelo Metricool: não criar no Zernio.
3. Agendar os que continuam em rascunho no Zernio: call_tool com name posts_create_post e
   {"content": descrição, "tags": [...], "media_items": [{"type":"video","url": link raw,"thumbnail": link raw da capa (só no longo)}], "platforms": [{"platform":"youtube","accountId":"...","platformSpecificData":{"title":"...","visibility":"public","categoryId":"27","madeForKids":false,"defaultLanguage":"pt-BR","defaultAudioLanguage":"pt-BR"}}], "scheduled_for":"AAAA-MM-DDT12:00:00-03:00", "timezone":"America/Sao_Paulo", "idempotency_key":"<tema>-longo-<data>"}
   Reel: platform instagram, platformSpecificData {"shareToFeed":true,"thumbOffset":ms}. Um post por rede; nunca juntar YouTube e Instagram no mesmo post.
4. Conferir com posts_get (status scheduled, horário certo) e mover os rascunhos iguais do Metricool para dezembro de 2028, ainda draft true, para ninguém liberar duas vezes.
5. No dia seguinte, conferir em posts_list/posts_list_failed se tudo saiu. Falha: posts_retry uma vez, só depois de confirmar que o vídeo não está no canal; se falhar de novo, avisar.
6. Fila = Metricool + Zernio + Buffer. Antes de agendar, ver nos três se o tema já não está marcado.
- Se o Zernio faltar ou falhar, não parar (pedido do dono em 28/12/2026). Reserva: YouTube pelo Metricool (grátis: 20 publicações por mês, cada rede conta uma), depois Zapier; Instagram pelo Buffer (organização 6b32fe16c1a982f030a128a2, canal 6b32fff4ff36e1dda21e75de; upload_asset com o link raw, create_post type reel, customScheduled), depois Metricool. Confirmar antes que o primeiro caminho não publicou nem vai publicar. Avisar o dono.
- O YouTube pelo Buffer recusa tudo ("máximo por dia: 0"). Zapier não é usado para postar no Instagram.
- Escritório: ainda lê só o Metricool. O que está no Zernio não aparece lá.

## Segundo Reel do dia (19h): SUSPENSO pelo dono em 28/12/2026
- Só 1 Reel por dia no Metricool, o das 6h, para não gastar o limite. Não produzir segundo Reel.
- Prontos e guardados em rascunho para as 19h de 29, 30 e 31/12: não liberar pelo Metricool. O dono quer testar o Zapier para o Instagram.
- Para montar outro Reel do mesmo vídeo: trechos em short2.json; copiar a pasta do projeto com outro nome, usar como short.json, copiar o mix.wav, rende.py -v e monta.py -v.


# PAINEL DO DONO: atualizar em toda etapa (pedido do dono em 28/12/2026)
Artifact d979c6a1-fe93-40bc-8a70-ab4c6e397bdd ("Painel Ah, tá!"). É só leitura para o dono; quem escreve é a produção, com db_write do claude-artifacts (ler antes com db_get e mandar ifVersion). Não travar a produção se falhar. Só gravar o que aconteceu de verdade.
1. producao/<tema> a cada mudança de etapa: {"titulo", "redes":["youtube","instagram"], "etapa", "quando": ISO com -03:00, "horas": {"<etapa>": ISO em que começou}, "nota": opcional}. Etapas: fila, historia (pesquisa e roteiro), narracao, imagens (cenas), video (renderização, montagem, Short e capa), ok (entregue, esperando o dono), agendamento, pronto. Usar merge. Ao agendar tudo: "pronto". Ao terminar, criar o próximo tema com etapa "fila" e "comeca" (ISO).
2. agenda/<tema>-<longo|short|reel> só para o que foi para o ZERNIO: {"titulo": título do YouTube ou 1ª linha da legenda do Reel, "rede", "tipo": "video"|"short"|"reel", "quando": ISO, "estado":"agendado"}. Rascunho no Metricool e post no Buffer aparecem sozinhos. Se mudar ou cancelar, corrigir o documento.
3. Capas: publish_files no artifact, mode patch, base_version de get_artifact, com capas/longo_<tema>.jpg (640x360) e capas/short_<tema>.jpg (360x640, quadro bonito, com o rosto ou objeto principal no meio), cada uma com menos de 60 KB. Depois acrescentar em config/capas.itens {"t": título ou 1ª linha, "c": "capas/..."} para os 3 posts.
4. config/ocultos.uuids: rascunhos do Metricool que não devem aparecer como "Esperando meu ok" (suspensos ou cópias).
5. Uma vez por dia, na análise, gravar historico/h<horas desde 1970, inteiro>: {"quando": ISO, "v": {"youtube:<id>":[views,curtidas,comentários], "instagram:<platformPostId>":[...]}, "seg": {"youtube":n,"instagram":n}}, com números lidos em analytics_get_analytics e accounts_get_follower_stats do Zernio.
Código da página: painel/index.html neste repositório. Se mudar a página, testar em 390 px, claro e escuro.

# REGRA DE VARIEDADE (dono, 30/12/2026): ler e preencher estudio/VARIEDADE.md antes de cada desafio

# SÉRIE "DESAFIO" (Shorts/Reels de jogo, começou em 29/12/2026)
- Desafio 1, bocejo: publicado pelo Zernio em 29/12/2026 às 12h44, com ok do dono. YouTube https://www.youtube.com/watch?v=ZThHzawdXqE (post 6b33d5549f865f42326e7787); Instagram post 6b33d55d6c238c9d77c4b57c. NÃO publicar de novo em nenhuma rede.
- Desafio 2, "eu vou sumir da sua tela" (projeto estudio/3d/sumir, vídeo videos/short_desafio_2_sumir.mp4): ok do dono em 29/12/2026. Instagram e TikTok às 18h34 (Zernio 6b34273bf5fff429c4a31dea; Buffer 6b34273f816c717eb7520914); YouTube agendado 20h30 do mesmo dia (Zernio 6b34274af5fff429c4a31e20). NÃO publicar de novo.
- Desafio 3 foi PROMETIDO no fim do Desafio 2 ("é ainda pior"), sem dizer o tema. Fases só com números.
- Desafio 1 também enviado ao TikTok @ahtacanal pelo Buffer em 29/12/2026 às 13h10 (post Buffer 6b33db6983506ddaddce2cd6), a pedido do dono.

# TIKTOK (conectado pelo dono em 29/12/2026)
- Conta @ahtacanal no BUFFER (grátis, 3ª e última vaga): canal 6b33db39ff36e1dda22c1abb, organização 6b32fe16c1a982f030a128a2. upload_asset com o link raw, depois create_post (schedulingType automatic; shareNow ou customScheduled). No máximo 10 agendados por vez. Não conectar o TikTok no Zernio (cobra).
- O dono liberou todos os desafios no TikTok (30/12/2026).

## Desafio 3 e público (pedido do dono em 29/12/2026, 22h30)
- O dono viu, respondendo comentários, que a maioria do público parece criança ou adolescente, e quer atacar esse lado. Mirar ADOLESCENTE E FAMÍLIA, nunca "feito para crianças": se o vídeo for dirigido a crianças, o YouTube exige marcar assim e perde comentários. Nada de pedir idade, escola, foto, telefone ou conversa no privado.
- Fórmula: entende em 2 segundos, sem preparo (nada de tampar olho ou medir distância), fases que apertam, comentário só com número.
- Desafio 3 "Acha o impostor": ok do dono em 29/12 às 22h57. AGENDADO para 30/12: Instagram 6h (Zernio 6b3465385683fd239562d48c), TikTok 12h (Buffer 6b34653a929979eff78d0001), YouTube 18h (Zernio 6b34653a435be5505252d553). NÃO publicar de novo. A pedido dele, o Reel do avião passou das 6h para 12h30 do mesmo dia (Metricool uuid -4866027736695879133). O Desafio 4 foi prometido no fim, sem tema. O Short do avião no YouTube passou das 18h para 20h30 (Metricool uuid -5507585634353593910).

## Desafios 4 e 5 (31/12/2026), agendados. NÃO publicar de novo
- Desafio 4, jogo dos copos no parque (projeto 3d/copos, videos/short_desafio_4_copos.mp4, 44,9 s): TikTok 31/12 12h (Buffer 6b36211f066df54c82fc2a7b), Instagram 12h30 (Buffer 6b36211fbb0f54f22dc8369f), YouTube 12h30 (Zernio 6b3621054a575ea598535fc4).
- Desafio 5, conta os pinguins (projeto 3d/pinguins, videos/short_desafio_5_pinguins.mp4, 44,5 s): Instagram 31/12 18h30 (Buffer 6b362120bb0f54f22dc836a0), TikTok 19h (Buffer 6b3621201ce30ac4b7637c9e), YouTube 20h30 (Zernio 6b36211d4a575ea59853603c).
- PROMETIDO no fim do 5: "o próximo vai testar a sua memória". O Desafio 6 cumpre.

## Desafio 6 (31/12/2026, à tarde), agendado para 1/1/2027. NÃO publicar de novo
- Desafio 6, decora a mala, no aeroporto (projeto 3d/mala, videos/short_desafio_6_mala.mp4, 42,5 s): TikTok 1/1 12h (Buffer 6b36b8d9897ea2906642f720), Instagram 12h30 (Buffer 6b36b8d85871fb99d50f03bd), YouTube 20h30 (Zernio 6b36b8ce2566c14d3c38cb37)
- PROMETIDO no fim do 6: "o próximo vai dar um nó na sua cabeça". O Desafio 7 TEM de ser cor contra palavra (ou outro de confundir a cabeça).

## Desafio 7 (1/1/2027, de manhã), agendado para 2/1/2027. NÃO publicar de novo
- Desafio 7, cor contra palavra, na rua de neon (projeto 3d/neon, videos/short_desafio_7_neon.mp4, 40,9 s): TikTok 2/1 12h (Buffer 6b376ee41ce30ac4b7ef067f), Instagram 12h30 (Buffer 6b376ee3bb0f54f22d568ce4), YouTube 20h30 (Zernio 6b376ed707fa356e64b50c76)
- PROMETIDO no fim do 7: "no próximo, só vai sobrar a sombra!". O Desafio 8 TEM de ser adivinhar pela sombra.

## Desafio 8 (1/1/2027, à tarde), agendado para 2 e 3/1/2027. NÃO publicar de novo
- Desafio 8, adivinha pela sombra, no acampamento (projeto 3d/sombra, videos/short_desafio_8_sombra.mp4, 43,9 s): Instagram 2/1 18h30 (Buffer 6b3805e25871fb99d599b390), TikTok 2/1 19h (Buffer 6b3805e37dc5efb2736a2047), YouTube 3/1 20h30 (Zernio 6b3805d8260416474f0a16c1)
- PROMETIDO no fim do 8: "no próximo, só um caminho está certo!" (a tela mostra três linhas emboladas e uma estrela). O Desafio 9 TEM de ser seguir o caminho.

## Desafio 9 (2/1/2027, de manhã), agendado para 3 e 4/1/2027. NÃO publicar de novo
- Desafio 9, segue o caminho, no parque aquático (projeto 3d/tobogas, videos/short_desafio_9_tobogas.mp4, 44,7 s): TikTok 3/1 12h (Buffer 6b38bdd8392b2fb2d32e1644), Instagram 3/1 18h30 (Buffer 6b38bdd75871fb99d5e547ae), YouTube 4/1 20h30 (Zernio 6b38bdce25424cf031a8ae70)
- PROMETIDO no fim do 9: "no próximo, seus olhos vão mentir!" (a tela mostra duas bolas laranja iguais, uma cercada de bolas grandes e a outra de pequenas: "qual é maior?"). O Desafio 10 TEM de ser ilusão honesta.

## Ideias de desafio (a 1ª é a próxima; não repetir o tipo em seguida)
1. Desafio 10, ilusão honesta: qual é maior? A régua desce e mede na hora. Começar pelas duas bolas laranja do gancho (são IGUAIS). Variar por fase: linha com setas, cor igual em fundo claro e escuro, mesa em pé e deitada, torre torta. Numa fase o tamanho é mesmo diferente, para ninguém responder "iguais" sempre. Primeira resposta antes dos 3 s. Nada piscando nem girando forte.
2. Adivinha o som: porta fechada, só o barulho; abre e mostra (pipoca, zíper, bola de basquete, chuva). Precisa funcionar sem som também: a porta balança de um jeito diferente.
3. Achar o par: 9 monstrinhos, só 2 são iguais.
4. Qual chega primeiro: bolinhas em 4 rampas diferentes, uma entupida (esperar uns dias: parece a fase 3 do Desafio 9).
5. O que mudou na cena: quarto bagunçado, a luz apaga e volta com uma coisa trocada.
6. Desenho que vai se formando ponto a ponto no céu: quem descobre com menos pontos?
7. Repete a sequência: 4 tambores de cores tocam 2, 3, 4, 5, 6 batidas.
8. Encaixe: qual peça fecha o buraco da nave? As peças giram.
9. Elevador: a turma sobe e desce em cada andar. Quem ficou por último?
10. Espelho mentiroso: qual reflexo está errado?
11. Faz o contrário: ele manda levantar a mão esquerda e mostra a direita; a pessoa segue a voz ou o gesto?
12. Visto muito de perto: a câmera começa colada num objeto e vai se afastando; quem descobre antes?
