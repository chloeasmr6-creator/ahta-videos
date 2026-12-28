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
- Ao criar o longo e o Short no Metricool, criar junto um terceiro rascunho: providers [{"network":"instagram"}], instagramData {"type":"REEL","showReelOnFeed":true}, videoCoverMilliseconds num quadro bonito, sem youtubeData. Sai do rascunho com o mesmo ok do dono.
- Legenda própria: gancho com 1 emoji, 1 ou 2 frases que explicam, uma pergunta para comentar, "Narração feita com voz de IA." e 5 hashtags. Tema de corpo ou saúde: acrescentar "Vídeo informativo, não substitui orientação médica."
- Limite grátis do Metricool: 20 publicações por mês, e cada rede conta uma. Com 3 por dia, acaba em uns 6 dias de cada mês. Contar as do mês antes de agendar e avisar o dono quando faltarem 6.

## Segundo Reel do dia, às 19h (pedido do dono em 28/12/2026; 21h no sábado e no domingo)
- Mesmo tema do dia, mas OUTRA curiosidade do vídeo longo: outros trechos e outro título, completo, de 50 a 75 segundos. Não repetir o gancho do Reel das 6h. Só no Instagram.
- Trechos em estudio/3d/<projeto>/short2.json. Para gerar: copiar a pasta do projeto com outro nome, pôr o short2.json como short.json, copiar o mix.wav e rodar rende.py -v e monta.py -v.
- No Metricool, quarto rascunho do dia (REEL), que sai com o mesmo ok. Conta no limite de 20 por mês.
- Comparar 6h x 19h depois de umas duas semanas.
