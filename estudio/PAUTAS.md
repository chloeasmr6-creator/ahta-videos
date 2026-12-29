# Feitos
- O que acontece depois que você faz um Pix? (27/12/2026, no ar)
- Por que dá sono depois do almoço? (28/12/2026, refeito em 3D)
- De onde vem a energia da sua tomada? (29/12/2026, refeito em 3D)
- Por que o avião não cai quando o motor para? (30/12/2026, refeito em 3D)
- Quem decidiu que a semana tem 7 dias? (31/12/2026, em 3D)
- Como o micro-ondas esquenta a comida sem fogo? (1/1/2027, em 3D)

# Fila (nesta ordem; a tela final de cada vídeo anuncia o seguinte)
O material de cada um já está em estudio/pautas_prontas/<pasta>/: roteiro.py, texto_voz.txt, fontes.md, e quase todos com cenas.md (storyboard) e short.md. Conferir o roteiro antes de gravar a voz.
1. Como o GPS sabe onde você está? (2/1) - pasta gps
2. Por que a gente boceja? - pasta bocejo
3. Como o código de barras funciona? - pasta codigobarras
4. Por que o céu é azul e o pôr do sol é laranja? - pasta ceu
5. Como a geladeira faz frio? - pasta geladeira
6. Por que o mar é salgado e o rio não? - pasta mar
7. Por que o dedo enruga na água? - pasta dedo
8. Como o cinema engana o olho com fotos paradas? - pasta cinema (nunca piscar a tela inteira)
9. Como o Wi-Fi atravessa a parede? - pasta wifi
10. Por que a gente arrepia? - pasta arrepio
11. Por que o gelo boia na água? - sem material pronto
12. Como a impressão digital destrava o celular? - sem material pronto

# Short (pedido do dono em 27/12/2026)
Todo Short é COMPLETO: 60 a 80 segundos, com começo, explicação inteira e conclusão, para funcionar sozinho também no Instagram. Nada de "veja no canal" dentro do vídeo. Vários trechos do vídeo longo em short.json. Entregar ao dono o arquivo em 1080x1920.

# Instagram (pedido do dono em 28/12/2026)
O mesmo Short completo do dia sai também como Reel no @ahtacanal, às 6h da manhã, no mesmo dia do vídeo.
- A partir dos vídeos de 01/01/2027 o Reel das 6h vai pelo BUFFER, não pelo Metricool (para não gastar o limite de 20/mês):
  - organização 6b32fe16c1a982f030a128a2; canal Instagram 6b32fff4ff36e1dda21e75de; canal YouTube 6b32ff4bff36e1dda21e6e9b.
  - upload_asset com url raw.githubusercontent do Short (ou da branch prontos); create_post com schedulingType automatic, mode customScheduled, dueAt às 06:00 -03:00, metadata.instagram {type reel, shouldShareToFeed true}, assets [{video:{id, metadata:{thumbnailOffset ms de um quadro bonito}}}].
  - Criar com saveToDraft true e só agendar depois do ok do dono. Máximo de 10 agendados por canal ao mesmo tempo. Nunca deixar o mesmo Reel liberado também no Metricool.
  - Se as ferramentas do Buffer não estiverem na sessão: rascunho no Metricool, como antes (instagramData REEL, showReelOnFeed, videoCoverMilliseconds), e avisar o dono.
  - O primeiro teste é o Reel do micro-ondas, 01/01 às 6h. Se ele falhar, voltar ao Metricool e avisar.
- YouTube pelo Buffer: em 28/12/2026 recusou longo e Short ("máximo por dia: 0"). Longos e Shorts do YouTube continuam no Metricool. Não tentar trocar sem o dono.
- Legenda própria: gancho com 1 emoji, 1 ou 2 frases que explicam, uma pergunta para comentar, "Narração feita com voz de IA." e 5 hashtags. Tema de corpo ou saúde: acrescentar "Vídeo informativo, não substitui orientação médica."
- Limite grátis do Metricool: 20 publicações por mês, e cada rede conta uma. Com 3 por dia, acaba em uns 6 dias de cada mês. Contar as do mês antes de agendar e avisar o dono quando faltarem 6.

## Segundo Reel do dia (19h): SUSPENSO pelo dono em 28/12/2026
- Só 1 Reel por dia no Metricool, o das 6h, para não gastar o limite. Não produzir segundo Reel.
- Prontos e guardados em rascunho para as 19h de 29, 30 e 31/12: não liberar pelo Metricool. O dono quer testar o Zapier para o Instagram.
- Para montar outro Reel do mesmo vídeo: trechos em short2.json; copiar a pasta do projeto com outro nome, usar como short.json, copiar o mix.wav, rende.py -v e monta.py -v.
